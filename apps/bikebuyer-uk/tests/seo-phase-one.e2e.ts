import {test,expect} from '@playwright/test';
import {PHASE_ONE_REDUNDANT_SECTIONS} from '../src/content/bike-buyer-phase-one-seo';
const canonical='https://www.bikebuyeruk.co.uk';

test('review deployment retains noindex, crawler-readable public pages and an empty sitemap',async({page,request})=>{
 const response=await page.goto('/');expect(response!.status()).toBe(200);expect(response!.headers()['x-robots-tag']).toContain('noindex');
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',canonical+'/');
 await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex, follow/);
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Allow: /');expect(await robots.text()).toContain('Disallow: /api/');expect(await robots.text()).not.toContain('/get-a-valuation/');
 const sitemap=await request.get('/sitemap.xml');expect(sitemap.status()).toBe(200);expect(await sitemap.text()).not.toContain('<loc>');
});

test('legacy paths, model aliases and homepage pagination return real301 responses',async({request,baseURL})=>{
 for(const [from,to]of [['/contact-us/','/about-us/contact-us/'],['/sell-my-scooter/?utm_source=approved&tag=one&tag=two','/sell-your-scooter/?utm_source=approved&tag=one&tag=two'],['/bike/page/2/','/bike/?page=2'],['/bike/page/18/','/bike/?page=14'],['/bike/page/20/','/bike/'],['/blog/page/4/','/blog/?page=2'],['/bike-model/yzf-r6-2/','/bike-model/yzf-r6/'],['/sitemap_index.xml','/sitemap.xml'],['/?page=999&utm_source=review','/?utm_source=review']]){
  const response=await request.get(from,{maxRedirects:0});expect(response.status(),from).toBe(301);const target=new URL(response.headers().location,baseURL);expect(target.pathname+target.search,from).toBe(to);
 }
 for(const path of ['/bike/page/21/','/blog/page/5/','/this-does-not-exist/'])expect((await request.get(path,{maxRedirects:0})).status(),path).toBe(404);
});

test('valuation query variants keep a clean SEO identity without exposing query markers in public metadata or structured data',async({request})=>{
 const marker='SYNTHETIC_PRIVATE_QUERY_601';
 for(const query of ['',`?token=${marker}&receipt=${marker}`,`?page=1&saved=${marker}`]){
  const response=await request.get('/get-a-valuation/'+query);expect(response.status()).toBe(200);const html=await response.text();
  expect(html).toMatch(/<meta name="robots" content="noindex, follow/);expect(html).toContain(`<link rel="canonical" href="${canonical}/get-a-valuation/"`);
  const publicMetadata=html.match(/<(?:meta|link)\b[^>]*>/g)?.join('')??'';expect(publicMetadata).not.toContain(marker);
  const graphScripts=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match=>match[1]);expect(graphScripts.length).toBeGreaterThan(0);expect(graphScripts.join('')).not.toContain(marker);
  for(const content of graphScripts){const graph=JSON.parse(content)['@graph'];const document=graph.find((node:{'@type':string})=>node['@type']==='WebPage');if(document){expect(document.url).toBe(canonical+'/get-a-valuation/');expect(document.name).not.toContain('Page 2');}}
 }
 const invalid=await request.get(`/get-a-valuation/?page=2&saved=${marker}`);expect(invalid.status()).toBe(404);expect(await invalid.text()).toMatch(/<meta name="robots" content="noindex/);
});

test('paginated JSON-LD matches canonical URL and all metadata uses effective titles',async({page})=>{
 for(const path of ['/bike/?page=2','/about-us/company-information/','/privacy-policy/','/instant-free-motorbike-valuation-value-my-motorbike-free/']){
  await page.goto(path);const title=await page.title(),url=canonical+path;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',url);await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content',title);await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content',title);
  const graph=JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!)['@graph'];
  const document=graph.find((node:{'@type':string})=>node['@type']==='WebPage');expect(document.url).toBe(url);expect(document['@id']).toBe(url+'#webpage');expect(document.name).toBe(title);
  const service=graph.find((node:{'@type':string})=>node['@type']==='Service');expect(service.provider['@id']).toBe(canonical+'/#business');expect(service.description).toContain('mainland');expect(graph.some((node:{'@type':string})=>node['@type']==='LocalBusiness')).toBe(false);
 }
});

test('geographic headings and critical service descriptions reflect the approved actual service',async({page})=>{
 for(const [path,correct,incorrect]of [['/sell-my-bike-in-horsham/','We Buy Any Bike Horsham','We Buy Any Bike Eastbourne'],['/sell-my-bike-in-hampshire/','We Buy Any Bike Hampshire','We Buy Any Bike London'],['/sell-my-bike-in-oxfordshire/','We Buy Any Bike Oxfordshire','We Buy Any Bike London']]){
  await page.goto(path);await expect(page.getByRole('heading',{name:correct,exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:incorrect,exact:true})).toHaveCount(0);
 }
 await page.goto('/sell-your-honda-motorcycle/');const description=await page.locator('meta[name="description"]').getAttribute('content');expect(description).toMatch(/personal/i);expect(description).toContain('mainland');expect(description).not.toMatch(/same.day|free UK collection/i);
});

for(const viewport of [{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}])test(`regional duplicate cleanup preserves all20 landings and navigation at ${viewport.width}x${viewport.height}`,async({page},info)=>{
 await page.setViewportSize(viewport);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 const paths=[...new Set(PHASE_ONE_REDUNDANT_SECTIONS.map(rule=>rule.path))];expect(paths).toHaveLength(20);
 for(const path of paths){
  expect((await page.goto(path,{waitUntil:'domcontentloaded'}))!.status(),path).toBe(200);await expect(page.locator('main h1')).toHaveCount(1);
  const article=page.getByRole('article',{name:'Motorcycle buying information'}),paragraphs=(await article.locator('p').allTextContents()).map(text=>text.replace(/\s+/g,' ').trim()).filter(text=>text.length>=80);
  expect(new Set(paragraphs).size,path).toBe(paragraphs.length);
  for(const rule of PHASE_ONE_REDUNDANT_SECTIONS.filter(rule=>rule.path===path))await expect(article.getByRole('heading',{name:rule.heading,exact:true})).toHaveCount(0);
  await expect(page.locator('main').getByRole('link',{name:'Request a personal valuation',exact:false})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBe(true);
  if(path==='/sell-my-bike-in-horsham/'){
   for(const image of await page.locator('main img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});}
   await page.evaluate(async()=>{await document.fonts.ready;scrollTo({top:0,left:0,behavior:'instant'});await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
   await page.screenshot({path:info.outputPath(`horsham-final-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
  }
 }
 expect(errors).toEqual([]);
});
