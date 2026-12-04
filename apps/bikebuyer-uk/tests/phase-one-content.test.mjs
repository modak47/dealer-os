import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {register} from 'tsx/cjs/api';
const require=createRequire(import.meta.url),unregister=register();
const {applyLegalPageContent}=require('../src/content/bike-buyer-legal.ts');
const {applyAuditContentCorrections}=require('../src/content/bike-buyer-content-corrections.ts');
const {applyPhaseOneSeoCorrections,PHASE_ONE_METADATA_CORRECTIONS,PHASE_ONE_TITLE_CORRECTIONS,PHASE_ONE_HEADING_CORRECTIONS,PHASE_ONE_EMPTY_HEADINGS,PHASE_ONE_REDUNDANT_SECTIONS}=require('../src/content/bike-buyer-phase-one-seo.ts');
const {preservedArticleBlocks}=require('../src/content/bike-buyer-preservation.ts');
const {articleLinkMatches}=require('../src/content/bike-buyer-article-links.ts');
const {previewModuleIssues}=require('../src/content/cms-page-renderer.ts');
const {stagedPages}=require('../src/content/bike-buyer-staging.ts');
unregister();

const sourceText=fs.readFileSync(new URL('../data/bike-buyer/staged-pages.json',import.meta.url),'utf8');
const raw=JSON.parse(sourceText),before=applyAuditContentCorrections(raw.map(applyLegalPageContent));
const after=applyPhaseOneSeoCorrections(before),page=(path,pages=after)=>pages.find(page=>page.path===path);
const article=p=>p.modules.find(module=>module.type==='bb-article');
const text=p=>preservedArticleBlocks(p).map(block=>block.text).join('\n');
const timedOrWide=value=>/\bsame[ -]day\b|\b(?:free UK|UK[ -]wide|nationwide|across the UK|anywhere in the UK)\b/i.test(value??'');

test('phase one leaves the frozen617 source records, purchase identities, assets and relationships intact',()=>{
 const input=structuredClone(before);applyPhaseOneSeoCorrections(input);assert.deepEqual(input,before);
 assert.equal(createHash('sha256').update(sourceText.replaceAll('\r\n','\n')).digest('hex'),'3b16070aaed2ebc0be4476fd70a97d504821c5c9a152d0fde3c8a75c2d1fc1f3');
 assert.equal(after.length,617);assert.deepEqual(after.map(p=>p.path),before.map(p=>p.path));
 assert.equal(after.filter(p=>p.type==='purchase').length,199);
 for(const [index,result]of after.entries()){
  const original=before[index];assert.equal(result.h1,original.h1);assert.equal(result.type,original.type);assert.equal(result.sourceArchive,original.sourceArchive);
  assert.equal(result.modules.length,original.modules.length);
  for(const [i,module]of result.modules.entries()){
   const old=original.modules[i];
   if(module.type!=='bb-article'){assert.deepEqual(module,old,result.path);continue;}
   for(const key of ['image','sourceUrl','sourceHash','reviewFlags','heading','intro'])assert.deepEqual(module.fields[key],old.fields[key],result.path+' '+key);
   if(result.type==='purchase')assert.strictEqual(module.fields.blocks,old.fields.blocks,'purchase source blocks remain untouched');
  }
 }
});

test('all27 manufacturer descriptions describe personal review, mainland scope and payment before loading',()=>{
 const makes=after.filter(p=>p.type==='manufacturer');assert.equal(makes.length,27);
 for(const p of makes){
  const [,make,kind]=p.h1.match(/^Sell Your (.+) (Motorcycle|Scooter)$/i);
  assert.ok(p.seo.description.includes(make+' '+kind.toLowerCase()),p.path);
  assert.match(p.seo.description,/personal offer/);assert.match(p.seo.description,/mainland England, Scotland and Wales/);
  assert.match(p.seo.description,/by arrangement/);assert.match(p.seo.description,/bank transfer before loading/);
  assert.equal(timedOrWide(p.seo.description),false,p.path);
 }
 // The actual homepage uses homepage-draft.json, rather than the dormant raw
 // staged-home description; its approved metadata already states mainland scope.
 assert.equal(before.filter(p=>p.path!=='/'&&timedOrWide(p.seo?.description)).length,49);
 assert.equal(after.filter(p=>p.path!=='/'&&timedOrWide(p.seo?.description)).length,0);
});

