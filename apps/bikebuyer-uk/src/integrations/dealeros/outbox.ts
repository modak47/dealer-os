import { createHash, randomUUID } from 'node:crypto';
import type { Lead } from './contract';
import { DeliveryError, retryDelay, sendLead } from './client-core.ts';
export interface Database { query<T extends Record<string,unknown> = Record<string,unknown>>(text:string,values?:unknown[]):Promise<{rows:T[];rowCount?:number|null}> }
export type QueueRow={id:string;payload:Lead;state:'pending'|'processing'|'delivered'|'failed';attempts:number;lease_token:string;dealer_lead_id:string|null;error_code:string|null;payload_hash:string;receipt_hash:string} & Record<string,unknown>;
export const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
export class QueueError extends Error {status:number;code:string;constructor(status:number,code:string){super(code);this.status=status;this.code=code;}}
/** Caller must use one database transaction, including rates and insert. */
export async function saveSubmission(db:Database,payload:Lead,receipt:string,rateKey:string,reference?:string) {
 const hash=digest(JSON.stringify(payload)),token=digest(receipt);
 const previous=await db.query<QueueRow>('select * from bike_buyer_private.outbox where id=$1',[payload.external_submission_id]);
 if(previous.rows[0]){const row=previous.rows[0];if(row.receipt_hash!==token)throw new QueueError(409,'submission_conflict');if(row.payload_hash!==hash)throw new QueueError(409,'submission_conflict');return row;}
 for(const [key,limit] of [[rateKey,5],['global',100]] as const){
  const window=Math.floor(Date.now()/600000);
  const rate=await db.query<{count:number}>('insert into bike_buyer_private.rate_windows(key,expires_at) values($1,now()+interval \'20 minutes\') on conflict(key) do update set count=bike_buyer_private.rate_windows.count+1 returning count',[`${window}:${key}`]);
  if(Number(rate.rows[0]?.count)>limit)throw new QueueError(429,'rate_limited');
 }
 const inserted=await db.query<QueueRow>(`insert into bike_buyer_private.outbox(id,payload,payload_hash,receipt_hash${reference?',customer_reference,reference_in_payload':''}) values($1,$2::jsonb,$3,$4${reference?',$5,true':''}) on conflict(id) do nothing returning *`,[payload.external_submission_id,JSON.stringify(payload),hash,token,...(reference?[reference]:[])]);
 if(inserted.rows[0])return inserted.rows[0];
 const concurrent=await db.query<QueueRow>('select * from bike_buyer_private.outbox where id=$1',[payload.external_submission_id]);
 if(concurrent.rows[0]?.payload_hash!==hash||concurrent.rows[0]?.receipt_hash!==token)throw new QueueError(409,'submission_conflict');
 return concurrent.rows[0];
}
/** Atomic lease plus stable stored payload. Expired leases can be reclaimed after a crash. */
export async function processOne(db:Database,deliver:(payload:Lead)=>ReturnType<typeof sendLead>,scope:{id?:string;createdSince?:string}={}) {
 const values:unknown[]=[];const filters:string[]=[];
 if(scope.createdSince!==undefined){
  if(!/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(scope.createdSince)||!Number.isFinite(Date.parse(scope.createdSince)))throw Error('delivery_start_invalid');
  values.push(scope.createdSince);filters.push(`created_at >= $${values.length+1}::timestamptz`);
 }
 if(scope.id!==undefined){
  if(!/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,119}$/.test(scope.id))throw Error('delivery_identity_invalid');
  values.push(scope.id);filters.push(`id = $${values.length+1}`);
 }
 const lease=randomUUID();
 const claimed=await db.query<QueueRow>(`update bike_buyer_private.outbox set state='processing',attempts=attempts+1,locked_until=now()+interval '2 minutes',lease_token=$1,updated_at=now() where id=(select id from bike_buyer_private.outbox where ${filters.length?filters.join(' and ')+' and ':''}((state='pending' and next_attempt_at<=now()) or (state='processing' and locked_until<now())) order by next_attempt_at for update skip locked limit 1) returning *`,[lease,...values]);
 const row=claimed.rows[0];if(!row)return null;
 try{
  const ack=await deliver(row.payload);
  if(!('delivered' in ack)||!ack.delivered)throw new DeliveryError(502,'invalid_acknowledgement');
  const acknowledged=await db.query("update bike_buyer_private.outbox set state='delivered',dealer_lead_id=$2,error_code=null,locked_until=null,updated_at=now() where id=$1 and lease_token=$3 returning id",[row.id,ack.leadId,lease]);
  if(acknowledged.rows.length!==1)throw new Error('delivery_lease_lost');
  return {id:row.id,state:'delivered'};
 }catch(error){
  const failure=error instanceof DeliveryError?error:new DeliveryError(0,'delivery_interrupted');
  const retained=await db.query("update bike_buyer_private.outbox set state=$2,error_code=$3,next_attempt_at=now()+($4::text||' seconds')::interval,locked_until=null,updated_at=now() where id=$1 and lease_token=$5 returning id",[row.id,failure.retryable?'pending':'failed',failure.code,retryDelay(row.attempts,failure.retryAfterSeconds),lease]);
  if(retained.rows.length!==1)throw new Error('delivery_lease_lost');
  return {id:row.id,state:failure.retryable?'pending':'failed',code:failure.code};
 }
}
