import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);require('tsx/cjs');
const {applyLegalPageContent}=require('../src/content/bike-buyer-legal.ts');
const {applyAuditContentCorrections}=require('../src/content/bike-buyer-content-corrections.ts');
const {applyPhaseOneSeoCorrections}=require('../src/content/bike-buyer-phase-one-seo.ts');
const {applyPhaseTwoContentCorrections,PHASE_TWO_BODY_CORRECTIONS,PHASE_TWO_FIELD_CORRECTIONS,PHASE_TWO_PILOT_INTRODUCTIONS}=require('../src/content/bike-buyer-phase-two-content.ts');
const {preservedArticleBlocks}=require('../src/content/bike-buyer-preservation.ts');
const {sourceArchivePurchases,sourceRelations}=require('../src/content/bike-buyer-source-archive.ts');
const {articleLinkMatches}=require('../src/content/bike-buyer-article-links.ts');
const sourceFile=new URL('../data/bike-buyer/staged-pages.json',import.meta.url);
const originalBytes=fs.readFileSync(sourceFile,'utf8'),raw=JSON.parse(originalBytes);
const before=applyPhaseOneSeoCorrections(applyAuditContentCorrections(raw.map(applyLegalPageContent)));
const beforeBytes=JSON.stringify(before),after=applyPhaseTwoContentCorrections(before);
const find=(pages,path)=>{const p=pages.find(page=>page.path===path);assert.ok(p,path);return p;};
const blocks=(pages,path)=>preservedArticleBlocks(find(pages,path));
const text=(pages,path)=>blocks(pages,path).map(block=>block.text).join(' ');
const purchases=pages=>pages.filter(page=>page.type==='purchase');
const model=page=>page.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)?.[1];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function capacityRepeats(pages){return purchases(pages).flatMap(page=>{const name=model(page),numbers=[...new Set([...(name??'').matchAll(/\d{2,4}/g)].map(match=>match[0]))];return preservedArticleBlocks(page).flatMap(block=>numbers.some(n=>new RegExp(esc(name)+'\\s+'+n+'\\b','i').test(block.text))?[{path:page.path,text:block.text}]:[]);});}

test('approved factual overlays retain every source URL and purchase image association without mutating source data',()=>{
 assert.equal(after.length,617);assert.deepEqual(after.map(p=>p.path),before.map(p=>p.path));assert.equal(purchases(after).length,199);
 assert.equal(JSON.stringify(before),beforeBytes);assert.equal(fs.readFileSync(sourceFile,'utf8'),originalBytes);
 for(const previous of purchases(before)){
  const current=find(after,previous.path),image=page=>page.modules.find(module=>module.type==='bb-article').fields.image;
  for(const key of ['src','width','height'])assert.equal(image(current)[key],image(previous)[key],previous.path+' '+key);
  assert.equal(model(current),model(previous),previous.path);
  const mileages=page=>preservedArticleBlocks(page).flatMap(block=>[...block.text.matchAll(/\b\d[\d,]*(?:\.\d+)?\s*(?:miles|mile|km|kilometres|kilometers)\b/gi)].map(match=>match[0]));
  assert.deepEqual(mileages(current),mileages(previous),previous.path);
 }
});

test('neutral past wording corrects all184 undated purchase records and exact embedded capacity repetitions',()=>{
 assert.equal(purchases(before).filter(page=>/\brecent(?:ly)?\b/i.test(text(before,page.path))).length,184);
 assert.equal(purchases(after).filter(page=>/\brecent(?:ly)?\b/i.test(text(after,page.path))).length,0);
 const old=capacityRepeats(before);assert.equal(old.length,72);assert.equal(new Set(old.map(row=>row.path)).size,68);assert.deepEqual(capacityRepeats(after),[]);
 for(const page of purchases(after))assert.doesNotMatch(page.seo?.description??'',/\brecent(?:ly)?\b/i,page.path);
 assert.match(text(after,'/bike/bmw-g310r-motorcycle-purchased-in-sittingbourne-kent/'),/BMW G 310 R/);
});

test('three reviewed classification corrections keep slugs and reconcile purchase and category directions',()=>{
 for(const path of ['/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/','/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/']){
  const p=find(after,path);assert.match(p.h1,/ scooter purchased in /);assert.match(p.title,/ scooter purchased in /);
  assert.doesNotMatch(text(after,path),/scooter(?:s)? and scooter(?:s)?/i);
 }
 const xsr='/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/',purchase=find(after,xsr);
 assert.ok(sourceRelations(purchase).some(r=>r.pageId==='/bike-category/modern-classic/'&&r.relationship==='source-archive-membership'));
 assert.ok(!sourceRelations(purchase).some(r=>r.pageId==='/bike-category/scooter/'));
 assert.ok(sourceArchivePurchases(find(after,'/bike-category/modern-classic/'),after).some(p=>p.path===xsr));
 assert.ok(!sourceArchivePurchases(find(after,'/bike-category/scooter/'),after).some(p=>p.path===xsr));
 assert.equal(sourceArchivePurchases(find(after,'/bike-category/modern-classic/'),after).length,11);
 assert.equal(sourceArchivePurchases(find(after,'/bike-category/scooter/'),after).length,9);
});

test('Kent, East Sussex and Pagham receive only the verified geographical repairs',()=>{
 assert.doesNotMatch(text(after,'/sell-my-bike-in-kent/'),/Worthing area collection|operate all over Sussex/);
 assert.match(text(after,'/sell-my-bike-in-kent/'),/collect across Kent/);
 assert.doesNotMatch(text(after,'/sell-my-bike-in-east-sussex/'),/Worthing area collection|EAST LONDON AREA/);
 assert.match(text(after,'/sell-my-bike-in-east-sussex/'),/EAST SUSSEX AREA COLLECTION/);
 assert.ok(sourceRelations(find(after,'/bike-place/pagham/')).some(r=>r.relationship==='geography-parent'&&r.pageId==='/sell-my-bike-in-west-sussex/'));
 assert.match(find(after,'/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/').h1,/Pagham, West Sussex/);
});

