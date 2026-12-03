import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';

const sql=readFileSync(new URL('../docs/operations/001-private-store.sql',import.meta.url),'utf8');
const project='ejtbbpiqwytcyvromalw';
const origin='https://bikebuyer-uk-production.vercel.app';
const columns={
 project_identity:['singleton','application','project_ref','schema_version','deployment_origin'],
 outbox:['id','brand','payload','payload_hash','receipt_hash','state','attempts','next_attempt_at','locked_until','lease_token','dealer_lead_id','error_code','created_at','updated_at','customer_reference','submitted_answers','reference_in_payload'],
 rate_windows:['key','count','expires_at'],
 photo_sessions:['owner_hash','created_at'],
 photos:['id','owner_hash','read_hash','bytes','width','height','submission_id','created_at','expires_at'],
 drafts:['id','token_hash','version','payload','created_at','updated_at','expires_at'],
};
async function fixture(marker=project,deploymentOrigin=origin){
 const db=new PGlite();
 await db.exec('create role anon;create role authenticated;create role service_role;create role unrelated_app;create table public.existing_dealeros_data(id integer primary key);');
 if(marker!==null)await db.query("select set_config('bbuk.expected_project_ref',$1,false)",[marker]);
 if(deploymentOrigin!==null)await db.query("select set_config('bbuk.deployment_origin',$1,false)",[deploymentOrigin]);
 return db;
}
async function install(){const db=await fixture();await db.exec(sql);return db;}

test('private store installs exactly the source queue/draft/photo model plus its read-only production identity',async()=>{
 const db=await install();try{
  const tables=(await db.query("select tablename from pg_tables where schemaname='bike_buyer_private' order by tablename")).rows.map(r=>r.tablename);
  assert.deepEqual(tables,Object.keys(columns).sort());
  for(const [table,expected] of Object.entries(columns)){
   const actual=(await db.query('select column_name from information_schema.columns where table_schema=$1 and table_name=$2 order by ordinal_position',['bike_buyer_private',table])).rows.map(r=>r.column_name);
   assert.deepEqual(actual,expected,table);
  }
  assert.deepEqual((await db.query('select * from bike_buyer_private.project_identity')).rows,[{singleton:true,application:'bikebuyer-uk-standalone',project_ref:project,schema_version:1,deployment_origin:origin}]);
  const role=(await db.query("select rolcanlogin,rolinherit,rolsuper,rolbypassrls,rolcreaterole,rolcreatedb,rolreplication,exists(select 1 from pg_auth_members m where m.member=r.oid) as member,exists(select 1 from pg_class c where c.relowner=r.oid) as owns_relation from pg_roles r where rolname='bbuk_website_app'")).rows[0];
  assert.deepEqual(role,{rolcanlogin:true,rolinherit:false,rolsuper:false,rolbypassrls:false,rolcreaterole:false,rolcreatedb:false,rolreplication:false,member:false,owns_relation:false});
  assert.equal((await db.query("select count(*)::int as n from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='bike_buyer_private' and c.relkind='r' and not c.relrowsecurity")).rows[0].n,0);
  assert.equal((await db.query("select to_regclass('bike_buyer_private.confirmation_emails') as email")).rows[0].email,null);
  assert.equal((await db.query("select to_regclass('public.existing_dealeros_data') is not null as preserved")).rows[0].preserved,true);
 }finally{await db.close();}
});

