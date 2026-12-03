import {valuationNotice} from '../../content/valuation-notice.ts';
import {QueueError} from './outbox.ts';

/** Keep the copied client's notice versions; this standalone server owns URLs. */
export function enquiryNotice(version:unknown,origin:string,previousPayload?:Record<string,unknown>){
 const source=valuationNotice(version);if(!source)throw new QueueError(400,'invalid_notice');
 const prefix=source.split('; ')[0];
 if(previousPayload){
  const stored=previousPayload.consent_source;
  if(typeof stored!=='string')throw new QueueError(409,'submission_conflict');
  const parts=stored.split('; ');
  if(parts.length!==3||parts[0]!==prefix)throw new QueueError(409,'submission_conflict');
  try{
   const privacy=new URL(parts[1]),terms=new URL(parts[2]);
   if(privacy.origin!==terms.origin||privacy.protocol!=='https:'||privacy.username||privacy.password||terms.username||terms.password||privacy.search||privacy.hash||terms.search||terms.hash||privacy.pathname!=='/privacy-policy/'||terms.pathname!=='/terms-and-conditions/')throw Error();
  }catch{throw new QueueError(409,'submission_conflict');}
  // This value comes only from the receipt-owned durable row, never the client.
  return stored;
 }
 return `${prefix}; ${origin}/privacy-policy/; ${origin}/terms-and-conditions/`;
}
