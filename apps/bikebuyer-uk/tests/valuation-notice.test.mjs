import test from 'node:test';
import assert from 'node:assert/strict';
import {valuationNotice,CURRENT_VALUATION_NOTICE,DRAFTS_VALUATION_NOTICE} from '../src/content/valuation-notice.ts';
import {enquiryNotice} from '../src/integrations/dealeros/enquiry-notice.ts';

test('new enquiries identify the current policy while frozen older requests keep identical notice bytes',()=>{
 assert.equal(CURRENT_VALUATION_NOTICE,'2026-12-03-privacy-v3');
 assert.match(valuationNotice(CURRENT_VALUATION_NOTICE),/2026-12-03-privacy-v3/);
 const expected='Bike Buyer UK enquiry notice 2026-10-23-drafts-v2; https://www.bikebuyeruk.co.uk/privacy-policy/; https://www.bikebuyeruk.co.uk/terms-and-conditions/';
 assert.equal(valuationNotice(DRAFTS_VALUATION_NOTICE),expected);
 const stored='Bike Buyer UK enquiry notice 2026-10-23-drafts-v2; https://bikebuyer-uk-production.vercel.app/privacy-policy/; https://bikebuyer-uk-production.vercel.app/terms-and-conditions/';
 assert.equal(enquiryNotice(DRAFTS_VALUATION_NOTICE,'https://www.bikebuyeruk.co.uk',{consent_source:stored}),stored);
 for(const version of ['2026-10-21','2026-10-23'])assert.ok(valuationNotice(version));
 for(const version of ['unknown',null,{},'__proto__','constructor'])assert.equal(valuationNotice(version),undefined);
});
