import {withoutUrlTlsOverrides} from '../content/verified-database-url';
import {leadStoreDiagnostic} from '../content/lead-store-diagnostic';
import 'server-only';
import { Pool } from 'pg';
import { createHmac } from 'node:crypto';
import { digest, QueueError, type Database } from '../integrations/dealeros/outbox';
import {assertStoreIdentity,storeConfiguration} from '../integrations/dealeros/store-configuration';
import {authenticateWorker,consumeWorkerNonce,signWorkerResponse,type SignedWorkerContext} from '../integrations/dealeros/worker-authentication';
let pool:Pool|undefined;
export function leadSettings(environment:NodeJS.ProcessEnv=process.env){
 return storeConfiguration(environment);
}
export async function leadTransaction<T>(operation:(db:Database)=>Promise<T>):Promise<T>{
 const cfg=leadSettings();
 if(!pool){const url=new URL(cfg.connectionString);pool=new Pool({connectionString:withoutUrlTlsOverrides(url),max:3,connectionTimeoutMillis:5000,idleTimeoutMillis:10000,ssl:cfg.local?false:{rejectUnauthorized:true,ca:cfg.ca}});}
 const client=await pool.connect().catch(error=>{console.error('bbuk_lead_store_unavailable',{stage:'connect',code:leadStoreDiagnostic(error)});throw error;});
 try{await client.query('begin');await client.query("set local statement_timeout='5s'");await assertStoreIdentity(client as Database,cfg.deploymentOrigin);const value=await operation(client as Database);await client.query('commit');return value;}
 catch(error){await client.query('rollback');throw error;}finally{client.release();}
}
export function rateIdentity(request:Request){
 const cfg=leadSettings();
 // Only Vercel's overwritten header is trusted; other hosts share a conservative bucket.
 const ip=process.env.VERCEL==='1'?request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()??'unknown':'untrusted-host';
 return createHmac('sha256',cfg.secret).update(ip).digest('hex');
}
export function authorizeOrigin(request:Request){const cfg=leadSettings();if(request.headers.get('origin')!==cfg.origin)throw new QueueError(403,'origin_rejected');return cfg;}
export function validReceipt(token:string|null):token is string{return !!token&&/^[a-f0-9]{64}$/.test(token);}
const signedWorkers=new WeakMap<Request,SignedWorkerContext>();
export async function workerAuthorized(request:Request){
 signedWorkers.delete(request);
 const authentication=authenticateWorker(request,process.env);if(!authentication)return false;
 if(authentication.kind==='bearer')return true;
 try{if(!await leadTransaction(db=>consumeWorkerNonce(db,authentication.context)))return false;}catch{return false;}
 signedWorkers.set(request,authentication.context);return true;
}
/** Exact UTF-8 JSON bytes are authenticated so redirects cannot forge health. */
export function workerJson(request:Request,body:unknown,options:{status?:number;headers:Record<string,string>}){
 const status=options.status??200,json=JSON.stringify(body),headers=new Headers(options.headers);headers.set('Content-Type','application/json');
 const context=signedWorkers.get(request),secret=process.env.BBUK_LEADS_WORKER_SECRET;
 if(context&&secret)headers.set('X-BBUK-Worker-Ack',signWorkerResponse(context,status,json,secret));
 return new Response(json,{status,headers});
}
export async function submissionState(id:string,token:string){return leadTransaction(async db=>{const r=await db.query("select state,to_jsonb(outbox)->>'customer_reference' as customer_reference from bike_buyer_private.outbox where id=$1 and receipt_hash=$2",[id,digest(token)]);return r.rows[0] as {state:string;customer_reference?:string}|undefined;});}