test('restricted runtime can persist enquiries, references, photos and drafts but cannot delete enquiries or mutate identity',async()=>{
 const db=await install();try{
  await db.exec('set role bbuk_website_app');
  assert.equal((await db.query('select project_ref from bike_buyer_private.project_identity')).rows[0].project_ref,project);
  await db.exec(`insert into bike_buyer_private.outbox(id,payload,payload_hash,receipt_hash,submitted_answers)
   values('synthetic-production','{"external_submission_id":"synthetic-production"}','synthetic-hash','synthetic-receipt','{"make":"Synthetic"}');`);
  const row=(await db.query('select customer_reference,reference_in_payload,state,attempts,submitted_answers from bike_buyer_private.outbox')).rows[0];
  assert.equal(row.customer_reference,'BBUK-100001');assert.equal(row.reference_in_payload,false);assert.equal(row.state,'pending');assert.equal(row.attempts,0);assert.deepEqual(row.submitted_answers,{make:'Synthetic'});
  await db.exec("update bike_buyer_private.outbox set state='processing',attempts=attempts+1,lease_token='synthetic-lease',locked_until=now()+interval '2 minutes'");
  await db.query('insert into bike_buyer_private.photo_sessions(owner_hash) values($1)',['a'.repeat(64)]);
  await db.query("insert into bike_buyer_private.photos(id,owner_hash,read_hash,bytes,width,height,submission_id) values('91000000-0000-4000-8000-000000000001',$1,$2,$3,100,100,'synthetic-production')",['a'.repeat(64),'b'.repeat(64),new Uint8Array([1,2,3])]);
  await db.query("insert into bike_buyer_private.drafts(id,token_hash,version,payload,expires_at) values('91000000-0000-4000-8000-000000000002',$1,1,'{}',now()+interval '7 days')",['c'.repeat(64)]);
  await db.exec("insert into bike_buyer_private.rate_windows(key,expires_at) values('synthetic',now()+interval '20 minutes')");
  await db.exec('delete from bike_buyer_private.photos;delete from bike_buyer_private.photo_sessions;delete from bike_buyer_private.drafts;delete from bike_buyer_private.rate_windows;');
  for(const statement of [
   'delete from bike_buyer_private.outbox',
   "update bike_buyer_private.project_identity set schema_version=2",
   'delete from bike_buyer_private.project_identity',
   `insert into bike_buyer_private.project_identity values(true,'bikebuyer-uk-standalone','ejtbbpiqwytcyvromalw',1,'${origin}')`,
   "select setval('bike_buyer_private.customer_reference_seq',1,true)",
   'select * from public.existing_dealeros_data',
  ])await assert.rejects(db.exec(statement),/permission denied/,statement);
  await assert.rejects(db.exec("insert into bike_buyer_private.outbox(id,brand,payload,payload_hash,receipt_hash) values('foreign','other-brand','{\"external_submission_id\":\"foreign\"}','h','r')"),/row-level security|check constraint/);
  assert.equal((await db.query('select count(*)::int as n from bike_buyer_private.outbox')).rows[0].n,1);
  await db.exec('reset role');
 }finally{await db.close();}
});

test('browser and unrelated roles cannot access private tables, and RLS still denies them when SELECT is added in the fixture',async()=>{
 const db=await install();try{
  for(const role of ['anon','authenticated','service_role','unrelated_app']){
   await db.exec(`set role ${role}`);
   for(const table of Object.keys(columns))await assert.rejects(db.query(`select * from bike_buyer_private.${table}`),/permission denied/);
   await db.exec('reset role');
  }
  // Test policy isolation independently of ACL denial. These grants are local
  // fixture-only and are never part of the production SQL.
  await db.exec('grant usage on schema bike_buyer_private to anon,authenticated,unrelated_app;grant select on all tables in schema bike_buyer_private to anon,authenticated,unrelated_app;');
  for(const role of ['anon','authenticated','unrelated_app']){
   await db.exec(`set role ${role}`);
   for(const table of Object.keys(columns))assert.deepEqual((await db.query(`select * from bike_buyer_private.${table}`)).rows,[],role+'/'+table);
   await db.exec('reset role');
  }
 }finally{await db.close();}
});

test('missing/wrong project selection or existing store/role aborts before provisioning',async()=>{
 for(const marker of [null,'lpyjmbfwaujtkpuktexb']){
  const db=await fixture(marker);try{
   await assert.rejects(db.exec(sql),/Verified DealerOS project selection/);await db.exec('rollback');
   assert.equal((await db.query("select exists(select 1 from pg_namespace where nspname='bike_buyer_private') as schema,exists(select 1 from pg_roles where rolname='bbuk_website_app') as role")).rows[0].schema,false);
   assert.equal((await db.query("select exists(select 1 from pg_roles where rolname='bbuk_website_app') as role")).rows[0].role,false);
  }finally{await db.close();}
 }
 for(const existing of ['create schema bike_buyer_private','create role bbuk_website_app']){
  const db=await fixture();try{
   await db.exec(existing);await assert.rejects(db.exec(sql),/Refusing an existing/);await db.exec('rollback');
   assert.equal((await db.query("select to_regclass('bike_buyer_private.outbox') as outbox")).rows[0].outbox,null);
   assert.equal((await db.query('select count(*)::int as n from public.existing_dealeros_data')).rows[0].n,0);
  }finally{await db.close();}
 }
 for(const invalidOrigin of [null,'http://bikebuyer.vercel.app','https://bikebuyer.vercel.app/','https://user:password@bikebuyer.vercel.app','https://sub.bikebuyer.vercel.app','https://bikebuyeruk.co.uk']){
  const db=await fixture(project,invalidOrigin);try{
   await assert.rejects(db.exec(sql),/Verified standalone Vercel deployment origin/);await db.exec('rollback');
   assert.equal((await db.query("select exists(select 1 from pg_namespace where nspname='bike_buyer_private') as present")).rows[0].present,false);
   assert.equal((await db.query("select exists(select 1 from pg_roles where rolname='bbuk_website_app') as present")).rows[0].present,false);
  }finally{await db.close();}
 }
});
