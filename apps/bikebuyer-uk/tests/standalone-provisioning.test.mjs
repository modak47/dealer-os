import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';
import {pgcrypto} from '@electric-sql/pglite/contrib/pgcrypto';
import {randomUUID,createHmac} from 'node:crypto';
import {authenticateWorker,consumeWorkerNonce,signWorkerResponse,workerRequestMessage,workerResponseMessage} from '../src/integrations/dealeros/worker-authentication.ts';

const read=name=>readFileSync(new URL('../docs/operations/'+name,import.meta.url),'utf8');
const origin='https://bikebuyer-uk-production.vercel.app';
async function fixture(){
 const db=new PGlite({extensions:{pgcrypto}});await db.exec('create schema extensions;create extension pgcrypto with schema extensions;create role anon;create role authenticated;');
 await db.query("select set_config('bbuk.expected_project_ref','ejtbbpiqwytcyvromalw',false),set_config('bbuk.deployment_origin',$1,false)",[origin]);await db.exec(read('001-private-store.sql'));
 await db.exec(`create schema vault;revoke all on schema vault from public;
  create table vault.secrets(id uuid primary key default gen_random_uuid(),name text unique not null,secret text not null,description text);
  create view vault.decrypted_secrets as select id,name,secret as decrypted_secret from vault.secrets;
  create function vault.create_secret(secret_value text,secret_name text,secret_description text) returns uuid language plpgsql set search_path=pg_catalog as $$declare result uuid;begin insert into vault.secrets(secret,name,description) values(secret_value,secret_name,secret_description) returning id into result;return result;end $$;
  revoke all on all tables in schema vault from public;revoke all on all functions in schema vault from public;`);
 return db;
}

test('runtime provisioning generates only on explicit invocation, stores bindings in Vault and refuses rotation',async()=>{
 const db=await fixture();try{
  await db.exec(read('002-runtime-provisioning.sql'));
  assert.equal((await db.query('select count(*)::int as n from vault.secrets')).rows[0].n,0);
  await assert.rejects(db.query('select bike_buyer_private.provision_website_runtime($1,6543)',['foreign.example.invalid']),/verified DealerOS Supabase pooler/);
  assert.equal((await db.query('select count(*)::int as n from vault.secrets')).rows[0].n,0);
  const result=(await db.query('select bike_buyer_private.provision_website_runtime($1,6543) as result',['aws-1-eu-west-2.pooler.supabase.com'])).rows[0].result;
  assert.deepEqual(Object.keys(result).sort(),['configured','database_url_secret','project_ref','rate_secret','role','worker_secret']);assert.equal(result.configured,true);
  assert.deepEqual((await db.query('select name from vault.secrets order by name')).rows.map(r=>r.name),['bbuk_website_rate_secret','bbuk_website_runtime_database_url','bbuk_website_worker_auth']);
  assert.equal((await db.query("select bool_and(length(secret)>=64) as strong from vault.secrets")).rows[0].strong,true);
  assert.equal((await db.query("select secret like 'postgresql://bbuk_website_app.ejtbbpiqwytcyvromalw:%@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?sslmode=verify-full' as correct_target from vault.secrets where name='bbuk_website_runtime_database_url'")).rows[0].correct_target,true);
  await assert.rejects(db.query('select bike_buyer_private.provision_website_runtime()'),/will not be rotated/);
  await db.exec('set role bbuk_website_app');await assert.rejects(db.query('select * from vault.decrypted_secrets'),/permission denied/);await assert.rejects(db.query('select bike_buyer_private.provision_website_runtime()'),/permission denied/);
 }finally{await db.close();}
});

test('Node and real PostgreSQL HMAC agree; requests bind method, target, time and one durable nonce',async()=>{
 const db=await fixture(),secret='synthetic-worker-secret-at-least-32-characters',now=Date.now();try{
  const context={method:'POST',target:origin+'/api/bike-buyer/delivery/',timestamp:String(Math.floor(now/1000)),nonce:randomUUID()};
  const signature=(await db.query("select encode(extensions.hmac(convert_to($1,'UTF8'),convert_to($2,'UTF8'),'sha256'),'hex') as signature",[workerRequestMessage(context),secret])).rows[0].signature;
  assert.equal(signature,createHmac('sha256',secret).update(workerRequestMessage(context)).digest('hex'));
  const headers={Authorization:'BBUK-HMAC-SHA256 '+signature,'X-BBUK-Worker-Time':context.timestamp,'X-BBUK-Worker-Nonce':context.nonce};
  const env={BBUK_LEADS_WORKER_SECRET:secret,BBUK_DEPLOYMENT_ORIGIN:origin};
  const request=(url=context.target,method='POST',extra={})=>new Request(url,{method,headers:{...headers,...extra},...(method==='POST'?{body:'{}'}:{})});
  assert.deepEqual(authenticateWorker(request(),env,now),{kind:'signed',context});
  for(const r of [request(origin+'/api/bike-buyer/maintenance/'),request(context.target.replace(origin,'https://foreign.vercel.app')),request(context.target,'GET'),request(context.target,'POST',{'X-BBUK-Worker-Nonce':randomUUID()}),request(context.target+'?override=1')])assert.equal(authenticateWorker(r,env,now),null);
  assert.equal(authenticateWorker(request(),env,now+121000),null);assert.deepEqual(authenticateWorker(new Request(context.target,{headers:{Authorization:'Bearer '+secret}}),env),{kind:'bearer'});
  await db.exec('set role bbuk_website_app');assert.equal(await consumeWorkerNonce(db,context),true);assert.equal(await consumeWorkerNonce(db,context),false);await db.exec('reset role');
  const body=JSON.stringify({result:null,summary:[],fixture:'UTF-8 µ photograph'});
  const pgAck=(await db.query("select encode(extensions.hmac(convert_to($1,'UTF8'),convert_to($2,'UTF8'),'sha256'),'hex') as signature",[workerResponseMessage(context,200,body),secret])).rows[0].signature;
  assert.equal(pgAck,signWorkerResponse(context,200,body,secret));assert.notEqual(pgAck,signWorkerResponse(context,200,body+' ',secret));assert.notEqual(pgAck,signWorkerResponse(context,503,body,secret));
 }finally{await db.close();}
});

