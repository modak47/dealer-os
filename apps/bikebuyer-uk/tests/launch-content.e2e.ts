import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi} from './helpers/form-api';
const articlePath='/get-the-best-autotrader-bike-valuation-online-today/';
const hub='/sell-your-scooter/',guide='/sell-my-scooter-for-cash-today-quick-easy-service/';
const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
for(const viewport of sizes)test(`approved article and reciprocal scooter links at ${viewport.width}x${viewport.height}`,async({page})=>{
 await page.setViewportSize(viewport);await mockFormApi(page);const errors:string[]=[],failed:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 page.on('requestfailed',request=>{if(!request.failure()?.errorText?.includes('ERR_ABORTED'))failed.push(request.url());});
 for(const path of [articlePath,hub,guide]){
  const response=await page.goto(path);expect(response!.status(),path).toBe(200);expect(response!.headers()['x-robots-tag'],path).toContain('noindex');
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
  await expect(page.locator('main h1')).toHaveCount(1);await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex, follow/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://www.bikebuyeruk.co.uk'+path);
  const article=page.locator('article[aria-label="Motorcycle buying information"]');
  if(path===articlePath){
   await expect(page.locator('h1')).toHaveText('Auto Trader Bike Valuation: How Much Is My Motorbike Worth?');
   await expect(article.getByRole('heading',{name:'Does Auto Trader offer motorbike valuations?',exact:true})).toBeVisible();
   await expect(article.getByRole('heading',{name:'Asking price, private selling price and a buying offer',exact:true})).toBeVisible();
   await expect(article.getByRole('heading',{name:'Can I get a free Auto Trader bike valuation?',exact:true})).toBeVisible();
   expect((await article.innerText()).split(/\s+/).length).toBeGreaterThan(900);
   expect(await article.locator('a[href="/get-a-valuation/"]').count()).toBeGreaterThanOrEqual(2);
   await expect(article.locator('a[href^="https://help.autotrader.co.uk/"]')).toHaveCount(1);
   const image=article.locator('figure img').first();await image.scrollIntoViewIfNeeded();await image.evaluate(async img=>{await (img as HTMLImageElement).decode();});
   await expect(image).toHaveAttribute('alt',/Suzuki GSX-R125/);
   await article.screenshot({path:test.info().outputPath(`approved-article-${viewport.width}.png`),caret:'initial',animations:'disabled'});
  }else{
   const target=path===hub?guide:hub;expect(await article.locator(`a[href="${target}"]`).count()).toBeGreaterThan(0);
   await article.locator(`a[href="${target}"]`).first().scrollIntoViewIfNeeded();
   await page.screenshot({path:test.info().outputPath(`scooter-link-${path===hub?'hub':'guide'}-${viewport.width}.png`),caret:'initial',animations:'disabled'});
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBe(true);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations,path).toEqual([]);
 }
 expect(errors).toEqual([]);expect(failed).toEqual([]);
});

for(const viewport of sizes)test(`approved article heading stays stable through delayed font loading at ${viewport.width}x${viewport.height}`,async({page})=>{
 await page.setViewportSize(viewport);await mockFormApi(page);const errors:string[]=[],failed:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 page.on('requestfailed',request=>{if(!request.failure()?.errorText?.includes('ERR_ABORTED'))failed.push(request.url());});
 let release=()=>{},requested=0;const gate=new Promise<void>(resolve=>{release=resolve;});
 await page.route('**/bike-buyer/inter-latin.woff2',async route=>{requested++;await gate;await route.continue();});
 await page.addInitScript(()=>{
  const entries:{value:number;time:number}[]=[];(window as unknown as {articleFontShifts:typeof entries}).articleFontShifts=entries;
  new PerformanceObserver(list=>{for(const item of list.getEntries()){const shift=item as PerformanceEntry&{value:number;hadRecentInput:boolean};if(!shift.hadRecentInput)entries.push({value:shift.value,time:shift.startTime});}}).observe({type:'layout-shift',buffered:true});
 });
 const geometry=()=>page.evaluate(()=>{
  const box=(selector:string)=>{const element=document.querySelector(selector)!;const rect=element.getBoundingClientRect();return {top:rect.top,height:rect.height};};
  return {heading:box('main h1'),intro:box('main > header'),image:box('main article figure img')};
 });
 const previousScreenshotSetting=process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY;
 try{
  expect((await page.goto(articlePath,{waitUntil:'domcontentloaded'}))?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Auto Trader Bike Valuation: How Much Is My Motorbike Worth?');
  await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0);
  expect(requested).toBe(1);expect(await page.evaluate(()=>Array.from(document.fonts).some(face=>face.family.replaceAll('"','')==='BBInter'&&face.status==='loading'))).toBe(true);
  await page.waitForTimeout(250);const fallback=await geometry();
  process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY='1';
  await page.screenshot({path:test.info().outputPath(`article-font-fallback-${viewport.width}.png`),caret:'initial',animations:'disabled'});
  // Measure the font swap after the fallback layout has settled. Initial page
  // loading shifts are covered separately by the before/after mobile lab.
  await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  await page.evaluate(()=>{(window as unknown as {articleFontShifts:unknown[]}).articleFontShifts.length=0;});
  release();await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
  expect(await page.evaluate(()=>Array.from(document.fonts).some(face=>face.family.replaceAll('"','')==='BBInter'&&face.status==='loaded'))).toBe(true);
  const loaded=await geometry(),delta={heading:loaded.heading.height-fallback.heading.height,intro:loaded.intro.height-fallback.intro.height,imageTop:loaded.image.top-fallback.image.top};
  test.info().annotations.push({type:'article-font-geometry',description:JSON.stringify({viewport,fallback,loaded,delta})});
  for(const [part,value]of Object.entries(delta))expect(Math.abs(value),part+' font geometry').toBeLessThan(1);
  const cls=await page.evaluate(()=>{const entries=(window as unknown as {articleFontShifts:{value:number;time:number}[]}).articleFontShifts;let maximum=0,sum=0,start=0,previous=0;for(const entry of entries){if(entry.time-previous>1000||entry.time-start>5000){sum=0;start=entry.time;}sum+=entry.value;maximum=Math.max(maximum,sum);previous=entry.time;}return maximum;});
  test.info().annotations.push({type:'article-font-cls',description:String(cls)});expect(cls).toBeLessThan(.005);
  expect((await page.locator('h1').textContent())?.replace(/\s+/g,' ').trim()).toBe('Auto Trader Bike Valuation: How Much Is My Motorbike Worth?');
  expect(await page.locator('h1').evaluate(heading=>heading.childNodes.length)).toBe(1);
  expect(await page.locator('h1').evaluate(heading=>getComputedStyle(heading).whiteSpace)).toBe(viewport.width<=600?'pre-line':'normal');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
  await page.screenshot({path:test.info().outputPath(`article-font-loaded-${viewport.width}.png`),caret:'initial',animations:'disabled'});
  expect(errors).toEqual([]);expect(failed).toEqual([]);
 }finally{release();if(previousScreenshotSetting===undefined)delete process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY;else process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY=previousScreenshotSetting;}
});
