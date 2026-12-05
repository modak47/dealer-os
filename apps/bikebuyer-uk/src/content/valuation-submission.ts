import {CURRENT_VALUATION_NOTICE} from './valuation-notice.ts';
import {normaliseAskingPrice} from './asking-price.ts';
/** Called only on an explicit submission event; persist its result before any HTTP request. */
export function createFrozenEnquiry(answers:Record<string,string|boolean>){
 const at=Date.now();
 const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
 const snapshot={...answers};
 if(typeof snapshot.key_count==='string'&&snapshot.key_count.trim()&&snapshot.key_count.length<=40&&!snapshot.spare_keys)snapshot.spare_keys=snapshot.key_count;
 const price=normaliseAskingPrice(snapshot.price);if(price===undefined)delete snapshot.price;else snapshot.price=price;
 return {noticeVersion:CURRENT_VALUATION_NOTICE,answers:snapshot,id:crypto.randomUUID(),submittedAt:new Date(at).toISOString(),token,expires:at+86400000};
}
