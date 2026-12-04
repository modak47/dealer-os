import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {withEditorialImages,withDistinctEditorialImages} from '../src/content/bike-buyer-editorial-images.ts';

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
const assets=approved.map(([id,sourceUrl,photographer,publisher],index)=>({
 id,path:'/bike-buyer/licensed/fixture-'+id+'.webp',width:1024,height:576,alt:'A photographed motorcycle',
 caption:'Motorcycle photograph — '+photographer+' / '+publisher+'.',generated:false,usage:'licensed-stock-photograph',
 scene:'street',sourceKind:'photograph',sourceUrl,photographer,
 licenseUrl:publisher==='Pexels'?'https://www.pexels.com/license/':'https://unsplash.com/license',
 sha256:(index+1).toString(16).padStart(64,'0'),sourceSha256:(index+11).toString(16).padStart(64,'0'),
}));
const pins=read('frontend-source-integrity').files;
const image=page=>page.modules.find(section=>section.type==='bb-article')?.fields.image;
const eligible=page=>!page.sourceArchive&&['guide','faq','location','company'].includes(page.type)&&page.path!=='/about-us/company-information/';
const sourcePurchases=new Map(pages.filter(page=>page.type==='purchase').map(page=>[page.path,page]));
const processSources=new Set([
 '/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/',
 '/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/',
 '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',
]);
const allocated=withDistinctEditorialImages(pages,assets,pins);
const byPath=rows=>Object.fromEntries(rows.map(page=>[page.path,page]));
const withoutImage=page=>({...page,modules:page.modules.map(section=>{
 if(section.type!=='bb-article')return section;
 const {image:ignored,...fields}=section.fields;void ignored;return {...section,fields};
})});
function provenance(assigned){
 const source=sourcePurchases.get(assigned.sourcePageId);assert.ok(source,assigned.sourcePageId);
 const original=image(source);for(const key of ['src','width','height'])assert.equal(assigned[key],original[key]);
 const model=source.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)[1];
 assert.equal(assigned.caption,'Purchase archive: '+model+'.');
 assert.equal(assigned.alt,model+' from the Bike Buyer UK purchase archive');
 assert.equal(assigned.sourceImageSha256,pins.find(pin=>pin.path==='public'+original.src).sha256);
 assert.ok(!processSources.has(source.path),'original process bikes are excluded by purchase identity');
}

test('all75 editorial pages receive distinct bytes:37guide archive photos plus6stock and32other archive photos',()=>{
 const inner=allocated.filter(eligible),guides=inner.filter(page=>page.type==='guide');
 assert.equal(inner.length,75);assert.equal(guides.length,37);
 assert.equal(new Set(inner.map(page=>image(page).src)).size,75);
 const hashes=inner.map(page=>image(page).sourceImageSha256??assets.find(asset=>asset.path===image(page).src).sha256);
 assert.equal(new Set(hashes).size,75);
 assert.equal(inner.filter(page=>image(page).sourcePageId).length,69);
 assert.equal(inner.filter(page=>assets.some(asset=>asset.path===image(page).src)).length,6);
 assert.equal(new Set(guides.map(page=>image(page).sourcePageId)).size,37);
 for(const page of inner){
  const assigned=image(page);if(assigned.sourcePageId)provenance(assigned);
  else assert.ok(assets.some(asset=>asset.path===assigned.src&&asset.caption===assigned.caption));
 }
 for(const [index,page]of pages.entries()){
  const effective=allocated[index];assert.deepEqual(withoutImage(effective),withoutImage(page),page.path);
  if(!eligible(page))assert.strictEqual(effective,page,page.path);
 }
 assert.equal(pages.filter(page=>page.type==='purchase').length,199);
});

test('all37guide photos remain unique within every12card page and across pagination',()=>{
 const guides=allocated.filter(page=>page.type==='guide');
 assert.equal(guides.length,37);assert.equal(new Set(guides.map(page=>image(page).src)).size,37);
 for(let start=0;start<guides.length;start+=12){
  const cards=guides.slice(start,start+12);assert.equal(new Set(cards.map(page=>image(page).src)).size,cards.length);
  cards.forEach(page=>provenance(image(page)));
 }
 const makes=guides.slice(0,12).map(page=>sourcePurchases.get(image(page).sourcePageId).h1.split(' ')[0]);
 assert.ok(new Set(makes).size>=5,'first12 guide cards have varied source makes');
});

test('homepage restores the exact original process module while approved guides, team, hero and links remain stable',()=>{
 const result=withEditorialImages(home,assets);
 assert.strictEqual(result.modules.find(section=>section.type==='bb-process'),home.modules.find(section=>section.type==='bb-process'));
 assert.deepEqual(result.modules.find(section=>section.type==='bb-guides').fields.items.map(item=>item.imageId),
  ['stock-triumph-brighton','stock-yamaha-sports','stock-kawasaki-forest']);
 assert.equal(result.modules.find(section=>section.type==='bb-team').fields.imageId,'stock-triumph-brighton');
 for(const type of ['bb-hero','bb-purchases','bb-manufacturers','bb-areas'])
  assert.strictEqual(result.modules.find(section=>section.type===type),home.modules.find(section=>section.type===type));
 const guide=pages.find(page=>page.type==='guide');assert.strictEqual(withEditorialImages(guide,assets),guide,'single-page API cannot reintroduce hash collisions');
});

