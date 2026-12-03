import {QueueError,type Database} from './outbox.ts';

export const DEALEROS_PROJECT_REF='ejtbbpiqwytcyvromalw';
export const WEBSITE_RUNTIME_ROLE='bbuk_website_app';
export const WEBSITE_APPLICATION='bikebuyer-uk-standalone';

/** Only the new standalone application's scoped DealerOS store is accepted. */
export function storeConfiguration(environment:Partial<NodeJS.ProcessEnv>){
 const origin=environment.BBUK_LEADS_ORIGIN,connectionString=environment.BBUK_LEADS_DATABASE_URL;
 const role=environment.BBUK_LEADS_DATABASE_ROLE,secret=environment.BBUK_LEADS_RATE_SECRET;
 if(environment.BBUK_LEADS_ACCEPT!=='true'||environment.BBUK_PHOTO_DELIVERY!=='dealeros-storage'||!origin||!connectionString||role!==WEBSITE_RUNTIME_ROLE||!secret||secret.length<32)throw new QueueError(503,'not_configured');
 const deploymentOrigin=environment.BBUK_DEPLOYMENT_ORIGIN;
 if(!deploymentOrigin||!/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.vercel\.app$/.test(deploymentOrigin))throw new QueueError(503,'not_configured');
 let website:URL,database:URL;try{website=new URL(origin);database=new URL(connectionString);}catch{throw new QueueError(503,'not_configured');}
 const local=environment.BBUK_LEADS_LOCAL_TEST==='true'&&environment.NODE_ENV!=='production'&&environment.VERCEL!=='1'&&['127.0.0.1','localhost'].includes(database.hostname);
 const localWebsite=local&&website.protocol==='http:'&&['localhost','127.0.0.1'].includes(website.hostname);
 if(website.origin!==origin||website.username||website.password||website.port&&!localWebsite||website.protocol!=='https:'&&!localWebsite)throw new QueueError(503,'not_configured');
 if(!['postgres:','postgresql:'].includes(database.protocol)||!database.password)throw new QueueError(503,'not_configured');
 // pg connection-string query parameters can override host/user/password.
 if([...database.searchParams.keys()].some(key=>key!=='sslmode')||database.searchParams.getAll('sslmode').length!==1||database.searchParams.get('sslmode')!=='verify-full')throw new QueueError(503,'not_configured');
 const user=decodeURIComponent(database.username);
 const direct=database.hostname===`db.${DEALEROS_PROJECT_REF}.supabase.co`&&user===role&&(!database.port||database.port==='5432');
 const pooler=/^aws-\d+-[a-z]+-[a-z]+-\d+\.pooler\.supabase\.com$/.test(database.hostname)&&user===`${role}.${DEALEROS_PROJECT_REF}`&&['','5432','6543'].includes(database.port);
 if(!local&&(!direct&&!pooler||!environment.BBUK_LEADS_DATABASE_CA))throw new QueueError(503,'not_configured');
 if(local&&user!==role)throw new QueueError(503,'not_configured');
 return {origin,deploymentOrigin,connectionString,role,secret,ca:environment.BBUK_LEADS_DATABASE_CA,local};
}

/** Run inside every transaction; the application cannot modify this owner marker. */
export async function assertStoreIdentity(db:Database,deploymentOrigin:string){
 const role=(await db.query(`select current_user,rolsuper,rolbypassrls,rolcreaterole,rolcreatedb,rolinherit,
  exists(select 1 from pg_auth_members m where m.member=r.oid) as has_memberships,
  exists(select 1 from pg_class c join pg_namespace n on n.oid=c.relnamespace where c.relowner=r.oid and n.nspname='bike_buyer_private') as owns_queue,
  exists(select 1 from pg_namespace n where n.nspowner=r.oid and n.nspname='bike_buyer_private') as owns_schema
  from pg_roles r where rolname=current_user`)).rows[0];
 if(!role||role.current_user!==WEBSITE_RUNTIME_ROLE||role.rolsuper||role.rolbypassrls||role.rolcreaterole||role.rolcreatedb||role.rolinherit||role.has_memberships||role.owns_queue||role.owns_schema)throw new QueueError(503,'not_configured');
 const identity=(await db.query('select application,project_ref,schema_version,deployment_origin from bike_buyer_private.project_identity where singleton')).rows;
 if(identity.length!==1||identity[0].application!==WEBSITE_APPLICATION||identity[0].project_ref!==DEALEROS_PROJECT_REF||identity[0].schema_version!==1||identity[0].deployment_origin!==deploymentOrigin)throw new QueueError(503,'store_identity_rejected');
}
