/** Known accepted notice versions only. Legacy frozen enquiries must retain their original payload hash. */
export const CURRENT_VALUATION_NOTICE='2026-12-03-privacy-v3';
export const DRAFTS_VALUATION_NOTICE='2026-10-23-drafts-v2';
export const PREVIOUS_VALUATION_NOTICE='2026-10-23';
export const LEGACY_VALUATION_NOTICE='2026-10-21';
const notices:Record<string,string>=Object.fromEntries([LEGACY_VALUATION_NOTICE,PREVIOUS_VALUATION_NOTICE,DRAFTS_VALUATION_NOTICE,CURRENT_VALUATION_NOTICE].map(version=>[version,`Bike Buyer UK enquiry notice ${version}; https://www.bikebuyeruk.co.uk/privacy-policy/; https://www.bikebuyeruk.co.uk/terms-and-conditions/`]));
export function valuationNotice(version:unknown){const key=version===undefined?LEGACY_VALUATION_NOTICE:version;return typeof key==='string'&&Object.hasOwn(notices,key)?notices[key]:undefined;}
