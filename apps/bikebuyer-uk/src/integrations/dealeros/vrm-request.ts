import {createHmac} from 'node:crypto';
import {lookupVrm,normaliseVrm,vrmConfiguration,VrmError} from './vrm-core.ts';
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
/** Bounded per-instance guard, additional to DealerOS's durable shared 20/minute and 250/day limits. */
export class LookupGuard {
 private entries=new Map<string,{count:number;expires:number}>();
 reserve(key:string,now=Date.now()){
  for(const [id,row] of this.entries)if(row.expires<=now)this.entries.delete(id);
  const consume=(id:string,limit:number,ttl:number)=>{const row=this.entries.get(id);if(row){if(row.count>=limit)return false;row.count++;return true;}if(this.entries.size>=2048)return false;this.entries.set(id,{count:1,expires:now+ttl});return true;};
  return consume('ip:'+key,3,600000)&&consume('global',20,60000);
 }
}
const guard=new LookupGuard();
export function vrmSettings(env:Partial<NodeJS.ProcessEnv>){
 if(env.BBUK_VRM_LOOKUP_ENABLED!=='true')throw new VrmError(503,'lookup_unavailable');
 const config=vrmConfiguration(env),origin=env.BBUK_VRM_ORIGIN||env.BBUK_LEADS_ORIGIN;
 if(!origin)throw new VrmError(503,'lookup_unavailable');
 let url:URL;try{url=new URL(origin);}catch{throw new VrmError(503,'lookup_unavailable');}
 const local=env.BBUK_VRM_LOCAL_TEST==='true'&&env.VERCEL!=='1'&&url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname);
 if(url.origin!==origin||url.username||url.password||(!local&&url.protocol!=='https:'))throw new VrmError(503,'lookup_unavailable');
 return {...config,origin};
}
export function vrmAvailable(environment:Partial<NodeJS.ProcessEnv>){try{vrmSettings(environment);return true;}catch{return false;}}
export async function handleVrmLookup(request:Request,environment:Partial<NodeJS.ProcessEnv>,options:{guard?:{reserve:(key:string)=>boolean|Promise<boolean>};fetcher?:typeof fetch}={}){
 try{
  const cfg=vrmSettings(environment);
  if(request.headers.get('origin')!==cfg.origin||['cross-site','same-site'].includes(request.headers.get('sec-fetch-site')??''))throw new VrmError(403,'origin_rejected');
  if(request.headers.get('content-type')?.split(';')[0]!=='application/json')throw new VrmError(415,'invalid_request');
  if(Number(request.headers.get('content-length')??0)>1024)throw new VrmError(413,'invalid_request');
  const reader=request.body?.getReader();if(!reader)throw new VrmError(400,'invalid_request');
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1024){await reader.cancel();throw new VrmError(413,'invalid_request');}chunks.push(value);}
  let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new VrmError(400,'invalid_request');}
  if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>k!=='registration'))throw new VrmError(400,'invalid_request');
  const reg=normaliseVrm(body.registration);
  const ip=environment.VERCEL==='1'?request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()||'unknown':'local-or-untrusted';
  if(!await (options.guard??guard).reserve(createHmac('sha256',cfg.key).update(ip).digest('hex')))throw new VrmError(429,'rate_limited',600);
  const result=await lookupVrm(reg,{environment,fetcher:options.fetcher});
  if(!('vehicle' in result))throw new VrmError(502,'invalid_lookup_response');
  return Response.json({ok:true,vehicle:result.vehicle,manual_entry_available:true},{headers});
 }catch(error){
  const failure=error instanceof VrmError?error:new VrmError(503,'lookup_unavailable');
  const message=failure.status===400?'Enter a valid UK registration, or enter your bike details manually.':failure.status===404?'We could not find that registration. Please enter your bike details manually.':failure.status===429?'Registration lookup has reached its current limit. Please enter your bike details manually.':'Registration lookup is unavailable. Your answers are safe; enter your bike details manually.';
  return Response.json({ok:false,code:failure.code,error:message,manual_entry_available:true},{status:failure.status,headers:{...headers,...(failure.retryAfterSeconds?{'Retry-After':String(failure.retryAfterSeconds)}:{})}});
 }
}