test('the15 historical purchase descriptions retain their transaction wording, model and place without inventing timing',()=>{
 const historic=before.filter(p=>p.type==='purchase'&&timedOrWide(p.seo?.description));assert.equal(historic.length,15);
 assert.equal(historic.filter(p=>/same-day/.test(p.seo.description)).length,6);
 assert.equal(historic.filter(p=>/nationwide/.test(p.seo.description)).length,9);
 for(const p of historic){
  const expected=p.seo.description.replace('secure same-day payment','secure payment').replace('free nationwide collection','free mainland collection');
  assert.equal(page(p.path).seo.description,expected,p.path);assert.equal(page(p.path).h1,p.h1);
 }
 for(const p of before.filter(p=>p.type==='purchase'&&!historic.some(h=>h.path===p.path)))assert.deepEqual(page(p.path).seo,p.seo,p.path);
});

test('contact, urgent-sale and collection summaries align with the service; incomplete summaries and instant title are corrected',()=>{
 for(const path of ['/about-us/contact-us/','/faqs/payment-and-collection/','/faqs/same-day-sales/','/sell-your-motorcycle/','/sell-your-scooter/','/sell-your-piaggio-mp3/']){
  const description=page(path).seo.description;assert.equal(timedOrWide(description),false,path);assert.match(description,/before loading/);
 }
 assert.match(page('/about-us/areas-we-serve/').seo.description,/Based near Brighton.*mainland England, Scotland and Wales/);
 const valuation=page('/motorbike-valuation/');assert.match(valuation.seo.description,/personal offer/);assert.doesNotMatch(valuation.seo.description,/selling pro$/);
 assert.match(page('/terms-and-conditions/').seo.description,/Read the terms/);assert.notEqual(page('/terms-and-conditions/').seo.description,'Assumptions we have made:');
 const instant=page('/instant-free-motorbike-valuation-value-my-motorbike-free/');assert.equal(instant.title,'Free motorbike valuation | Bike Buyer UK');assert.doesNotMatch(instant.title,/instant/i);
 assert.equal(instant.h1,page(instant.path,before).h1);assert.deepEqual(instant.modules,page(instant.path,before).modules);
 assert.equal(page('/privacy-policy/').title,'Privacy policy | Bike Buyer UK');assert.equal(page('/about-us/company-information/').title,'Company information | Bike Buyer UK');
 assert.equal(PHASE_ONE_METADATA_CORRECTIONS.length,51);assert.equal(PHASE_ONE_TITLE_CORRECTIONS.length,1);
});

test('three copied headings name their actual page area and no other location wording is rewritten',()=>{
 assert.equal(PHASE_ONE_HEADING_CORRECTIONS.length,3);
 for(const [path,heading]of [['/sell-my-bike-in-horsham/','We Buy Any Bike Horsham'],['/sell-my-bike-in-hampshire/','We Buy Any Bike Hampshire'],['/sell-my-bike-in-oxfordshire/','We Buy Any Bike Oxfordshire']]){
  assert.equal(preservedArticleBlocks(page(path))[0].text,heading);assert.notEqual(preservedArticleBlocks(page(path,before))[0].text,heading);
 }
});

