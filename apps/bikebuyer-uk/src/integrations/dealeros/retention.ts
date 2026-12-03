import {QueueError,type Database} from './outbox.ts';
/** Explicit owner-configured retention only. Preserve receipt/hash tombstones for duplicate protection. */
export async function redactDelivered(db:Database,days:number){
 if(!Number.isInteger(days)||days<30||days>730)throw new QueueError(503,'retention_not_configured');
 // Public document/version metadata survives domain changes so an owned retry
 // can reconstruct the original hash without retaining personal answers.
 const result=await db.query(`update bike_buyer_private.outbox set submitted_answers=null,payload=jsonb_build_object('external_submission_id',id)||case when jsonb_typeof(payload->'consent_source')='string' then jsonb_build_object('consent_source',payload->'consent_source') else '{}'::jsonb end where id in (select id from bike_buyer_private.outbox where state='delivered' and updated_at<now()-($1::text||' days')::interval and payload ? 'fname' order by updated_at for update skip locked limit 100) returning id`,[days]);return result.rows.length;
}
