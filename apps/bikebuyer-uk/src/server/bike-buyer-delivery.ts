import 'server-only';
import {leadTransaction} from './bike-buyer-leads';
import {processOne,type Database} from '../integrations/dealeros/outbox';
import {sendLeadWithPhotos} from '../integrations/dealeros/photo-delivery';
import {deliveryStart} from '../integrations/dealeros/delivery-activation';
/** The request and retry worker share the same committed lease and photo acknowledgement. */
export async function deliverEnquiry(id?:string){
 const start=deliveryStart(process.env);if(!start)return null;
 const db:Database={query:async <T extends Record<string,unknown>>(sql:string,values?:unknown[])=>leadTransaction(client=>client.query<T>(sql,values))};
 return processOne(db,payload=>sendLeadWithPhotos(db,payload,{environment:process.env}),{id,createdSince:start});
}