test('owner scheduler uses supported HTTP1.6 setters, sends no reusable key and rejects forged response acknowledgements',async()=>{
 const db=await fixture();try{
  await db.query('insert into vault.secrets(name,secret) values($1,$2)',['bbuk_website_worker_auth','synthetic-worker-secret-at-least-32-characters']);
  const scheduler=read('003-private-scheduler.sql');
  const config=scheduler.match(/create table bike_buyer_private\.scheduler_configuration\([\s\S]*?revoke all on bike_buyer_private\.scheduler_configuration[^;]+;/)[0];await db.exec(config);
  await db.exec(`create schema bike_buyer_http;revoke all on schema bike_buyer_http from public;
   create type bike_buyer_http.http_method as enum('POST');
   create type bike_buyer_http.http_header as(field text,value text);
   create type bike_buyer_http.http_request as(method bike_buyer_http.http_method,uri text,headers bike_buyer_http.http_header[],content_type text,content text);
   create table bike_buyer_http.fake_response(status integer,body text,ack_mode text);insert into bike_buyer_http.fake_response values(200,'{"result":null,"summary":[],"photo_cleanup":"ok","dealer_photo_cleanup":"ok"}','valid');
   create table bike_buyer_http.fake_settings(key text primary key,value text);
   create table bike_buyer_http.received_requests(request jsonb,settings jsonb);
   create function bike_buyer_http.http_reset_curlopt() returns boolean language plpgsql as $$begin delete from bike_buyer_http.fake_settings;return true;end $$;
   create function bike_buyer_http.http_set_curlopt(option_name text,option_value text) returns boolean language plpgsql as $$begin if option_name not in ('CURLOPT_TIMEOUT_MS','CURLOPT_CONNECTTIMEOUT','CURLOPT_SSL_VERIFYPEER','CURLOPT_SSL_VERIFYHOST') then raise exception 'Unsupported HTTP1.6 option';end if;insert into bike_buyer_http.fake_settings values(option_name,option_value) on conflict(key) do update set value=excluded.value;return true;end $$;
   create function bike_buyer_http.http(request_value bike_buyer_http.http_request) returns table(status integer,headers bike_buyer_http.http_header[],content text) language plpgsql set search_path=pg_catalog as $$declare r bike_buyer_http.fake_response;nonce text;request_time text;secret_value text;ack text;body_value text;begin
    insert into bike_buyer_http.received_requests values(to_jsonb(request_value),(select jsonb_object_agg(key,value) from bike_buyer_http.fake_settings));
    select * into r from bike_buyer_http.fake_response;select h.value into nonce from unnest(request_value.headers) h where h.field='X-BBUK-Worker-Nonce';select h.value into request_time from unnest(request_value.headers) h where h.field='X-BBUK-Worker-Time';select secret into secret_value from vault.secrets where name='bbuk_website_worker_auth';
    ack:=encode(extensions.hmac(convert_to('BBUK-WORKER-ACK-V1'||chr(10)||'POST'||chr(10)||request_value.uri||chr(10)||request_time||chr(10)||nonce||chr(10)||r.status::text||chr(10)||encode(extensions.digest(convert_to(r.body,'UTF8'),'sha256'),'hex'),'UTF8'),convert_to(secret_value,'UTF8'),'sha256'),'hex');
    body_value:=case when r.ack_mode='tampered' then '{"result":null,"summary":[{"state":"delivered","count":999}]}' else r.body end;
    return query select r.status,case when r.ack_mode='unsigned' then array[]::bike_buyer_http.http_header[] else array[row('X-BBUK-Worker-Ack',ack)]::bike_buyer_http.http_header[] end,body_value;
   end $$;
   revoke all on all functions in schema bike_buyer_http from public;`);
  const wrapper=read('004-signed-scheduler-transport.sql').match(/create or replace function bike_buyer_private\.run_website_job\(job_kind text\)[\s\S]*?end \$\$;/)[0];await db.exec(wrapper);await db.exec('revoke all on function bike_buyer_private.run_website_job(text) from public,anon,authenticated,bbuk_website_app');
  assert.equal((await db.query("select bike_buyer_private.run_website_job('delivery') as status")).rows[0].status,0);assert.equal((await db.query('select count(*)::int as n from bike_buyer_http.received_requests')).rows[0].n,0);
  await db.exec('update bike_buyer_private.scheduler_configuration set delivery_enabled=true,maintenance_enabled=true,retention_enabled=true');
  assert.equal((await db.query("select bike_buyer_private.run_website_job('delivery') as status")).rows[0].status,200);
  const request=(await db.query('select request from bike_buyer_http.received_requests')).rows[0].request;assert.equal(request.uri,origin+'/api/bike-buyer/delivery/');assert.equal(request.headers[0].field,'Authorization');assert.equal(request.method,'POST');
  assert.doesNotMatch(JSON.stringify(request),/synthetic-worker-secret/);assert.match(request.headers[0].value,/^BBUK-HMAC-SHA256 [a-f0-9]{64}$/);
  const actualRequest=new Request(request.uri,{method:request.method,headers:Object.fromEntries(request.headers.map(h=>[h.field,h.value])),body:request.content});assert.equal(authenticateWorker(actualRequest,{BBUK_LEADS_WORKER_SECRET:'synthetic-worker-secret-at-least-32-characters',BBUK_DEPLOYMENT_ORIGIN:origin})?.kind,'signed');
  assert.deepEqual((await db.query('select settings from bike_buyer_http.received_requests')).rows[0].settings,{CURLOPT_TIMEOUT_MS:'100000',CURLOPT_CONNECTTIMEOUT:'10',CURLOPT_SSL_VERIFYPEER:'1',CURLOPT_SSL_VERIFYHOST:'2'});
  assert.equal((await db.query('select count(*)::int as n from bike_buyer_http.fake_settings')).rows[0].n,0);
  for(const mode of ['unsigned','tampered']){await db.query('update bike_buyer_http.fake_response set ack_mode=$1',[mode]);await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),/Standalone BikeBuyer worker unavailable/);}await db.exec("update bike_buyer_http.fake_response set ack_mode='valid'");
  await db.exec("update bike_buyer_http.fake_response set status=302,body='private transport details'");await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),error=>error.message==='Standalone BikeBuyer worker unavailable'&&!error.message.includes('private'));
  await db.exec("update bike_buyer_http.fake_response set status=200,body='{}'");await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),/Standalone BikeBuyer worker unavailable/);
  const validCleanup={photo_cleanup:'ok',dealer_photo_cleanup:'ok'};
  for(const body of [{result:{state:'unknown',id:'fixture'},summary:[]},{result:{state:'delivered'},summary:[]},{result:null,summary:[{state:'pending',count:-1}]},{result:null,summary:[{state:'pending',count:'1'}]},{result:null,summary:[{state:'unknown',count:1}]}]){await db.query('update bike_buyer_http.fake_response set body=$1',[JSON.stringify({...validCleanup,...body})]);await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),/Standalone BikeBuyer worker unavailable/);}
  // The endpoint may finish durable delivery and report a cleanup outage in a
  // signed 200. Cron must record that maintenance failure instead of success.
  for(const failure of [{photo_cleanup:'unavailable'},{dealer_photo_cleanup:'unavailable'},{photo_cleanup:'not-configured'},{dealer_photo_cleanup:'not-configured'},{photo_cleanup:null},{dealer_photo_cleanup:undefined}]){await db.query('update bike_buyer_http.fake_response set body=$1',[JSON.stringify({result:{state:'delivered',id:'fixture'},summary:[],...validCleanup,...failure})]);await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),/Standalone BikeBuyer worker unavailable/);}
  await db.query('update bike_buyer_http.fake_response set body=$1',[JSON.stringify({result:{state:'pending',id:'fixture'},summary:[{state:'pending',count:1,oldest_created_at:new Date().toISOString()}],...validCleanup})]);assert.equal((await db.query("select bike_buyer_private.run_website_job('delivery') as status")).rows[0].status,200);
  await db.exec("update bike_buyer_http.fake_response set body='{\"expiredDraftsRemoved\":0,\"expiredPhotosRemoved\":0}'");assert.equal((await db.query("select bike_buyer_private.run_website_job('maintenance') as status")).rows[0].status,200);
  await db.exec("update bike_buyer_http.fake_response set body='{\"redacted\":0}'");assert.equal((await db.query("select bike_buyer_private.run_website_job('retention') as status")).rows[0].status,200);
  await assert.rejects(db.query("select bike_buyer_private.run_website_job('alerts')"),/Invalid standalone job/);
  await db.exec('set role bbuk_website_app');await assert.rejects(db.query("select bike_buyer_private.run_website_job('delivery')"),/permission denied/);
 }finally{await db.close();}
});
