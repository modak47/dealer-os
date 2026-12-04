import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
import {siteOrigin,siteCanonicalOrigin,siteIndexable} from '../src/content/site-deployment.ts';
import {bikeBuyerWebsiteRedirect} from '../src/content/bike-buyer-migration.ts';

const root=new URL('../',import.meta.url),stage='https://bikebuyer-uk-production.vercel.app',canonical='https://www.bikebuyeruk.co.uk';
const staging={BBUK_PUBLIC_ORIGIN:stage,BBUK_PUBLIC_INDEXABLE:'false',VERCEL_ENV:'production'};
const future={...staging,BBUK_PUBLIC_ORIGIN:canonical,BBUK_PUBLIC_INDEXABLE:'true'};

test('canonical identity never changes the current integration origin or enables staging indexing',()=>{
 assert.equal(siteCanonicalOrigin(),canonical);assert.equal(siteOrigin(staging),stage);
 assert.equal(siteIndexable(staging),false);assert.equal(siteIndexable({...staging,BBUK_PUBLIC_INDEXABLE:'true'}),false);
 assert.equal(siteIndexable(future),true);assert.equal(siteIndexable({...future,VERCEL_ENV:'preview'}),false);
 assert.equal(siteIndexable({...future,VERCEL_ENV:undefined}),false);
});

test('review host stays usable while legacy URLs receive301s and unused home pagination is removed',()=>{
 assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+'/bike/'),'GET',staging),null);
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/?page=999&utm_source=review'),'GET',staging),{url:stage+'/?utm_source=review',status:301});
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/bike/page/2/?utm_source=old&page=99'),'GET',staging),{url:stage+'/bike/?utm_source=old&page=2',status:301});
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/bike-model/yzf-r6-2/'),'GET',staging),{url:stage+'/bike-model/yzf-r6/',status:301});
});

test('future public host redirects combine canonical host and path in one permanent hop',()=>{
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/bike/page/2/?utm_source=old'),'GET',future),{url:canonical+'/bike/?utm_source=old&page=2',status:301});
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL('http://bikebuyeruk.co.uk/sell-your-honda-motorcycle/?utm_campaign=launch'),'HEAD',future),{url:canonical+'/sell-your-honda-motorcycle/?utm_campaign=launch',status:301});
 assert.equal(bikeBuyerWebsiteRedirect(new URL(canonical+'/sell-your-honda-motorcycle/'),'GET',future),null);
 assert.deepEqual(bikeBuyerWebsiteRedirect(new URL(stage+'/sitemap_index.xml'),'GET',future),{url:canonical+'/sitemap.xml',status:301});
});

test('API methods, signed workers, private photos, existing public assets and optimizer URLs are never host-redirected',()=>{
 const paths=['/api/bike-buyer/delivery/','/api/bike-buyer/maintenance/','/api/bike-buyer/retention/','/api/bike-buyer/enquiries/','/api/bike-buyer/photos/frozen-id/?token=synthetic-test','/_next/image/?url=%2Fbike-buyer%2Flogo.webp&w=640&q=75','/_next/static/test.js','/bike-buyer/imported/existing.webp','/wp-content/uploads/existing.jpg','/robots.txt','/sitemap.xml'];
 for(const path of paths)for(const method of ['GET','HEAD','POST','PUT','DELETE'])assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+path),method,future),null,method+' '+path);
 for(const path of ['/','/?page=2','/contact-us/','/bike/page/2/'])assert.equal(bikeBuyerWebsiteRedirect(new URL(stage+path),'POST',future),null,path);
});

