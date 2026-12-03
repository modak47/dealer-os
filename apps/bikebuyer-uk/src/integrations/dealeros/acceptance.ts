import {createLead} from './contract.ts';
import {enquiryNotice} from './enquiry-notice.ts';
import {claimPhotos} from './photos.ts';
import {saveReferencedSubmission} from './references.ts';
import {digest,QueueError,type Database} from './outbox.ts';

/** Caller supplies ONE transaction: canonical payload, reference and photos commit together. */
export async function acceptEnquiry(db:Database,body:Record<string,unknown>,receipt:string,rateKey:string,settings:{origin:string;deploymentOrigin:string},requirePhotoSettings:()=>void){
 const payload=createLead(body.answers,String(body.id??''),String(body.submittedAt??''),enquiryNotice(body.noticeVersion,settings.origin));
 await db.query('select pg_advisory_xact_lock(hashtextextended($1,0))',[payload.external_submission_id]);
 const previous=(await db.query('select receipt_hash,payload from bike_buyer_private.outbox where id=$1',[payload.external_submission_id])).rows[0];
 if(previous){
  if(previous.receipt_hash!==digest(receipt))throw new QueueError(409,'submission_conflict');
  payload.consent_source=enquiryNotice(body.noticeVersion,settings.origin,previous.payload as Record<string,unknown>);
 }
 if(body.photos!==undefined&&!Array.isArray(body.photos))throw new QueueError(400,'invalid_photos');
 const photos=Array.isArray(body.photos)?body.photos:[];
 if(photos.length)payload.images=photos.map((p:{url?:unknown})=>typeof p?.url==='string'?p.url:'');
 const row=await saveReferencedSubmission(db,payload,receipt,rateKey);
 // The receipt and complete canonical hash were checked above. An acknowledged
 // delivery remains a successful duplicate after its staged photos expire.
 if(photos.length&&row.state!=='delivered'){
  requirePhotoSettings();
  await claimPhotos(db,photos,typeof body.photoOwner==='string'?body.photoOwner:null,payload.external_submission_id,settings.origin,settings.deploymentOrigin);
 }
 await db.query("update bike_buyer_private.outbox set submitted_answers=coalesce(submitted_answers,$2::jsonb) where id=$1 and payload ? 'fname'",[row.id,JSON.stringify(body.answers)]);
 return row;
}
