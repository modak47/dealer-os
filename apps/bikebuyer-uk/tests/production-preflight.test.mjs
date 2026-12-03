import test from 'node:test';
import assert from 'node:assert/strict';
import {rootCertificates} from 'node:tls';
import {productionPreflight} from '../scripts/production-preflight.mjs';
import {verifySourceSnapshot} from '../scripts/verify-source.mjs';
const origin='https://bikebuyer-uk-production.vercel.app';
const env={VERCEL_ENV:'production',BBUK_PUBLIC_ORIGIN:origin,BBUK_PUBLIC_INDEXABLE:'false',BBUK_LEADS_ORIGIN:origin,BBUK_VRM_ORIGIN:origin,BBUK_DEPLOYMENT_ORIGIN:origin,BBUK_LEADS_ACCEPT:'true',BBUK_LEADS_DELIVER:'true',BBUK_DELIVERY_START_AT:'2026-12-03T12:29:47.550Z',BBUK_LEADS_DATABASE_URL:'postgresql://bbuk_website_app.ejtbbpiqwytcyvromalw:synthetic-private-password@aws-0-eu-west-2.pooler.supabase.com:6543/postgres?sslmode=verify-full',BBUK_LEADS_DATABASE_ROLE:'bbuk_website_app',BBUK_LEADS_DATABASE_CA:rootCertificates[0],BBUK_LEADS_RATE_SECRET:'synthetic-rate-'.repeat(4),BBUK_LEADS_WORKER_SECRET:'synthetic-worker-'.repeat(4),BBUK_PHOTOS_ENABLED:'true',BBUK_PHOTO_DELIVERY:'dealeros-storage',BBUK_PHOTO_RETENTION_DAYS:'30',BBUK_PHOTO_STORAGE_BUDGET_MB:'200',BBUK_LEAD_RETENTION_DAYS:'30',BBUK_VRM_LOOKUP_ENABLED:'true',DEALEROS_BIKEBUYERUK_LEADS_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/leads',DEALEROS_BIKEBUYERUK_VRM_URL:'https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/vrm-lookup',BIKEBUYERUK_LEADS_API_KEY:'synthetic-api-key-'.repeat(4)};

test('frozen source inventory verifies independently of CMS state',()=>{const result=verifySourceSnapshot();assert.equal(result.ready,true);assert.equal(result.filesChecked,331);assert.equal(result.routes,617);assert.equal(result.sourceCommit,'701d1b43a29303c0daec253ad902275f858be91e');});
test('independent production preflight accepts the dedicated DealerOS architecture without CMS flags or reader',()=>{
 const result=productionPreflight({...env,HOSTED_CMS_ENABLED:'false',BIKE_BUYER_PUBLIC_SITE:'false',BBUK_PUBLIC_DATABASE_URL:''});
 assert.equal(result.ready,true,JSON.stringify(result.errors));assert.equal(result.writes,false);assert.equal(result.network,false);assert.equal(result.databaseVerified,false);
 const output=JSON.stringify(result);for(const secret of [env.BBUK_LEADS_DATABASE_URL,env.BBUK_LEADS_DATABASE_CA,env.BIKEBUYERUK_LEADS_API_KEY,'synthetic-private-password'])assert.ok(!output.includes(secret));
});
test('preflight refuses missing store, mismatched origins, live alerts and indexed separate hostname',()=>{
 for(const override of [{BBUK_LEADS_DATABASE_URL:''},{BBUK_LEADS_DATABASE_URL:env.BBUK_LEADS_DATABASE_URL.replace('ejtbbpiqwytcyvromalw','lpyjmbfwaujtkpuktexb')},{BBUK_VRM_ORIGIN:'https://other.example'},{BBUK_PUBLIC_INDEXABLE:'true'},{BBUK_EMAIL_ENABLED:'true'},{BBUK_ALERTS_ENABLED:'true'},{BBUK_LEADS_DELIVER:'false'},{BBUK_PHOTO_STORAGE_BUDGET_MB:'100'}])assert.equal(productionPreflight({...env,...override}).ready,false,Object.keys(override).join());
});
