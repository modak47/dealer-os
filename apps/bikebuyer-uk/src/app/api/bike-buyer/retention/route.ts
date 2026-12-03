import {leadTransaction,workerAuthorized,workerJson} from '@/server/bike-buyer-leads';
import {redactDelivered} from '@/integrations/dealeros/retention';
export const runtime='nodejs';export const dynamic='force-dynamic';
/** Owner must inspect backups/retention before enabling; disabled when no explicit period is set. */
export async function POST(request:Request){const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};if(!await workerAuthorized(request))return workerJson(request,{error:'Unauthorized'},{status:401,headers});try{const count=await leadTransaction(db=>redactDelivered(db,Number(process.env.BBUK_LEAD_RETENTION_DAYS)));return workerJson(request,{redacted:count},{headers});}catch{return workerJson(request,{error:'Delivered-enquiry retention is not configured or unavailable.'},{status:503,headers});}}
