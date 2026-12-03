import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';

const original=readFileSync(new URL('./fixtures/dealeros-photo-transfer-original.sql',import.meta.url),'utf8');
const migration=readFileSync(new URL('../docs/operations/005-receiver-photo-capacity.sql',import.meta.url),'utf8');
const MiB=1048576;
const id=n=>`91000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
const photo=(n,bytes=100)=>({id:id(n),sha256:'a'.repeat(64),byte_size:bytes,width:100,height:100});
async function fixture({project='ejtbbpiqwytcyvromalw',budget='200'}={}){
 const db=new PGlite();
 await db.exec(`create role anon;create role authenticated;create role service_role bypassrls;create role bbuk_website_app;
  create table public.website_leads(id bigint primary key,lead_source text,external_submission_id text);
  create table public.lead_photos(id uuid primary key,website_lead_id bigint references public.website_leads(id),storage_bucket text,storage_path text,content_type text,byte_size integer,width integer,height integer,sort_order integer,status text,upload_key text);
  alter table public.lead_photos enable row level security;
  grant select,insert,update on public.website_leads,public.lead_photos to service_role;
  create schema bike_buyer_private;
  create table bike_buyer_private.project_identity(singleton boolean,application text,project_ref text,schema_version integer);
  insert into bike_buyer_private.project_identity values(true,'bikebuyer-uk-standalone','ejtbbpiqwytcyvromalw',1);
  insert into public.website_leads values(1,'bike_buyer_uk','one'),(2,'bike_buyer_uk','two'),(3,'motorgeeks','foreign');`);
 await db.exec(original);
 if(project!==null)await db.query("select set_config('bbuk.expected_project_ref',$1,false)",[project]);
 if(budget!==null)await db.query("select set_config('bbuk.receiver_photo_budget_mib',$1,false)",[budget]);
 return db;
}
async function transfer(db,lead,external,action,photos){return db.query('select public.bbuk_photo_transfer($1,$2,$3,$4::jsonb) as result',[lead,external,action,JSON.stringify(photos)]);}
async function functionMetadata(db){return (await db.query("select proowner,proacl,prosecdef,proconfig from pg_proc where oid='public.bbuk_photo_transfer(bigint,text,text,jsonb)'::regprocedure")).rows[0];}

test('bounded quota replaces only the receiver allowance while preserving its owner, ACL and invoker settings',async()=>{
 const db=await fixture();try{
  const before=await functionMetadata(db);
  await db.exec(migration);
  assert.deepEqual(await functionMetadata(db),before);
  assert.equal((await db.query('select budget_bytes::text as bytes from public.bikebuyeruk_photo_capacity')).rows[0].bytes,String(200*MiB));
  await db.exec('set role service_role');
  assert.equal((await db.query('select budget_bytes::text as bytes from public.bikebuyeruk_photo_capacity')).rows[0].bytes,String(200*MiB));
  await assert.rejects(db.exec('update public.bikebuyeruk_photo_capacity set budget_bytes=52428800'),/permission denied/);
  await db.exec('reset role');
  for(const role of ['anon','authenticated','bbuk_website_app']){
   await db.exec(`set role ${role}`);
   await assert.rejects(db.exec('select * from public.bikebuyeruk_photo_capacity'),/permission denied/);
   await assert.rejects(transfer(db,1,'one','reserve',[photo(90)]),/permission denied/);
   await db.exec('reset role');
  }
 }finally{await db.close();}
});

test('receiver counts completed and incomplete BikeBuyer reservations, accepts exactly 200 MiB, excludes other prefixes and reuses an existing reservation',async()=>{
 const db=await fixture();try{
  await db.exec(migration);
  for(let n=1;n<=45;n++)await db.query("insert into public.lead_photos(id,website_lead_id,storage_bucket,storage_path,byte_size,status) values($1,1,'motorgeeks-seller-photos',$2,$3,$4)",[id(n),`bike-buyer-uk/1/${n}.jpg`,4*MiB,n%2?'uploading':'uploaded']);
  await db.query("insert into public.lead_photos(id,website_lead_id,storage_bucket,storage_path,byte_size,status) values($1,3,'motorgeeks-seller-photos','motor-geeks/foreign.jpg',$2,'uploaded')",[id(500),900*MiB]);
  const batch=Array.from({length:5},(_,n)=>photo(100+n,4*MiB));
  await db.exec('set role service_role');
  assert.deepEqual((await transfer(db,1,'one','reserve',batch)).rows[0].result,{complete:false,removed:false});
  await assert.rejects(transfer(db,2,'two','reserve',[photo(200,1)]),error=>error.code==='PT503');
  // An immutable reservation replay does not consume another allowance.
  assert.deepEqual((await transfer(db,1,'one','reserve',batch)).rows[0].result,{complete:false,removed:false});
  await db.exec('reset role');
  assert.equal((await db.query("select sum(byte_size)::text as bytes from public.lead_photos where storage_path like 'bike-buyer-uk/%' and status<>'removed'")).rows[0].bytes,String(200*MiB));
 }finally{await db.close();}
});

test('ownership, immutable manifests and 30-day completed-only expiry are unchanged; missing config fails closed',async()=>{
 const db=await fixture();try{
  await db.exec(migration);await db.exec('set role service_role');
  await assert.rejects(transfer(db,3,'foreign','reserve',[photo(1)]),error=>error.code==='42501');
  await assert.rejects(transfer(db,1,'wrong-submission','reserve',[photo(1)]),error=>error.code==='42501');
  const batch=[photo(1),photo(2)];await transfer(db,1,'one','reserve',batch);
  await assert.rejects(transfer(db,1,'one','reserve',[photo(1,101),photo(2)]),error=>error.code==='PT409');
  await assert.rejects(transfer(db,1,'one','complete',batch),error=>error.code==='PT409');
  await db.exec('reset role');await db.exec("update public.bikebuyeruk_photo_transfers set created_at=now()-interval '31 days'");await db.exec('set role service_role');
  await assert.rejects(transfer(db,1,'one','expire',batch),error=>error.code==='PT409');
  for(const item of batch)await transfer(db,1,'one','ack',[item]);
  await transfer(db,1,'one','complete',batch);
  await assert.rejects(transfer(db,1,'one','expire',batch),error=>error.code==='PT409');
  await db.exec('reset role');await db.exec("update public.bikebuyeruk_photo_transfers set completed_at=now()-interval '31 days'");await db.exec('set role service_role');
  await transfer(db,1,'one','expire',batch);
  assert.equal((await db.query("select count(*)::int as n from public.lead_photos where status='removed'")).rows[0].n,2);
  await db.exec('reset role');await db.exec('delete from public.bikebuyeruk_photo_capacity');await db.exec('set role service_role');
  await assert.rejects(transfer(db,2,'two','reserve',[photo(3)]),error=>error.code==='PT503');
  await db.exec('reset role');
 }finally{await db.close();}
});

test('wrong target, missing/unbounded choice, changed function or execution scope and repeated installation abort atomically',async()=>{
 const cases=[{project:'lpyjmbfwaujtkpuktexb'},{project:null},{budget:null},{budget:'201'},{budget:'49'},{budget:'invalid'}];
 for(const config of cases){const db=await fixture(config);try{
  await assert.rejects(db.exec(migration),/Verified DealerOS|allowance/);await db.exec('rollback');
  assert.equal((await db.query("select to_regclass('public.bikebuyeruk_photo_capacity') as quota")).rows[0].quota,null);
 }finally{await db.close();}}
 for(const change of ['alter function public.bbuk_photo_transfer(bigint,text,text,jsonb) security definer','grant execute on function public.bbuk_photo_transfer(bigint,text,text,jsonb) to anon']){
  const db=await fixture();try{await db.exec(change);await assert.rejects(db.exec(migration),/definition differs|execution scope/);await db.exec('rollback');
   assert.equal((await db.query("select to_regclass('public.bikebuyeruk_photo_capacity') as quota")).rows[0].quota,null);
  }finally{await db.close();}
 }
 const db=await fixture();try{
  await db.exec(migration);const before=await functionMetadata(db);
  await assert.rejects(db.exec(migration),/requires inspection/);await db.exec('rollback');
  assert.deepEqual(await functionMetadata(db),before);
  await assert.rejects(db.exec('update public.bikebuyeruk_photo_capacity set budget_bytes=209715201'),/check constraint/);
 }finally{await db.close();}
});
