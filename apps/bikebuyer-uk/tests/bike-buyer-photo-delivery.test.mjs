import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID,createHash} from 'node:crypto';
import {PGlite} from '@electric-sql/pglite';
import {readFileSync} from 'node:fs';
import {sendLeadWithPhotos,dealerPhotoAccessAvailable} from '../src/integrations/dealeros/photo-delivery.ts';
import {processOne} from '../src/integrations/dealeros/outbox.ts';
import {deliveryBudget} from '../src/integrations/dealeros/delivery-budget.ts';
const hash=x=>createHash('sha256').update(x).digest('hex');
const environment={BBUK_PHOTO_DELIVERY:'dealeros-storage',BBUK_LEADS_ORIGIN:'https://protected.example.test',DEALEROS_BIKEBUYERUK_LEADS_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/leads',BIKEBUYERUK_LEADS_API_KEY:'a'.repeat(40)};
const json=(data,status=200)=>Response.json(data,{status});

test('ten slow photos exhaust one shared budget; retry preserves the manifest and completion is required',async()=>{
 const read='d'.repeat(64),id=randomUUID(),rows=Array.from({length:10},()=>({id:randomUUID(),bytes:Buffer.from('synthetic'),width:120,height:100,read_hash:hash(read)}));
 const payload={external_submission_id:id,images:rows.map(p=>`${environment.BBUK_LEADS_ORIGIN}/api/bike-buyer/photos/${p.id}?key=${read}`)};
 const db={query:async()=>({rows})};let clock=0,slow=true,created=false,completed=false,active=0;const manifests=[];
 const fetcher=async(url,init)=>{
  if(url.endsWith('/leads')){clock+=slow?19000:1;const duplicate=created;created=true;return json({ok:true,source:'bike_buyer_uk',duplicate,lead:{id:91003,external_submission_id:id}},duplicate?200:201);}
  if(init.method==='PUT'){
   active++;try { if(active===1)clock+=slow?14000:1;await Promise.resolve();const photo=rows.find(p=>p.id===init.headers['X-Photo-ID']);return json({ok:true,photo_id:photo.id,sha256:hash(photo.bytes)}); }finally{active--;}
  }
  const body=JSON.parse(init.body);manifests.push(body.photos);clock+=slow?14000:1;
  if(body.action==='complete')completed=true;
  return json({ok:true,lead_id:'91003',external_submission_id:id,complete:completed});
 };
 await assert.rejects(sendLeadWithPhotos(db,payload,{environment,fetcher,budget:deliveryBudget(80000,()=>clock)}));
 assert.equal(completed,false);assert.equal(active,0);
 slow=false;clock=0;
 assert.equal((await sendLeadWithPhotos(db,payload,{environment,fetcher,budget:deliveryBudget(80000,()=>clock)})).leadId,'91003');
 assert.equal(completed,true);for(const manifest of manifests)assert.deepEqual(manifest,manifests[0]);
});

test('failed parallel photo batch settles siblings before a retry can release the lease',async()=>{
 const read='e'.repeat(64),id=randomUUID(),rows=Array.from({length:3},()=>({id:randomUUID(),bytes:Buffer.from('synthetic'),width:120,height:100,read_hash:hash(read)}));
 let active=0,finished=0;
 const fetcher=async(url,init)=>{
  if(url.endsWith('/leads'))return json({ok:true,source:'bike_buyer_uk',duplicate:false,lead:{id:91004,external_submission_id:id}},201);
  if(init.method==='PUT'){active++;try{await new Promise(resolve=>setTimeout(resolve,init.headers['X-Photo-ID']===rows[0].id?1:20));finished++;return json({},503);}finally{active--;}}
  return json({ok:true,lead_id:'91004',external_submission_id:id,complete:false});
 };
 await assert.rejects(sendLeadWithPhotos({query:async()=>({rows})},{external_submission_id:id,images:rows.map(p=>`${environment.BBUK_LEADS_ORIGIN}/api/bike-buyer/photos/${p.id}?key=${read}`)},{environment,fetcher}),/photo_http_503/);
 assert.equal(active,0);assert.equal(finished,3);
});

test('interrupted request aborts within the remaining shared budget',async()=>{
 const budget=deliveryBudget(25),hold=setTimeout(()=>{},1000);
 try{await assert.rejects(sendLeadWithPhotos({query:async()=>({rows:[]})},{external_submission_id:'interrupted',images:[]},{environment,budget,fetcher:async(_url,init)=>new Promise((_,reject)=>init.signal.addEventListener('abort',()=>reject(Error('interrupted')),{once:true}))}),/connection_failed/);}finally{clearTimeout(hold);}
});

test('photo outage leaves durable enquiry queued; retry reuses lead, sends bytes directly and awaits complete batch',async()=>{
 const db=new PGlite();
 try {
  for(const name of ['202610210001_bike_buyer_lead_outbox','202610230002_bike_buyer_photos'])await db.exec(readFileSync(new URL(`./fixtures/${name}.sql`,import.meta.url),'utf8'));
  const id=randomUUID(),photoId=randomUUID(),read='c'.repeat(64),bytes=Buffer.from('mock transport bytes');
  const payload={external_submission_id:id,images:[`${environment.BBUK_LEADS_ORIGIN}/api/bike-buyer/photos/${photoId}?key=${read}`]};
  await db.query('insert into bike_buyer_private.outbox(id,payload,payload_hash,receipt_hash) values($1,$2,$3,$4)',[id,JSON.stringify(payload),'hash','receipt']);
  await db.query('insert into bike_buyer_private.photo_sessions(owner_hash) values($1)',['d'.repeat(64)]);
  await db.query('insert into bike_buyer_private.photos(id,owner_hash,read_hash,bytes,width,height,submission_id,expires_at) values($1,$2,$3,$4,120,100,$5,null)',[photoId,'d'.repeat(64),hash(read),bytes,id]);
  const calls=[]; let leadExists=false,failUpload=true,stored=false,complete=false;
  const fetcher=async(url,init)=>{
   assert.equal(new URL(url).hostname,'dealer-os-ten.vercel.app');
   assert.equal(init.redirect,'error'); assert.equal(init.headers.Authorization,`Bearer ${environment.BIKEBUYERUK_LEADS_API_KEY}`);
   calls.push(init.method);
   if(url.endsWith('/leads')){
    const incoming=JSON.parse(init.body); assert.deepEqual(incoming.images,[]);
    const duplicate=leadExists;leadExists=true;
    return json({ok:true,source:'bike_buyer_uk',duplicate,lead:{id:91001,external_submission_id:id}},duplicate?200:201);
   }
   if(init.method==='PUT'){
    assert.deepEqual(Buffer.from(init.body),bytes);assert.equal(init.headers['X-Photo-ID'],photoId);
    if(failUpload){failUpload=false;return json({error:'temporary'},503);}
    stored=true;return json({ok:true,photo_id:photoId,sha256:hash(bytes)});
   }
   const request=JSON.parse(init.body);assert.equal(request.photos[0].sha256,hash(bytes));
   if(request.action==='complete'){assert.equal(stored,true);complete=true;}
   return json({ok:true,lead_id:'91001',external_submission_id:id,complete});
  };
  const deliver=p=>sendLeadWithPhotos(db,p,{environment,fetcher});
  assert.equal((await processOne(db,deliver)).state,'pending');assert.equal(complete,false);
  assert.equal((await db.query('select state from bike_buyer_private.outbox')).rows[0].state,'pending');
  await db.exec("update bike_buyer_private.outbox set next_attempt_at=now()-interval '1 second'");
  assert.equal((await processOne(db,deliver)).state,'delivered');assert.equal(complete,true);
  const saved=(await db.query('select * from bike_buyer_private.outbox')).rows[0];assert.equal(saved.dealer_lead_id,'91001');assert.deepEqual(saved.payload,payload);
  assert.deepEqual(calls,['POST','POST','PUT','POST','POST','PUT','POST']);
 }finally{await db.close();}
});

test('foreign/missing photo references fail before lead submission; malformed acknowledgements never deliver',async()=>{
 const photoId=randomUUID(),read='c'.repeat(64),row={id:photoId,bytes:Buffer.from('image'),width:120,height:100,read_hash:hash(read)};
 const db={query:async()=>({rows:[row]})};let calls=0;
 const payload={external_submission_id:'isolated',images:[`https://evil.invalid/api/bike-buyer/photos/${photoId}?key=${read}`]};
 await assert.rejects(sendLeadWithPhotos(db,payload,{environment,fetcher:async()=>{calls++;throw Error();}}),/invalid_saved_photo/);assert.equal(calls,0);
 payload.images=[`${environment.BBUK_LEADS_ORIGIN}/api/bike-buyer/photos/${photoId}?key=${read}`];
 await assert.rejects(sendLeadWithPhotos(db,payload,{environment,fetcher:async url=>url.endsWith('/leads')?json({ok:true,source:'bike_buyer_uk',duplicate:false,lead:{id:91001,external_submission_id:'isolated'}},201):json({ok:true,lead_id:'wrong',external_submission_id:'isolated',complete:true})}),/invalid_photo_acknowledgement/);
});

test('storage readiness requires authenticated versioned acknowledgement; no-photo delivery stays unchanged',async()=>{
 assert.equal(await dealerPhotoAccessAvailable({environment,fetcher:async()=>json({ok:true,integration:'bikebuyeruk_photos',version:1,max_photos:10,retention_days:30})}),true);
 assert.equal(await dealerPhotoAccessAvailable({environment,fetcher:async()=>json({ok:true})}),false);
 const payload={external_submission_id:'no-photos',images:[]};
 const result=await sendLeadWithPhotos({query:()=>{throw Error('No database read required');}},payload,{environment,fetcher:async(url,init)=>{assert.ok(url.endsWith('/leads'));assert.deepEqual(JSON.parse(init.body),{...payload,dry_run:false});return json({ok:true,source:'bike_buyer_uk',duplicate:false,lead:{id:91002,external_submission_id:'no-photos'}},201);}});
 assert.equal(result.leadId,'91002');
});
