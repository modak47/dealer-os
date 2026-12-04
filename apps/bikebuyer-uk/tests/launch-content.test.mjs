import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);require('tsx/cjs');
const {applyLegalPageContent}=require('../src/content/bike-buyer-legal.ts');
const {applyAuditContentCorrections}=require('../src/content/bike-buyer-content-corrections.ts');
const {applyPhaseOneSeoCorrections}=require('../src/content/bike-buyer-phase-one-seo.ts');
const {applyPhaseTwoContentCorrections}=require('../src/content/bike-buyer-phase-two-content.ts');
const {applyLaunchContentCorrections,AUTO_TRADER_ARTICLE_PATH:articlePath,AUTO_TRADER_ARTICLE_TITLE:title,AUTO_TRADER_ARTICLE_H1:h1,AUTO_TRADER_ARTICLE_DESCRIPTION:description,AUTO_TRADER_ARTICLE_BLOCKS:approvedBlocks,LAUNCH_GALLERY_DESCRIPTIONS:galleryDescriptions}=require('../src/content/bike-buyer-launch-content.ts');
const {preservedArticleBlocks}=require('../src/content/bike-buyer-preservation.ts');
const {articleLinkMatches}=require('../src/content/bike-buyer-article-links.ts');
const {sourceArchivePurchases,sourceRelations}=require('../src/content/bike-buyer-source-archive.ts');
const {previewModuleIssues}=require('../src/content/cms-page-renderer.ts');
const rawFile=new URL('../data/bike-buyer/staged-pages.json',import.meta.url),rawText=fs.readFileSync(rawFile,'utf8'),raw=JSON.parse(rawText);
const before=applyPhaseTwoContentCorrections(applyPhaseOneSeoCorrections(applyAuditContentCorrections(raw.map(applyLegalPageContent))));
const beforeText=JSON.stringify(before),after=applyLaunchContentCorrections(before),get=(pages,path)=>{const page=pages.find(page=>page.path===path);assert.ok(page,path);return page;};
const scooterHub='/sell-your-scooter/',scooterGuide='/sell-my-scooter-for-cash-today-quick-easy-service/';

test('approved launch copy changes exactly nine existing pages and preserves every source purchase, URL and gallery membership',()=>{
 assert.equal(after.length,617);assert.deepEqual(after.map(page=>page.path),before.map(page=>page.path));
 assert.deepEqual(after.filter(page=>page.type==='purchase'),before.filter(page=>page.type==='purchase'));assert.equal(after.filter(page=>page.type==='purchase').length,199);
 assert.equal(JSON.stringify(before),beforeText);assert.equal(fs.readFileSync(rawFile,'utf8'),rawText);
 assert.deepEqual(after.filter((page,index)=>JSON.stringify(page)!==JSON.stringify(before[index])).map(page=>page.path).sort(),[articlePath,scooterHub,scooterGuide,...galleryDescriptions.map(rule=>rule.path)].sort());
 for(const page of before){
  const current=get(after,page.path);assert.equal(current.seo?.index,page.seo?.index,page.path+' source index flag');
  if(page.sourceArchive)assert.deepEqual(sourceArchivePurchases(current,after).map(p=>p.path),sourceArchivePurchases(page,before).map(p=>p.path),page.path+' purchase membership');
 }
});

test('six accepted galleries receive distinct accurate descriptions without any other content or membership change',()=>{
 assert.equal(galleryDescriptions.length,6);assert.equal(new Set(galleryDescriptions.map(rule=>rule.replacement)).size,6);
 for(const rule of galleryDescriptions){
  const previous=get(before,rule.path),page=get(after,rule.path);
  assert.equal(previous.seo.description,rule.previous);assert.equal(page.seo.description,rule.replacement);
  assert.ok(rule.replacement.length>=130&&rule.replacement.length<=155,rule.path+' natural description length');
  assert.deepEqual({...page,seo:{...page.seo,description:previous.seo.description}},previous,rule.path+' description is the only changed field');
  assert.equal(sourceArchivePurchases(page,after).length,rule.expectedPurchaseCount,rule.path+' recorded purchase count');
 }
 const independentlyEdited=structuredClone(before);get(independentlyEdited,galleryDescriptions[0].path).seo.description='New owner-reviewed description';
 assert.throws(()=>applyLaunchContentCorrections(independentlyEdited),/Review changed accepted gallery description/);
});