test('scooter/Piaggio guides use matching actual records, while archive captions never borrow a target locality',()=>{
 const scooterGuides=allocated.filter(page=>page.type==='guide'&&/scooter|piaggio/.test(page.path));
 assert.equal(scooterGuides.length,5);
 for(const page of scooterGuides){
  const source=sourcePurchases.get(image(page).sourcePageId);assert.match(source.h1,/scooter purchased in /);
  if(/piaggio/.test(page.path))assert.match(source.h1,/^Piaggio MP3 /);
  provenance(image(page));
 }
 const ajs=allocated.filter(eligible).map(image).find(assigned=>assigned.sourcePageId?.includes('/ajs-'));
 assert.ok(ajs);assert.doesNotMatch(ajs.alt,/Hampshire|Kent|Sussex/);assert.equal(ajs.caption,'Purchase archive: AJS Cadwell 125.');
});

test('allocation is immutable, idempotent and deterministic when pages, stock and source pins are reversed',()=>{
 const before=JSON.stringify({pages,assets,pins});
 assert.deepEqual(byPath(withDistinctEditorialImages([...pages].reverse(),[...assets].reverse(),[...pins].reverse())),byPath(allocated));
 assert.deepEqual(withDistinctEditorialImages(allocated,assets,pins),allocated);
 assert.equal(JSON.stringify({pages,assets,pins}),before);
 assert.deepEqual(withEditorialImages(withEditorialImages(home,assets),assets),withEditorialImages(home,assets));
});

test('preexisting editorial photos are preserved and reserved instead of being duplicated elsewhere',()=>{
 const original=pages.find(page=>page.type==='guide'),reserved=image(allocated.find(page=>page.path===original.path));
 const existing={...original,modules:original.modules.map(section=>section.type==='bb-article'?{...section,fields:{...section.fields,image:reserved}}:section)};
 const inputs=pages.map(page=>page.path===original.path?existing:page),result=withDistinctEditorialImages(inputs,assets,pins);
 assert.strictEqual(result.find(page=>page.path===original.path),existing);
 const inner=result.filter(eligible);assert.equal(new Set(inner.map(page=>image(page).src)).size,75);
 const foreign={...original,brandId:'other-brand'};
 assert.strictEqual(withDistinctEditorialImages([foreign,...pages.filter(page=>page.type==='purchase')],assets,pins)[0],foreign);
});

test('duplicate photo hashes and pool exhaustion never cause repeated fallback images',()=>{
 const sources=pages.filter(page=>page.type==='purchase'&&!processSources.has(page.path)&&image(page).width>=1000&&image(page).height>=600&&image(page).width/image(page).height>=1.2).slice(0,2);
 const targets=pages.filter(page=>page.type==='guide').slice(0,2),firstPin=pins.find(pin=>pin.path==='public'+image(sources[0]).src);
 const aliasPins=pins.map(pin=>pin.path==='public'+image(sources[1]).src?{...pin,sha256:firstPin.sha256}:pin);
 const result=withDistinctEditorialImages([...targets,...sources],[],aliasPins).filter(page=>page.type==='guide');
 assert.equal(result.filter(page=>image(page)).length,1,'one available photo is used once, without a fabricated fallback');
 const missingProof=withDistinctEditorialImages(pages,[],[]);
 assert.ok(missingProof.every((page,index)=>page===pages[index]),'unprovenanced images are never inferred from path alone');
});

test('generated or foreign source candidates and unapproved/private stock cannot enter the assignment pool',()=>{
 const target=pages.find(page=>page.type==='guide'),source=pages.find(page=>page.type==='purchase'&&!processSources.has(page.path)&&image(page).width>=1000&&image(page).height>=600);
 const generated={...source,modules:source.modules.map(section=>section.type==='bb-article'?{...section,fields:{...section.fields,image:{...image(source),generated:true}}}:section)};
 for(const candidate of [generated,{...source,brandId:'other-brand'}]){
  const result=withDistinctEditorialImages([target,candidate],[],pins);assert.strictEqual(result[0],target);
 }
 const valid=assets.find(asset=>asset.id==='stock-triumph-brighton');assert.notStrictEqual(withEditorialImages(home,[valid]),home);
 const invalid=[{generated:true},{usage:'source-photograph'},{scene:'collection'},{sourceKind:'video-still'},
  {id:'stock-grey-van'},{sourcePageId:'/bike/fake-purchase/'},{sourceUrl:'https://example.test/photo'},
  {licenseUrl:''},{photographer:'Someone else'},{path:'/bike-buyer/private/grey-van.webp'},
  {path:'/bike-buyer/licensed/gray_van.webp'},{sha256:'bad'},{sourceSha256:''}];
 for(const patch of invalid)assert.strictEqual(withEditorialImages(home,[{...valid,...patch}]),home);
});
