import {CURRENT_VALUATION_NOTICE} from './valuation-notice.ts';
/** Called only on an explicit submission event; persist its result before any HTTP request. */
export function createFrozenEnquiry(answers:Record<string,string|boolean>){
 const at=Date.now();
 const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
 return {noticeVersion:CURRENT_VALUATION_NOTICE,answers:{...answers},id:crypto.randomUUID(),submittedAt:new Date(at).toISOString(),token,expires:at+86400000};
}
