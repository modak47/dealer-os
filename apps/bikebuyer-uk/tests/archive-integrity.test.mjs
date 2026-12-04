import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sourceArchivePurchases,sourceRelations,archivePageNumber} from '../src/content/bike-buyer-source-archive.ts';
import {omitEmptyPurchaseSections,preservedArticleBlocks} from '../src/content/bike-buyer-preservation.ts';
import {canonicalInternalPath,resolveBrandLink} from '../src/content/brand-links.ts';
import {modelArchiveFamilyPaths} from '../src/content/bike-buyer-model-aliases.ts';
const pages=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/staged-pages.json',import.meta.url),'utf8'));
const registry=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/site-page-registry.json',import.meta.url),'utf8'));
const blocks=page=>page.modules.find(module=>module.type==='bb-article')?.fields.blocks??[];

test('make archives recover all existing purchases using independent headline and manufacturer evidence',()=>{
 const before=JSON.stringify(pages);assert.equal(pages.filter(page=>page.type==='purchase').length,199);
 for(const [make,count]of [['honda',60],['yamaha',40],['triumph',12]]){
  const archive=pages.find(page=>page.path===`/bike-model/${make}/`),selected=sourceArchivePurchases(archive,pages);
  assert.equal(selected.length,count);assert.equal(new Set(selected.map(page=>page.path)).size,count);assert.ok(selected.every(page=>page.type==='purchase'&&page.h1.toLowerCase().startsWith(make+' ')));
 }
 const honda=pages.find(page=>page.path==='/bike-model/honda/'),original=pages.find(page=>page.path==='/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/');
 assert.ok(sourceArchivePurchases(honda,pages).some(page=>page.path===original.path),'previously omitted real Honda is included');
 const falseTitle={...original,path:'/bike/synthetic-false-title/',h1:'Yamaha example'};
 const falseLink={...original,path:'/bike/synthetic-foreign-link/',modules:original.modules.map(module=>module.type==='bb-article'?{...module,fields:{...module.fields,blocks:[{tag:'p',text:'Honda example',links:[{href:'https://foreign.example/sell-your-honda-motorcycle/',text:'Honda'}]}]}}:module.type==='links'?{...module,fields:{items:[]}}:module)};
 assert.ok(!sourceArchivePurchases(honda,[...pages,falseTitle,falseLink]).some(page=>page.path.startsWith('/bike/synthetic-')));
 assert.equal(JSON.stringify(pages),before,'the approved raw snapshot is never changed');
});

test('model and place membership stays explicit; no guessed location or model is added',()=>{
 for(const page of pages.filter(page=>page.sourceArchive)){
  const family=new Set(modelArchiveFamilyPaths(page.path));
  const explicit=pages.filter(record=>family.has(record.path)).flatMap(sourceRelations).filter(link=>link.relationship==='source-archive-purchase').map(link=>link.pageId);
  const selected=sourceArchivePurchases(page,pages).map(record=>record.path);
  if(!['/bike-model/honda/','/bike-model/yamaha/','/bike-model/triumph/'].includes(page.path))assert.deepEqual(new Set(selected),new Set(explicit),page.path);
 }
 const empty={...pages.find(page=>page.path==='/bike-model/honda/'),path:'/bike-model/no-recorded-model/',h1:'No recorded model models we have purchased',modules:[]};assert.deepEqual(sourceArchivePurchases(empty,pages),[]);
});

test('936 empty purchase headings disappear while populated sections and genuine nested outlines remain',()=>{
 let removed=0;
 for(const page of pages.filter(page=>page.type==='purchase')){
  const source=blocks(page),visible=omitEmptyPurchaseSections(page,source);removed+=source.length-visible.length;
  assert.deepEqual(visible.filter(block=>!/^h[2-4]$/.test(block.tag)),source.filter(block=>!/^h[2-4]$/.test(block.tag)),page.path);
  const rendered=preservedArticleBlocks(page);assert.ok(!rendered.some((block,index)=>/^h[2-4]$/.test(block.tag)&&rendered[index+1]?.tag===block.tag),page.path);
 }
 assert.equal(removed,936);
 const nested=[{tag:'h2',text:'Parent',links:[]},{tag:'h3',text:'Child',links:[]},{tag:'p',text:'Real body',links:[]}];assert.deepEqual(omitEmptyPurchaseSections({type:'purchase'},nested),nested);
 assert.deepEqual(omitEmptyPurchaseSections({type:'guide'},[{tag:'h3',text:'Unchanged guide',links:[]}]),[{tag:'h3',text:'Unchanged guide',links:[]}]);
});

test('ten omitted trailing slash references resolve without weakening tenant, state or available-route checks',()=>{
 const available=pages.map(page=>page.path),environment={basePath:'/',availablePaths:available};let restored=0;
 for(const page of pages)for(const block of blocks(page))for(const link of block.links??[]){
  const url=new URL(link.href,'https://www.bikebuyeruk.co.uk');if(!['www.bikebuyeruk.co.uk','bikebuyeruk.co.uk'].includes(url.hostname))continue;
  if(!registry.some(record=>record.id===url.pathname)&&registry.some(record=>record.id===canonicalInternalPath(url.pathname))){assert.equal(resolveBrandLink(registry,'bike-buyer-uk',url.pathname,environment),canonicalInternalPath(url.pathname));restored++;}
 }
 assert.equal(restored,10);assert.equal(canonicalInternalPath('/already/'),'/already/');
 const records=[{id:'/known/',brandId:'bike-buyer-uk',url:'https://www.bikebuyeruk.co.uk/known/',state:'published',indexable:true}];
 assert.equal(resolveBrandLink(records,'bike-buyer-uk','/known',{basePath:'/',availablePaths:['/known/']}),'/known/');
 assert.equal(resolveBrandLink(records,'foreign','/known',{basePath:'/',availablePaths:['/known/']}),null);
 assert.equal(resolveBrandLink(records,'bike-buyer-uk','/known',{basePath:'/',availablePaths:[]}),null);
 assert.equal(resolveBrandLink([{...records[0],state:'draft'}],'bike-buyer-uk','/known'),null);
 assert.equal(resolveBrandLink([{...records[0],indexable:false}],'bike-buyer-uk','/known'),null);
 for(const invalid of ['//known','/foo/../known','/known?x=1','https://foreign/known','/known\\evil'])assert.equal(resolveBrandLink(records,'bike-buyer-uk',invalid,environment),null);
});

test('archive pagination accepts positive integral pages only; invalid queries do not become page one',()=>{
 assert.equal(archivePageNumber(undefined),1);assert.equal(archivePageNumber('2'),2);assert.equal(archivePageNumber('17'),17);
 for(const value of ['0','-1','1.5','','NaN','abc','Infinity','2junk',['1','2'],'999999999999999999999'])assert.ok(Number.isNaN(archivePageNumber(value)),String(value));
});
