import type { Lead } from './contract';
export class DeliveryError extends Error {
  status:number;code:string;retryAfterSeconds:number;
  constructor(status:number,code:string,retryAfterSeconds=30){super(code);this.status=status;this.code=code;this.retryAfterSeconds=retryAfterSeconds;}
  get retryable(){return this.status===0||this.status===429||this.status>=500;}
}
export function dealerConfiguration(environment:Partial<NodeJS.ProcessEnv>={}){
  const endpoint=environment.DEALEROS_BIKEBUYERUK_LEADS_URL,key=environment.BIKEBUYERUK_LEADS_API_KEY;
  if(!endpoint||!key||key.length<32)throw new DeliveryError(401,'configuration_missing');
  let url:URL;try{url=new URL(endpoint);}catch{throw new DeliveryError(401,'configuration_invalid');}
  if(url.hostname!=='dealer-os-ten.vercel.app'||url.port!==''||url.protocol!=='https:'||url.username||url.password||url.search||url.hash||url.pathname!=='/api/integrations/bikebuyeruk/leads')throw new DeliveryError(401,'configuration_invalid');
  return {endpoint:url.href,key};
}
export function retryDelay(attempt:number,retryAfter=0,random=Math.random){return Math.max(retryAfter,Math.min(3600,30*2**Math.min(attempt,7))+Math.floor(random()*15));}
export async function sendLead(payload:Lead,options:{dryRun?:boolean;environment?:Partial<NodeJS.ProcessEnv>;fetcher?:typeof fetch;signal?:AbortSignal}={}) {
  const {endpoint,key}=dealerConfiguration(options.environment);
  let response:Response;
  try{response=await (options.fetcher??fetch)(endpoint,{method:'POST',redirect:'error',signal:options.signal??AbortSignal.timeout(20000),headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({...payload,dry_run:options.dryRun===true})});}
  catch{throw new DeliveryError(0,'connection_failed');}
  const retryHeader=response.headers.get('Retry-After');
  const retryAfter=retryHeader?Math.max(0,/^\d+$/.test(retryHeader)?Number(retryHeader):Math.ceil((Date.parse(retryHeader)-Date.now())/1000)):30;
  if(!response.ok)throw new DeliveryError(response.status,`http_${response.status}`,Number.isFinite(retryAfter)?retryAfter:30);
  let result;
  try{result=await response.json();}catch{throw new DeliveryError(502,'invalid_acknowledgement');}
  if(options.dryRun){if(response.status===200&&result.ok===true&&result.dry_run===true)return {validated:true as const};}
  else if([200,201].includes(response.status)&&result.ok===true&&result.dry_run!==true&&result.source==='bike_buyer_uk'&&result.lead?.external_submission_id===payload.external_submission_id&&((response.status===201&&result.duplicate===false)||(response.status===200&&result.duplicate===true))&&((typeof result.lead.id==='number'&&Number.isSafeInteger(result.lead.id)&&result.lead.id>0)||(typeof result.lead.id==='string'&&/^[a-zA-Z0-9-]{1,120}$/.test(result.lead.id))))return {delivered:true as const,leadId:String(result.lead.id)};
  throw new DeliveryError(502,'invalid_acknowledgement');
}