test('Auto Trader replacement has approved wording, truthful distinctions, original image and reachable ordinary links',()=>{
 const page=get(after,articlePath),blocks=preservedArticleBlocks(page),text=blocks.map(block=>block.text).join(' ');
 assert.equal(page.h1,'Auto Trader Bike Valuation: How Much Is My Motorbike Worth?');assert.equal(page.h1,h1);assert.equal(page.title,title);assert.equal(page.seo.description,description);
 assert.deepEqual(blocks,approvedBlocks);assert.equal(blocks.filter(block=>block.tag==='h3'&&block.text.endsWith('?')).length,4);
 assert.match(text,/does not provide valuations for bikes/);assert.match(text,/actual private selling price/);assert.match(text,/direct buying offer/);assert.match(text,/independent of Auto Trader/);
 assert.match(text,/mainland England, Scotland and Wales/);assert.match(text,/payment confirmed before loading/);assert.match(text,/Our team reviews the bike’s details personally/);
 assert.doesNotMatch(text,/£\s*\d|inspectors.*commission|inflated initial|guaranteed future value of|we guarantee|instant guaranteed|Surfer|historical wording/i);
 const image=record=>record.modules.find(module=>module.type==='bb-article').fields.image;assert.deepEqual(image(page),image(get(before,articlePath)));
 const paths=new Set(after.map(record=>record.path));
 for(const block of blocks){assert.equal(articleLinkMatches(block).length,block.links.length,block.text);for(const link of block.links){if(link.href.startsWith('/'))assert.ok(paths.has(link.href),link.href);else assert.ok(new URL(link.href).hostname==='help.autotrader.co.uk'||new URL(link.href).hostname==='www.autotrader.co.uk');}}
 assert.deepEqual(page.modules.flatMap(module=>previewModuleIssues([module])),[]);
});

test('scooter commercial hub and guide remain separate with reciprocal ordinary article and source-relation links',()=>{
 for(const [path,destination]of[[scooterHub,scooterGuide],[scooterGuide,scooterHub]]){
  const previous=get(before,path),page=get(after,path),blocks=preservedArticleBlocks(page),old=preservedArticleBlocks(previous);
  for(const key of ['path','type','title','h1','seo'])assert.deepEqual(page[key],previous[key],path+' '+key);
  assert.deepEqual(blocks.slice(0,-1),old);assert.equal(blocks.length,old.length+1);
  assert.ok(articleLinkMatches(blocks.at(-1)).some(link=>link.href===destination));
  assert.equal(sourceRelations(page).filter(link=>link.pageId===destination).length,1);
  assert.deepEqual(sourceRelations(page).slice(0,-1),sourceRelations(previous));
 }
});

test('launch overlay is idempotent and stops independently changed article content from being overwritten',()=>{
 assert.deepEqual(applyLaunchContentCorrections(after),after);
 const changed=structuredClone(before),page=get(changed,articlePath);page.modules.find(module=>module.type==='bb-article').fields.blocks.push({tag:'p',text:'A new owner-reviewed fact.',links:[]});
 assert.throws(()=>applyLaunchContentCorrections(changed),/Review changed Auto Trader article/);
 const changedHeading=structuredClone(before);get(changedHeading,articlePath).h1='Independently revised heading';assert.throws(()=>applyLaunchContentCorrections(changedHeading),/Review changed Auto Trader article/);
});

test('real metadata adapter shares the approved title and description across HTML, Open Graph, Twitter and JSON-LD',()=>{
 const code=[
  "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);",
  "const headerModule=require.resolve('next/headers');require(headerModule);require.cache[headerModule].exports={headers:async()=>new Headers({'x-nonce':'launch-article-test'})};globalThis.React=require('react');",
  "const sourceImport=await import('./src/content/site-snapshot.ts');const source=sourceImport.default??sourceImport;",
  "const seoImport=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=seoImport.default??seoImport;",
  `const path=${JSON.stringify('/get-the-best-autotrader-bike-valuation-online-today/')},page=source.sourcePage(path),metadata=seo.designMetadata(path),element=await seo.PreviewSeo({path,title:page.title,page});const galleries=${JSON.stringify(galleryDescriptions.map(rule=>rule.path))}.map(path=>({path,metadata:seo.designMetadata(path)}));console.log(JSON.stringify({metadata,graph:JSON.parse(element.props.dangerouslySetInnerHTML.__html)['@graph'],galleries}));`,
 ].join('\n');
 const result=JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://bikebuyer-uk-production.vercel.app',BBUK_PUBLIC_INDEXABLE:'false'}}));
 assert.equal(result.metadata.title.absolute,title);assert.equal(result.metadata.openGraph.title,title);assert.equal(result.metadata.twitter.title,title);assert.equal(result.graph.find(node=>node['@type']==='WebPage').name,title);
 for(const actual of [result.metadata.description,result.metadata.openGraph.description,result.metadata.twitter.description])assert.equal(actual,description);
 assert.equal(result.metadata.alternates.canonical,'https://www.bikebuyeruk.co.uk'+articlePath);assert.equal(result.metadata.robots.index,false);assert.equal(result.metadata.robots.follow,true);
 for(const gallery of result.galleries){const rule=galleryDescriptions.find(rule=>rule.path===gallery.path);for(const actual of [gallery.metadata.description,gallery.metadata.openGraph.description,gallery.metadata.twitter.description])assert.equal(actual,rule.replacement);assert.equal(gallery.metadata.robots.index,false);}
});
