import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import approved from './fixtures/final-seo-decisions-20261204.json' with {type:'json'};
import {SOURCE_TAXONOMY_PATHS,APPROVED_GALLERY_INDEX_PATHS} from '../src/content/bike-buyer-seo-route-policy.ts';

const root=new URL('../',import.meta.url),original=JSON.parse(fs.readFileSync(new URL('data/bike-buyer/staged-pages.json',root),'utf8'));
const registry=JSON.parse(fs.readFileSync(new URL('data/bike-buyer/site-page-registry.json',root),'utf8'));
const factsCode=`const sm=await import('./src/content/site-snapshot.ts');const source=sm.default??sm;
 const am=await import('./src/content/bike-buyer-source-archive.ts');const archive=am.default??am;
 const pm=await import('./src/content/bike-buyer-preservation.ts');const preservation=pm.default??pm;
 const paths=${JSON.stringify(approved.approvedGalleryPaths)};
 console.log(JSON.stringify({sourcePaths:source.sourcePaths,sourcePages:source.sourcePages.map(page=>({path:page.path,type:page.type,photo:page.type==='purchase'?page.modules.find(module=>module.type==='bb-article').fields.image.src:null})),eligible:source.sourcePaths.filter(source.indexableSourcePage),galleries:paths.map(path=>{const page=source.sourcePage(path);return {path,h1:page.h1,blocks:preservation.preservedArticleBlocks(page),purchases:archive.sourceArchivePurchases(page,source.sourcePages).length}}),rejected:['/api/bike-buyer/drafts/','/api/bike-buyer/enquiries/','/valuation-confirmation/','/get-a-valuation/private/','/bike-model/triumph/','/bike-model/fat-sabbeth-125/','/test/'].map(path=>({path,eligible:source.indexableSourcePage(path)}))}));`;
const facts=JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',factsCode],{cwd:fileURLToPath(root),encoding:'utf8'}));
const {sourcePages,sourcePaths}=facts;

test('only the seven approved public paths extend the original future eligibility; all other model decisions are retained',()=>{
 assert.deepEqual(APPROVED_GALLERY_INDEX_PATHS,approved.approvedGalleryPaths);
 const originalEligible=sourcePages.filter(page=>page.type!=='valuation'&&!SOURCE_TAXONOMY_PATHS.includes(page.path)&&registry.some(entry=>entry.id===page.path&&entry.brandId==='bike-buyer-uk'&&entry.state==='published'&&entry.indexable)).map(page=>page.path);
 assert.equal(originalEligible.length,312);
 const additions=[...approved.approvedGalleryPaths,approved.cleanPublicValuationPath];
 const actual=facts.eligible,expected=[...originalEligible,...additions];
 assert.equal(actual.length,319);assert.deepEqual(new Set(actual),new Set(expected));
 for(const row of facts.rejected)assert.equal(row.eligible,false,row.path);
});

test('approved galleries retain distinct recorded purchase content, valid links and all original purchase photos',()=>{
 assert.equal(sourcePages.length,617);assert.equal(new Set(sourcePaths).size,617);
 const originals=new Map(original.map(page=>[page.path,page]));
 const purchases=sourcePages.filter(page=>page.type==='purchase');assert.equal(purchases.length,199);
 for(const page of purchases){const sourceImage=originals.get(page.path).modules.find(module=>module.type==='bb-article').fields.image;assert.equal(page.photo,sourceImage.src,page.path);assert.ok(fs.existsSync(new URL('public'+page.photo,root)),page.path);}
 const expectedCounts=[60,40,8,4,4,6];
 approved.approvedGalleryPaths.forEach((path,index)=>{
  const page=facts.galleries.find(page=>page.path===path),blocks=page.blocks,text=blocks.map(block=>block.text).join(' ');
  assert.equal(page.purchases,expectedCounts[index],path);assert.ok(text.split(/\s+/).length>50,path);
  assert.match(page.h1,/we(?:'|’)ve bought/i,path);assert.doesNotMatch(page.h1,/sell your|sell my|best price/i,path);
  const links=blocks.flatMap(block=>block.links??[]).filter(link=>link.href.startsWith('/'));assert.ok(links.some(link=>link.href==='/get-a-valuation/'),path);
  for(const link of links)assert.ok(sourcePaths.includes(link.href),path+' '+link.href);
 });
});

test('future clean valuation metadata is eligible while every query variant remains noindex without exposing its values',()=>{
 const code=`const mm=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=mm.default??mm;const sm=await import('./src/app/sitemap.ts');const sitemap=sm.default.default??sm.default;
 const marker='SYNTHETIC_PRIVATE_QUERY_601';const query={token:marker,receipt:marker,page:'2',utm_source:marker};
 const clean=seo.designMetadata('/get-a-valuation/'),variant=seo.designMetadata('/get-a-valuation/',2,query),emptyValue=seo.designMetadata('/get-a-valuation/',1,{token:''});
 console.log(JSON.stringify({clean,variant,emptyValue,query,sitemap:sitemap().map(row=>row.url),marker}));`;
 const run=extra=>JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(root),encoding:'utf8',env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://www.bikebuyeruk.co.uk',BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'production',...extra}}));
 const future=run({});assert.equal(future.clean.robots.index,true);assert.equal(future.variant.robots.index,false);assert.equal(future.emptyValue.robots.index,false);assert.equal(future.variant.robots.follow,true);
 for(const metadata of [future.clean,future.variant,future.emptyValue]){assert.equal(metadata.alternates.canonical,'https://www.bikebuyeruk.co.uk/get-a-valuation/');assert.equal(metadata.openGraph.url,metadata.alternates.canonical);assert.equal(metadata.title.absolute,future.clean.title.absolute);assert.ok(!JSON.stringify(metadata).includes(future.marker));}
 assert.equal(future.query.token,future.marker);assert.equal(future.sitemap.length,319);assert.ok(future.sitemap.includes(future.clean.alternates.canonical));assert.ok(future.sitemap.every(url=>!url.includes('?')));
 for(const extra of [{BBUK_PUBLIC_ORIGIN:'https://bikebuyer-uk-production.vercel.app'},{BBUK_PUBLIC_INDEXABLE:'false'},{VERCEL_ENV:'preview'}]){const review=run(extra);assert.equal(review.clean.robots.index,false);assert.equal(review.variant.robots.index,false);assert.equal(review.sitemap.length,0);}
});
