import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {purchaseDisplay} from '../src/content/bike-buyer-purchase-display.ts';
import {homepagePurchaseCards} from '../src/content/homepage-purchase-cards.ts';
const root=new URL('../',import.meta.url),read=name=>JSON.parse(fs.readFileSync(new URL(`data/bike-buyer/${name}.json`,root),'utf8'));

test('purchase labels preserve recorded model and full collection place instead of inferring from historical slugs',()=>{
 const pages=read('staged-pages'),cards=homepagePurchaseCards(pages,read('media-provenance'));
 assert.equal(cards.length,199);
 for(const page of pages.filter(page=>page.type==='purchase')){
  const display=purchaseDisplay(page),card=cards.find(card=>card.pageId===page.path);
  assert(display.name&&display.location,page.path);assert.equal(card.title,display.name);assert.equal(card.collectionLabel,display.location);assert.equal(card.image.src,page.modules.find(module=>module.type==='bb-article').fields.image.src);
 }
 const bmw=pages.find(page=>page.path==='/bike/bmw-g310r-motorcycle-purchased-in-sittingbourne-kent/');
 assert.deepEqual(purchaseDisplay(bmw),{name:'BMW G 310 R',location:'Sittingbourne, Kent'});
 const pagham=pages.find(page=>page.path==='/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/');
 assert.equal(purchaseDisplay(pagham).location,'Pagham, West Sussex');
 assert.deepEqual(purchaseDisplay({type:'company',h1:'About us'}),{name:'About us',location:null});
 assert.deepEqual(purchaseDisplay({type:'purchase',h1:'Unverified source heading'}),{name:'Unverified source heading',location:null});
});

test('owner-supplied icons are decodable downscales with valid ICO frames and recorded provenance',async()=>{
 const provenance=read('branding/icon-provenance'),source=fs.readFileSync(new URL('data/bike-buyer/branding/bbuk-square-source.jpg',root));
 assert.equal(provenance.sourceSha256,createHash('sha256').update(source).digest('hex'));assert.equal(provenance.sourceSha256,'38829b21f396d242166f7243840095004bd81332d4ed3343b9935661a0ff5994');
 assert.deepEqual([provenance.sourceWidth,provenance.sourceHeight],[256,256]);assert.equal(provenance.upscaled,false);
 for(const size of [16,32,48,96,180,192]){const image=sharp(fs.readFileSync(new URL(`public/bike-buyer/branding/icon-${size}.png`,root))),info=await image.metadata();assert.equal(info.width,size);assert.equal(info.height,size);assert(size<=256);await image.raw().toBuffer();}
 const ico=fs.readFileSync(new URL('public/favicon.ico',root));assert.equal(ico.readUInt16LE(0),0);assert.equal(ico.readUInt16LE(2),1);assert.equal(ico.readUInt16LE(4),3);
 for(let index=0;index<3;index++){const entry=6+16*index,size=[16,32,48][index],bytes=ico.readUInt32LE(entry+8),offset=ico.readUInt32LE(entry+12);assert.equal(ico[entry],size);assert.equal(ico[entry+1],size);assert(offset+bytes<=ico.length);const info=await sharp(ico.subarray(offset,offset+bytes)).metadata();assert.equal(info.format,'png');assert.equal(info.width,size);}
});
