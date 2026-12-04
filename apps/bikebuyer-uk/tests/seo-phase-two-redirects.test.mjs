import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import fixture from './fixtures/phase-two-redirect-decisions-20261204.json' with {type:'json'};
import finalDecisions from './fixtures/final-seo-decisions-20261204.json' with {type:'json'};
import additions from '../data/bike-buyer/phase-two-redirects-20261204.json' with {type:'json'};
import {bikeBuyerSourceRedirect,bikeBuyerPermanentRedirect,BIKE_BUYER_EXPLICIT_REDIRECT_PATHS} from '../src/content/bike-buyer-redirects.ts';
import {MODEL_ARCHIVE_ALIASES,canonicalModelArchivePath,modelArchiveFamilyPaths} from '../src/content/bike-buyer-model-aliases.ts';
import {sourceArchivePurchases} from '../src/content/bike-buyer-source-archive.ts';
import {bikeBuyerWebsiteRedirect} from '../src/content/bike-buyer-migration.ts';

const pages=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/staged-pages.json',import.meta.url),'utf8'));
const byPath=new Map(pages.map(page=>[page.path,page]));
const stage='https://bikebuyer-uk-production.vercel.app',production='https://www.bikebuyeruk.co.uk';
const review={BBUK_PUBLIC_ORIGIN:stage,BBUK_PUBLIC_INDEXABLE:'false',VERCEL_ENV:'production'};
const future={BBUK_PUBLIC_ORIGIN:production,BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'production'};
const historical=fixture.historical.map(row=>({...row,...finalDecisions.redirects.find(approved=>approved.from===row.from)}));
const spellingPairs=[
 {from:'/bike-model/fat-sabbeth-125/',to:'/bike-model/fat-sabbath-125/',purchase:'/bike/mutt-fat-sabbeth-125-motorcycle-purchased-in-canterbury-kent/'},
 {from:'/bike-model/mastif-125/',to:'/bike-model/mastiff-125/',purchase:'/bike/mutt-mastif-125-motorcycle-purchased-in-gillingham-kent/'},
 {from:'/bike-model/gt-continetal-535/',to:'/bike-model/gt-continental-535/',purchase:'/bike/royal-enfield-gt-continetal-535-motorcycle-purchased-in-ashford-surrey-surrey/'},
 {from:'/bike-model/guerella-450/',to:'/bike-model/guerrilla-450/',purchase:'/bike/royal-enfield-guerella-450-motorcycle-purchased-in-newhaven-sussex/'},
];

test('all277 historical mappings resolve to approved permanent destinations while previous pending evidence is retained',()=>{
 assert.equal(fixture.historical.length,277);assert.equal(new Set(fixture.historical.map(row=>row.from)).size,277);
 assert.equal(fixture.pending.length,1);assert.equal(fixture.pending[0].from,'/sell-my-scooter/');
 assert.equal(finalDecisions.redirects.length,1);assert.equal(finalDecisions.redirects[0].previousDecision,'pending-owner-destination');
 let implemented=0;
 for(const row of historical){
  const query=new URLSearchParams('utm_source=phase-two&utm_campaign=historical&tag=one&tag=two&next=%2Fget-a-valuation%2F');
  const original=query.toString(),result=bikeBuyerPermanentRedirect(row.from,query);
  assert.equal(row.decision,'implemented',row.from);
  implemented++;assert.ok(result,row.from);assert.equal(result.status,301);
  const actual=new URL(result.destination,stage);assert.equal(actual.pathname,row.to,row.from);
  assert.equal(actual.searchParams.get('utm_source'),'phase-two');assert.equal(actual.searchParams.get('utm_campaign'),'historical');
  assert.deepEqual(actual.searchParams.getAll('tag'),['one','two']);assert.equal(actual.searchParams.get('next'),'/get-a-valuation/');
  assert.equal(query.toString(),original,'caller query must not be mutated');
  assert.ok(byPath.has(row.to),'destination must be an existing HTML source record');
  assert.equal(bikeBuyerSourceRedirect(row.to),null,'no alias chain from '+row.from);
  assert.equal(bikeBuyerSourceRedirect(row.from.slice(0,-1)),row.to,'the pure resolver accepts the exact bare form');
 }
 assert.equal(implemented,277);
});

test('all71 Phase1 rules retain their original path/query destination and305 explicit sources have no loops',()=>{
 assert.equal(fixture.baseline.phaseOneRules.length,71);
 const sources=new Set(fixture.baseline.phaseOneRules.map(row=>row.from));
 for(const row of fixture.baseline.phaseOneRules){
  const query=new URLSearchParams('utm_source=preserved&state=one&state=two');
  const result=bikeBuyerPermanentRedirect(row.from,query);assert.equal(result?.status,301,row.from);
  const actual=new URL(result.destination,stage),expected=new URL(row.to,stage);
  assert.equal(actual.pathname,expected.pathname,row.from);assert.equal(actual.searchParams.get('page'),expected.searchParams.get('page'),row.from);
  assert.equal(actual.searchParams.get('utm_source'),'preserved');assert.deepEqual(actual.searchParams.getAll('state'),['one','two']);
  assert.equal(bikeBuyerPermanentRedirect(actual.pathname,actual.searchParams),null,'no loop or chain from '+row.from);
 }
 for(const row of historical)sources.add(row.from);
 assert.equal(sources.size,305);assert.ok(sources.has('/sell-my-scooter/'));
 assert.equal(BIKE_BUYER_EXPLICIT_REDIRECT_PATHS.length,305);assert.deepEqual(new Set(BIKE_BUYER_EXPLICIT_REDIRECT_PATHS),sources);
});

