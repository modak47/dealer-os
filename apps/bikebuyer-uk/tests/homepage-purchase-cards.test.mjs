import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {homepagePurchaseCards} from '../src/content/homepage-purchase-cards.ts';
import {archiveRecords,selectArchiveRecords} from '../src/content/bike-buyer-archive.ts';
const root=new URL('../',import.meta.url);
const read=name=>JSON.parse(fs.readFileSync(new URL(`data/bike-buyer/${name}.json`,root),'utf8'));
const pages=read('staged-pages'),media=read('media-provenance'),home=read('homepage-draft');
const purchases=pages.filter(page=>page.type==='purchase');
const allowed=new Set(home.modules.find(module=>module.type==='bb-purchases').fields.recordIds);
const featured=selectArchiveRecords(archiveRecords.filter(record=>allowed.has(record.id)),{brandId:'bike-buyer-uk',count:3});

test('all199 homepage cards refer to real unique purchase pages and existing original image files',()=>{
 const cards=homepagePurchaseCards(pages,media);assert.equal(cards.length,199);assert.equal(new Set(cards.map(card=>card.pageId)).size,199);assert.deepEqual(cards.map(card=>card.pageId),purchases.map(page=>page.path));
 for(const card of cards){
  const source=purchases.find(page=>page.path===card.pageId),image=source.modules.find(module=>module.type==='bb-article').fields.image;
  assert.equal(card.image.src,image.src);assert.equal(card.image.width,image.width);assert.equal(card.image.height,image.height);assert.ok(fs.statSync(new URL('public'+card.image.src,root)).isFile(),card.image.src);
  assert.equal(card.title,source.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)[1]);assert.equal(card.locationLabel,source.h1.split(' purchased in ')[1].split(',')[0]);
  for(const path of [card.makePageId,card.locationPageId].filter(Boolean))assert.ok(pages.some(page=>page.path===path),path);
 }
});

test('the current three featured cards retain their exact ordering, approved assets, captions and related links',()=>{
 const cards=homepagePurchaseCards(pages,media,featured);assert.equal(cards.length,199);
 assert.deepEqual(cards.slice(0,3).map(card=>card.pageId),featured.map(record=>record.pageId));
 for(const [index,record]of featured.entries()){
  const card=cards[index],image=media.find(item=>item.id===record.image);
  for(const field of ['id','title','pageId','locationLabel','makePageId','makeLabel','locationPageId','locationPageLabel'])assert.equal(card[field],record[field],field);
  assert.deepEqual(card.image,{src:image.path,width:image.width,height:image.height,alt:`${record.title} photographed for the ${record.locationLabel} purchase page`});
 }
 assert.equal(new Set(cards.map(card=>card.pageId)).size,199,'featured records are reordered, not duplicated');
});

test('location captions use explicit headings rather than ambiguous file slugs, including apostrophe variants',()=>{
 const cards=homepagePurchaseCards(pages,media);
 const pagham=cards.find(card=>card.pageId==='/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/');assert.equal(pagham.locationLabel,'Pagham');assert.equal(pagham.locationPageId,'/bike-place/pagham/');assert.ok(!pagham.image.alt.includes('Hampshire'));
 const waltham=cards.filter(card=>card.locationLabel==='Bishop’s Waltham');assert.equal(waltham.length,2);assert.ok(waltham.every(card=>card.locationPageId==='/bike-place/bishops-waltham/'));
 assert.equal(cards.filter(card=>card.locationPageId).length,199);
});

test('missing make destinations stay nullable and contradictory location references never produce guessed links',()=>{
 const cards=homepagePurchaseCards(pages,media);assert.equal(cards.filter(card=>card.makePageId).length,184);
 const ajs=cards.find(card=>card.pageId.startsWith('/bike/ajs-'));assert.equal(ajs.makeLabel,'AJS');assert.equal(ajs.makePageId,null);
 const source=purchases.find(page=>page.path===ajs.pageId),contradiction={...source,modules:source.modules.map(module=>module.type==='links'?{...module,fields:{items:[{pageId:'/bike-place/hampshire/',label:'Hampshire',relationship:'source-archive-membership'}]}}:module)};
 const inputs=pages.map(page=>page.path===source.path?contradiction:page),card=homepagePurchaseCards(inputs,media).find(card=>card.pageId===source.path);assert.equal(card.locationLabel,'Pagham');assert.equal(card.locationPageId,null);
});

test('the helper does not mutate its inputs, duplicate purchases or invent fallback photographs/featured records',()=>{
 const before=JSON.stringify({pages,media,featured});homepagePurchaseCards(pages,media,featured);assert.equal(JSON.stringify({pages,media,featured}),before);
 const original=purchases[0];assert.equal(homepagePurchaseCards([original,original],media).length,1);
 const missingImage={...original,modules:original.modules.map(module=>module.type==='bb-article'?{...module,fields:{...module.fields,image:undefined}}:module)};assert.deepEqual(homepagePurchaseCards([missingImage],media),[]);
 const foreign={...featured[0],brandId:'other-brand'},unknown={...featured[0],pageId:'/bike/not-a-real-purchase/'};
 const cards=homepagePurchaseCards(pages,media,[foreign,unknown]);assert.deepEqual(cards.map(card=>card.pageId),purchases.map(page=>page.path));assert.ok(!cards.some(card=>card.pageId===unknown.pageId));
});
