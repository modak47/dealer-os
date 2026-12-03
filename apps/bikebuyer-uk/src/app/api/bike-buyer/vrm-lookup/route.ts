import {leadSettings,leadTransaction} from '@/server/bike-buyer-leads';
import {reserveLookupRate} from '@/integrations/dealeros/shared-rate';
import {handleVrmLookup,vrmAvailable} from '@/integrations/dealeros/vrm-request';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=30;
export async function GET(){let storageReady=false;try{leadSettings();storageReady=true;}catch{}return Response.json({available:vrmAvailable(process.env)&&storageReady,manual_entry_available:true},{headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});}
export async function POST(request:Request){return handleVrmLookup(request,process.env,{guard:{reserve:key=>leadTransaction(db=>reserveLookupRate(db,key))}});}
