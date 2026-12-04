import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {SOURCE_TAXONOMY_PATHS,APPROVED_GALLERY_INDEX_PATHS,taxonomySeoPolicy} from '../src/content/bike-buyer-seo-route-policy.ts';
import {MODEL_ARCHIVE_ALIASES,DEFERRED_MODEL_ARCHIVE_ALIASES,canonicalModelArchivePath,modelArchiveFamilyPaths} from '../src/content/bike-buyer-model-aliases.ts';
import {sourceArchivePurchases,sourceRelations} from '../src/content/bike-buyer-source-archive.ts';
import {bikeBuyerSourceRedirect,bikeBuyerPermanentRedirect,LEGACY_PAGINATION_BOUNDS,LEGACY_OLD_PAGINATION_BOUNDS,LEGACY_ARCHIVE_PAGE_MAP,LEGACY_SITEMAP_PATHS} from '../src/content/bike-buyer-redirects.ts';

const sourceUrl=new URL('../data/bike-buyer/staged-pages.json',import.meta.url);
const sourceText=fs.readFileSync(sourceUrl,'utf8');
const pages=JSON.parse(sourceText),byPath=new Map(pages.map(page=>[page.path,page]));
const legacyEvidence=JSON.parse(fs.readFileSync(new URL('./fixtures/legacy-archive-pagination-20261204.json',import.meta.url),'utf8'));
const members=page=>sourceRelations(page).filter(link=>link.relationship==='source-archive-purchase').map(link=>link.pageId).sort();
const normalized=value=>value.toLowerCase().replace(/[^a-z0-9]/g,'');

test('304 saved taxonomy routes have only six exact owner-approved indexing exceptions',()=>{
 assert.equal(SOURCE_TAXONOMY_PATHS.length,304);assert.equal(new Set(SOURCE_TAXONOMY_PATHS).size,304);
 assert.deepEqual(new Set(SOURCE_TAXONOMY_PATHS),new Set(pages.filter(page=>page.sourceArchive).map(page=>page.path)));
 assert.equal(APPROVED_GALLERY_INDEX_PATHS.length,6);
 for(const path of APPROVED_GALLERY_INDEX_PATHS)assert.deepEqual(taxonomySeoPolicy(path),{index:true,follow:true,reason:'owner-approved-source-gallery'});
 for(const path of SOURCE_TAXONOMY_PATHS.filter(path=>!APPROVED_GALLERY_INDEX_PATHS.includes(path)))assert.deepEqual(taxonomySeoPolicy(path),{index:false,follow:true,reason:'source-taxonomy-awaiting-review'});
 assert.equal(SOURCE_TAXONOMY_PATHS.filter(path=>!taxonomySeoPolicy(path).index).length,298);
 for(const path of ['/','/bike/','/blog/','/sell-your-honda-motorcycle/','/sell-my-bike-in-brighton/','/about-us/areas-we-serve/','/get-a-valuation/','/not-an-existing-route/'])assert.equal(taxonomySeoPolicy(path),null,path);
 for(const path of SOURCE_TAXONOMY_PATHS)assert.equal(taxonomySeoPolicy(path).follow,true,path);
});