test('only exact duplicated model suffixes change across103 purchases and111 blocks; mileage and existing case copy remain',()=>{
 let pages=0,blocks=0;
 for(const p of before.filter(p=>p.type==='purchase')){
  const old=preservedArticleBlocks(p),current=preservedArticleBlocks(page(p.path));assert.equal(current.length,old.length,p.path);
  const model=p.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)[1],cc=model.match(/\b(\d{2,4})$/)?.[1];let changed=false;
  for(let i=0;i<old.length;i++){
   const expected=cc?old[i].text.split(model+' '+cc).join(model):old[i].text;
   assert.equal(current[i].text,expected,p.path);assert.equal(current[i].tag,old[i].tag);assert.deepEqual(current[i].links,old[i].links);
   if(current[i].text!==old[i].text){blocks++;changed=true;}
  }
  if(changed)pages++;
  assert.deepEqual(text(page(p.path)).match(/\b[\d,]+\s*miles\b/gi),text(p).match(/\b[\d,]+\s*miles\b/gi),p.path);
  assert.doesNotMatch(text(page(p.path)),/\b(\d{2,4}) \1\b/,p.path);
 }
 assert.equal(pages,103);assert.equal(blocks,111);
});

test('numeric cleanup does not collapse unrelated mileages, year-like suffixes or a different recorded model',()=>{
 const fixture=(model,body)=>({path:'/fixture/',title:'Fixture',h1:model+' motorcycle purchased in Example, County',type:'purchase',modules:[{id:'article',type:'bb-article',visible:true,fields:{blocks:[{tag:'p',text:body,links:[]}]}}]});
 for(const [model,body]of [['Honda CB 125','The bike covered 125 125 miles.'],['Honda CB125F','Honda CB 125 125 is a different label.'],['Example 2020','Example 2020 2020; registration year information.']])assert.equal(text(applyPhaseOneSeoCorrections([fixture(model,body)])[0]),body);
 assert.equal(text(applyPhaseOneSeoCorrections([fixture('Honda CB 125','Honda CB 125 125 had covered 1,250 miles.')])[0]),'Honda CB 125 had covered 1,250 miles.');
});

test('29 detached headings and40 exact redundant H3+p sections disappear; all other body content and links remain',()=>{
 let removed=0,redundantParagraphs=0;assert.equal(PHASE_ONE_EMPTY_HEADINGS.length,29);assert.equal(new Set(PHASE_ONE_EMPTY_HEADINGS.map(rule=>rule.path)).size,28);
 assert.equal(PHASE_ONE_REDUNDANT_SECTIONS.length,40);assert.equal(new Set(PHASE_ONE_REDUNDANT_SECTIONS.map(rule=>rule.path)).size,20);
 for(const p of before.filter(p=>p.type!=='purchase')){
  const old=preservedArticleBlocks(p),current=preservedArticleBlocks(page(p.path));
  const rules=PHASE_ONE_EMPTY_HEADINGS.filter(rule=>rule.path===p.path),headings=PHASE_ONE_HEADING_CORRECTIONS.filter(rule=>rule.path===p.path);
  const duplicates=PHASE_ONE_REDUNDANT_SECTIONS.filter(rule=>rule.path===p.path),duplicateIndexes=new Set();
  for(const rule of duplicates){
   const at=old.findIndex(block=>block.tag==='h3'&&block.text===rule.heading);assert.ok(at>=0,p.path);
   assert.equal(old[at+1].tag,'p');assert.equal(old[at+1].text,rule.paragraph);
   assert.ok(old.slice(0,at).some(block=>block.tag==='p'&&block.text===rule.paragraph));
   duplicateIndexes.add(at);duplicateIndexes.add(at+1);redundantParagraphs++;
  }
  const expected=old.filter((block,index)=>!duplicateIndexes.has(index)&&!rules.some(rule=>rule.text===block.text&&/^h[2-4]$/.test(block.tag))).map(block=>({...block,text:headings.find(rule=>rule.previous===block.text)?.replacement??block.text}));
  removed+=old.length-current.length;assert.deepEqual(current,expected,p.path);
 }
 assert.equal(removed,109);assert.equal(redundantParagraphs,40);
 for(const p of before){
  const matched=pages=>preservedArticleBlocks(page(p.path,pages)).flatMap(block=>articleLinkMatches(block).map(link=>({href:link.href,text:link.text})));
  assert.deepEqual(matched(after),matched(before),p.path);
 }
});

