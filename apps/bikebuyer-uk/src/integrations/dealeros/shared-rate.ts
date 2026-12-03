import {QueueError,type Database} from './outbox.ts';
/** Transactional windows shared by all serverless instances. No process-local fallback in the route. */
export async function reserveLookupRate(db:Database,key:string,now=Date.now()){
 for(const [bucket,limit,period] of [[`client:${key}`,3,600000],['global',20,60000],['global-day',250,86400000]] as const){
  const r=await db.query<{count:number}>("insert into bike_buyer_private.rate_windows(key,expires_at) values($1,now()+($2::text||' seconds')::interval) on conflict(key) do update set count=bike_buyer_private.rate_windows.count+1 returning count",[`vrm:${Math.floor(now/period)}:${bucket}`,period/500]);
  if(Number(r.rows[0]?.count)>limit)return false;
 }
 return true;
}
export async function requireLookupRate(db:Database,key:string){if(!await reserveLookupRate(db,key))throw new QueueError(429,'rate_limited');}
