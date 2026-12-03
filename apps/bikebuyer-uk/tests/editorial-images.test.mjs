import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {withEditorialImages} from '../src/content/bike-buyer-editorial-images.ts';

const read=name=>JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/'+name+'.json',import.meta.url),'utf8'));
const pages=read('staged-pages'),home=read('homepage-draft');
const approved=[
 ['stock-triumph-brighton','https://unsplash.com/photos/a-red-and-black-motorcycle-parked-in-front-of-a-building-ltsqeqXTAz4','David S','Unsplash'],
 ['stock-honda-cm125','https://www.pexels.com/photo/honda-125-motorcycle-parked-beside-a-shop-13114459/','Bruno Charlier','Pexels'],
 ['stock-ktm-duke390','https://unsplash.com/photos/black-and-orange-sports-bike-HRM130IC-7A','Thomas Koppensteiner','Unsplash'],
 ['stock-yamaha-sports','https://unsplash.com/photos/black-yamaha-sports-bike-parked-on-parking-lot-yvjQ9kfIEA0','Zane Lee','Unsplash'],
 ['stock-kawasaki-forest','https://www.pexels.com/photo/a-green-kawasaki-ninja-8991394/','Alari Tammsalu','Pexels'],
 ['stock-kawasaki-street','https://www.pexels.com/photo/a-green-motorcycle-parked-on-the-road-5365737/','Kipras Zabeliauskas','Pexels'],
];
// Fixture dimensions/hashes exercise validation without claiming they describe actual production files.
const assets=approved.map(([id,sourceUrl,photographer,publisher])=>({
 id,path:'/bike-buyer/licensed/fixture-'+id+'.webp',width:1024,height:576,alt:'A photographed motorcycle',
 caption:'Motorcycle photograph — '+photographer+' / '+publisher+'.',generated:false,usage:'licensed-stock-photograph',
 scene:'street',sourceKind:'photograph',sourceUrl,photographer,
 licenseUrl:publisher==='Pexels'?'https://www.pexels.com/license/':'https://unsplash.com/license',
 sha256:'a'.repeat(64),sourceSha256:'b'.repeat(64),
}));
const image=p=>p.modules.find(m=>m.type==='bb-article')?.fields.image;
const eligible=p=>!p.sourceArchive&&['guide','faq','location','company'].includes(p.type)&&p.path!=='/about-us/company-information/';
const withoutArticleImage=p=>({...p,modules:p.modules.map(m=>{
 if(m.type!=='bb-article')return m;
 const {image:ignored,...fields}=m.fields;void ignored;
 return {...m,fields};
})});

test('all617 source routes retain their facts and every purchase/archive image stays untouched',()=>{
 assert.equal(pages.length,617);
 const overlaid=pages.map(page=>withEditorialImages(page,assets));
 assert.equal(pages.filter(eligible).length,75);
 assert.equal(overlaid.filter((page,index)=>page!==pages[index]&&page.type!=='home').length,75);
 assert.equal(pages.filter(p=>p.type==='purchase').length,199);
 for(const [index,page]of pages.entries()){
  if(page.type==='home')continue;
  const result=overlaid[index];
  if(!eligible(page)){assert.strictEqual(result,page,page.path);continue;}
  assert.deepEqual(withoutArticleImage(result),withoutArticleImage(page),page.path);
  const asset=assets.find(a=>a.path===image(result)?.src);assert.ok(asset,page.path);
  assert.deepEqual(image(result),{src:asset.path,width:asset.width,height:asset.height,alt:asset.alt,caption:asset.caption});
 }
 assert.equal(pages.filter(p=>p.type==='location'&&p.sourceArchive).length,118);
});

test('homepage uses the approved seven slots with six photos and preserves hero, purchase cards and navigation',()=>{
 const result=withEditorialImages(home,assets);
 const expected={
  'bb-process':['stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-street'],
  'bb-guides':['stock-triumph-brighton','stock-yamaha-sports','stock-kawasaki-forest'],
 };
 const assigned=[];
 for(const [index,sourceModule]of home.modules.entries()){
  const updatedModule=result.modules[index];
  if(sourceModule.type==='bb-team'){
   assert.equal(updatedModule.fields.imageId,'stock-triumph-brighton');assigned.push(updatedModule.fields.imageId);
   const {imageId:oldId,alt:oldAlt,...old}=sourceModule.fields;
   const {imageId:newId,alt:newAlt,...updated}=updatedModule.fields;
   void oldId;void oldAlt;void newId;void newAlt;assert.deepEqual(updated,old);
   assert.equal(updatedModule.fields.alt,assets.find(asset=>asset.id==='stock-triumph-brighton').alt);
  }else if(expected[sourceModule.type]){
   assert.deepEqual(updatedModule.fields.items.map(row=>row.imageId),expected[sourceModule.type]);
   updatedModule.fields.items.forEach((row,i)=>{
    assigned.push(row.imageId);
    const {imageId:oldId,alt:oldAlt,...old}=sourceModule.fields.items[i];
    const {imageId:newId,alt:newAlt,...updated}=row;
    void oldId;void oldAlt;void newId;void newAlt;assert.deepEqual(updated,old);
    assert.equal(row.alt,assets.find(asset=>asset.id===row.imageId).alt);
   });
  }else assert.strictEqual(updatedModule,sourceModule,sourceModule.type);
 }
 assert.equal(assigned.length,7);assert.equal(new Set(assigned).size,6);
 for(const key of ['path','h1','title'])assert.equal(result[key],home[key]);
});