test('redundant-section guards reject new body content, links and loss of the earlier retained copy',()=>{
 const rule=PHASE_ONE_REDUNDANT_SECTIONS.find(rule=>rule.path==='/sell-my-bike-in-horsham/'&&rule.heading==='NO OBLIGATION VALUATION');
 const fixture=()=>structuredClone(page(rule.path,before));
 const extra=fixture(),extraArticle=article(extra),at=preservedArticleBlocks(extra).findIndex(block=>block.text===rule.heading);
 extraArticle.fields.blocks.splice(at+2,0,{tag:'p',text:'A newly verified unique detail must remain available.',links:[]});
 assert.throws(()=>applyPhaseOneSeoCorrections([extra]),/changed phase-one duplicate section/);
 const linked=fixture(),linkedArticle=article(linked),linkedAt=preservedArticleBlocks(linked).findIndex(block=>block.text===rule.heading);
 linkedArticle.fields.blocks[linkedAt+1].links.push({href:'/faqs/',text:'personal offer'});
 assert.throws(()=>applyPhaseOneSeoCorrections([linked]),/changed phase-one duplicate section/);
 const missing=fixture(),missingArticle=article(missing),earlier=preservedArticleBlocks(missing).findIndex(block=>block.tag==='p'&&block.text===rule.paragraph);
 // Change only this fixture occurrence, not a text-keyed correction that could
 // update both copies and exercise a different guard.
 missingArticle.fields.blocks[earlier].text='An independently updated opening paragraph must not be lost.';
 assert.throws(()=>applyPhaseOneSeoCorrections([missing]),/missing earlier phase-one paragraph/);
});

test('the Bexhill article keeps its independently useful payment FAQ answer and all surrounding questions',()=>{
 const path='/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/';
 assert.deepEqual(preservedArticleBlocks(page(path)),preservedArticleBlocks(page(path,before)));
 const answer='Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.';
 assert.equal(preservedArticleBlocks(page(path)).filter(block=>block.tag==='p'&&block.text===answer).length,2);
 assert.ok(preservedArticleBlocks(page(path)).some(block=>block.text==='How fast will I receive payment for my bike?'));
});

test('reviewed empty-section removal fails if body content appears and leaves genuine nested FAQ outlines alone',()=>{
 const rule=PHASE_ONE_EMPTY_HEADINGS.find(rule=>rule.path==='/sell-your-bmw-motorcycle/');
 const changed=structuredClone(page(rule.path,before)),section=article(changed),at=section.fields.blocks.findIndex(block=>block.text===rule.text);
 assert.ok(at>=0);section.fields.blocks.splice(at+1,0,{tag:'h4',text:'New verified detail',links:[]},{tag:'p',text:'A real answer now populates this section.',links:[]});
 assert.throws(()=>applyPhaseOneSeoCorrections([changed]),/newly populated phase-one section/);
 const faq={path:'/fixture-faq/',title:'Fixture',h1:'Questions',type:'faq',modules:[{id:'article',type:'bb-article',visible:true,fields:{blocks:[{tag:'h2',text:'Questions',links:[]},{tag:'h3',text:'How does it work?',links:[]},{tag:'p',text:'A genuine answer.',links:[]}]}}]};
 assert.deepEqual(applyPhaseOneSeoCorrections([faq])[0],faq);
});

test('metadata source drift fails for review; corrected overlays are idempotent and wired into staging',()=>{
 const altered=structuredClone(page('/sell-your-honda-motorcycle/',before));altered.seo.description='Independently reviewed new copy.';
 assert.throws(()=>applyPhaseOneSeoCorrections([altered]),/phase-one SEO source drift/);
 assert.deepEqual(applyPhaseOneSeoCorrections(after),after);
 for(const rule of PHASE_ONE_METADATA_CORRECTIONS)assert.equal(page(rule.path,stagedPages).seo.description,rule.replacement);
 for(const p of after)assert.deepEqual(previewModuleIssues(p.modules).filter(issue=>issue.includes('source-matched editorial corrections')),[],p.path);
});
