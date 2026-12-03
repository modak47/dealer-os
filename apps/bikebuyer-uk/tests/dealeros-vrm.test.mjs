import test from 'node:test';
import assert from 'node:assert/strict';
import {normaliseVrm,lookupVrm,vehiclePrefill,vrmConfiguration,VrmError} from '../src/integrations/dealeros/vrm-core.ts';
import {handleVrmLookup,LookupGuard,vrmAvailable} from '../src/integrations/dealeros/vrm-request.ts';
import {applyVehiclePrefill} from '../src/content/valuation-prefill.ts';
const env={DEALEROS_BIKEBUYERUK_VRM_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/vrm-lookup',BIKEBUYERUK_LEADS_API_KEY:'x'.repeat(40),BBUK_VRM_LOOKUP_ENABLED:'true',BBUK_VRM_ORIGIN:'https://preview.example'};
const vehicle={reg:'AB12CDE',make:'Honda',model:'CB500F',year:2021,engine:'471',colour:'Blue'};
const response=()=>Response.json({ok:true,vehicle:{...vehicle,vin:'must not leave server',mileage:999,keeper:'private'},manual_entry_available:true});
const request=(body={registration:'ab12 cde'},headers={})=>new Request('https://preview.example/api/bike-buyer/vrm-lookup',{method:'POST',headers:{origin:env.BBUK_VRM_ORIGIN,'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
test('VRM normalisation accepts historical formats and rejects malformed registrations before a provider call',async()=>{
 assert.equal(normaliseVrm(' ab12 cde '),'AB12CDE');assert.equal(normaliseVrm('A 1'),'A1');
 for(const input of ['',null,'AB12-CDE','a'.repeat(17),'AB12 CDE?'])assert.throws(()=>normaliseVrm(input),VrmError);
 await assert.rejects(lookupVrm('bad!',{environment:env,fetcher:()=>assert.fail('must not fetch')}));
});
test('VRM transport pins the documented endpoint, uses the existing private key and only sends registration',async()=>{
 const result=await lookupVrm('ab12 cde',{environment:env,fetcher:async(url,options)=>{assert.equal(url,env.DEALEROS_BIKEBUYERUK_VRM_URL);assert.equal(options.redirect,'error');assert.equal(options.headers.Authorization,'Bearer '+env.BIKEBUYERUK_LEADS_API_KEY);assert.deepEqual(JSON.parse(options.body),{registration:'AB12CDE'});return response();}});
 assert.deepEqual(result,{vehicle});
 for(const endpoint of ['https://evil.example/api/integrations/bikebuyeruk/vrm-lookup',env.DEALEROS_BIKEBUYERUK_VRM_URL+'?key=bad','http://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/vrm-lookup',env.DEALEROS_BIKEBUYERUK_VRM_URL.replace('vrm-lookup','leads')])assert.throws(()=>vrmConfiguration({...env,DEALEROS_BIKEBUYERUK_VRM_URL:endpoint}),VrmError);
});
test('lookup dry run is distinct from vehicle prefill and never passes as a real lookup',async()=>{
 const mock=async(url,options)=>{assert.equal(JSON.parse(options.body).dry_run,true);return Response.json({ok:true,dry_run:true});};
 assert.deepEqual(await lookupVrm('TEST123',{environment:env,dryRun:true,fetcher:mock}),{validated:true});
 await assert.rejects(lookupVrm('TEST123',{environment:env,fetcher:async()=>Response.json({ok:true,dry_run:true,vehicle:{reg:'TEST123'}})}),VrmError);
});
test('provider fields are whitelisted, partial details stay partial and malformed or mismatched vehicles are rejected',()=>{
 assert.deepEqual(vehiclePrefill({reg:'AB12CDE',make:'Honda',mileage:0,vin:'secret'},'AB12CDE'),{reg:'AB12CDE',make:'Honda'});
 for(const value of [null,{reg:'OTHER1'},{reg:'bad!'},{...vehicle,year:'2021'},{...vehicle,year:1800},{...vehicle,colour:'x'.repeat(61)}])assert.throws(()=>vehiclePrefill(value,'AB12CDE'),e=>e.status===502);
});
test('lookup errors preserve safe statuses and Retry-After without exposing provider bodies',async()=>{
 for(const [status,expected] of [[404,404],[429,429],[401,503],[500,503],[503,503]])await assert.rejects(lookupVrm('AB12CDE',{environment:env,fetcher:async()=>new Response('private provider details',{status,headers:{'Retry-After':'3600'}})}),e=>e.status===expected&&!e.message.includes('private')&&(status!==429||e.retryAfterSeconds===3600));
 await assert.rejects(lookupVrm('AB12CDE',{environment:env,fetcher:async()=>{throw new Error('credential transport details');}}),e=>e.code==='lookup_unavailable');
 await assert.rejects(lookupVrm('AB12CDE',{environment:env,fetcher:async()=>new Response('x'.repeat(17000))}),e=>e.code==='invalid_lookup_response');
});
test('own lookup endpoint requires explicit activation, correct origin, small JSON and registration only',async()=>{
 assert.equal(vrmAvailable({}),false);assert.equal(vrmAvailable(env),true);assert.equal(vrmAvailable({...env,BBUK_VRM_ORIGIN:'',BBUK_LEADS_ORIGIN:env.BBUK_VRM_ORIGIN}),true);
 for(const [req,environment,status] of [[request(),{},503],[request({}, {origin:'https://evil.example'}),env,403],[request({}, {'sec-fetch-site':'cross-site'}),env,403],[request({registration:'AB12CDE',dry_run:true}),env,400],[request({registration:'AB12CDE',source:'other'}),env,400],[request({registration:'x'.repeat(1100)}),env,413],[request({}, {'Content-Type':'text/plain'}),env,415]]){
  const result=await handleVrmLookup(req,environment,{fetcher:()=>assert.fail('must not call provider')});assert.equal(result.status,status);assert.equal((await result.json()).manual_entry_available,true);
 }
});
test('own lookup endpoint returns only basic editable vehicle data and applies its additional request guard',async()=>{
 const guard=new LookupGuard();let calls=0;
 for(let i=0;i<3;i++){const r=await handleVrmLookup(request(),env,{guard,fetcher:async()=>{calls++;return response();}});assert.equal(r.status,200);assert.deepEqual((await r.json()).vehicle,vehicle);}
 const limited=await handleVrmLookup(request(),env,{guard,fetcher:()=>assert.fail('limit reached')});assert.equal(limited.status,429);assert.equal(calls,3);assert.ok(limited.headers.get('Retry-After'));
});
test('lookup guard expires and bounds per-instance global attempts',()=>{
 const guard=new LookupGuard();for(let i=0;i<20;i++)assert.equal(guard.reserve('ip'+i,1000),true);assert.equal(guard.reserve('another',1000),false);assert.equal(guard.reserve('another',62000),true);
});
test('confirmed prefill replaces stale basic details while preserving seller mileage, history and consent',()=>{
 const original={make:'Old make',model:'Old model',year:'1999',engine:'999',colour:'Red',mileage:'123',fname:'Seller',consent_terms:false,damage:'My answer'};
 const next=applyVehiclePrefill(original,{reg:'AB12CDE',make:'Honda'});assert.equal(next.make,'Honda');assert.equal(next.model,'');assert.equal(next.year,'');assert.equal(next.mileage,'123');assert.equal(next.consent_terms,false);assert.equal(next.damage,'My answer');assert.equal(original.make,'Old make');
});