test('scooter and collection pages use honestly credited street photography without inventing topic or ownership claims',()=>{
 for(const path of ['/sell-my-scooter-for-cash-today-quick-easy-service/','/faqs/payment-and-collection/','/faqs/nationwide-motorcycle-scooter-collection/']){
  const source=pages.find(page=>page.path===path),result=withEditorialImages(source,assets);
  const asset=assets.find(item=>item.path===image(result).src);assert.ok(asset);
  assert.equal(asset.scene,'street');assert.equal(asset.sourceKind,'photograph');assert.equal(asset.sourcePageId,undefined);
  assert.equal(image(result).caption,asset.caption);
  assert.doesNotMatch(image(result).caption,/our purchase archive|our staff|our van|being loaded|collection scene/i);
 }
});

test('path selection is deterministic, registry-order independent and varied across all21 editorial locations',()=>{
 const locations=pages.filter(p=>p.type==='location'&&!p.sourceArchive);assert.equal(locations.length,21);
 const selected=locations.map(page=>withEditorialImages(page,assets));
 assert.ok(new Set(selected.map(page=>image(page).src)).size>=3);
 for(const [index,source]of locations.entries()){
  assert.deepEqual(withEditorialImages(source,[...assets].reverse()),selected[index]);
  assert.deepEqual(withEditorialImages(source,assets),selected[index]);
  assert.ok(!image(selected[index]).alt.includes(source.h1),'source captions do not invent a local photograph');
 }
});

test('missing, conflicting or malformed assets do not replace existing source photographs or create broken slots',()=>{
 const source=pages.find(eligible);assert.strictEqual(withEditorialImages(source,[]),source);
 for(const patch of [{path:'https://example.test/photo.webp'},{path:'/bike-buyer/licensed/../private.webp'},{width:0},{height:NaN},{caption:''},{alt:''},{sha256:'not-a-hash'},{sourceSha256:''}]){
  assert.strictEqual(withEditorialImages(source,[{...assets[0],...patch}]),source);
 }
 assert.strictEqual(withEditorialImages(source,[assets[0],{...assets[0],path:'/bike-buyer/licensed/conflicting.webp'}]),source);
 const existing={...source,modules:source.modules.map(m=>m.type==='bb-article'?{...m,fields:{...m.fields,image:{src:'/bike-buyer/existing.webp',width:200,height:100,alt:'Supplied photograph'}}}:m)};
 assert.strictEqual(withEditorialImages(existing,assets),existing);
 assert.strictEqual(withEditorialImages({...source,brandId:'other-brand'},assets).brandId,'other-brand');
 const partial=withEditorialImages(home,assets.filter(asset=>asset.id==='stock-kawasaki-street'));
 assert.strictEqual(partial.modules.find(m=>m.type==='bb-hero'),home.modules.find(m=>m.type==='bb-hero'));
 assert.equal(partial.modules.find(m=>m.type==='bb-process').fields.items[0].imageId,home.modules.find(m=>m.type==='bb-process').fields.items[0].imageId);
 assert.equal(partial.modules.find(m=>m.type==='bb-process').fields.items[2].imageId,'stock-kawasaki-street');
});

test('generated, unlicensed, private and unapproved photos cannot enter the public overlay',()=>{
 const source=pages.find(eligible),valid=assets[0];assert.ok(image(withEditorialImages(source,[valid])));
 const invalid=[
  {generated:true},{usage:'source-photograph'},{usage:'editorial-illustration-only'},{scene:'collection'},{sourceKind:'video-still'},
  {id:'stock-grey-van'},{sourcePageId:'/bike/fake-purchase/'},{sourceUrl:'https://example.test/photo'},
  {sourceUrl:valid.sourceUrl.replace('https:','http:')},{sourceUrl:assets[1].sourceUrl},{licenseUrl:''},
  {licenseUrl:'https://example.test/license'},{photographer:'Someone else'},
  {path:'/bike-buyer/private/grey-van.webp'},{path:'/bike-buyer/licensed/grey-van.webp'},
  {path:'/bike-buyer/licensed/gray_van.webp'},{path:'/bike-buyer/review/photo.webp'},
 ];
 for(const patch of invalid)assert.strictEqual(withEditorialImages(source,[{...valid,...patch}]),source,JSON.stringify(patch));
 assert.strictEqual(withEditorialImages(source,[null]),source);
 assert.ok(image(withEditorialImages(source,[{...valid,caption:'Stock photograph: motorcycle.'}])),'visible attribution is optional under these two licences; recorded source and licence stay required');
});

test('the approved overlays are idempotent and never mutate source content or licence metadata',()=>{
 const before=JSON.stringify({pages,home,assets});
 const result=pages.map(page=>withEditorialImages(page,assets)),homepage=withEditorialImages(home,assets);
 assert.deepEqual(result.map(page=>withEditorialImages(page,assets)),result);
 assert.deepEqual(withEditorialImages(homepage,assets),homepage);
 assert.equal(JSON.stringify({pages,home,assets}),before);
});