test('only the17 reviewed spelling pairs redirect, with verified equivalent scopes and preserved memberships',()=>{
 assert.equal(MODEL_ARCHIVE_ALIASES.length,17);assert.equal(new Set(MODEL_ARCHIVE_ALIASES.map(alias=>alias.from)).size,17);
 const correctedSpellings=new Set(['/bike-model/fat-sabbeth-125/','/bike-model/mastif-125/','/bike-model/gt-continetal-535/','/bike-model/guerella-450/']);
 for(const {from,to}of MODEL_ARCHIVE_ALIASES){
  const source=byPath.get(from),target=byPath.get(to);assert.ok(source?.sourceArchive&&target?.sourceArchive);
  assert.match(from,/^\/bike-model\//);assert.match(to,/^\/bike-model\//);
  if(!correctedSpellings.has(from))assert.equal(normalized(source.h1),normalized(target.h1),from);
  else{assert.equal(members(source).length,1);assert.deepEqual(members(source),members(target));assert.ok(normalized(byPath.get(members(source)[0]).h1).includes(normalized(target.h1.replace(/ models we have purchased$/i,''))),from+' corrected name is supported by the retained purchase');}
  if(from!=='/bike-model/yzf-r6-2/')assert.deepEqual(members(source),members(target),from+' independent original membership evidence');
  assert.ok(members(source).length>0);assert.equal(canonicalModelArchivePath(from),to);assert.equal(canonicalModelArchivePath(to),to);
  assert.equal(bikeBuyerSourceRedirect(from),to);assert.equal(bikeBuyerSourceRedirect(from.slice(0,-1)),to);
  assert.deepEqual(new Set(modelArchiveFamilyPaths(from)),new Set([to,from]));
  assert.equal(bikeBuyerSourceRedirect(to),null,'no redirect chain');
 }
 for(const path of ['/sell-your-honda-motorcycle/','/sell-my-bike-in-brighton/','/bike-model/er-6n/','/bike-model/yzf-r6/'])assert.equal(canonicalModelArchivePath(path),path);
});

test('reviewed model families union forward and inverse memberships once without mutating source records',()=>{
 const {from,to}=MODEL_ARCHIVE_ALIASES[0],source=byPath.get(from),target=byPath.get(to);
 const original=byPath.get(members(source)[0]);
 const extra={...original,path:'/bike/synthetic-bn125-alias-member/'};
 const inverse={...original,path:'/bike/synthetic-bn125-inverse-member/',modules:original.modules.map(module=>module.type==='links'?{...module,fields:{...module.fields,items:[{pageId:from,relationship:'source-archive-membership',label:source.h1}]}}:module)};
 const changeMembers=(page,ids)=>({...page,modules:page.modules.map(module=>module.type==='links'?{...module,fields:{...module.fields,items:[...module.fields.items.filter(item=>item.relationship!=='source-archive-purchase'),...ids.map(pageId=>({pageId,relationship:'source-archive-purchase',label:'Recorded BN125 purchase'}))]}}:module)});
 const canonical=changeMembers(target,[original.path]);
 const alias=changeMembers(source,[original.path,extra.path]);
 const unrelated=pages.find(page=>page.type==='purchase'&&!members(source).includes(page.path));
 const catalog=[canonical,alias,original,extra,inverse,unrelated],before=JSON.stringify(catalog);
 const expected=[original.path,extra.path,inverse.path];
 assert.deepEqual(sourceArchivePurchases(canonical,catalog).map(page=>page.path),expected);
 assert.deepEqual(sourceArchivePurchases(alias,catalog).map(page=>page.path),expected);
 assert.equal(JSON.stringify(catalog),before);assert.equal(new Set(expected).size,3);
});

test('the independently reviewed YZF-R6 spelling pair retains all3 proven purchases',()=>{
 assert.equal(DEFERRED_MODEL_ARCHIVE_ALIASES.length,0);
 const from='/bike-model/yzf-r6-2/',to='/bike-model/yzf-r6/';
 assert.equal(members(byPath.get(from)).length,2);assert.equal(members(byPath.get(to)).length,3);
 assert.notDeepEqual(members(byPath.get(from)),members(byPath.get(to)));
 const expected=['/bike/yamaha-yzf-r6-motorcycle-purchased-in-swanley-kent/','/bike/yamaha-yzf-r6-motorcycle-purchased-in-woking-surrey/','/bike/yamaha-yzf-r6-motorcycle-purchased-in-orpington-kent/'].sort();
 for(const path of expected){const purchase=byPath.get(path);assert.match(purchase.h1,/^Yamaha YZF-R6 motorcycle purchased in /);assert.ok(purchase.modules.find(module=>module.type==='bb-article').fields.blocks.some(block=>block.tag==='p'&&/Yamaha YZF-R6 600/.test(block.text)));}
 assert.deepEqual(sourceArchivePurchases(byPath.get(from),pages).map(page=>page.path).sort(),expected);
 assert.deepEqual(sourceArchivePurchases(byPath.get(to),pages).map(page=>page.path).sort(),expected);
 assert.deepEqual(bikeBuyerPermanentRedirect(from),{destination:to,status:301});
});

test('legacy pagination uses real archive bounds and preserves query data without accepting invalid routes',()=>{
 assert.equal(LEGACY_PAGINATION_BOUNDS['/bike/'],Math.ceil(pages.filter(page=>page.type==='purchase').length/12));
 assert.equal(LEGACY_PAGINATION_BOUNDS['/blog/'],Math.ceil(pages.filter(page=>page.type==='guide').length/12));
 for(const [base,bound]of Object.entries(LEGACY_OLD_PAGINATION_BOUNDS))for(let page=1;page<=bound;page++){
  const query=new URLSearchParams('utm_source=legacy&page=999&tag=one&tag=two');
  const result=bikeBuyerPermanentRedirect(`${base}page/${page}/`,query),url=new URL(result.destination,'https://www.bikebuyeruk.co.uk');
  const target=LEGACY_ARCHIVE_PAGE_MAP[base][page];
  assert.equal(result.status,301);assert.equal(url.pathname,base);assert.equal(url.searchParams.get('page'),target===1?null:String(target));
  assert.equal(url.searchParams.get('utm_source'),'legacy');assert.deepEqual(url.searchParams.getAll('tag'),['one','two']);assert.equal(query.get('page'),'999');
 }
 for(const path of ['/bike/page/0/','/bike/page/21/','/bike/page/100/','/blog/page/5/','/bike/page/-1/','/bike/page/1.5/','/bike/page/2junk/','/bike/page/9999999999999999999/','/bike/page/2//','//evil.test/','/api/bike-buyer/delivery/','/bike/?page=18'])assert.equal(bikeBuyerPermanentRedirect(path),null,path);
});

test('all24 historical archive pages preserve source canonicals or the largest verified content overlap',()=>{
 assert.equal(legacyEvidence.checkedAt,'2026-12-04');assert.equal(legacyEvidence.sourceOrigin,'https://www.bikebuyeruk.co.uk');
 assert.equal(legacyEvidence.sourcePageSize,10);assert.equal(legacyEvidence.targetPageSize,12);
 for(const [family,type]of [['bike','purchase'],['blog','guide']]){
  const evidence=legacyEvidence.families[family],base=`/${family}/`,target=pages.filter(page=>page.type===type).map(page=>page.path);
  assert.equal(evidence.pages.length,LEGACY_OLD_PAGINATION_BOUNDS[base]);
  assert.equal(evidence.preservedRecordCount,target.length);assert.equal(evidence.targetLastPage,LEGACY_PAGINATION_BOUNDS[base]);
  assert.equal(createHash('sha256').update(JSON.stringify(target)).digest('hex'),evidence.targetOrderSha256,'changed archive order needs a reviewed migration map');
  const observed=new Set();let occurrences=0;
  for(const row of evidence.pages){
   assert.equal(row.status,200);assert.equal(row.finalStatus,200);assert.equal(row.unknownBikePaths.length,0);assert.ok(row.recordPaths.length>0&&row.recordPaths.length<=10);
   assert.equal(new URL(row.sourceUrl).pathname,`${base}page/${row.page}/`);
   row.recordPaths.forEach(path=>{assert.ok(target.includes(path));observed.add(path);});occurrences+=row.recordPaths.length;
   const scores=Array.from({length:evidence.targetLastPage},(_,index)=>({page:index+1,paths:target.slice(index*12,index*12+12).filter(path=>row.recordPaths.includes(path))}));
   const max=Math.max(...scores.map(score=>score.paths.length)),best=scores.filter(score=>score.paths.length===max);
   const anchor=Math.min(row.page,evidence.targetLastPage);best.sort((a,b)=>Math.abs(a.page-anchor)-Math.abs(b.page-anchor)||a.page-b.page);
   assert.ok(max>0);assert.equal(row.maximumOverlapCount,max);
   if(row.page===1){
    assert.equal(row.initialStatus,301);assert.equal(row.initialLocation,legacyEvidence.sourceOrigin+base);
    assert.equal(row.resolvedSourceUrl,row.initialLocation);assert.equal(row.mappingReason,'source-canonical-root');assert.equal(row.targetPage,1);
   }else{
    assert.equal(row.initialStatus,200);assert.equal(row.initialLocation,null);assert.equal(row.mappingReason,'maximum-record-overlap');assert.equal(row.targetPage,best[0].page);
   }
   const chosen=scores.find(score=>score.page===row.targetPage);
   assert.equal(row.overlapCount,chosen.paths.length);assert.deepEqual(row.matchingPaths,chosen.paths);assert.equal(LEGACY_ARCHIVE_PAGE_MAP[base][row.page],row.targetPage);
   assert.deepEqual(row.tiedBestPages,best.map(score=>score.page).sort((a,b)=>a-b));
  }
  assert.equal(evidence.observedUniqueRecords,observed.size);assert.equal(evidence.sourceListingOccurrences,occurrences);
  assert.deepEqual(evidence.missingFromObservedListings,target.filter(path=>!observed.has(path)));
  assert.equal(evidence.outOfBounds.page,LEGACY_OLD_PAGINATION_BOUNDS[base]+1);assert.equal(evidence.outOfBounds.status,404);
 }
 assert.equal(legacyEvidence.families.bike.observedUniqueRecords,109);assert.equal(legacyEvidence.families.bike.sourceListingOccurrences,199);
 assert.equal(legacyEvidence.families.blog.observedUniqueRecords,35);
 assert.deepEqual(legacyEvidence.sourceResponseCounts,{direct200:22,initial301:2,final200:24});
 assert.deepEqual([18,19,20].map(page=>LEGACY_ARCHIVE_PAGE_MAP['/bike/'][page]),[14,14,1]);
 assert.deepEqual(bikeBuyerPermanentRedirect('/bike/page/20/'),{destination:'/bike/',status:301});
});

test('the two original page-one301 aliases keep their archive-root canonical ahead of body overlap',()=>{
 for(const family of ['bike','blog']){
  const base=`/${family}/`,row=legacyEvidence.families[family].pages.find(page=>page.page===1);
  assert.equal(row.initialStatus,301);assert.equal(row.initialLocation,legacyEvidence.sourceOrigin+base);assert.equal(row.finalStatus,200);
  assert.ok(row.maximumOverlapCount>row.overlapCount,'source canonical wins even when another page has more matching records');
  assert.equal(LEGACY_ARCHIVE_PAGE_MAP[base][1],1);
  assert.deepEqual(bikeBuyerPermanentRedirect(`${base}page/1/`),{destination:base,status:301});
  assert.deepEqual(bikeBuyerPermanentRedirect(`${base}page/1/`,new URLSearchParams('page=999&utm_source=legacy')),{destination:base+'?utm_source=legacy',status:301});
 }
});

test('verified WordPress sitemap entrypoints and saved aliases have safe one-hop301 destinations',()=>{
 assert.deepEqual(LEGACY_SITEMAP_PATHS,['/sitemap_index.xml','/post-sitemap.xml','/page-sitemap.xml','/bike-sitemap.xml']);
 for(const path of LEGACY_SITEMAP_PATHS)assert.deepEqual(bikeBuyerPermanentRedirect(path),{destination:'/sitemap.xml',status:301});
 const saved=['source-redirects','editorial-redirects'].flatMap(name=>JSON.parse(fs.readFileSync(new URL(`../data/bike-buyer/${name}.json`,import.meta.url),'utf8')));
 assert.equal(saved.length,30);
 for(const {from,to}of saved){assert.ok(byPath.has(to));assert.deepEqual(bikeBuyerPermanentRedirect(from,new URLSearchParams('utm_source=legacy')),{destination:to+'?utm_source=legacy',status:301});}
 assert.equal(bikeBuyerPermanentRedirect('/sitemap.xml'),null);assert.equal(bikeBuyerPermanentRedirect('/unknown-sitemap.xml'),null);
});

test('full source records stay pinned and the proxy redirect dependency graph stays lightweight',()=>{
 assert.equal(pages.length,617);assert.equal(new Set(pages.map(page=>page.path)).size,617);assert.equal(pages.filter(page=>page.type==='purchase').length,199);
 const manifest=JSON.parse(fs.readFileSync(new URL('../data/bike-buyer/frontend-source-integrity.json',import.meta.url),'utf8'));
 const pin=manifest.files.find(file=>file.path==='data/bike-buyer/staged-pages.json');
 assert.equal(createHash('sha256').update(sourceText.replaceAll('\r\n','\n')).digest('hex'),pin.sha256);
 for(const file of ['bike-buyer-redirects.ts','bike-buyer-model-aliases.ts','brand-links.ts']){
  const source=fs.readFileSync(new URL('../src/content/'+file,import.meta.url),'utf8');
  assert.doesNotMatch(source,/staged-pages\.json|bike-buyer-seo-route-policy|bike-buyer-source-archive|legacy-archive-pagination|fixtures\//,file+' must not bring catalogue or audit evidence into proxy');
 }
});
