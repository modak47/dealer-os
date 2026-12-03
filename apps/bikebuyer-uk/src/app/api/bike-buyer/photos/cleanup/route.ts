import {leadTransaction,workerAuthorized,workerJson} from '@/server/bike-buyer-leads';
import {photoRetentionSettings,photoHeaders as headers} from '@/server/bike-buyer-photos';
import {cleanupPhotos} from '@/integrations/dealeros/photos';
export const runtime='nodejs';export const dynamic='force-dynamic';
/** Independent authenticated cleanup remains possible while outbound DealerOS delivery is paused. */
export async function POST(request:Request){if(!await workerAuthorized(request))return workerJson(request,{error:'Unauthorized'},{status:401,headers});try{const cfg=photoRetentionSettings();const removed=await leadTransaction(db=>cleanupPhotos(db,cfg.retentionDays));return workerJson(request,{removed},{headers});}catch{return workerJson(request,{error:'Photo cleanup unavailable.'},{status:503,headers});}}
