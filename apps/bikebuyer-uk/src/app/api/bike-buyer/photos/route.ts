import {authorizeOrigin,leadTransaction,rateIdentity,validReceipt} from '@/server/bike-buyer-leads';
import {photoHeaders as headers,photoSettings,photoAccessAvailable} from '@/server/bike-buyer-photos';
import {normalisePhoto,PHOTO_INPUT_BYTES,reservePhotoRate,savePhoto} from '@/integrations/dealeros/photos';
import {QueueError} from '@/integrations/dealeros/outbox';
export const runtime='nodejs';export const dynamic='force-dynamic';export const maxDuration=30;
export async function GET(){try{const cfg=photoSettings();await leadTransaction(db=>db.query('select id from bike_buyer_private.photos limit 0'));if(!await photoAccessAvailable(cfg.origin))throw new Error('photo_access_unavailable');return Response.json({available:true,max_files:10,max_bytes:PHOTO_INPUT_BYTES,retention_days:cfg.retentionDays},{headers});}catch{return Response.json({available:false},{headers});}}
export async function POST(request:Request){
 try{
  const cfg=photoSettings();authorizeOrigin(request);const token=request.headers.get('x-upload-token');if(!validReceipt(token))throw new QueueError(400,'invalid_request');
  const type=request.headers.get('content-type')??'';if(!['image/jpeg','image/png','image/webp'].includes(type))throw new QueueError(415,'invalid_photo');
  if(Number(request.headers.get('content-length')??0)>PHOTO_INPUT_BYTES)throw new QueueError(413,'photo_too_large');
  // Commit the shared rate reservation even if decoding fails; expensive invalid files also consume quota.
  await leadTransaction(db=>reservePhotoRate(db,rateIdentity(request)));
  if(!await photoAccessAvailable(cfg.origin))throw new QueueError(503,'photo_access_unavailable');
  const reader=request.body?.getReader();if(!reader)throw new QueueError(400,'invalid_request');const chunks:Uint8Array[]=[];let length=0;
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>PHOTO_INPUT_BYTES){await reader.cancel();throw new QueueError(413,'photo_too_large');}chunks.push(value);}
  const image=await normalisePhoto(Buffer.concat(chunks),type);const photo=await leadTransaction(db=>savePhoto(db,token,image,cfg.origin,cfg.storageBudgetBytes,{requestId:request.headers.get('x-photo-request-id')??undefined,replaceId:request.headers.get('x-replace-photo-id')??undefined}));return Response.json({photo},{status:201,headers});
 }catch(error){const status=error instanceof QueueError?error.status:503;return Response.json({error:status===503?'Photo uploads are unavailable. You can continue without photos.':status===429?'Please wait before uploading more photos.':'Use a clear JPEG, PNG or WebP photo under 3 MB (at least 100 × 100 pixels), up to 10 photos.'},{status,headers});}
}