test('229 new mappings are a unique exact whitelist, never a catch-all or an established source-page removal',()=>{
 assert.equal(additions.length,229);assert.equal(new Set(additions.map(row=>row.from)).size,229);
 const historical=new Map(fixture.historical.map(row=>[row.from,row]));
 for(const row of additions){
  assert.deepEqual(Object.keys(row).sort(),['from','to']);assert.match(row.from,/^\/(?:[a-z0-9_-]+\/)+$/);
  assert.match(row.to,/^\/(?:[a-z0-9-]+\/)+$/);assert.equal(historical.get(row.from)?.to,row.to);
  assert.ok(!byPath.has(row.from),'do not silently redirect an established source page');assert.ok(byPath.has(row.to));
 }
 for(const path of ['/sell-my-honda/','/test/','/unrelated-missing-page/','/bike_model/not-recorded/','/sell-my-not-a-brand/','/bike_make/royal-alloy/','//foreign.example/','/bike_model/../honda/','/bike_model/honda//','/bike_model/honda/?page=2'])assert.equal(bikeBuyerPermanentRedirect(path),null,path);
});

test('four verified spelling families preserve their exact original purchase and photograph without mutating records',()=>{
 assert.equal(MODEL_ARCHIVE_ALIASES.length,17);
 const before=JSON.stringify(pages);
 for(const pair of spellingPairs){
  assert.deepEqual(MODEL_ARCHIVE_ALIASES.find(row=>row.from===pair.from),{from:pair.from,to:pair.to});
  assert.equal(canonicalModelArchivePath(pair.from),pair.to);assert.deepEqual(new Set(modelArchiveFamilyPaths(pair.from)),new Set([pair.from,pair.to]));
  for(const path of [pair.from,pair.to])assert.deepEqual(sourceArchivePurchases(byPath.get(path),pages).map(page=>page.path),[pair.purchase]);
  const original=byPath.get(pair.purchase),photo=original.modules.find(module=>module.type==='bb-article').fields.image;
  assert.equal(original.type,'purchase');assert.match(photo.src,/^\/bike-buyer\/imported\//);
  assert.equal(bikeBuyerSourceRedirect(pair.purchase),null,'preserve the established purchase slug');
  assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+photo.src),'GET',future),null,'preserve the original photo URL');
 }
 assert.equal(JSON.stringify(pages),before);
});

test('the12 manufacturer taxonomy aliases preserve their make collection intent and existing purchase access',()=>{
 const aliases=additions.filter(row=>/^\/bike[_-]make\//.test(row.from));assert.equal(aliases.length,12);
 for(const row of aliases){
  const make=row.from.split('/')[2];assert.equal(row.to,`/bike-model/${make}/`);
  const target=byPath.get(row.to);assert.equal(target.sourceArchive,true);assert.match(target.h1,/models we have purchased$/i);
  const purchases=sourceArchivePurchases(target,pages);assert.ok(purchases.length>0);
  assert.ok(purchases.every(page=>page.type==='purchase'));
 }
 assert.deepEqual(bikeBuyerPermanentRedirect('/sell-my-scooter/'),{destination:'/sell-your-scooter/',status:301},'owner approved the commercial destination; the established guide remains separate');
});

test('future website host and newly repaired HTML aliases combine in one301 without enabling the review host',()=>{
 for(const row of historical){
  for(const method of ['GET','HEAD']){
   const input=new URL(stage+row.from+'?utm_source=review&tag=one&tag=two');
   const staging=bikeBuyerWebsiteRedirect(input,method,review),cutover=bikeBuyerWebsiteRedirect(input,method,future);
   assert.equal(staging?.status,301);assert.equal(new URL(staging.url).origin,stage);assert.equal(new URL(staging.url).pathname,row.to);
   assert.equal(cutover?.status,301);assert.equal(new URL(cutover.url).origin,production);assert.equal(new URL(cutover.url).pathname,row.to);
   assert.deepEqual(new URL(cutover.url).searchParams.getAll('tag'),['one','two']);
  }
 }
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/sell-my-scooter/'),'GET',review),{url:stage+'/sell-your-scooter/',status:301});
 for(const row of fixture.historical)for(const method of ['POST','PUT','PATCH','DELETE'])assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+row.from),method,future),null);
});

test('signed APIs, original public images and useful repeated query data remain outside the new redirect whitelist',()=>{
 const paths=['/api/bike-buyer/delivery/?signature=synthetic&timestamp=123','/api/bike-buyer/maintenance/','/api/bike-buyer/retention/','/api/bike-buyer/enquiries/','/api/bike-buyer/photos/frozen-id/?token=synthetic','/_next/image/?url=%2Fapi%2Fbike-buyer%2Fphotos%2Fsynthetic&w=640&q=75','/_next/static/test.js','/wp-content/uploads/2025/06/sell-my-honda-motorcycle.png','/wp-content/uploads/2025/07/motorcycle.png','/robots.txt','/sitemap.xml'];
 for(const path of paths)for(const method of ['GET','HEAD','POST','PUT','DELETE'])assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+path),method,future),null,method+' '+path);
 for(const purchase of pages.filter(page=>page.type==='purchase')){
  const image=purchase.modules.find(module=>module.type==='bb-article').fields.image;
  assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+image.src),'GET',future),null,purchase.path);
 }
 for(const [from,to]of [['/sell-my-honda-motorcycle/','/sell-your-honda-motorcycle/'],['/bike_type/motorcycle/','/bike-type/motorcycle/']])assert.deepEqual(bikeBuyerPermanentRedirect(from),{destination:to,status:301});
});
