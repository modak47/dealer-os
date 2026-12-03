import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {applyAuditContentCorrections,AUDIT_BODY_CORRECTIONS,AUDIT_SEO_CORRECTIONS} from '../src/content/bike-buyer-content-corrections.ts';
import {preservedArticleBlocks} from '../src/content/bike-buyer-preservation.ts';
import {previewModuleIssues} from '../src/content/cms-page-renderer.ts';

const raw=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/staged-pages.json',import.meta.url),'utf8'));
const corrected=applyAuditContentCorrections(raw);
const page=(path,pages=corrected)=>pages.find(page=>page.path===path);
const text=(path,pages=corrected)=>preservedArticleBlocks(page(path,pages)).map(block=>block.text).join('\n');
const articleText=path=>page(path).modules.filter(module=>module.type==='bb-article').flatMap(module=>module.fields.blocks.map(block=>module.fields.corrections?.find(edit=>edit.original===block.text)?.replacement??block.text)).join('\n');
const buck='/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/';
const bex='/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/';
const we='/we-buy-bikes-fast-cash-offers-easy-selling/';

test('all source pages, routes, raw article blocks and assets remain preserved without input mutation',()=>{
  const before=structuredClone(raw),output=applyAuditContentCorrections(raw);
  assert.deepEqual(raw,before);assert.equal(output.length,617);
  assert.deepEqual(output.map(page=>page.path),raw.map(page=>page.path));
  for(const [index,result] of output.entries()){
    const source=raw[index];
    assert.equal(result.title,source.title);assert.equal(result.h1,source.h1);
    assert.equal(result.modules.length,source.modules.length);
    for(const [moduleIndex,module]of result.modules.entries()){
      const old=source.modules[moduleIndex];
      assert.deepEqual(module.fields.blocks,old.fields.blocks);assert.deepEqual(module.fields.image,old.fields.image);
      if(module.type!=='bb-article')assert.deepEqual(module,old);
    }
  }
});

test('known offer/payment and dangerous inherited business claims are replaced with the actual service',()=>{
  for(const path of [buck,bex,we]){
    assert.doesNotMatch(text(path),/instant online valuation|immediate valuation|instant offers for scrap|immediate cash payment|within (?:about )?20 minutes|purchasing stolen bikes/i,path);
    assert.match(text(path),/personal offer/i);assert.match(text(path),/bank transfer/i);assert.match(text(path),/before.*load/i);
  }
  assert.doesNotMatch(text(buck),/Located in the Chiltern Hills/);assert.match(text(buck),/based near Brighton/i);
  assert.doesNotMatch(text(bex),/recycle over 95%|Certificate of Destruction|Fastest Response Guaranteed/);
  assert.doesNotMatch(text(we),/satisfaction guaranteed|fair price guarantee/i);
  for(const path of ['/sell-my-bike-eastbourne/','/top-places-to-sell-my-motorbike-surrey-quick-and-easy-deals/'])assert.doesNotMatch(text(path),/receive an immediate|giving you an immediate|valuation almost immediately/);
  assert.doesNotMatch(text('/top-places-to-sell-my-motorbike-in-hampshire-get-the-best-deal-now/'),/Bike Buyer UK offers both methods|For those who prefer cash/);
});

test('all known duration, age restriction, coverage and perfect-rating contradictions are removed from effective copy',()=>{
  const all=corrected.flatMap(page=>[page.seo?.description??'',...preservedArticleBlocks(page).map(block=>block.text)]).join('\n');
  assert.doesNotMatch(all,/over (?:20|22|30) years (?:of )?(?:experience|collective experience)|since 2005|over two decades of hands-on/i);
  assert.doesNotMatch(all,/backed by over 20 years|prioritizing those less than a decade|preferably not older than a decade|particularly interested in top-quality motorcycles less than a decade|primarily purchase motorcycles less than a decade/i);
  assert.doesNotMatch(all,/Our UK-wide transport network|Free UK-wide motorcycle|Serving The Whole UK|pickup anywhere in the UK|We collect your bike from anywhere in the UK/);
  assert.doesNotMatch(all,/Bike Buyer UK boasts an impressive 5 out of 5|We proudly hold a 5 out of 5|Rated 5 out of 5 on Google|perfect 5 out of 5 rating on Google/);
  assert.doesNotMatch(all,/4\.6(?:-star| out of 5| rating)/);
  assert.match(text('/about-us/'),/mainland England, Scotland and Wales/);
  assert.match(text('/faqs/nationwide-motorcycle-scooter-collection/'),/mainland England, Scotland and Wales/);
  assert.match(text('/top-places-to-sell-my-motorbike-in-the-isle-of-wight-a-complete-guide/'),/do not collect from the Isle of Wight/);
});