test('DVLA answers describe sale/keeper notification and do not promise an always-online process or legal ownership transfer',()=>{
 const dvla=text(after,'/faqs/dvla-and-paperwork/');
 assert.match(dvla,/not proof of ownership/);assert.match(dvla,/without (?:the )?(?:logbook|it).*?(?:post|postal)/i);
 assert.doesNotMatch(dvla,/No posting forms|No paperwork needs to be posted|Ownership change is processed instantly|legal responsibility.*passes to us/);
 assert.match(dvla,/V778.*new V5C/);assert.match(dvla,/sale records/);
 for(const p of after.filter(p=>p.type!=='legal'))assert.doesNotMatch(text(after,p.path),/\bDVLA ownership transfer\b/i,p.path);
 assert.match(text(after,'/faqs/after-the-sale/'),/sale notification updates the vehicle record/);
});

test('Auto Trader receives narrow claim corrections while retaining its title, H1 and article structure',()=>{
 const path='/get-the-best-autotrader-bike-valuation-online-today/';
 for(const key of ['path','title','h1'])assert.equal(find(after,path)[key],find(before,path)[key]);
 assert.equal(blocks(after,path).length,blocks(before,path).length);
 assert.doesNotMatch(text(after,path),/inspectors.*commission|inflated initial valuations|£6,000|£5,000/);
 assert.match(text(after,path),/Online asking prices and estimated valuations/);
 assert.match(text(after,path),/Selling Your Motorcycle With Bike Buyer UK/);
 assert.ok(blocks(after,path).some(block=>block.links.some(link=>link.href.includes('/get-a-valuation/'))));
});

test('six distinct gallery introductions retain all verified purchase memberships and ordinary links',()=>{
 assert.equal(PHASE_TWO_PILOT_INTRODUCTIONS.length,6);
 for(const rule of PHASE_TWO_PILOT_INTRODUCTIONS){
  const p=find(after,rule.path);assert.match(p.h1,/we've bought/);
  assert.deepEqual(sourceArchivePurchases(p,after).map(p=>p.path).sort(),[...rule.expectedPurchases].sort());
  assert.deepEqual(blocks(after,rule.path),rule.replacement);
  assert.ok(blocks(after,rule.path).some(block=>block.links.some(link=>link.href==='/get-a-valuation/')));
  for(const block of blocks(after,rule.path))for(const link of block.links)assert.ok(find(after,link.href));
 }
 assert.equal(sourceArchivePurchases(find(after,'/bike-model/honda/'),after).length,60);
 assert.equal(sourceArchivePurchases(find(after,'/bike-model/yamaha/'),after).length,40);
 assert.equal(sourceArchivePurchases(find(after,'/bike-model/sinnis/'),after).length,8);
});

test('public valuation explanations do not alter form identity, private configuration or indexing eligibility',()=>{
 const path='/get-a-valuation/',current=find(after,path),previous=find(before,path);
 for(const key of ['path','type','title','h1','seo'])assert.deepEqual(current[key],previous[key]);
 assert.match(text(after,path),/make, model, year, mileage, condition and history/);
 assert.match(text(after,path),/mainland England, Scotland and Wales/);
 assert.match(text(after,path),/before the motorcycle is loaded/);
 assert.doesNotMatch(text(after,path),/x-draft-token|x-submission-token|api\/bike-buyer/);
});

test('bounded overlays are idempotent and stop independent factual or purchase-membership drift',()=>{
 assert.deepEqual(applyPhaseTwoContentCorrections(after),after);
 const changed=structuredClone(before),rule=PHASE_TWO_BODY_CORRECTIONS.find(r=>r.path.includes('/bike/'));
 const page=find(changed,rule.path),article=page.modules.find(m=>m.type==='bb-article'),original=article.fields.blocks.find(block=>block.text===rule.previous)||article.fields.blocks.find(block=>article.fields.corrections?.some(edit=>edit.original===block.text&&edit.replacement===rule.previous));
 assert.ok(original);original.text+=' Independently verified new fact.';
 assert.throws(()=>applyPhaseTwoContentCorrections(changed),/Review changed Phase 2 article/);
 const intro=structuredClone(before),pilot=PHASE_TWO_PILOT_INTRODUCTIONS[0];find(intro,pilot.path).modules.find(m=>m.type==='bb-article').fields.blocks.push({tag:'p',text:'Newly reviewed material must not be overwritten.',links:[]});
 assert.throws(()=>applyPhaseTwoContentCorrections(intro),/Review changed Phase 2 introduction/);
 assert.throws(()=>applyPhaseTwoContentCorrections(before.filter(p=>p.path!==pilot.expectedPurchases[0])),/Review changed Phase 2 pilot purchases/);
});

test('existing matched article destinations survive factual editing apart from the reviewed BMW scooter correction',()=>{
 for(const page of before){
  if(PHASE_TWO_PILOT_INTRODUCTIONS.some(rule=>rule.path===page.path)||page.path==='/get-a-valuation/')continue;
  const matched=pages=>blocks(pages,page.path).flatMap(block=>articleLinkMatches(block).map(link=>link.href));
  const old=matched(before).map(href=>page.path==='/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/'?href.replace('/sell-your-bmw-motorcycle/','/sell-your-bmw-scooter/'):href);
  const updated=matched(after);for(const href of old)assert.ok(updated.includes(href),page.path+' '+href);
 }
 assert.ok(PHASE_TWO_FIELD_CORRECTIONS.length>0);
});
