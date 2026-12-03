import type {Database} from './outbox';
export type WorkerSummary={state:string;count:number;oldest_created_at:string|null;max_attempts?:number;expired_leases?:number};
/** Counts/times only: never returns identities, answers, tokens or provider errors. */
export async function workerSummary(db:Database,createdSince?:string|null){
 return (await db.query<WorkerSummary>(`select state,count(*)::int as count,min(created_at) as oldest_created_at,
 max(attempts) as max_attempts,count(*) filter(where state='processing' and (locked_until is null or locked_until<now()))::int as expired_leases
 from bike_buyer_private.outbox where ($1::timestamptz is null or state='delivered' or created_at >= $1::timestamptz) group by state`,[createdSince??null])).rows;
}
export function workerHealth(summary:unknown,maxAgeMinutes=30,now=Date.now()){
 if(!Number.isInteger(maxAgeMinutes)||maxAgeMinutes<5||maxAgeMinutes>1440)throw Error('worker_pending_limit_invalid');
 if(!Array.isArray(summary))throw Error('worker_invalid_response');
 const failures=new Set<string>();
 for(const value of summary){
  if(!value||typeof value!=='object')throw Error('worker_invalid_response');
  const row=value as WorkerSummary;
  if(!['pending','processing','delivered','failed'].includes(row.state)||!Number.isInteger(row.count)||row.count<0||
   row.expired_leases!==undefined&&(!Number.isInteger(row.expired_leases)||row.expired_leases<0||row.expired_leases>row.count))throw Error('worker_invalid_response');
  if(row.state==='failed'&&row.count>0)failures.add('worker_saved_failures_need_review');
  if(['pending','processing'].includes(row.state)&&row.count>0){
   const at=Date.parse(String(row.oldest_created_at));if(!Number.isFinite(at))throw Error('worker_invalid_response');
   if(now-at>maxAgeMinutes*60000)failures.add('worker_pending_too_old');
  }
  if(row.state==='processing'&&Number(row.expired_leases)>0)failures.add('worker_stuck_processing');
 }
 return [...failures];
}