test('effective SEO titles, canonical identity, future sitemap policy and all199 purchase eligibility stay consistent',()=>{
 const code=`
 const sm=await import('./src/content/site-snapshot.ts');const source=sm.default??sm;
 const mm=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=mm.default??mm;
 const xm=await import('./src/app/sitemap.ts');const sitemap=xm.default.default??xm.default;
 const rm=await import('./src/app/robots.ts');const robots=rm.default.default??rm.default;
 const records=source.sourcePages.map(p=>{const m=seo.designMetadata(p.path);return {path:p.path,type:p.type,eligible:source.indexableSourcePage(p.path),title:m.title.absolute,expectedTitle:p.title,og:m.openGraph.title,twitter:m.twitter.title,canonical:m.alternates.canonical,robots:m.robots};});
 const second=seo.designMetadata('/bike/',2),home=seo.designMetadata('/',999),company=seo.designMetadata('/about-us/company-information/');
 console.log(JSON.stringify({records,urls:sitemap().map(x=>x.url),robots:robots(),second:{title:second.title.absolute,canonical:second.alternates.canonical},home:{title:home.title.absolute,canonical:home.alternates.canonical},companyImage:company.openGraph.images[0]}));`;
 const run=extra=>JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(root),encoding:'utf8',env:{...process.env,...future,...extra}}));
 const result=run({});assert.equal(result.records.length,617);assert.equal(result.urls.length,319);assert.equal(new Set(result.urls).size,319);
 for(const row of result.records){assert.equal(row.title,row.expectedTitle,row.path);assert.equal(row.og,row.title,row.path);assert.equal(row.twitter,row.title,row.path);assert.equal(row.canonical,canonical+row.path,row.path);assert.equal(row.robots.follow,true,row.path);}
 const purchases=result.records.filter(row=>row.type==='purchase');assert.equal(purchases.length,199);assert.ok(purchases.every(row=>row.eligible&&row.robots.index));
 assert.equal(result.records.filter(row=>row.eligible).length,319);assert.ok(result.urls.every(url=>url.startsWith(canonical+'/')));
 assert.equal(result.second.canonical,canonical+'/bike/?page=2');assert.match(result.second.title,/Page 2$/);assert.equal(result.home.canonical,canonical+'/');assert.doesNotMatch(result.home.title,/Page 999/);
 assert.deepEqual(result.robots.rules,{userAgent:'*',allow:'/',disallow:'/api/'});assert.equal(result.robots.sitemap,canonical+'/sitemap.xml');
 assert.equal(result.companyImage.width,1200);assert.equal(result.companyImage.height,630);assert.match(result.companyImage.url,/\/bike-buyer\/social-preview\.png$/);
 const review=run(staging);assert.equal(review.urls.length,0);assert.ok(review.records.every(row=>!row.robots.index&&row.robots.follow));assert.equal(review.robots.sitemap,undefined);
});

test('branded social preview is a decodable1200x630 PNG',async()=>{
 const file=fileURLToPath(new URL('public/bike-buyer/social-preview.png',root));
 const image=sharp(file),metadata=await image.metadata();assert.equal(metadata.format,'png');assert.equal(metadata.width,1200);assert.equal(metadata.height,630);
 await image.raw().toBuffer();
});

test('Vercel-host and private-API noindex headers survive the future custom-domain indexing configuration',()=>{
 const code=`const cm=await import('./next.config.ts');const config=cm.default.default??cm.default;console.log(JSON.stringify(await config.headers()));`;
 const headers=JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(root),encoding:'utf8',env:{...process.env,...future}}));
 const hostRule=headers.find(rule=>rule.has?.some(condition=>condition.type==='host'&&new RegExp('^'+condition.value+'$').test('bikebuyer-uk-production.vercel.app')));
 assert.ok(hostRule);assert.match(hostRule.headers.find(header=>header.key==='X-Robots-Tag').value,/noindex/);
 assert.equal(new RegExp('^'+hostRule.has[0].value+'$').test('www.bikebuyeruk.co.uk'),false);
 const api=headers.find(rule=>rule.source==='/api/bike-buyer/:path*');assert.match(api.headers.find(header=>header.key==='X-Robots-Tag').value,/noindex, nofollow/);assert.match(api.headers.find(header=>header.key==='Cache-Control').value,/private, no-store/);
 assert.equal(headers.find(rule=>rule.source==='/:path*'&&!rule.has).headers.some(header=>header.key==='X-Robots-Tag'),false);
});
