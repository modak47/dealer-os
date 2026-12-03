import {cleanupPhotos} from '@/integrations/dealeros/photos';
import {photoRetentionSettings} from '@/server/bike-buyer-photos';
import {sendLeadWithPhotos,cleanupDealerPhotos} from '@/integrations/dealeros/photo-delivery';
import { leadTransaction,workerAuthorized,workerJson } from '@/server/bike-buyer-leads';
import { processOne } from '@/integrations/dealeros/outbox';
import {workerSummary} from '@/integrations/dealeros/worker-health';
import {deliveryBudget} from '@/integrations/dealeros/delivery-budget';
import {deliveryStart} from '@/integrations/dealeros/delivery-activation';
export const runtime='nodejs';
export const maxDuration=120;
export const dynamic='force-dynamic';
/** Read-only monitoring remains available when external delivery is disabled. */
export async function GET(request:Request){
 const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
 if(!await workerAuthorized(request))return workerJson(request,{error:'Unauthorized'},{status:401,headers});
 try{const start=deliveryStart(process.env);return workerJson(request,{delivery_enabled:!!start,delivery_start_at:start,checked_at:new Date().toISOString(),summary:await leadTransaction(db=>workerSummary(db,start)),held_before_activation:start?Number((await leadTransaction(db=>db.query("select count(*)::int as count from bike_buyer_private.outbox where state<>'delivered' and created_at<$1::timestamptz",[start]))).rows[0].count):0},{headers});}
 catch{return workerJson(request,{error:'Worker monitoring unavailable.'},{status:503,headers});}
}
export async function POST(request:Request){
 const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
 if(!await workerAuthorized(request))return workerJson(request,{error:'Unauthorized'},{status:401,headers});
 if(process.env.BBUK_LEADS_DELIVER!=='true')return workerJson(request,{error:'Delivery disabled'},{status:503,headers});
 try{
  const start=deliveryStart(process.env)!;
  const budget=deliveryBudget();
  // Commit the lease BEFORE network delivery, and each result after it. Never hold a DB lock while fetching.
  const db={query:async <T extends Record<string,unknown>>(sql:string,values?:unknown[])=>leadTransaction(client=>client.query<T>(sql,values))};
  let photoCleanup='not-configured';if(process.env.BBUK_PHOTO_RETENTION_DAYS){try{const cfg=photoRetentionSettings();await leadTransaction(db=>cleanupPhotos(db,cfg.retentionDays));photoCleanup='ok';}catch{photoCleanup='unavailable';}}
  await leadTransaction(db=>db.query('delete from bike_buyer_private.rate_windows where expires_at<now()'));
  const result=await processOne(db,payload=>sendLeadWithPhotos(db,payload,{environment:process.env,budget}),{createdSince:start});
  let dealerPhotoCleanup='not-configured';
  if(process.env.BBUK_PHOTO_DELIVERY==='dealeros-storage'){try{await cleanupDealerPhotos({environment:process.env,budget});dealerPhotoCleanup='ok';}catch{dealerPhotoCleanup='unavailable';}}
  const summary=await leadTransaction(db=>workerSummary(db,start));
  return workerJson(request,{result,summary,photo_cleanup:photoCleanup,dealer_photo_cleanup:dealerPhotoCleanup},{headers});
 }catch{return workerJson(request,{error:'Worker unavailable; saved submissions remain queued.'},{status:503,headers});}
}
