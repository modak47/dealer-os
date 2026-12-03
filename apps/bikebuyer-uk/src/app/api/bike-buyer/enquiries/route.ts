import {acceptEnquiry} from '@/integrations/dealeros/acceptance';
import {photoSettings} from '@/server/bike-buyer-photos';
import { LeadValidationError } from '@/integrations/dealeros/contract';
import { QueueError } from '@/integrations/dealeros/outbox';
import { authorizeOrigin, leadTransaction, rateIdentity, validReceipt } from '@/server/bike-buyer-leads';
import {after} from 'next/server';
import {deliverEnquiry} from '@/server/bike-buyer-delivery';
export const runtime='nodejs';
export const maxDuration=120;
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
export async function POST(request:Request){
 try{
  const settings=authorizeOrigin(request);
  if(request.headers.get('content-type')?.split(';')[0]!=='application/json')return Response.json({error:'Use JSON.'},{status:415,headers});
  if(Number(request.headers.get('content-length')??0)>32768)return Response.json({error:'Please shorten your answers.'},{status:413,headers});
  const reader=request.body?.getReader();if(!reader)throw new QueueError(400,'invalid_request');let size=0;const chunks:Uint8Array[]=[];
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>32768){await reader.cancel();throw new QueueError(413,'body_too_large');}chunks.push(value);}
  let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new QueueError(400,'invalid_request');}
  if(!body||typeof body!=='object'||Object.keys(body).some(k=>!['answers','id','submittedAt','website','photos','noticeVersion'].includes(k)))throw new QueueError(400,'invalid_request');
  if(body.website)throw new QueueError(400,'invalid_request');
  const token=request.headers.get('x-submission-token');if(!validReceipt(token))throw new QueueError(400,'invalid_request');
  const row=await leadTransaction(db=>acceptEnquiry(db,{...body,photoOwner:request.headers.get('x-upload-token')},token,rateIdentity(request),settings,()=>{photoSettings();}));
  if(row.state==='pending'&&process.env.BBUK_LEADS_DELIVER==='true'){
   // Durable acceptance comes first. A transport outage leaves the same enquiry queued.
   after(async()=>{try{await deliverEnquiry(row.id);}catch{console.error('bbuk_automatic_delivery_pending');}});
  }
  return Response.json({id:row.id,reference:row.customer_reference,email:'not_configured',state:row.state==='delivered'?'delivered':row.state==='failed'?'failed':'pending'},{status:row.state==='delivered'?200:202,headers});
 }catch(error){
  if(error instanceof LeadValidationError)return Response.json({error:error.message,fields:error.fields},{status:400,headers});
  const status=error instanceof QueueError?error.status:503;
  return Response.json({error:status===503?'Online enquiries are temporarily unavailable. Your answers remain in this tab; nothing has been confirmed as received.':status===429?'Please wait ten minutes before trying again. Your answers are retained.':status===409?'This reference already has different answers. Please contact the team before trying again.':'We could not accept this request. Your answers are retained.'},{status,headers:{...headers,...(status===429?{'Retry-After':'600'}:{})}});
 }
}
