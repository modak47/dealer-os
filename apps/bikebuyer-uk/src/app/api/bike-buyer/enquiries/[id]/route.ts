import { submissionState,validReceipt } from '@/server/bike-buyer-leads';
export const dynamic='force-dynamic';
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
 const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'},token=request.headers.get('x-submission-token'),{id}=await params;
 if(!validReceipt(token)||!id||id.length>120)return Response.json({error:'Not found'},{status:404,headers});
 try{const stored=await submissionState(id,token);if(!stored)return Response.json({error:'Not found'},{status:404,headers});return Response.json({id,reference:stored.customer_reference,state:stored.state==='processing'?'pending':stored.state},{headers});}
 catch{return Response.json({error:'Status unavailable. Keep your reference and try again.'},{status:503,headers});}
}
