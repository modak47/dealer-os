import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root=new URL('../',import.meta.url);
const read=name=>JSON.parse(fs.readFileSync(new URL('data/bike-buyer/'+name+'.json',root),'utf8'));
const assets=read('editorial-media-20261203'),raw=read('staged-pages'),home=read('homepage-draft');
const image=page=>page.modules.find(module=>module.type==='bb-article')?.fields.image;
const eligible=page=>!page.sourceArchive&&['guide','faq','location','company'].includes(page.type)&&page.path!=='/about-us/company-information/';
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const approved={
 'stock-triumph-brighton':['https://unsplash.com/photos/a-red-and-black-motorcycle-parked-in-front-of-a-building-ltsqeqXTAz4','David S','Unsplash'],
 'stock-honda-cm125':['https://www.pexels.com/photo/honda-125-motorcycle-parked-beside-a-shop-13114459/','Bruno Charlier','Pexels'],
 'stock-ktm-duke390':['https://unsplash.com/photos/black-and-orange-sports-bike-HRM130IC-7A','Thomas Koppensteiner','Unsplash'],
 'stock-yamaha-sports':['https://unsplash.com/photos/black-yamaha-sports-bike-parked-on-parking-lot-yvjQ9kfIEA0','Zane Lee','Unsplash'],
 'stock-kawasaki-forest':['https://www.pexels.com/photo/a-green-kawasaki-ninja-8991394/','Alari Tammsalu','Pexels'],
 'stock-kawasaki-street':['https://www.pexels.com/photo/a-green-motorcycle-parked-on-the-road-5365737/','Kipras Zabeliauskas','Pexels'],
};
function applicationResult(code,{server=false}={}){
 return JSON.parse(execFileSync(process.execPath,[...(server?['--conditions=react-server']:[]),'--import','tsx','--input-type=module','-'],{
  input:code,cwd:fileURLToPath(root),encoding:'utf8',maxBuffer:32*1024*1024,
  env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://bikebuyer-uk-production.vercel.app',BBUK_PUBLIC_INDEXABLE:'false'},
 }));
}

