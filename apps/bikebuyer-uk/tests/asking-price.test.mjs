import test from 'node:test';
import assert from 'node:assert/strict';
import {normaliseAskingPrice,unsureAskingPrice} from '../src/content/asking-price.ts';
import {createFrozenEnquiry} from '../src/content/valuation-submission.ts';
import {createLead} from '../src/integrations/dealeros/contract.ts';
const answers={make:'Honda',model:'CB500',year:'2020',mileage:'12000',fname:'Synthetic',lname:'Acceptance',email:'test@example.invalid',phone:'07700 900123',postcode:'BN1 1AA',consent_terms:true,consent_marketing:false};
test('optional asking price accepts familiar pound formatting without turning unknown into zero',()=>{
 for(const [input,output] of [['3,500','3500'],['£3,500.50','3500.50'],['03500','03500'],['3500.00','3500.00'],[0,'0'],['','undefined'],[undefined,'undefined']])assert.equal(String(normaliseAskingPrice(input)),output);
 assert.equal(normaliseAskingPrice(unsureAskingPrice),unsureAskingPrice);
 for(const bad of ['3,,500','-1','3.123',10000001,Infinity,true,null])assert.throws(()=>normaliseAskingPrice(bad));
});
test('new snapshots populate dedicated spare keys and preserve editable answers and explicit legacy keys',()=>{
 const editable={...answers,key_count:'2',price:'3,500'};const frozen=createFrozenEnquiry(editable);
 assert.equal(frozen.answers.spare_keys,'2');assert.equal(frozen.answers.price,'3500');assert.equal(editable.price,'3,500');assert.equal(editable.spare_keys,undefined);
 assert.equal(createFrozenEnquiry({...editable,spare_keys:'Original saved key answer'}).answers.spare_keys,'Original saved key answer');
 const payload=createLead(frozen.answers,frozen.id,frozen.submittedAt,'Synthetic accepted notice');assert.equal(payload.spare_keys,'2');assert.equal(payload.price,'3500');
 // An existing frozen request is not retrospectively remapped by the shared serializer.
 const older=createLead({...answers,key_count:'2'},'old-frozen-id','2026-12-01T12:00:00Z','Original notice');assert.equal(older.spare_keys,undefined);assert.match(older.customer_message,/Number of keys: 2/);
});
test('asking price omitted or unsure stays absent from the buying offer and preserves all customer details',()=>{
 for(const price of ['',undefined,unsureAskingPrice]){
  const input={...answers,price,customer_message:'Screen and panniers included.',finance_information:'Approximate settlement £1200.',finance_status:'Yes'};
  if(price===undefined)delete input.price;
  const frozen=createFrozenEnquiry(input),payload=createLead(frozen.answers,frozen.id,frozen.submittedAt,'Synthetic accepted notice');
  assert.equal(payload.price,undefined);assert.equal(payload.suggested_offer,undefined);assert.equal(payload.finance_information,input.finance_information);assert.match(payload.customer_message,/Screen and panniers included\./);assert.match(payload.customer_message,/Outstanding finance status: Yes/);
  if(price===unsureAskingPrice)assert.match(payload.customer_message,/I'd like a valuation/);
 }
});
