/** DealerOS v2 basic vehicle prefill. No browser credentials, history reports or lead creation. */
export type VehiclePrefill={reg:string;make?:string;model?:string;year?:number;engine?:string;colour?:string};
export class VrmError extends Error {
 status:number;code:string;retryAfterSeconds:number;
 constructor(status:number,code:string,retryAfterSeconds=0){super(code);this.status=status;this.code=code;this.retryAfterSeconds=retryAfterSeconds;}
}
export function normaliseVrm(value:unknown){
 if(typeof value!=='string'||value.length>16)throw new VrmError(400,'invalid_registration');
 const reg=value.replace(/\s/g,'').toUpperCase();
 if(!/^[A-Z0-9]{2,8}$/.test(reg))throw new VrmError(400,'invalid_registration');
 return reg;
}
export function vrmConfiguration(environment:Partial<NodeJS.ProcessEnv>={}){
 const endpoint=environment.DEALEROS_BIKEBUYERUK_VRM_URL,key=environment.BIKEBUYERUK_LEADS_API_KEY;
 if(!endpoint||!key||key.length<32)throw new VrmError(503,'lookup_unavailable');
 let url:URL;try{url=new URL(endpoint);}catch{throw new VrmError(503,'lookup_unavailable');}
 if(url.protocol!=='https:'||url.hostname!=='dealer-os-ten.vercel.app'||url.port||url.username||url.password||url.search||url.hash||url.pathname!=='/api/integrations/bikebuyeruk/vrm-lookup')throw new VrmError(503,'lookup_unavailable');
 return {endpoint:url.href,key};
}
export function vehiclePrefill(value:unknown,registration:string):VehiclePrefill{
 if(!value||typeof value!=='object'||Array.isArray(value))throw new VrmError(502,'invalid_lookup_response');
 const source=value as Record<string,unknown>;
 try{if(normaliseVrm(source.reg)!==registration)throw new Error();}catch{throw new VrmError(502,'invalid_lookup_response');}
 const vehicle:VehiclePrefill={reg:registration};
 for(const [key,max] of [['make',80],['model',120],['engine',60],['colour',60]] as const){
  if(source[key]===undefined)continue;
  if(typeof source[key]!=='string'||!source[key].trim()||source[key].length>max||/[\u0000-\u001f\u007f]/.test(source[key]))throw new VrmError(502,'invalid_lookup_response');
  vehicle[key]=source[key].trim();
 }
 if(source.year!==undefined){if(typeof source.year!=='number'||!Number.isInteger(source.year)||source.year<1900||source.year>new Date().getFullYear()+1)throw new VrmError(502,'invalid_lookup_response');vehicle.year=source.year;}
 return vehicle;
}
async function readProviderJson(response:Response){
 const reader=response.body?.getReader();if(!reader)throw new VrmError(502,'invalid_lookup_response');
 const chunks:Uint8Array[]=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();throw new VrmError(502,'invalid_lookup_response');}chunks.push(value);}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new VrmError(502,'invalid_lookup_response');}
}
export async function lookupVrm(registration:unknown,options:{dryRun?:boolean;environment?:Partial<NodeJS.ProcessEnv>;fetcher?:typeof fetch}={}){
 const reg=normaliseVrm(registration),{endpoint,key}=vrmConfiguration(options.environment);
 let response:Response;
 try{response=await (options.fetcher??fetch)(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({registration:reg,...(options.dryRun?{dry_run:true}:{})})});}
 catch{throw new VrmError(503,'lookup_unavailable');}
 if(!response.ok){
  const raw=response.headers.get('Retry-After');const seconds=raw&&/^\d+$/.test(raw)?Number(raw):60;
  throw new VrmError(response.status===404?404:response.status===429?429:503,response.status===404?'not_found':response.status===429?'rate_limited':'lookup_unavailable',response.status===429?Math.min(86400,Math.max(1,seconds)):0);
 }
 const result=await readProviderJson(response);
 if(response.status!==200||result?.ok!==true)throw new VrmError(502,'invalid_lookup_response');
 if(options.dryRun){if(result.dry_run===true)return {validated:true as const};throw new VrmError(502,'invalid_lookup_response');}
 if(result.dry_run===true||result.manual_entry_available!==true)throw new VrmError(502,'invalid_lookup_response');
 return {vehicle:vehiclePrefill(result.vehicle,reg)};
}