test('all six approved licensed photographs fully decode and match file hashes, dimensions and publisher provenance',async()=>{
 assert.equal(assets.length,6);assert.equal(new Set(assets.map(asset=>asset.path)).size,6);
 assert.deepEqual(new Set(assets.map(asset=>asset.id)),new Set(Object.keys(approved)));
 await Promise.all(assets.map(async asset=>{
  const [sourceUrl,photographer,publisher]=approved[asset.id];
  assert.equal(asset.generated,false);assert.equal(asset.usage,'licensed-stock-photograph');
  assert.equal(asset.scene,'street');assert.equal(asset.sourceKind,'photograph');assert.equal(asset.sourcePageId,undefined);
  assert.equal(asset.sourceUrl,sourceUrl);assert.equal(asset.photographer,photographer);
  assert.equal(asset.licenseUrl,publisher==='Pexels'?'https://www.pexels.com/license/':'https://unsplash.com/license');
  assert.match(asset.caption,/^Stock photograph:/);
  assert.match(asset.sourceSha256,/^[0-9a-f]{64}$/);
  const bytes=fs.readFileSync(new URL('public'+asset.path,root));
  assert.equal(sha256(bytes),asset.sha256,asset.id+' optimized file hash');
  const decoded=await sharp(bytes,{failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  assert.equal(decoded.info.width,asset.width,asset.id+' width');assert.equal(decoded.info.height,asset.height,asset.id+' height');
  assert.ok(decoded.data.length>=asset.width*asset.height*3,asset.id+' complete pixel buffer');
 }));
});

test('all11 frozen source JSON files and all199 original purchase photographs retain their original hashes',()=>{
 const manifest=read('frontend-source-integrity');assert.equal(manifest.sourceCommit,'701d1b43a29303c0daec253ad902275f858be91e');
 const originals=manifest.files.filter(entry=>entry.path.startsWith('data/'));assert.equal(originals.length,11);
 for(const entry of originals){
  const bytes=fs.readFileSync(new URL(entry.path,root));
  assert.equal(sha256(entry.normalization==='lf'?bytes.toString('utf8').replaceAll('\r\n','\n'):bytes),entry.sha256,entry.path+' original hash');
 }
 const purchases=raw.filter(page=>page.type==='purchase');assert.equal(purchases.length,199);
 for(const page of purchases){
  const src=image(page).src,pin=manifest.files.find(entry=>entry.path==='public'+src);assert.ok(pin,page.path+' photo pin');
  assert.equal(sha256(fs.readFileSync(new URL('public'+src,root))),pin.sha256,page.path+' unchanged photo bytes');
 }
});

test('the real adapter has75 distinct images,37 unique guide photos and the original homepage process module',()=>{
 const pages=applicationResult("const imported=await import('./src/content/site-snapshot.ts');const source=imported.default??imported;console.log(JSON.stringify(source.sourcePages));");
 assert.equal(pages.length,617);assert.equal(new Set(pages.map(page=>page.path)).size,617);
 const byPath=new Map(pages.map(page=>[page.path,page])),inner=pages.filter(eligible),guides=inner.filter(page=>page.type==='guide');
 const sourcePurchases=new Map(raw.filter(page=>page.type==='purchase').map(page=>[page.path,page]));
 const pins=read('frontend-source-integrity').files,originalMedia=read('media-provenance');
 const processSources=new Set(home.modules.find(section=>section.type==='bb-process').fields.items.map(item=>originalMedia.find(asset=>asset.id===item.imageId).archivePageId));
 assert.equal(inner.length,75);assert.equal(new Set(inner.map(page=>image(page).src)).size,75);
 assert.equal(inner.filter(page=>image(page).sourcePageId).length,69);
 assert.equal(inner.filter(page=>assets.some(asset=>asset.path===image(page).src)).length,6);
 assert.equal(guides.length,37);assert.equal(new Set(guides.map(page=>image(page).src)).size,37);
 const hashes=[];
 for(const page of inner){
  const assigned=image(page);
  if(assigned.sourcePageId){
   const source=sourcePurchases.get(assigned.sourcePageId);assert.ok(source,page.path+' recorded source');
   assert.ok(!processSources.has(source.path),'process purchase identities stay reserved');
   const original=image(source);
   for(const key of ['src','width','height'])assert.equal(assigned[key],original[key],page.path+' '+key);
   const model=source.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)[1];
   assert.equal(assigned.caption,'Purchase archive: '+model+'.');
   assert.equal(assigned.alt,model+' from the Bike Buyer UK purchase archive');
   const hash=pins.find(pin=>pin.path==='public'+original.src).sha256;assert.equal(assigned.sourceImageSha256,hash);hashes.push(hash);
  }else{
   const asset=assets.find(item=>item.path===assigned.src);assert.ok(asset,page.path);
   assert.deepEqual(assigned,{src:asset.path,width:asset.width,height:asset.height,alt:asset.alt,caption:asset.caption});hashes.push(asset.sha256);
  }
 }
 assert.equal(new Set(hashes).size,75,'all75 rendered assignments have different pinned image bytes');
 for(let start=0;start<guides.length;start+=12){
  const cards=guides.slice(start,start+12);assert.equal(new Set(cards.map(page=>image(page).src)).size,cards.length);
  assert.ok(cards.every(page=>image(page).sourcePageId),'every blog card has an actual purchase source');
 }
 const correctedScooters=new Set([
  '/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/',
  '/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/',
 ]);
 for(const page of raw.filter(page=>page.type==='purchase')){
  const effective=byPath.get(page.path);assert.ok(effective,page.path);
  const scooterCopy=value=>correctedScooters.has(page.path)?value.replace(/motorcycle/gi,word=>word==='Motorcycle'?'Scooter':'scooter'):value;
  const originalImage=image(page);
  assert.deepEqual(image(effective),{...originalImage,alt:scooterCopy(originalImage.alt)},page.path+' original photo and corrected classification');
  for(const field of ['path','type'])assert.equal(effective[field],page[field],page.path+' '+field);
  for(const field of ['h1','title'])assert.equal(effective[field],scooterCopy(page[field]),page.path+' '+field);
 }
 const effectiveHome=byPath.get('/');
 assert.deepEqual(effectiveHome.modules.find(section=>section.type==='bb-process'),home.modules.find(section=>section.type==='bb-process'));
 assert.deepEqual(effectiveHome.modules.find(section=>section.type==='bb-guides').fields.items.map(item=>item.imageId),
  ['stock-triumph-brighton','stock-yamaha-sports','stock-kawasaki-forest']);
 assert.equal(effectiveHome.modules.find(section=>section.type==='bb-team').fields.imageId,'stock-triumph-brighton');
 for(const type of ['bb-hero','bb-purchases'])assert.deepEqual(effectiveHome.modules.find(section=>section.type===type),home.modules.find(section=>section.type===type));
});

test('real guide and collection metadata use the assigned original photo and truthful source caption',()=>{
 const paths=['/motorbike-valuation/','/faqs/payment-and-collection/'];
 const code=[
  "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);",
  // Only request-specific nonce access is stubbed; page adapters and SEO generation are real.
  "const headerModule=require.resolve('next/headers');require(headerModule);require.cache[headerModule].exports={headers:async()=>new Headers({'x-nonce':'editorial-metadata-test'})};globalThis.React=require('react');",
  "const sourceImport=await import('./src/content/site-snapshot.ts');const source=sourceImport.default??sourceImport;",
  "const seoImport=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=seoImport.default??seoImport;",
  "const records=[];for(const path of ['/motorbike-valuation/','/faqs/payment-and-collection/']){const page=source.sourcePage(path),metadata=seo.designMetadata(path),element=await seo.PreviewSeo({path,title:page.title,page});records.push({path,metadata,image:page.modules.find(section=>section.type==='bb-article').fields.image,graph:JSON.parse(element.props.dangerouslySetInnerHTML.__html)['@graph']});}console.log(JSON.stringify(records));",
 ].join('\n');
 const result=applicationResult(code,{server:true});assert.deepEqual(result.map(record=>record.path),paths);
 for(const record of result){
  const assigned=record.image,source=raw.find(page=>page.path===assigned.sourcePageId);
  const stock=assets.find(asset=>asset.path===assigned.src);
  assert.ok(source?.type==='purchase'||stock,record.path+' real photograph provenance');
  const expectedUrl='https://bikebuyer-uk-production.vercel.app'+assigned.src;
  assert.deepEqual(record.metadata.openGraph.images[0],{url:expectedUrl,width:assigned.width,height:assigned.height,alt:assigned.alt});
  assert.deepEqual(record.metadata.twitter.images,[expectedUrl]);
  const schema=record.graph.find(item=>item['@type']==='WebPage').primaryImageOfPage;
  assert.equal(schema.url,expectedUrl);assert.equal(schema.width,assigned.width);assert.equal(schema.height,assigned.height);
  assert.equal(schema.caption,assigned.caption);
  if(source){
   assert.equal(assigned.src,image(source).src);const model=source.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)[1];
   assert.equal(schema.caption,'Purchase archive: '+model+'.');
  }else assert.equal(schema.caption,stock.caption);
  assert.doesNotMatch(schema.caption,/our staff|our van|video still/i);assert.equal(record.metadata.robots.index,false);
 }
});

