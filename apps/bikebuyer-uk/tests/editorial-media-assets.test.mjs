import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root=new URL('../',import.meta.url);
const read=name=>JSON.parse(fs.readFileSync(new URL('data/bike-buyer/'+name+'.json',root),'utf8'));
const assets=read('editorial-media-20261203'),raw=read('staged-pages'),home=read('homepage-draft');
const image=page=>page.modules.find(module=>module.type==='bb-article')?.fields.image;
const eligible=page=>!page.sourceArchive&&['guide','faq','location','company'].includes(page.type)&&page.path!=='/about-us/company-information/';
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const approved={
 'stock-triumph-brighton':['https://unsplash.com/photos/a-red-and-black-motorcycle-parked-in-front-of-a-building-ltsqeqXTAz4','David S','Unsplash'],
 'stock-honda-cm125':['https://www.pexels.com/photo/honda-125-motorcycle-parked-beside-a-shop-13114459/','Bruno Charlier','Pexels'],
 'stock-ktm-duke390':['https://unsplash.com/photos/black-and-orange-sports-bike-HRM130IC-7A','Thomas Koppensteiner','Unsplash'],
 'stock-yamaha-sports':['https://unsplash.com/photos/black-yamaha-sports-bike-parked-on-parking-lot-yvjQ9kfIEA0','Zane Lee','Unsplash'],
 'stock-kawasaki-forest':['https://www.pexels.com/photo/a-green-kawasaki-ninja-8991394/','Alari Tammsalu','Pexels'],
 'stock-kawasaki-street':['https://www.pexels.com/photo/a-green-motorcycle-parked-on-the-road-5365737/','Kipras Zabeliauskas','Pexels'],
};
function applicationResult(code,{server=false}={}){
 return JSON.parse(execFileSync(process.execPath,[...(server?['--conditions=react-server']:[]),'--import','tsx','--input-type=module','-'],{
  input:code,cwd:fileURLToPath(root),encoding:'utf8',maxBuffer:32*1024*1024,
  env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://bikebuyer-uk-production.vercel.app',BBUK_PUBLIC_INDEXABLE:'false'},
 }));
}

