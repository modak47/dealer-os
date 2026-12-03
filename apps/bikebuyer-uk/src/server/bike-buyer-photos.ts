import 'server-only';
import {leadSettings} from './bike-buyer-leads';
import {QueueError} from '../integrations/dealeros/outbox';
import {dealerPhotoAccessAvailable} from '../integrations/dealeros/photo-delivery';
export function photoRetentionSettings(){const lead=leadSettings(),days=Number(process.env.BBUK_PHOTO_RETENTION_DAYS);if(!Number.isInteger(days)||days<30||days>365)throw new QueueError(503,'photos_unavailable');return {...lead,retentionDays:days};}
export function photoSettings(){const retention=photoRetentionSettings(),budget=Number(process.env.BBUK_PHOTO_STORAGE_BUDGET_MB);if(process.env.BBUK_PHOTOS_ENABLED!=='true'||!Number.isInteger(budget)||budget<20||budget>200)throw new QueueError(503,'photos_unavailable');return {...retention,storageBudgetBytes:budget*1024*1024};}
export const photoHeaders={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-BBUK-Photo-Access':'capability'};
/** Protected previews must not emit DealerOS image URLs that redirect to Vercel sign-in. */
export async function photoAccessAvailable(origin:string,fetcher:typeof fetch=fetch){
 void origin;
 return process.env.BBUK_PHOTO_DELIVERY==='dealeros-storage'&&dealerPhotoAccessAvailable({environment:process.env,fetcher});
}
