import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {register} from 'tsx/cjs/api';
const require=createRequire(import.meta.url),unregister=register();
const {stagedPages}=require('../src/content/bike-buyer-staging.ts');
const {sourceRelations,sourceArchivePurchases,sourceArchiveMakeName}=require('../src/content/bike-buyer-source-archive.ts');
const {uniquePurchaseNavigationLinks,purchaseNavigationPath,verifiedPurchaseNavigation}=require('../src/content/bike-buyer-purchase-navigation.ts');
const {purchaseDisplay}=require('../src/content/bike-buyer-purchase-display.ts');
unregister();

const page=path=>{const result=stagedPages.find(record=>record.path===path);assert.ok(result,path);return result;};
const navigation=path=>verifiedPurchaseNavigation(page(path),stagedPages);
const havant='/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/';

test('verified navigation exposes the missing Honda model and Hampshire town journeys',()=>{
 const honda=navigation('/sell-your-honda-motorcycle/'),hampshire=navigation('/sell-my-bike-in-hampshire/');
 assert.ok(honda.links.some(link=>link.pageId==='/bike-model/cb125r/'));
 assert.ok(hampshire.links.some(link=>link.pageId==='/bike-place/havant/'));
 assert.ok(honda.purchases.some(record=>record.path===havant));assert.ok(hampshire.purchases.some(record=>record.path===havant));
 assert.ok(sourceArchivePurchases(page('/bike-model/cb125r/'),stagedPages).some(record=>record.path===havant));
 assert.ok(sourceArchivePurchases(page('/bike-place/havant/'),stagedPages).some(record=>record.path===havant));
 assert.ok(honda.links.some(link=>link.pageId==='/bike-model/honda/'),'more than six featured purchases remain accessible through the recorded gallery');
 for(const group of [honda,hampshire])assert.ok(group.links.some(link=>link.pageId==='/bike/'),'indexable complete purchase archive remains linked');
});

test('county context uses the corrected recorded location rather than the historic URL slug',()=>{
 const pagham='/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/';
 assert.ok(!navigation('/sell-my-bike-in-hampshire/').purchases.some(record=>record.path===pagham));
 assert.ok(navigation('/sell-my-bike-in-west-sussex/').purchases.some(record=>record.path===pagham));
 assert.equal(purchaseDisplay(page(pagham)).location,'Pagham, West Sussex');
});

test('manufacturer context does not accept a mismatching make from an unrelated source link',()=>{
 const original=page(havant),mismatch={...original,path:'/bike/review-fixture/',h1:'Yamaha MT-07 motorcycle purchased in Havant, Hampshire'};
 const records=[...stagedPages,mismatch],before=JSON.stringify(records);
 const result=verifiedPurchaseNavigation(page('/sell-your-honda-motorcycle/'),records);
 assert.ok(!result.purchases.some(record=>record.path===mismatch.path));
 assert.equal(JSON.stringify(records),before);
});

test('resolved model aliases display once without deleting or rewriting purchase relationships',()=>{
 let groups=0;
 for(const purchase of stagedPages.filter(record=>record.type==='purchase')){
  const links=sourceRelations(purchase).filter(link=>link.pageId.startsWith('/bike-model/'));
  const before=JSON.stringify(links),resolved=links.map(link=>purchaseNavigationPath(link.pageId));
  if(new Set(resolved).size<links.length)groups++;
  const displayed=uniquePurchaseNavigationLinks(links);
  assert.equal(new Set(displayed.map(link=>purchaseNavigationPath(link.pageId))).size,displayed.length,purchase.path);
  assert.equal(displayed.length,new Set(resolved).size,purchase.path);assert.equal(JSON.stringify(links),before);
 }
 assert.ok(groups>=19,'the reviewed duplicate groups remain represented in source while their display is deduplicated');
});

test('natural pilot make headings preserve all existing authoritative purchase memberships',()=>{
 for(const [path,make]of [['/bike-model/honda/','Honda'],['/bike-model/yamaha/','Yamaha'],['/bike-model/sinnis/','Sinnis']]){
  const original=page(path),before={...original,h1:`${make} models we have purchased`},after={...original,h1:`${make} motorcycles and scooters we’ve bought`};
  assert.equal(sourceArchiveMakeName(after),make);
  assert.deepEqual(sourceArchivePurchases(after,stagedPages).map(record=>record.path),sourceArchivePurchases(before,stagedPages).map(record=>record.path));
 }
});

test('compact collection navigation uses existing canonical destinations and leaves all source records intact',()=>{
 const before=JSON.stringify(stagedPages),paths=new Set(stagedPages.map(record=>record.path));
 for(const path of ['/sell-your-honda-motorcycle/','/sell-my-bike-in-hampshire/','/bike-model/cb125f/','/bike-model/cb125r/','/bike-model/cb500x/','/bike-model/honda/','/bike-model/yamaha/','/bike-model/sinnis/','/bike-place/havant/','/sell-your-piaggio-scooter/']){
  const result=navigation(path);assert.ok(result.links.length<=7,path);
  for(const link of result.links){assert.ok(paths.has(link.pageId),link.pageId);assert.equal(purchaseNavigationPath(link.pageId),link.pageId);assert.notEqual(link.pageId,path);}
  assert.equal(new Set(result.links.map(link=>link.pageId)).size,result.links.length,path);
 }
 assert.equal(JSON.stringify(stagedPages),before);
 assert.equal(JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/staged-pages.json',import.meta.url))).filter(record=>record.type==='purchase').length,199);
});
