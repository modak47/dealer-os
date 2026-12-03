import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';
import sharp from 'sharp';
import {normalisePhoto,savePhoto,claimPhotos,cleanupPhotos} from '../src/integrations/dealeros/photos.ts';
import {reserveLookupRate} from '../src/integrations/dealeros/shared-rate.ts';
const origin='https://preview.example.test',owner='a'.repeat(64);
async function db(){const d=new PGlite();for(const m of ['202610210001_bike_buyer_lead_outbox','202610230002_bike_buyer_photos'])await d.exec(readFileSync(new URL(`./fixtures/${m}.sql`,import.meta.url),'utf8'));return d;}
const picture=()=>sharp({create:{width:160,height:120,channels:3,background:'#03ff02'}}).png().toBuffer();
test('photos are decoded, resized and re-encoded; mismatched signatures, SVG, broken and oversized files rejected',async()=>{
 const source=await picture(),photo=await normalisePhoto(source,'image/png'),meta=await sharp(photo.bytes).metadata();assert.equal(meta.format,'jpeg');assert.equal(meta.width,160);assert.equal(meta.exif,undefined);assert.equal(meta.iptc,undefined);
 for(const [bytes,type] of [[source,'image/jpeg'],[Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'),'image/svg+xml'],[source.subarray(0,20),'image/png'],[Buffer.alloc(9*1024*1024),'image/png']])await assert.rejects(normalisePhoto(bytes,type),e=>e.status===415);
 const large=await sharp({create:{width:6000,height:5000,channels:3,background:'white'}}).png().toBuffer();await assert.rejects(normalisePhoto(large,'image/png'));
});
test('private photos require ownership and read capability, attach atomically and cannot be removed after submission',async()=>{
 const d=await db();try{
  const photo=await normalisePhoto(await picture(),'image/png'),ref=await savePhoto(d,owner,photo,origin);assert.match(ref.url,/^https:\/\/preview\.example\.test\/api\/bike-buyer\/photos\/[a-f0-9-]+\?key=[a-f0-9]{64}$/);
  await d.query("insert into bike_buyer_private.outbox(id,payload,payload_hash,receipt_hash) values('synthetic-photo-test','{\"external_submission_id\":\"synthetic-photo-test\"}','h','r')");
  await assert.rejects(claimPhotos(d,[ref],'b'.repeat(64),'synthetic-photo-test',origin),e=>e.status===400);
  await assert.rejects(claimPhotos(d,[{...ref,url:ref.url.replace('preview.example.test','evil.example')}],owner,'synthetic-photo-test',origin));
  assert.deepEqual(await claimPhotos(d,[ref],owner,'synthetic-photo-test',origin),[ref.url]);assert.deepEqual(await claimPhotos(d,[ref],owner,'synthetic-photo-test',origin),[ref.url]);
  await assert.rejects(claimPhotos(d,[ref,ref],owner,'synthetic-photo-test',origin));
  assert.equal((await d.query('delete from bike_buyer_private.photos where id=$1 and submission_id is null returning id',[ref.id])).rows.length,0);
  await d.exec('create role anonymous_photo_test;set role anonymous_photo_test;');await assert.rejects(d.query('select * from bike_buyer_private.photos'),/permission denied/);await d.exec('reset role');
 }finally{await d.close();}
});
test('abandoned uploads expire; delivered images obey retention; unresolved saved enquiries are retained',async()=>{
 const d=await db();try{
  const photo=await normalisePhoto(await picture(),'image/png');const abandoned=await savePhoto(d,owner,photo,origin);await d.query("update bike_buyer_private.photos set expires_at=now()-interval '1 day' where id=$1",[abandoned.id]);assert.equal(await cleanupPhotos(d,30),1);
  const delivered=await savePhoto(d,owner,photo,origin),failed=await savePhoto(d,owner,photo,origin);
  for(const [id,state] of [['synthetic-delivered','delivered'],['synthetic-failed','failed']])await d.query("insert into bike_buyer_private.outbox(id,payload,payload_hash,receipt_hash,state,updated_at) values($1,jsonb_build_object('external_submission_id',$1::text),'h','r',$2,now()-interval '40 days')",[id,state]);
  await claimPhotos(d,[delivered],owner,'synthetic-delivered',origin);await claimPhotos(d,[failed],owner,'synthetic-failed',origin);assert.equal(await cleanupPhotos(d,30),1);assert.equal((await d.query('select id from bike_buyer_private.photos')).rows[0].id,failed.id);
 }finally{await d.close();}
});
test('durable lookup windows are shared by separate invocations and reset by window rather than process restart',async()=>{
 const d=await db();try{const t=1800000000000;for(let i=0;i<3;i++)assert.equal(await reserveLookupRate(d,'client-one',t),true);assert.equal(await reserveLookupRate(d,'client-one',t),false);assert.equal(await reserveLookupRate(d,'client-two',t),true);assert.equal(await reserveLookupRate(d,'client-one',t+600000),true);for(let i=0;i<16;i++)assert.equal(await reserveLookupRate(d,'another-'+i,t),true);assert.equal(await reserveLookupRate(d,'global-blocked',t),false);await d.query('update bike_buyer_private.rate_windows set count=250 where key=$1',[`vrm:${Math.floor(t/86400000)}:global-day`]);assert.equal(await reserveLookupRate(d,'daily-blocked',t+120000),false);const day=(await d.query('select expires_at from bike_buyer_private.rate_windows where key=$1',[`vrm:${Math.floor(t/86400000)}:global-day`])).rows[0];assert.ok(new Date(day.expires_at).getTime()-Date.now()>86400000,'Daily counter survives short-window cleanup');}finally{await d.close();}
});
test('photo storage budget and per-draft count fail closed before allowing the database to fill',async()=>{
 const d=await db();try{const photo=await normalisePhoto(await picture(),'image/png');await savePhoto(d,owner,photo,origin);await assert.rejects(savePhoto(d,'b'.repeat(64),photo,origin,photo.bytes.length),e=>e.status===503);for(let i=0;i<9;i++)await savePhoto(d,owner,photo,origin);await assert.rejects(savePhoto(d,owner,photo,origin),e=>e.code==='photo_limit');assert.equal((await d.query('select count(*)::int as count from bike_buyer_private.photos')).rows[0].count,10);}finally{await d.close();}
});
test('lost photo acknowledgement replays the same photo, rejects changed bytes/foreign reuse and permits one bounded safe replacement slot',async()=>{
 const d=await db();try{
 const photo=await normalisePhoto(await picture(),'image/png'),requestId='91000000-0000-4000-8000-000000000020';const a=await savePhoto(d,owner,photo,origin,100*1024*1024,{requestId});const replay=await savePhoto(d,owner,photo,origin,100*1024*1024,{requestId});assert.deepEqual(replay,a);assert.equal((await d.query('select count(*)::int as n from bike_buyer_private.photos')).rows[0].n,1);
 await assert.rejects(savePhoto(d,owner,{...photo,bytes:Buffer.from('changed')},origin,100*1024*1024,{requestId}),e=>e.code==='photo_conflict');await assert.rejects(savePhoto(d,'b'.repeat(64),photo,origin,100*1024*1024,{requestId}),e=>e.code==='photo_conflict');
 for(let i=0;i<9;i++)await savePhoto(d,owner,photo,origin);const replacement=await savePhoto(d,owner,photo,origin,100*1024*1024,{requestId:'91000000-0000-4000-8000-000000000021',replaceId:a.id});assert.equal((await d.query('select count(*)::int as n from bike_buyer_private.photos')).rows[0].n,11,'Original retained until acknowledged replacement can be removed safely');await assert.rejects(savePhoto(d,owner,photo,origin,100*1024*1024,{replaceId:a.id}),e=>e.code==='photo_limit');await d.query('delete from bike_buyer_private.photos where id=$1',[a.id]);assert.deepEqual(await savePhoto(d,owner,photo,origin,100*1024*1024,{requestId:replacement.id,replaceId:a.id}),replacement,'replay still succeeds after original removal');
 }finally{await d.close();}
});
