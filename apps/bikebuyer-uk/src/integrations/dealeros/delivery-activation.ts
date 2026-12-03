/** Activation applies to database creation time, never the seller-supplied timestamp. */
export function deliveryStart(environment:Partial<NodeJS.ProcessEnv>){
 if(environment.BBUK_LEADS_DELIVER!=='true')return null;
 const value=environment.BBUK_DELIVERY_START_AT;
 if(!value||!/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(value)||!Number.isFinite(Date.parse(value)))throw Error('delivery_start_not_configured');
 return new Date(value).toISOString();
}
