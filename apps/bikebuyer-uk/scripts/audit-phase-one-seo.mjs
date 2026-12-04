import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const sm=await import('../src/content/site-snapshot.ts'),am=await import('../src/content/bike-buyer-model-aliases.ts'),tm=await import('../src/content/bike-buyer-seo-route-policy.ts'),rm=await import('../src/content/bike-buyer-redirects.ts'),dm=await import('../src/content/site-deployment.ts');
const {sourcePages,indexableSourcePage}=sm.default??sm,{MODEL_ARCHIVE_ALIASES}=am.default??am,{SOURCE_TAXONOMY_PATHS}=tm.default??tm,{bikeBuyerPermanentRedirect,LEGACY_SITEMAP_PATHS}=rm.default??rm,{siteCanonicalOrigin}=dm.default??dm;

const option=name=>{const index=process.argv.indexOf(name);return index<0?undefined:process.argv[index+1];};
const origin=new URL(option('--origin')??'http://127.0.0.1:3211').origin;
if(!['127.0.0.1','localhost','bikebuyer-uk-production.vercel.app'].includes(new URL(origin).hostname))throw Error('Audit is restricted to local or the separate BikeBuyer review host.');
const canonical=siteCanonicalOrigin(),paths=new Set(sourcePages.map(page=>page.path)),aliases=new Map(MODEL_ARCHIVE_ALIASES.map(alias=>[alias.from,alias.to]));
const decode=text=>text.replace(/&#x([0-9a-f]+);/gi,(_,value)=>String.fromCodePoint(parseInt(value,16))).replace(/&#([0-9]+);/g,(_,value)=>String.fromCodePoint(+value)).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const clean=text=>decode(text.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const attributes=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(match=>[match[1].toLowerCase(),decode(match[2]??match[3])]));
const records=new Map(),failures=[];
async function inspect(path){
 if(records.has(path))return records.get(path);
 const response=await fetch(origin+path,{redirect:'manual',headers:{'user-agent':'Googlebot'},signal:AbortSignal.timeout(30000)}),html=await response.text();
 const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)],body=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
 const metas=[...body.matchAll(/<meta\b[^>]*>/gi)].map(match=>attributes(match[0])),links=[...body.matchAll(/<link\b[^>]*>/gi)].map(match=>attributes(match[0]));
 const graph=scripts.filter(match=>attributes(match[1]).type==='application/ld+json').flatMap(match=>{try{const item=JSON.parse(match[2]);return item['@graph']??[item];}catch{failures.push({path,check:'invalid-jsonld'});return [];}});
 const record={path,status:response.status,location:response.headers.get('location'),headerRobots:response.headers.get('x-robots-tag'),title:clean(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]??''),description:metas.find(meta=>meta.name==='description')?.content??'',canonical:links.find(link=>link.rel==='canonical')?.href??'',robots:metas.find(meta=>meta.name==='robots')?.content??'',ogTitle:metas.find(meta=>meta.property==='og:title')?.content??'',twitterTitle:metas.find(meta=>meta.name==='twitter:title')?.content??'',ogImage:metas.find(meta=>meta.property==='og:image')?.content??'',headings:[...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(match=>({level:+match[1],text:clean(match[2])})),anchors:[...body.matchAll(/<a\b[^>]*>/gi)].map(match=>attributes(match[0]).href).filter(Boolean),ids:[...body.matchAll(/\bid="([^"]+)"/g)].map(match=>decode(match[1])),images:[...body.matchAll(/<img\b[^>]*>/gi)].map(match=>attributes(match[0])),graph,bytes:Buffer.byteLength(html)};
 records.set(path,record);return record;
}
let cursor=0;await Promise.all(Array.from({length:3},async()=>{while(cursor<sourcePages.length){const page=sourcePages[cursor++];try{await inspect(page.path);}catch(error){failures.push({path:page.path,check:'request',error:error.message});}}}));

// Follow every server-rendered pagination link, including later guide pages.
const queue=[...records.values()];
for(let cursor=0;cursor<queue.length;cursor++)for(const href of queue[cursor].anchors){
 let url;try{url=new URL(href,origin+queue[cursor].path);}catch{continue;}
 if(url.origin!==origin||!paths.has(url.pathname)||!url.searchParams.has('page'))continue;
 const path=url.pathname+url.search;if(!records.has(path))try{queue.push(await inspect(path));}catch(error){failures.push({path,check:'pagination-request',error:error.message});}
 if(records.size>900)throw Error('Unbounded pagination discovery.');
}

