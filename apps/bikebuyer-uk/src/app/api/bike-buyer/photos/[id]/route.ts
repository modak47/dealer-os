import {digest,QueueError} from '@/integrations/dealeros/outbox';
import {authorizeOrigin,leadTransaction,validReceipt} from '@/server/bike-buyer-leads';
import {photoHeaders as headers} from '@/server/bike-buyer-photos';
export const runtime='nodejs';export const dynamic='force-dynamic';
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
 try{const {id}=await params,key=new URL(request.url).searchParams.get('key');if(!/^[a-f0-9-]{36}$/i.test(id)||!validReceipt(key))throw new Error();
 const row=await leadTransaction(async db=>(await db.query<{bytes:Uint8Array}>('select bytes from bike_buyer_private.photos where id=$1 and read_hash=$2 and (expires_at is null or expires_at>now())',[id,digest(key)])).rows[0]);if(!row)throw new Error();
 return new Response(new Uint8Array(row.bytes),{headers:{...headers,'Content-Type':'image/jpeg','Content-Disposition':'inline; filename="motorcycle.jpg"','Content-Security-Policy':"default-src 'none'; sandbox"}});
 }catch{return Response.json({error:'Not found'},{status:404,headers});}
}
export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}){
 try{authorizeOrigin(request);const {id}=await params,token=request.headers.get('x-upload-token');if(!/^[a-f0-9-]{36}$/i.test(id)||!validReceipt(token))throw new QueueError(404,'not_found');
 const removed=await leadTransaction(async db=>(await db.query('delete from bike_buyer_private.photos where id=$1 and owner_hash=$2 and submission_id is null returning id',[id,digest(token)])).rows.length);return Response.json({removed:removed===1},{status:removed?200:404,headers});
 }catch(error){return Response.json({error:'Photo could not be removed.'},{status:error instanceof QueueError?error.status:503,headers});}
}
