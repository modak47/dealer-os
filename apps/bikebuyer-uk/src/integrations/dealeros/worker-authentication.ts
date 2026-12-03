import {createHash,createHmac,timingSafeEqual} from 'node:crypto';
import type {Database} from './outbox.ts';

export type SignedWorkerContext={target:string;timestamp:string;nonce:string;method:'POST'};
export type WorkerAuthentication={kind:'bearer'}|{kind:'signed';context:SignedWorkerContext};
const equal=(actual:string,expected:string)=>{const a=Buffer.from(actual),b=Buffer.from(expected);return a.length===b.length&&timingSafeEqual(a,b);};
export const workerRequestMessage=(c:SignedWorkerContext)=>`BBUK-WORKER-V1\n${c.method}\n${c.target}\n${c.timestamp}\n${c.nonce}`;
export function workerResponseMessage(c:SignedWorkerContext,status:number,body:string){return `BBUK-WORKER-ACK-V1\n${c.method}\n${c.target}\n${c.timestamp}\n${c.nonce}\n${status}\n${createHash('sha256').update(body).digest('hex')}`;}
export function signWorkerResponse(c:SignedWorkerContext,status:number,body:string,secret:string){return createHmac('sha256',secret).update(workerResponseMessage(c,status,body)).digest('hex');}

/** The scheduler sends only a short-lived, path-bound proof, never the secret. */
export function authenticateWorker(request:Request,environment:Partial<NodeJS.ProcessEnv>,now=Date.now()):WorkerAuthentication|null{
 const secret=environment.BBUK_LEADS_WORKER_SECRET;if(!secret||secret.length<32)return null;
 const authorization=request.headers.get('authorization')??'';
 if(equal(authorization,`Bearer ${secret}`))return {kind:'bearer'};
 if(!authorization.startsWith('BBUK-HMAC-SHA256 '))return null;
 const signature=authorization.slice('BBUK-HMAC-SHA256 '.length),timestamp=request.headers.get('x-bbuk-worker-time')??'',nonce=request.headers.get('x-bbuk-worker-nonce')??'';
 const url=new URL(request.url),origin=environment.BBUK_DEPLOYMENT_ORIGIN;
 if(request.method!=='POST'||!origin||url.origin!==origin||url.search||!/^\/api\/bike-buyer\/(delivery|maintenance|retention)\/$/.test(url.pathname)||!/^\d{10,11}$/.test(timestamp)||Math.abs(now-Number(timestamp)*1000)>120000||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(nonce)||!/^[a-f0-9]{64}$/.test(signature))return null;
 const context:SignedWorkerContext={target:origin+url.pathname,timestamp,nonce,method:'POST'};
 return equal(signature,createHmac('sha256',secret).update(workerRequestMessage(context)).digest('hex'))?{kind:'signed',context}:null;
}

/** Commit before doing work; an observed proof can authorize this operation once. */
export async function consumeWorkerNonce(db:Database,context:SignedWorkerContext){
 const row=await db.query("insert into bike_buyer_private.rate_windows(key,expires_at) values($1,now()+interval '10 minutes') on conflict(key) do nothing returning key",['worker-nonce:'+context.nonce]);
 return row.rows.length===1;
}
