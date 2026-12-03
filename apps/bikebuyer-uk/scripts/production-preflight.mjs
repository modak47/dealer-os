import {X509Certificate} from 'node:crypto';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as deploymentModule from '../src/content/site-deployment.ts';
import * as storeModule from '../src/integrations/dealeros/store-configuration.ts';
import * as clientModule from '../src/integrations/dealeros/client-core.ts';
import * as vrmModule from '../src/integrations/dealeros/vrm-core.ts';
import * as deliveryModule from '../src/integrations/dealeros/delivery-activation.ts';
import {verifySourceSnapshot} from './verify-source.mjs';
const {siteOrigin}=deploymentModule.default??deploymentModule;
const {storeConfiguration}=storeModule.default??storeModule;
const {dealerConfiguration}=clientModule.default??clientModule;
const {vrmConfiguration}=vrmModule.default??vrmModule;
const {deliveryStart}=deliveryModule.default??deliveryModule;
/** Fixed check names and booleans only; no live connections, secrets or submissions. */
export function productionPreflight(environment=process.env){
 const checks={};const errors=[];function check(name,value){checks[name]=Boolean(value);if(!value)errors.push(name);}
 function attempt(name,work){try{check(name,work()!==false);}catch{check(name,false);}}
 check('production_target',environment.VERCEL_ENV==='production');
 check('public_origin_explicit',Boolean(environment.BBUK_PUBLIC_ORIGIN));
 let origin;try{origin=siteOrigin(environment);}catch{}
 check('public_origin_valid',Boolean(origin));
 check('origin_bindings_match',Boolean(origin)&&environment.BBUK_LEADS_ORIGIN===origin&&environment.BBUK_VRM_ORIGIN===origin);
 check('indexing_explicit',['true','false'].includes(environment.BBUK_PUBLIC_INDEXABLE));
 check('separate_vercel_address_noindex',Boolean(origin)&&(!new URL(origin).hostname.endsWith('.vercel.app')||environment.BBUK_PUBLIC_INDEXABLE==='false'));
 attempt('scoped_dealeros_store',()=>!storeConfiguration(environment).local);
 attempt('verified_database_ca',()=>{new X509Certificate(environment.BBUK_LEADS_DATABASE_CA);return true;});
 check('worker_secret_configured',typeof environment.BBUK_LEADS_WORKER_SECRET==='string'&&environment.BBUK_LEADS_WORKER_SECRET.length>=32);
 attempt('automatic_delivery_configured',()=>Boolean(deliveryStart(environment)));
 check('photos_enabled',environment.BBUK_PHOTOS_ENABLED==='true'&&environment.BBUK_PHOTO_DELIVERY==='dealeros-storage');
 check('approved_photo_retention',environment.BBUK_PHOTO_RETENTION_DAYS==='30');
 check('approved_photo_budget',environment.BBUK_PHOTO_STORAGE_BUDGET_MB==='200');
 check('approved_lead_retention',environment.BBUK_LEAD_RETENTION_DAYS==='30');
 check('vrm_enabled',environment.BBUK_VRM_LOOKUP_ENABLED==='true');
 attempt('scoped_dealeros_lead_endpoint',()=>Boolean(dealerConfiguration(environment)));
 attempt('scoped_dealeros_vrm_endpoint',()=>Boolean(vrmConfiguration(environment)));
 check('alerts_and_customer_email_off',environment.BBUK_EMAIL_ENABLED!=='true'&&environment.BBUK_ALERTS_ENABLED!=='true'&&environment.BBUK_ALERT_TEST_ENABLED!=='true');
 attempt('london_runtime_region',()=>{const config=JSON.parse(fs.readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));return Array.isArray(config.regions)&&config.regions.length===1&&config.regions[0]==='lhr1';});
 attempt('confirmed_source_snapshot',()=>verifySourceSnapshot().ready);
 return {check:'independent_bikebuyer_production_configuration',ready:errors.length===0,checks,errors,writes:false,network:false,databaseVerified:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const result=productionPreflight();console.log(JSON.stringify(result));if(!result.ready)process.exitCode=1;}
