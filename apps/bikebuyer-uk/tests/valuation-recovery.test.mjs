import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {hasFrozenEnquiry,hasUnexpiredValuationReceipt,recoverValuationDraft} from '../src/content/valuation-recovery.ts';

const now=Date.parse('2026-12-05T12:00:00Z');
const photo={id:'00000000-0000-4000-8000-000000000001',url:'https://example.invalid/synthetic.jpg',name:'synthetic.jpg'};
const draft=(patch={})=>({answers:{make:'Honda',model:'CB500',consent_marketing:true},photos:[photo],photoToken:'synthetic-draft-owner',step:1,saved:null,pendingPhotoCount:0,...patch});
const receipt=(patch={})=>({id:'synthetic-existing-enquiry',token:'old-receipt-format',submittedAt:'2026-12-05T11:00:00Z',noticeVersion:'old-notice-version',expires:now+3600000,answers:{make:'Honda',model:'CB500',consent_terms:true,consent_marketing:true},photos:[photo],photoToken:'synthetic-existing-owner',...patch});
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('a same-tab delivered receipt is recovered instead of an older editable step two draft',()=>{
 const saved=receipt({state:'delivered',reference:'BBUK-SYNTHETIC'}),original=draft();
 const recovered=recoverValuationDraft(original,saved,now);
 assert.equal(recovered.saved,saved);assert.equal(recovered.step,3);assert.equal(recovered.answers,saved.answers);assert.equal(recovered.photos,saved.photos);assert.equal(recovered.photoToken,saved.photoToken);assert.equal(recovered.pendingPhotoCount,0);
 assert.equal(original.saved,null);assert.equal(original.step,1);assert.equal(hasUnexpiredValuationReceipt(saved,now),true);
});

test('unknown, pending, delivered and failed frozen submissions keep exact answers, photos, tokens and hashes',()=>{
 for(const state of [undefined,'pending','delivered','failed']){
  const saved=receipt({state}),original=draft({saved}),hash=digest(original);
  assert.equal(hasFrozenEnquiry(saved),true);assert.equal(recoverValuationDraft(original,receipt({id:'another-enquiry',state:'delivered'}),now),original);assert.equal(digest(original),hash);assert.equal(original.saved.token,'old-receipt-format');assert.equal(original.saved.answers.consent_marketing,true);
 }
});

test('unfinished local, online and legacy draft answers require a fresh marketing opt-in without changing the rest',()=>{
 for(const original of [draft(),draft({step:3,photos:[]}),draft({step:0,photoToken:''})]){
  const recovered=recoverValuationDraft(original,null,now);
  assert.equal(recovered.answers.consent_marketing,false);assert.deepEqual(recovered,{...original,answers:{...original.answers,consent_marketing:false}});assert.equal(original.answers.consent_marketing,true);
 }
 for(const consent_marketing of [false,undefined]){const original=draft({answers:{make:'Honda',consent_marketing}});assert.equal(recoverValuationDraft(original,null,now),original);}
});

test('expired, unfinished and malformed legacy records cannot resurrect a receipt',()=>{
 for(const legacy of [receipt({expires:now}),receipt({expires:now-1}),receipt({id:''}),receipt({token:undefined}),receipt({token:''}),receipt({token:'  '}),receipt({answers:null}),{answers:{make:'Honda'},expires:now+1},null,[]]){
  assert.equal(hasUnexpiredValuationReceipt(legacy,now),false);assert.equal(recoverValuationDraft(draft(),legacy,now).saved,null);
 }
});

test('legacy receipts without photo fields retain their original private token and do not inherit draft photos',()=>{
 const saved=receipt();delete saved.photos;delete saved.photoToken;
 const recovered=recoverValuationDraft(draft(),saved,now);
 assert.equal(recovered.saved,saved);assert.equal(recovered.saved.token,'old-receipt-format');assert.deepEqual(recovered.photos,[]);assert.equal(recovered.photoToken,'');
});
