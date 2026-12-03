import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {randomUUID,createHash} from 'node:crypto';
import {PGlite} from '@electric-sql/pglite';
import sharp from 'sharp';
import {storeConfiguration,assertStoreIdentity} from '../src/integrations/dealeros/store-configuration.ts';
import {createLead} from '../src/integrations/dealeros/contract.ts';
import {saveReferencedSubmission} from '../src/integrations/dealeros/references.ts';
import {normalisePhoto,savePhoto,claimPhotos} from '../src/integrations/dealeros/photos.ts';
import {writeDraft,readDraft} from '../src/integrations/dealeros/drafts.ts';
import {processOne} from '../src/integrations/dealeros/outbox.ts';
import {sendLeadWithPhotos} from '../src/integrations/dealeros/photo-delivery.ts';
import {redactDelivered} from '../src/integrations/dealeros/retention.ts';
import {enquiryNotice} from '../src/integrations/dealeros/enquiry-notice.ts';
import {CURRENT_VALUATION_NOTICE,PREVIOUS_VALUATION_NOTICE} from '../src/content/valuation-notice.ts';
import {acceptEnquiry} from '../src/integrations/dealeros/acceptance.ts';

const origin='https://bikebuyer-uk-production.vercel.app';
const project='ejtbbpiqwytcyvromalw';
const environment={BBUK_LEADS_ACCEPT:'true',BBUK_PHOTO_DELIVERY:'dealeros-storage',BBUK_DEPLOYMENT_ORIGIN:origin,BBUK_LEADS_ORIGIN:origin,BBUK_LEADS_DATABASE_URL:`postgresql://bbuk_website_app:synthetic@db.${project}.supabase.co:5432/postgres?sslmode=verify-full`,BBUK_LEADS_DATABASE_ROLE:'bbuk_website_app',BBUK_LEADS_RATE_SECRET:'synthetic-rate-secret-at-least-32-characters',BBUK_LEADS_DATABASE_CA:'synthetic-public-ca',DEALEROS_BIKEBUYERUK_LEADS_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/leads',BIKEBUYERUK_LEADS_API_KEY:'synthetic-api-key-at-least-32-characters'};
const answers={make:'Synthetic',model:'Standalone fixture',year:'2021',mileage:'0',fname:'Synthetic',lname:'Fixture',email:'fixture@example.invalid',phone:'07700900123',postcode:'BN1 1AA',consent_terms:true};
const schema=readFileSync(new URL('../docs/operations/001-private-store.sql',import.meta.url),'utf8');
async function fixture(){const db=new PGlite();await db.exec('create role anon;create role authenticated;');await db.query("select set_config('bbuk.expected_project_ref',$1,false),set_config('bbuk.deployment_origin',$2,false)",[project,origin]);await db.exec(schema);return db;}

test('runtime configuration accepts only the restricted DealerOS project connection with verified TLS',()=>{
 assert.equal(storeConfiguration(environment).deploymentOrigin,origin);
 assert.equal(storeConfiguration({...environment,BBUK_LEADS_DATABASE_URL:`postgresql://bbuk_website_app.${project}:synthetic@aws-0-eu-west-2.pooler.supabase.com:5432/postgres?sslmode=verify-full`}).local,false);
 for(const change of [{BBUK_LEADS_DATABASE_URL:environment.BBUK_LEADS_DATABASE_URL.replace(project,'lpyjmbfwaujtkpuktexb')},{BBUK_LEADS_DATABASE_ROLE:'bbuk_leads_app'},{BBUK_LEADS_DATABASE_URL:environment.BBUK_LEADS_DATABASE_URL+'&host=db.lpyjmbfwaujtkpuktexb.supabase.co'},{BBUK_LEADS_DATABASE_URL:environment.BBUK_LEADS_DATABASE_URL+'&user=postgres'},{BBUK_LEADS_DATABASE_URL:environment.BBUK_LEADS_DATABASE_URL.replace('verify-full','require')},{BBUK_LEADS_DATABASE_CA:''},{BBUK_DEPLOYMENT_ORIGIN:'https://arbitrary.example.invalid'},{BBUK_DEPLOYMENT_ORIGIN:origin+'/'},{BBUK_PHOTO_DELIVERY:'capability-url'},{BBUK_LEADS_DATABASE_URL:'postgresql://bbuk_website_app:synthetic@127.0.0.1/postgres?sslmode=verify-full',BBUK_LEADS_LOCAL_TEST:'true',NODE_ENV:'production'}])assert.throws(()=>storeConfiguration({...environment,...change}),/not_configured/);
});

test('runtime attests the owner marker and refuses an elevated role or mismatched permanent origin',async()=>{
 const db=await fixture();try{
  await assert.rejects(assertStoreIdentity(db,origin),/not_configured/);
  await db.exec('set role bbuk_website_app');await assertStoreIdentity(db,origin);
  await assert.rejects(assertStoreIdentity(db,'https://different.vercel.app'),/store_identity_rejected/);
  await db.exec('reset role;alter role bbuk_website_app inherit;set role bbuk_website_app');await assert.rejects(assertStoreIdentity(db,origin),/not_configured/);
 }finally{await db.close();}
});

test('accepted notice URLs use the standalone origin and owned retries retain the original version and URLs',()=>{
 const original=enquiryNotice(CURRENT_VALUATION_NOTICE,origin);assert.ok(original.includes(origin+'/privacy-policy/'));assert.ok(original.includes(origin+'/terms-and-conditions/'));assert.doesNotMatch(original,/www\.bikebuyeruk\.co\.uk/);
 assert.equal(enquiryNotice(CURRENT_VALUATION_NOTICE,'https://bikebuyeruk.co.uk',{consent_source:original}),original);
 assert.throws(()=>enquiryNotice(PREVIOUS_VALUATION_NOTICE,'https://bikebuyeruk.co.uk',{consent_source:original}),/submission_conflict/);
 assert.throws(()=>enquiryNotice('invented',origin),/invalid_notice/);
});

test('standalone drafts, photos and referenced enquiry survive provider failure and deliver through the same immutable identity',async()=>{
 const db=await fixture();const owner='a'.repeat(64),receipt='b'.repeat(64),draftId=randomUUID(),id=randomUUID();let unavailable=true,leadCreated=false;const manifests=[],sentLeads=[];
 try{
  await db.exec('set role bbuk_website_app');
  const draft={answers,photos:[],photoToken:owner,step:2,saved:null,pendingPhotoCount:0};
  assert.equal((await db.transaction(tx=>writeDraft(tx,draftId,receipt,0,draft))).version,1);
  assert.equal((await db.transaction(tx=>writeDraft(tx,draftId,receipt,0,draft))).version,1);
  await assert.rejects(db.transaction(tx=>writeDraft(tx,draftId,receipt,0,{...draft,step:3})),/draft_conflict/);
  assert.equal(await readDraft(db,draftId,'c'.repeat(64)),undefined);
  const source=await sharp({create:{width:160,height:120,channels:3,background:'blue'}}).png().toBuffer();
  const photo=await normalisePhoto(source,'image/png');
  const reference=await db.transaction(tx=>savePhoto(tx,owner,photo,origin,50*1024*1024));
  const input={answers,id,submittedAt:new Date().toISOString(),noticeVersion:CURRENT_VALUATION_NOTICE,photos:[reference],photoOwner:owner};
  const saved=await db.transaction(tx=>acceptEnquiry(tx,input,receipt,'synthetic-rate',{origin,deploymentOrigin:origin},()=>{}));const payload=saved.payload;
  assert.equal(saved.customer_reference,'BBUK-100001');
  const fetcher=async(url,options)=>{
   assert.equal(options.redirect,'error');assert.ok(url.startsWith('https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/'));
   if(url.endsWith('/leads')){const body=JSON.parse(options.body);sentLeads.push(body);assert.deepEqual(body.images,[]);assert.doesNotMatch(options.body,/\?key=/);const duplicate=leadCreated;leadCreated=true;return Response.json({ok:true,duplicate,source:'bike_buyer_uk',lead:{id:99001,external_submission_id:id}},{status:duplicate?200:201});}
   if(options.method==='PUT'){if(unavailable)return new Response('',{status:503});return Response.json({ok:true,photo_id:reference.id,sha256:createHash('sha256').update(photo.bytes).digest('hex')});}
   const body=JSON.parse(options.body);manifests.push(body.photos);return Response.json({ok:true,lead_id:'99001',external_submission_id:id,complete:body.action==='complete'});
  };
  const deliveryEnv={...environment,BBUK_LEADS_ORIGIN:'https://bikebuyeruk.co.uk'};
  const send=body=>sendLeadWithPhotos(db,body,{environment:deliveryEnv,fetcher});
  assert.equal((await processOne(db,send)).state,'pending');
  await db.exec("update bike_buyer_private.outbox set next_attempt_at=now()-interval '1 second'");unavailable=false;
  assert.equal((await processOne(db,send)).state,'delivered');assert.deepEqual(sentLeads[0],sentLeads[1]);assert.deepEqual(manifests[0],manifests[1]);
  assert.equal((await db.query('select dealer_lead_id from bike_buyer_private.outbox')).rows[0].dealer_lead_id,'99001');
  assert.equal((await db.query("select to_regclass('bike_buyer_private.confirmation_emails') as mail")).rows[0].mail,null);
  await db.exec("update bike_buyer_private.outbox set updated_at=now()-interval '100 days'");assert.equal(await redactDelivered(db,90),1);
  const tombstone=(await db.query('select payload from bike_buyer_private.outbox')).rows[0].payload;assert.deepEqual(Object.keys(tombstone).sort(),['consent_source','external_submission_id']);assert.equal(enquiryNotice(CURRENT_VALUATION_NOTICE,'https://bikebuyeruk.co.uk',tombstone),payload.consent_source);
  await db.query('delete from bike_buyer_private.photos where id=$1',[reference.id]);
  assert.equal((await db.transaction(tx=>acceptEnquiry(tx,input,receipt,'synthetic-rate',{origin:'https://bikebuyeruk.co.uk',deploymentOrigin:origin},()=>assert.fail('delivered duplicate needs no staged photos')))).state,'delivered');
  await assert.rejects(db.transaction(tx=>acceptEnquiry(tx,{...input,answers:{...answers,model:'Changed'}},receipt,'synthetic-rate',{origin:'https://bikebuyeruk.co.uk',deploymentOrigin:origin},()=>{})),/submission_conflict/);
 }finally{await db.close();}
});

test('foreign photo origins cannot attach or forward even when a photo ID is known',async()=>{
 const db=await fixture();try{
  await db.exec('set role bbuk_website_app');const owner='a'.repeat(64),id=randomUUID();
  const photo=await normalisePhoto(await sharp({create:{width:120,height:120,channels:3,background:'red'}}).png().toBuffer(),'image/png');
  const reference=await db.transaction(tx=>savePhoto(tx,owner,photo,origin));
  const payload=createLead(answers,id,new Date().toISOString(),'Synthetic notice');payload.images=[reference.url];
  await db.transaction(tx=>saveReferencedSubmission(tx,payload,'b'.repeat(64),'synthetic-rate'));
  const foreign={...reference,url:reference.url.replace(origin,'https://foreign.vercel.app')};
  await assert.rejects(db.transaction(tx=>claimPhotos(tx,[foreign],owner,id,'https://bikebuyeruk.co.uk',origin)),/invalid_photos/);
  await db.transaction(tx=>claimPhotos(tx,[reference],owner,id,origin));
  await assert.rejects(sendLeadWithPhotos(db,{...payload,images:[foreign.url]},{environment,fetcher:()=>assert.fail('no outbound request')}),/invalid_saved_photo/);
 }finally{await db.close();}
});

test('an acknowledgement cannot overwrite a newer queue lease',async()=>{
 const db=await fixture();try{
  await db.exec('set role bbuk_website_app');const id=randomUUID();await db.transaction(tx=>saveReferencedSubmission(tx,createLead(answers,id,new Date().toISOString(),'Synthetic notice'),'a'.repeat(64),'synthetic-rate'));
  await assert.rejects(processOne(db,async()=>{await db.query("update bike_buyer_private.outbox set lease_token='newer-worker' where id=$1",[id]);return {delivered:true,leadId:'99002'};}),/delivery_lease_lost/);
  const row=(await db.query('select state,dealer_lead_id,lease_token from bike_buyer_private.outbox')).rows[0];assert.deepEqual(row,{state:'processing',dealer_lead_id:null,lease_token:'newer-worker'});
 }finally{await db.close();}
});
