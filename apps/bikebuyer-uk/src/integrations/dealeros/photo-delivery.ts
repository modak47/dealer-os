import { createHash } from 'node:crypto';
import { dealerConfiguration, DeliveryError, sendLead } from './client-core.ts';
import type { Database } from './outbox.ts';
import type { Lead } from './contract';
import {deliveryBudget} from './delivery-budget.ts';

type Options = { environment?: Partial<NodeJS.ProcessEnv>; fetcher?: typeof fetch; budget?: ReturnType<typeof deliveryBudget> };
type StoredPhoto = { id: string; bytes: Uint8Array; width: number; height: number; read_hash: string } & Record<string, unknown>;
const hash = (bytes: string | Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const endpointFor = (environment: Partial<NodeJS.ProcessEnv>) => {
  const cfg = dealerConfiguration(environment);
  return { ...cfg, endpoint: cfg.endpoint.replace(/\/leads$/, '/photos') };
};
async function photoRequest(method: string, body: string | Uint8Array | undefined, options: Options, extraHeaders: Record<string,string> = {}) {
  const { endpoint, key } = endpointFor(options.environment ?? {});
  let response: Response;
  try {
    response = await (options.fetcher ?? fetch)(endpoint, { method, redirect: 'error', signal: options.budget?.signal(15000) ?? AbortSignal.timeout(15000),
      headers: { Authorization: `Bearer ${key}`, ...extraHeaders }, body: body instanceof Uint8Array ? new Uint8Array(body) : body });
  } catch { throw new DeliveryError(0, 'photo_connection_failed'); }
  if (!response.ok) throw new DeliveryError(response.status, `photo_http_${response.status}`);
  let result;
  try { result = await response.json(); } catch { throw new DeliveryError(502, 'invalid_photo_acknowledgement'); }
  if (result.ok !== true) throw new DeliveryError(502, 'invalid_photo_acknowledgement');
  return result;
}
export async function dealerPhotoAccessAvailable(options: Options) {
  try {
    const result = await photoRequest('GET', undefined, options);
    return result.integration === 'bikebuyeruk_photos' && result.version === 1 && result.max_photos === 10 && result.retention_days === 30;
  } catch { return false; }
}
export async function cleanupDealerPhotos(options: Options) { return photoRequest('DELETE', undefined, options); }

/** The queue is successful only after the same immutable photo batch is complete. */
export async function sendLeadWithPhotos(db: Database, payload: Lead, options: Options = {}) {
  const budget = options.budget ?? deliveryBudget();
  options = {...options, budget};
  const urls = payload.images;
  if (!Array.isArray(urls) || urls.length === 0) return sendLead(payload, {...options, signal: budget.signal(20000)});
  const environment = options.environment ?? {};
  if (environment.BBUK_PHOTO_DELIVERY !== 'dealeros-storage') throw new DeliveryError(503, 'photo_delivery_not_configured');
  const origins=new Set([environment.BBUK_LEADS_ORIGIN]);
  if(environment.BBUK_DEPLOYMENT_ORIGIN){
    if(!/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.vercel\.app$/.test(environment.BBUK_DEPLOYMENT_ORIGIN))throw new DeliveryError(503,'photo_delivery_not_configured');
    origins.add(environment.BBUK_DEPLOYMENT_ORIGIN);
  }
  const rows = (await db.query<StoredPhoto>('select id,bytes,width,height,read_hash from bike_buyer_private.photos where submission_id=$1', [payload.external_submission_id])).rows;
  if (urls.length > 10 || rows.length !== urls.length) throw new DeliveryError(503, 'saved_photos_missing');
  const seen = new Set<string>();
  const photos = urls.map(raw => {
    let url: URL; try { url = new URL(raw); } catch { throw new DeliveryError(400, 'invalid_saved_photo'); }
    const id = url.pathname.match(/^\/api\/bike-buyer\/photos\/([a-f0-9-]{36})$/i)?.[1];
    const row = rows.find(photo => photo.id === id);
    if (!row || seen.has(row.id) || !origins.has(url.origin) || url.username || url.password || url.hash || url.searchParams.size!==1 || hash(url.searchParams.get('key') ?? '') !== row.read_hash) throw new DeliveryError(400, 'invalid_saved_photo');
    seen.add(row.id);
    return { ...row, bytes: Buffer.from(row.bytes) };
  });
  // Private preview URLs stay in the queue, never in DealerOS's image fields.
  const ack = await sendLead({ ...payload, images: [] }, {...options, signal: budget.signal(20000)});
  if (!('delivered' in ack) || !ack.delivered) throw new DeliveryError(502, 'invalid_acknowledgement');
  const manifest = photos.map(p => ({ id: p.id, sha256: hash(p.bytes), byte_size: p.bytes.length, width: p.width, height: p.height }));
  const identity = { lead_id: ack.leadId, external_submission_id: payload.external_submission_id, photos: manifest };
  const reserve = await photoRequest('POST', JSON.stringify({ ...identity, action: 'reserve' }), options, { 'Content-Type': 'application/json' });
  const validAck = (result: {lead_id?: unknown; external_submission_id?: unknown}) => result.lead_id === ack.leadId && result.external_submission_id === payload.external_submission_id;
  if (!validAck(reserve) || typeof reserve.complete !== 'boolean') throw new DeliveryError(502, 'invalid_photo_acknowledgement');
  if (reserve.complete) return ack;
  // Settle the entire batch before releasing the queue lease, even after failure.
  for (let offset = 0; offset < photos.length; offset += 3) {
    const batch = await Promise.allSettled(photos.slice(offset, offset + 3).map(async p => {
      const uploaded = await photoRequest('PUT', p.bytes, options, { 'Content-Type': 'image/jpeg', 'X-Lead-ID': ack.leadId, 'X-Submission-ID': payload.external_submission_id, 'X-Photo-ID': p.id });
      if (uploaded.photo_id !== p.id || uploaded.sha256 !== hash(p.bytes)) throw new DeliveryError(502, 'invalid_photo_acknowledgement');
    }));
    const failed = batch.find(result => result.status === 'rejected');
    if (failed?.status === 'rejected') throw failed.reason;
  }
  const completed = await photoRequest('POST', JSON.stringify({ ...identity, action: 'complete' }), options, { 'Content-Type': 'application/json' });
  if (!validAck(completed) || completed.complete !== true) throw new DeliveryError(502, 'invalid_photo_acknowledgement');
  budget.check();
  return ack;
}
