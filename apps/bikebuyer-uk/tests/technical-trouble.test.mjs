import test from 'node:test';
import assert from 'node:assert/strict';
import {technicalTroubleContent,publicTroubleReference} from '../src/content/technical-trouble.ts';
import {bikeBuyerContact} from '../src/content/bike-buyer-contact.ts';

test('unknown receipt and durable acceptance have distinct, truthful recovery instructions',()=>{
  const unknown=technicalTroubleContent('submission'),saved=technicalTroubleContent('delivery');
  assert.match(unknown.message,/trouble confirming your enquiry/);
  assert.match(unknown.message,/answers are still here/);
  assert.doesNotMatch(unknown.heading+' '+unknown.message,/not received|safely saved|delivered|start again/i);
  assert.equal(saved.heading,'Your enquiry is safely saved');
  assert.match(saved.message,/not been confirmed/);
  assert.match(saved.message,/do not send a second enquiry/);
});

test('photo, draft and catalogue failures keep progress and use the appropriate retry action',()=>{
  assert.match(technicalTroubleContent('photos').message,/Saved photographs and your other answers are kept/);
  assert.match(technicalTroubleContent('photos').message,/Retry the photo action/);
  assert.match(technicalTroubleContent('draft').message,/not confirm.*saved online/);
  assert.match(technicalTroubleContent('draft').message,/Keep it open and retry saving/);
  const catalogue=technicalTroubleContent('catalogue').message;
  assert.match(catalogue,/make and model list is temporarily unavailable/);
  assert.match(catalogue,/existing answers are kept/);
  assert.doesNotMatch(catalogue,/enter manually|type.*make|free.text/i);
});

test('only public enquiry references can be shown, never private tokens or personal details',()=>{
  for(const value of ['BBUK-100001','BBUK-SYNTHETIC'])assert.equal(publicTroubleReference(value),value);
  for(const value of [undefined,null,123,'','a'.repeat(64),'e0bd1185-38c7-450c-8157-cf40011cde22','x-submission-token:secret','customer@example.com','BBUK-100001?token=secret','BBUK-100001\nsecret','BBUK-<script>'])assert.equal(publicTroubleReference(value),undefined);
});

test('business contact destinations are static and contain no enquiry payload or automatic message',()=>{
  assert.equal(bikeBuyerContact.callUrl,'tel:+447984763470');
  assert.equal(bikeBuyerContact.emailUrl,'mailto:info@bikebuyeruk.co.uk');
  assert.equal(bikeBuyerContact.whatsappUrl,'https://wa.me/447984763470');
  for(const value of [bikeBuyerContact.callUrl,bikeBuyerContact.emailUrl,bikeBuyerContact.whatsappUrl])assert.doesNotMatch(value,/[?#]|body=|text=|token=|reference=/i);
});