test('all six approved licensed photographs fully decode and match file hashes, dimensions and publisher provenance',async()=>{
 assert.equal(assets.length,6);assert.equal(new Set(assets.map(asset=>asset.path)).size,6);
 assert.deepEqual(new Set(assets.map(asset=>asset.id)),new Set(Object.keys(approved)));
 await Promise.all(assets.map(async asset=>{
  const [sourceUrl,photographer,publisher]=approved[asset.id];
  assert.equal(asset.generated,false);assert.equal(asset.usage,'licensed-stock-photograph');
  assert.equal(asset.scene,'street');assert.equal(asset.sourceKind,'photograph');assert.equal(asset.sourcePageId,undefined);
  assert.equal(asset.sourceUrl,sourceUrl);assert.equal(asset.photographer,photographer);
  assert.equal(asset.licenseUrl,publisher==='Pexels'?'https://www.pexels.com/license/':'https://unsplash.com/license');
  assert.match(asset.caption,/^Stock photograph:/);
  assert.match(asset.sourceSha256,/^[0-9a-f]{64}$/);
  const bytes=fs.readFileSync(new URL('public'+asset.path,root));
  assert.equal(sha256(bytes),asset.sha256,asset.id+' optimized file hash');
  const decoded=await sharp(bytes,{failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  assert.equal(decoded.info.width,asset.width,asset.id+' width');assert.equal(decoded.info.height,asset.height,asset.id+' height');
  assert.ok(decoded.data.length>=asset.width*asset.height*3,asset.id+' complete pixel buffer');
 }));
});

test('all11 frozen source JSON files and all199 original purchase photographs retain their original hashes',()=>{
 const manifest=read('frontend-source-integrity');assert.equal(manifest.sourceCommit,'701d1b43a29303c0daec253ad902275f858be91e');
 const originals=manifest.files.filter(entry=>entry.path.startsWith('data/'));assert.equal(originals.length,11);
 for(const entry of originals){
  const bytes=fs.readFileSync(new URL(entry.path,root));
  assert.equal(sha256(entry.normalization==='lf'?bytes.toString('utf8').replaceAll('\r\n','\n'):bytes),entry.sha256,entry.path+' original hash');
 }
 const purchases=raw.filter(page=>page.type==='purchase');assert.equal(purchases.length,199);
 for(const page of purchases){
  const src=image(page).src,pin=manifest.files.find(entry=>entry.path==='public'+src);assert.ok(pin,page.path+' photo pin');
  assert.equal(sha256(fs.readFileSync(new URL('public'+src,root))),pin.sha256,page.path+' unchanged photo bytes');
 }
});

test('the real adapter exposes75 licensed article images and7 homepage slots while preserving199 purchase records',()=>{
 const pages=applicationResult("const imported=await import('./src/content/site-snapshot.ts');const source=imported.default??imported;console.log(JSON.stringify(source.sourcePages));");
 assert.equal(pages.length,617);assert.equal(new Set(pages.map(page=>page.path)).size,617);
 const byPath=new Map(pages.map(page=>[page.path,page])),registryPaths=new Set(assets.map(asset=>asset.path)),inner=pages.filter(eligible);
 assert.equal(inner.length,75);assert.equal(inner.filter(page=>registryPaths.has(image(page)?.src)).length,75);
 assert.equal(pages.filter(page=>registryPaths.has(image(page)?.src)).length,75);
 for(const page of inner){
  const assigned=image(page),asset=assets.find(item=>item.path===assigned.src);
  assert.deepEqual(assigned,{src:asset.path,width:asset.width,height:asset.height,alt:asset.alt,caption:asset.caption},page.path);
 }
 for(const page of raw.filter(page=>page.type==='purchase')){
  const effective=byPath.get(page.path);assert.ok(effective,page.path);assert.deepEqual(image(effective),image(page),page.path);
  for(const field of ['path','type','h1','title'])assert.equal(effective[field],page[field],page.path+' '+field);
 }
 const effectiveHome=byPath.get('/'),assigned=[];
 const expected={'bb-process':['stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-street'],'bb-guides':['stock-triumph-brighton','stock-yamaha-sports','stock-kawasaki-forest']};
 for(const [type,ids]of Object.entries(expected)){
  const sectionModule=effectiveHome.modules.find(item=>item.type===type);assert.deepEqual(sectionModule.fields.items.map(item=>item.imageId),ids);
  for(const item of sectionModule.fields.items){assigned.push(item.imageId);assert.equal(item.alt,assets.find(asset=>asset.id===item.imageId).alt);}
 }
 const team=effectiveHome.modules.find(section=>section.type==='bb-team');assigned.push(team.fields.imageId);
 assert.equal(team.fields.imageId,'stock-triumph-brighton');assert.equal(assigned.length,7);assert.equal(new Set(assigned).size,6);
 for(const type of ['bb-hero','bb-purchases'])assert.deepEqual(effectiveHome.modules.find(section=>section.type===type),home.modules.find(section=>section.type===type));
});

test('real guide and collection metadata use the same licensed photo and credit as their effective pages',()=>{
 const paths=['/motorbike-valuation/','/faqs/payment-and-collection/'];
 const code=[
  "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);",
  // Only request-specific nonce access is stubbed; page adapters and SEO generation are real.
  "const headerModule=require.resolve('next/headers');require(headerModule);require.cache[headerModule].exports={headers:async()=>new Headers({'x-nonce':'editorial-metadata-test'})};globalThis.React=require('react');",
  "const sourceImport=await import('./src/content/site-snapshot.ts');const source=sourceImport.default??sourceImport;",
  "const seoImport=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=seoImport.default??seoImport;",
  "const records=[];for(const path of ['/motorbike-valuation/','/faqs/payment-and-collection/']){const page=source.sourcePage(path),metadata=seo.designMetadata(path),element=await seo.PreviewSeo({path,title:page.title,page});records.push({path,metadata,image:page.modules.find(section=>section.type==='bb-article').fields.image,graph:JSON.parse(element.props.dangerouslySetInnerHTML.__html)['@graph']});}console.log(JSON.stringify(records));",
 ].join('\n');
 const result=applicationResult(code,{server:true});assert.deepEqual(result.map(record=>record.path),paths);
 for(const record of result){
  const asset=assets.find(item=>item.path===record.image.src);assert.ok(asset,record.path);
  const expectedUrl='https://bikebuyer-uk-production.vercel.app'+asset.path;
  assert.deepEqual(record.metadata.openGraph.images[0],{url:expectedUrl,width:asset.width,height:asset.height,alt:asset.alt});
  assert.deepEqual(record.metadata.twitter.images,[expectedUrl]);
  const schema=record.graph.find(item=>item['@type']==='WebPage').primaryImageOfPage;
  assert.equal(schema.url,expectedUrl);assert.equal(schema.width,asset.width);assert.equal(schema.height,asset.height);
  assert.equal(schema.caption,asset.caption);assert.equal(record.image.caption,asset.caption);
  assert.match(schema.caption,/^Stock photograph:/);assert.equal(asset.sourcePageId,undefined);
  assert.doesNotMatch(schema.caption,/our purchase archive|our staff|our van|video still/i);
  assert.equal(record.metadata.robots.index,false);
 }
});

test('the public registry and public filenames contain no private van material or fabricated purchase claims',()=>{
 for(const asset of assets){
  assert.doesNotMatch(JSON.stringify(asset),/(?:grey|gray)[-_ ]?van|private[-_/ ]preview/i);
  assert.doesNotMatch(asset.caption,/our purchase archive|our staff|our van|Illustrative|video still/i);
  assert.ok(!raw.some(page=>image(page)?.src===asset.path),'approved online photos do not overwrite source archive assets');
 }
 const publicNames=fs.readdirSync(new URL('public/',root),{recursive:true});
 assert.ok(!publicNames.some(name=>/(?:grey|gray)[-_ ]?van/i.test(name)),'no private grey-van image is present in the public tree');
});
