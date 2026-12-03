import {saveSubmission,type Database} from './outbox.ts';
import {LeadValidationError,type Lead} from './contract.ts';
/** Serialize first-use reference allocation per identity; a concurrent retry must reuse the stored reference/hash. */
export async function saveReferencedSubmission(db:Database,payload:Lead,receipt:string,rateKey:string){
 await db.query('select pg_advisory_xact_lock(hashtextextended($1,0))',[payload.external_submission_id]);
 const previous=(await db.query('select customer_reference,reference_in_payload from bike_buyer_private.outbox where id=$1',[payload.external_submission_id])).rows[0];
 const reference=previous?String(previous.customer_reference):'BBUK-'+(await db.query("select nextval('bike_buyer_private.customer_reference_seq')::text as number")).rows[0].number;
 // Historical frozen payloads remain byte-for-byte stable; only new reference-aware submissions append this note.
 const copy={...payload},include=!previous||previous.reference_in_payload===true;
 if(include){copy.customer_message=[payload.customer_message,`Customer reference: ${reference}`].filter(Boolean).join('\n');if(String(copy.customer_message).length>4000)throw new LeadValidationError({customer_message:'Please shorten the optional notes to leave room for your customer reference.'});}
 return saveSubmission(db,copy,receipt,rateKey,include?reference:undefined);
}