const existingAliases=JSON.parse(await fs.readFile(new URL('../data/bike-buyer/source-redirects.json',import.meta.url))),editorialAliases=JSON.parse(await fs.readFile(new URL('../data/bike-buyer/editorial-redirects.json',import.meta.url)));
const redirectPaths=[...existingAliases,...editorialAliases,...MODEL_ARCHIVE_ALIASES].map(alias=>alias.from);
redirectPaths.push(...LEGACY_SITEMAP_PATHS,...Array.from({length:20},(_,index)=>`/bike/page/${index+1}/`),...Array.from({length:4},(_,index)=>`/blog/page/${index+1}/`));
const redirects=[];
for(const path of redirectPaths){const expected=bikeBuyerPermanentRedirect(path),row=await inspect(path);redirects.push({path,status:row.status,location:row.location,expected:expected?.destination??null});if(!expected||row.status!==301||new URL(row.location??'/',origin).pathname+new URL(row.location??'/',origin).search!==expected.destination)failures.push({path,check:'permanent-redirect',status:row.status,expected:expected?.destination,location:row.location});}
for(const path of ['/?page=999&utm_source=review','/bike/?page=18','/blog/?page=5','/blog/?page=0','/blog/?page=1.5','/this-page-does-not-exist-phase-one/'])await inspect(path);

const base=sourcePages.map(page=>records.get(page.path)).filter(Boolean),served=base.filter(row=>row.status===200),pagination=[...records.values()].filter(row=>row.path.includes('?page=')&&row.status===200),brokenLinks=[],graph=new Map(),wrongHeadings=[];
for(const row of [...served,...pagination]){
 const expected=canonical+row.path.replace(/\?page=1$/,'');
 for(const [check,valid]of Object.entries({status:row.status===200,title:Boolean(row.title),description:Boolean(row.description),canonical:row.canonical===expected,noindex:row.headerRobots?.includes('noindex')&&/noindex/.test(row.robots),follow:/\bfollow\b/.test(row.robots)&&!row.robots.includes('nofollow'),oneH1:row.headings.filter(heading=>heading.level===1).length===1,metadataTitles:row.title===row.ogTitle&&row.title===row.twitterTitle,ogImage:Boolean(row.ogImage),schemaIdentity:row.graph.find(node=>node['@type']==='WebPage')?.url===row.canonical&&row.graph.find(node=>node['@type']==='WebPage')?.name===row.title,service:row.graph.some(node=>node['@type']==='Service')}))if(!valid)failures.push({path:row.path,check});
 let previous=0;for(const heading of row.headings){if(heading.level>previous+1)failures.push({path:row.path,check:'heading-level-gap'});previous=heading.level;}
 for(const image of row.images)if(!Object.hasOwn(image,'alt')||!image.width||!image.height)failures.push({path:row.path,check:'image-attributes',src:image.src});
 const destinations=new Set();
 for(const href of row.anchors){let url;try{url=new URL(href,origin+row.path);}catch{brokenLinks.push({from:row.path,href});continue;}if(url.origin!==origin)continue;
  if(/^\/(?:api|bike-buyer|_next|wp-content)(?:\/|$)/.test(url.pathname)||/\.[a-z0-9]+$/i.test(url.pathname))continue;
  const path=url.pathname+url.search;if(!paths.has(url.pathname)&&!bikeBuyerPermanentRedirect(url.pathname,url.searchParams)){brokenLinks.push({from:row.path,href});continue;}
  if(url.pathname===row.path.split('?')[0]&&url.hash&&!row.ids.includes(decodeURIComponent(url.hash.slice(1))))brokenLinks.push({from:row.path,href,reason:'missing-fragment'});
  destinations.add(records.has(path)?path:aliases.get(url.pathname)??url.pathname);
 }
 graph.set(row.path,destinations);
 const wrong={ '/sell-my-bike-in-horsham/':'We Buy Any Bike Eastbourne','/sell-my-bike-in-hampshire/':'We Buy Any Bike London','/sell-my-bike-in-oxfordshire/':'We Buy Any Bike London'}[row.path];if(wrong&&row.headings.some(heading=>heading.text===wrong))wrongHeadings.push(row.path);
}
const visited=new Map([['/',0]]),walk=['/'];for(let cursor=0;cursor<walk.length;cursor++)for(const target of graph.get(walk[cursor])??[]){if(visited.has(target))continue;visited.set(target,visited.get(walk[cursor])+1);walk.push(target);}
const orphanPages=served.filter(row=>!visited.has(row.path)).map(row=>row.path);
const duplicateGroups=key=>Object.entries(Object.groupBy(served,row=>row[key])).filter(([,rows])=>rows.length>1).map(([value,rows])=>({value,paths:rows.map(row=>row.path)}));
const duplicateTitles=duplicateGroups('title'),duplicateDescriptions=duplicateGroups('description');
for(const page of sourcePages){const row=records.get(page.path);if(row?.status!==(aliases.has(page.path)?301:200))failures.push({path:page.path,check:'source-route-status',status:row?.status});}
if(brokenLinks.length||orphanPages.length||duplicateTitles.length||duplicateDescriptions.length||wrongHeadings.length)failures.push({check:'content-or-link-integrity',brokenLinks:brokenLinks.length,orphans:orphanPages.length,duplicateTitles:duplicateTitles.length,duplicateDescriptions:duplicateDescriptions.length,wrongHeadings:wrongHeadings.length});

