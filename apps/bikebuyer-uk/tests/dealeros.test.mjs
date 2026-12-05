import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';
import {createLead,validateAnswers,LeadValidationError} from '../src/integrations/dealeros/contract.ts';
import {sendLead,DeliveryError,retryDelay} from '../src/integrations/dealeros/client-core.ts';
import {saveSubmission,processOne,digest} from '../src/integrations/dealeros/outbox.ts';
const answers={make:'Honda',model:'CB500',year:'2020',mileage:'0',fname:'Test',lname:'Only',email:'test@example.invalid',phone:'07700 900123',postcode:'BN1 1AA',consent_terms:true};
const payload=()=>createLead(answers,'bbuk-test-001','2026-10-21T08:00:00Z','Test notice v1');
const environment={DEALEROS_BIKEBUYERUK_LEADS_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/leads',BIKEBUYERUK_LEADS_API_KEY:'x'.repeat(40)};
test('mapping preserves zero mileage, normalizes UK details, omits blanks and never invents optional fields',()=>{
 const p=createLead({...answers,reg:'ab12 cde',owners:'0',price:'3500.25',damage:''},'id-1','2026-10-21T08:00:00Z','notice');
 assert.equal(p.mileage,0);assert.equal(p.owners,0);assert.equal(p.reg,'AB12 CDE');assert.equal(p.price,'3500.25');assert.equal(p.consent_marketing,false);assert.ok(!('damage' in p));assert.deepEqual(p.images,[]);const blank=validateAnswers({...answers,owners:'  ',price:'  '});assert.ok(!('owners' in blank));assert.ok(!('price' in blank));
});
test('required answers, actual consent, UK postcode, unknown admin fields and price units are validated',()=>{
 for(const change of [{mileage:''},{consent_terms:'true'},{consent_terms:false},{year:'1800'},{postcode:'12345'},{source:'other'},{price:'3,50'},{price:'3500.123'},{mileage:-1},{consent_marketing:'true'}])assert.throws(()=>validateAnswers({...answers,...change}),LeadValidationError);
});
test('strict acknowledgement distinguishes delivered, duplicate, dry-run and malformed success',async()=>{
 for(const [status,duplicate] of [[201,false],[200,true]]){
  const result=await sendLead(payload(),{environment,fetcher:async(url,opts)=>{assert.equal(new URL(url).hostname,'dealer-os-ten.vercel.app');assert.equal(opts.redirect,'error');assert.equal(JSON.parse(opts.body).dry_run,false);return Response.json({ok:true,duplicate,source:'bike_buyer_uk',lead:{id:123,external_submission_id:payload().external_submission_id}},{status});}});assert.equal(result.leadId,'123');
 }
 assert.deepEqual(await sendLead(payload(),{dryRun:true,environment,fetcher:async()=>Response.json({ok:true,dry_run:true})}),{validated:true});
 for(const response of [{ok:true,dry_run:true},{ok:true,lead:{id:1}},{ok:true,duplicate:true,source:'another',lead:{id:1,external_submission_id:'wrong'}}])await assert.rejects(sendLead(payload(),{environment,fetcher:async()=>Response.json(response)}),DeliveryError);
});
test('HTTP classification survives invalid JSON, respects Retry-After, blocks redirects and invalid targets',async()=>{
 for(const status of [400,401,409,413,415,429,500]){try{await sendLead(payload(),{environment,fetcher:async()=>new Response('not json',{status,headers:{'Retry-After':'600'}})});assert.fail();}catch(e){assert.equal(e.status,status);assert.equal(e.retryable,status===429||status>=500);assert.equal(e.retryAfterSeconds,600);}}
 await assert.rejects(sendLead(payload(),{environment,fetcher:async()=>{throw Error('private network detail');}}),e=>e.message==='connection_failed');
 await assert.rejects(sendLead(payload(),{environment:{...environment,DEALEROS_BIKEBUYERUK_LEADS_URL:'http://unsafe.example/api/integrations/bikebuyeruk/leads'}}),DeliveryError);
 assert.ok(retryDelay(1,600,()=>0)>=600);
});
async function database(){const db=new PGlite();await db.exec(readFileSync(new URL('./fixtures/202610210001_bike_buyer_lead_outbox.sql',import.meta.url),'utf8'));return db;}
async function transaction(db,fn){await db.exec('begin');try{const r=await fn(db);await db.exec('commit');return r;}catch(e){await db.exec('rollback');throw e;}}
test('real PostgreSQL outbox persists exact payload, protects receipt and rejects changed replays',async()=>{
 const db=await database();try{
 const row=await transaction(db,d=>saveSubmission(d,payload(),'token-1','ip1'));assert.equal(row.state,'pending');assert.equal(row.receipt_hash,digest('token-1'));assert.equal(row.payload.mileage,0);
 const same=await transaction(db,d=>saveSubmission(d,payload(),'token-1','ip1'));assert.equal(same.id,row.id);
 await assert.rejects(transaction(db,d=>saveSubmission(d,{...payload(),model:'different'},'token-1','ip1')),e=>e.status===409);
 await assert.rejects(transaction(db,d=>saveSubmission(d,payload(),'wrong-token','ip1')),e=>e.status===409);
 assert.equal((await db.query('select count(*)::int as n from bike_buyer_private.outbox')).rows[0].n,1);
 }finally{await db.close();}
});
test('outbox retries transient delivery with unchanged payload, then records acknowledgement',async()=>{
 const db=await database();try{await transaction(db,d=>saveSubmission(d,payload(),'token','ip'));
 const transient=await processOne(db,async p=>{assert.deepEqual(p,payload());throw new DeliveryError(429,'http_429',600);});assert.equal(transient.state,'pending');
 assert.equal(await processOne(db,async()=>{assert.fail('Not due');}),null);
 await db.query("update bike_buyer_private.outbox set next_attempt_at=now()-interval '1 second'");
 const delivered=await processOne(db,async p=>{assert.deepEqual(p,payload());return {delivered:true,leadId:'88'};});assert.equal(delivered.state,'delivered');
 const row=(await db.query('select * from bike_buyer_private.outbox')).rows[0];assert.equal(row.attempts,2);assert.equal(row.dealer_lead_id,'88');
 assert.equal(await processOne(db,async()=>{assert.fail('Already delivered');}),null);
 }finally{await db.close();}
});
test('permanent failures stay saved; expired crash leases are recovered without fresh IDs',async()=>{
 const db=await database();try{await transaction(db,d=>saveSubmission(d,payload(),'token','ip'));await db.query("update bike_buyer_private.outbox set state='processing',locked_until=now()-interval '1 minute'");
 const result=await processOne(db,async()=>{throw new DeliveryError(401,'http_401');});assert.equal(result.state,'failed');assert.equal((await db.query('select payload from bike_buyer_private.outbox')).rows[0].payload.external_submission_id,payload().external_submission_id);
 assert.equal(await processOne(db,async()=>{assert.fail('Permanent error retried');}),null);
 }finally{await db.close();}
});
test('durable rate windows reject excess enquiries without saving a sixth lead',async()=>{
 const db=await database();try{for(let i=0;i<5;i++)await transaction(db,d=>saveSubmission(d,{...payload(),external_submission_id:`id-${i}`},`token-${i}`,'same-ip'));
 await assert.rejects(transaction(db,d=>saveSubmission(d,{...payload(),external_submission_id:'id-6'},'token-6','same-ip')),e=>e.status===429);
 assert.equal((await db.query('select count(*)::int as n from bike_buyer_private.outbox')).rows[0].n,5);
 }finally{await db.close();}
});
test('queue schema denies ungranted browser roles and supports a dedicated non-owner RLS runtime',async()=>{
 const db=await database();try{
 await db.exec("create role bbuk_test_runtime; create role bbuk_test_anon; grant usage on schema bike_buyer_private to bbuk_test_runtime; grant select,insert,update on bike_buyer_private.outbox to bbuk_test_runtime; grant select,insert,update on bike_buyer_private.rate_windows to bbuk_test_runtime; create policy runtime_leads on bike_buyer_private.outbox for all to bbuk_test_runtime using (brand='bike-buyer-uk') with check (brand='bike-buyer-uk'); create policy runtime_rates on bike_buyer_private.rate_windows for all to bbuk_test_runtime using(true) with check(true); set role bbuk_test_runtime;");
 await transaction(db,d=>saveSubmission(d,payload(),'token','ip'));assert.equal((await db.query('select count(*)::int as n from bike_buyer_private.outbox')).rows[0].n,1);
 await db.exec('reset role; set role bbuk_test_anon');await assert.rejects(db.query('select * from bike_buyer_private.outbox'),/permission denied/);await db.exec('reset role');
 }finally{await db.close();}
});