test('the original Triumph leads the six-photo hero and supplies matching homepage metadata',()=>{
 const original=read('media-provenance').find(asset=>asset.id==='hero-triumph-street-twin-photo');
 assert.equal(original.generated,false);assert.equal(original.usage,'source-photograph');
 assert.equal(sha256(fs.readFileSync(new URL('public'+original.path,root))),original.sha256);
 const result=applicationResult([
  "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);const headerModule=require.resolve('next/headers');require(headerModule);require.cache[headerModule].exports={headers:async()=>new Headers({'x-nonce':'hero-test'})};globalThis.React=require('react');",
  "const sourceImport=await import('./src/content/site-snapshot.ts');const source=sourceImport.default??sourceImport;const seoImport=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=seoImport.default??seoImport;",
  "const photoImport=await import('./src/content/bike-buyer-photography.ts');const photos=photoImport.default??photoImport;const page=source.sourcePage('/');const element=await seo.PreviewSeo({path:'/',page});console.log(JSON.stringify({photos:photos.heroPhotos,metadata:seo.designMetadata('/'),graph:JSON.parse(element.props.dangerouslySetInnerHTML.__html)['@graph']}));",
 ].join('\n'),{server:true});
 assert.deepEqual(result.photos.map(photo=>photo.id),['hero-triumph-street-twin-photo','stock-triumph-brighton','stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-forest','stock-kawasaki-street']);
 assert.equal(new Set(result.photos.map(photo=>photo.src)).size,6);
 const expected={id:original.id,src:original.path,width:1440,height:1080,alt:'Red Triumph Street Twin photographed beside a flint wall',caption:'Purchase archive: Triumph Street Twin.'};
 assert.deepEqual(result.photos[0],expected);
 const url='https://bikebuyer-uk-production.vercel.app'+original.path;
 assert.deepEqual(result.metadata.openGraph.images[0],{url,width:1440,height:1080,alt:expected.alt});
 assert.deepEqual(result.metadata.twitter.images,[url]);
 const schema=result.graph.find(node=>node['@type']==='WebPage').primaryImageOfPage;
 assert.equal(schema.url,url);assert.equal(schema.width,1440);assert.equal(schema.height,1080);assert.equal(schema.caption,expected.caption);
});

test('the public registry and public filenames contain no private van material or fabricated purchase claims',()=>{
 for(const asset of assets){
  assert.doesNotMatch(JSON.stringify(asset),/(?:grey|gray)[-_ ]?van|private[-_/ ]preview/i);
  assert.doesNotMatch(asset.caption,/our purchase archive|our staff|our van|Illustrative|video still/i);
  assert.ok(!raw.some(page=>image(page)?.src===asset.path),'approved online photos do not overwrite source archive assets');
 }
 const publicNames=fs.readdirSync(new URL('public/',root),{recursive:true});
 assert.ok(!publicNames.some(name=>/(?:grey|gray)[-_ ]?van/i.test(name)),'no private grey-van image is present in the public tree');
});