const robotResponse=await fetch(origin+'/robots.txt'),robots=await robotResponse.text(),sitemapResponse=await fetch(origin+'/sitemap.xml'),xml=await sitemapResponse.text();
if(!robots.includes('Allow: /')||!robots.includes('Disallow: /api/')||robots.includes('/get-a-valuation/')||xml.includes('<loc>'))failures.push({check:'review-indexing-controls'});
const fixtureCode=`const sm=await import('./src/app/sitemap.ts');const sitemap=sm.default.default??sm.default;const pm=await import('./src/content/site-snapshot.ts');const pages=pm.default??pm;console.log(JSON.stringify({urls:sitemap().map(x=>x.url),purchaseEligible:pages.sourcePages.filter(p=>p.type==='purchase'&&pages.indexableSourcePage(p.path)).length}));`;
const fixture=JSON.parse(execFileSync(process.execPath,['--conditions=react-server','--import','tsx','--input-type=module','-e',fixtureCode],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',env:{...process.env,BBUK_PUBLIC_ORIGIN:canonical,BBUK_PUBLIC_INDEXABLE:'true',VERCEL_ENV:'production'}}));
if(fixture.urls.length!==312||fixture.purchaseEligible!==199||!fixture.urls.every(url=>url.startsWith(canonical+'/')))failures.push({check:'isolated-future-sitemap-fixture'});
const report={startedWith:'read-only GET crawl; future indexing evaluated only in an isolated child process',origin,canonicalOrigin:canonical,finishedAt:new Date().toISOString(),sourceRecords:sourcePages.length,canonicalHtmlPages:served.length,modelAliases:MODEL_ARCHIVE_ALIASES.length,baseStatuses:Object.fromEntries(Object.entries(Object.groupBy(base,row=>row.status)).map(([status,rows])=>[status,rows.length])),paginationUrls:pagination.length,redirects,requestCount:records.size,missingOrInvalidMetadata:failures.filter(failure=>['title','description','canonical','metadataTitles'].includes(failure.check)),duplicateTitles,duplicateDescriptions,brokenLinks,orphanPages,maximumContentClickDepth:Math.max(...served.map(row=>visited.get(row.path)??0)),maximumPaginationClickDepth:Math.max(...visited.values()),wrongHeadings,schemaTypeCounts:Object.fromEntries(Object.entries(Object.groupBy(served.flatMap(row=>row.graph.map(node=>node['@type'])),type=>type)).map(([type,rows])=>[type,rows.length])),taxonomySourceRecords:SOURCE_TAXONOMY_PATHS.length,futureIndexEligible:sourcePages.filter(page=>indexableSourcePage(page.path)).length,futureSitemapFixture:{network:false,writes:false,urls:fixture.urls.length,purchases:fixture.purchaseEligible},reviewSitemapUrls:[...xml.matchAll(/<loc>/g)].length,robots,failures,passed:failures.length===0};
if(option('--output'))await fs.writeFile(option('--output'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));if(!report.passed)process.exitCode=1;
