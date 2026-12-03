import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {siteIndexable,siteOrigin} from '../src/content/site-deployment.ts';
const root=new URL('../',import.meta.url);

test('confirmed RC701d1b4 originals remain pinned with explicit owner-approved UI exceptions',()=>{
 const files={
  'src/components/bike-buyer/HomepageTemplate.tsx':'3d4304ae53cf41fa7bd9770b2f6c5e05dee0a118e6cf9cb0b0b70bcc4a270abb',
  'src/components/bike-buyer/StagedPageTemplate.tsx':'35868aaa3b3a4d7fc96514355070f61983fa0ea80d79b51792bbecd05509c801',
  'src/components/valuation/ValuationJourney.tsx':'e96a42051d1b4b25614c52f4ae81483aef9e3b9ed3dbf9b2e1a413c0f3c87a90',
  'src/components/valuation/PhotoUploader.tsx':'c2f3220135fb07e8e2ac6d51e0cbbf05bb338f9a9ba6897c812730fa32da4ac5',
  'src/components/valuation/useValuationDraft.ts':'06023f0abd2dec6f4171e44cfd06360507a04b424eea991a6df96ecbb419a237',
  'data/bike-buyer/homepage-draft.json':'9030c0b7332193bf25d49166aa77b05a16dde66512e763971144b1b98d14885a',
  'data/bike-buyer/staged-pages.json':'3b16070aaed2ebc0be4476fd70a97d504821c5c9a152d0fde3c8a75c2d1fc1f3',
 };
 const manifest=JSON.parse(fs.readFileSync(new URL('data/bike-buyer/frontend-source-integrity.json',root),'utf8'));
 const changed=new Set(['src/components/valuation/ValuationJourney.tsx','src/components/valuation/PhotoUploader.tsx','src/components/bike-buyer/StagedPageTemplate.tsx']);
 for(const [file,hash] of Object.entries(files)){
  if(changed.has(file)){const entry=manifest.files.find(item=>item.path===file);assert.equal(entry.sha256,hash,'the original approved source hash must not be rewritten');assert.match(entry.approvedException.reason,/Explicit owner request/);const actual=fs.readFileSync(new URL(file,root),'utf8').replaceAll('\r\n','\n');assert.equal(createHash('sha256').update(actual).digest('hex'),entry.approvedException.sha256,file);continue;}
  let text=fs.readFileSync(new URL(file,root),'utf8').replaceAll('\r\n','\n');
  if(file==='src/components/bike-buyer/HomepageTemplate.tsx'){
   const marker="className={`${s.googleReviewBadge} ${compact?s.headerReviewBadge:''}`}";
   const removed=' aria-label={`${rating} out of 5 on Google — read customer reviews`}';
   assert.ok(text.includes(marker+'>'),'approved aria-label removal is present');
   text=text.replace(marker+'>',marker+removed+'>');
  }
  assert.equal(createHash('sha256').update(text).digest('hex'),hash,file);
 }
});

test('root-mounted snapshot retains all 617 routes and the source registry without a CMS configuration',()=>{
 const code=`const m=await import('./src/content/site-snapshot.ts');const s=m.default??m;const context=s.sourceContext();console.log(JSON.stringify({count:s.sourcePages.length,unique:new Set(s.sourcePaths).size,home:s.sourcePage('/').modules[0].type,base:context.previewBase,available:context.availablePaths.length,brand:context.brandId,unknown:s.sourcePage('/not-an-existing-page/')??null}));`;
 const result=JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(root),encoding:'utf8',env:{...process.env,HOSTED_CMS_ENABLED:'false',BIKE_BUYER_PUBLIC_SITE:'false',BIKE_BUYER_LAUNCH_APPROVED:'false'}}));
 assert.deepEqual(result,{count:617,unique:617,home:'bb-hero',base:'',available:617,brand:'bike-buyer-uk',unknown:null});
 const redirects=['source-redirects','editorial-redirects'].flatMap(name=>JSON.parse(fs.readFileSync(new URL(`data/bike-buyer/${name}.json`,root),'utf8')));
 const paths=new Set(JSON.parse(fs.readFileSync(new URL('data/bike-buyer/staged-pages.json',root),'utf8')).map(page=>page.path));
 assert.equal(redirects.length,30);
 for(const redirect of redirects)assert.ok(paths.has(redirect.to),redirect.to);
});

test('separate address is noindex by default and validates configured HTTPS origins',()=>{
 assert.equal(siteIndexable({}),false);assert.equal(siteIndexable({BBUK_PUBLIC_INDEXABLE:'false'}),false);
 assert.equal(siteIndexable({BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'preview'}),false);
 assert.equal(siteIndexable({BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'production'}),true);
 assert.equal(siteOrigin({BBUK_PUBLIC_ORIGIN:'https://separate.example/'}),'https://separate.example');
 for(const value of ['http://example.com','https:example.com','https://user:secret@example.com','https://example.com/path/','https://example.com?x=1','https://example.com#fragment'])assert.throws(()=>siteOrigin({BBUK_PUBLIC_ORIGIN:value}),/HTTPS origin/);
});

test('future custom-domain indexing serves 616 genuine source routes without the CMS draft index gate',()=>{
 const code=`
 const sourceModule=await import('./src/content/site-snapshot.ts');const source=sourceModule.default??sourceModule;
 const seoModule=await import('./src/components/bike-buyer/PreviewSeo.tsx');const seo=seoModule.default??seoModule;
 const sitemapModule=await import('./src/app/sitemap.ts');const sitemap=sitemapModule.default.default??sitemapModule.default;
 const urls=sitemap().map(page=>page.url);
 console.log(JSON.stringify({home:seo.designMetadata('/').robots.index,form:seo.designMetadata('/get-a-valuation/').robots.index,unknown:source.indexableSourcePage('/not-a-source-route/'),test:source.indexableSourcePage('/test/'),count:urls.length,allCustomDomain:urls.every(url=>url.startsWith('https://www.bikebuyeruk.co.uk/')),formInSitemap:urls.some(url=>url.includes('/get-a-valuation/'))}));`;
 const run=extra=>JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',code],{cwd:fileURLToPath(root),encoding:'utf8',env:{...process.env,BBUK_PUBLIC_ORIGIN:'https://www.bikebuyeruk.co.uk',BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'production',...extra}}));
 assert.deepEqual(run({}),{home:true,form:false,unknown:false,test:false,count:616,allCustomDomain:true,formInSitemap:false});
 assert.deepEqual(run({VERCEL_ENV:'preview'}),{home:false,form:false,unknown:false,test:false,count:0,allCustomDomain:true,formInSitemap:false});
 assert.equal(run({BBUK_PUBLIC_INDEXABLE:'false'}).count,0);
});