test('unrelated competitor facts, private-sale examples and prior reviewed corrections are retained',()=>{
  const competitor='/read-this-before-selling-we-want-your-motorbike-review/';
  assert.deepEqual(preservedArticleBlocks(page(competitor)).filter(block=>/We Want Your Motorbike/.test(block.text)),preservedArticleBlocks(page(competitor,raw)).filter(block=>/We Want Your Motorbike/.test(block.text)));
  assert.match(text(competitor),/The instant valuation and professional handling/);assert.match(text(competitor),/4.5 average rating from over 3,300 reviews/);
  const privateSale='/sell-your-scooter-online-best-tips-for-selling-scooters-quickly/';
  assert.equal(text(privateSale),text(privateSale,raw));assert.match(text(privateSale),/cash payments collected at the time of item pickup/);
  assert.match(text(bex),/contact us at 07984 763470/);assert.doesNotMatch(text(bex),/07597 137 498/);
  const changed=new Set([...AUDIT_BODY_CORRECTIONS,...AUDIT_SEO_CORRECTIONS].map(rule=>rule.path));
  for(const original of raw)if(!changed.has(original.path))assert.equal(page(original.path),original,original.path);
});

test('source-matched corrections remain valid and idempotent; unexpected editorial drift fails for review',()=>{
  assert.deepEqual(applyAuditContentCorrections(corrected),corrected);
  for(const p of corrected){const issue=previewModuleIssues(p.modules).filter(issue=>issue.includes('source-matched editorial corrections'));assert.deepEqual(issue,[],p.path);}
  const changed=structuredClone(page(buck,raw));changed.modules.find(module=>module.type==='bb-article').fields.blocks[6].text+=' Changed source.';
  assert.throws(()=>applyAuditContentCorrections([changed]),/Review missing audit source block/);
  const prior=structuredClone(page(buck,raw));prior.modules.find(module=>module.type==='bb-article').fields.corrections.push({original:AUDIT_BODY_CORRECTIONS.find(rule=>rule.path===buck).original,replacement:'An independently edited sentence.',reason:'New editorial work.'});
  assert.throws(()=>applyAuditContentCorrections([prior]),/Review audit content correction/);
});

test('eight purchase descriptions remove the unverified 22-year claim; latent manufacturer copy has no template claims',()=>{
  const stale=raw.filter(page=>page.seo?.description?.includes('over 22 years'));
  assert.equal(stale.length,8);
  for(const original of stale){const effective=page(original.path);assert.doesNotMatch(effective.seo.description,/22 years/);assert.match(effective.seo.description,/Bike Buyer UK/);}
  const generic=page('/manufacturer/');assert.equal(generic.h1,'Motorcycle brands we buy');
  assert.equal(generic.title,'Motorcycle brands we buy | Bike Buyer UK');
  assert.doesNotMatch(articleText(generic.path),/Manufacturer motorcycles|Manufacturer motorcycle|Manufacturer bikes|Your Trusted Yamaha Motorcycle Buyer|24\/7|round the clock/);
  assert.match(articleText(generic.path),/Examples of Yamaha Models/);assert.match(articleText(generic.path),/Yamaha MT-07/);
  assert.equal(AUDIT_BODY_CORRECTIONS.length,144);assert.equal(AUDIT_SEO_CORRECTIONS.length,14);
});

test('effective descriptions feed ordinary, Open Graph and Twitter metadata through the real adapter',()=>{
  const paths=AUDIT_SEO_CORRECTIONS.map(rule=>rule.path);
  const code=`const imported=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=imported.default??imported;console.log(JSON.stringify(${JSON.stringify(paths)}.map(path=>{const value=seo.designMetadata(path);return {path,description:value.description,openGraph:value.openGraph.description,twitter:value.twitter.description};})));`;
  const result=JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://bikebuyer-uk-production.vercel.app',BBUK_PUBLIC_INDEXABLE:'false'}}));
  for(const record of result){const expected=AUDIT_SEO_CORRECTIONS.find(rule=>rule.path===record.path).replacement;assert.equal(record.description,expected);assert.equal(record.openGraph,expected);assert.equal(record.twitter,expected);}
});

test('the attributed review statement agrees with the central source snapshot, not the individual five-star selections',()=>{
  const homepage=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/homepage-draft.json',import.meta.url),'utf8'));
  const reviews=homepage.modules.find(module=>module.type==='bb-reviews').fields;
  assert.equal(String(reviews.rating),'4.9');assert.equal(reviews.reviewCount,43);assert.equal(reviews.asOf,'2026-10-16');
  for(const correction of AUDIT_BODY_CORRECTIONS.filter(rule=>rule.category==='reviews'))assert.match(correction.replacement,/October 2026: 4.9 out of 5 from 43 reviews/);
});
