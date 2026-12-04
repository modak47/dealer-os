import {test,expect,type Page,type Locator} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const settled=async(page:Page)=>page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
async function imageResolution(image:Locator){
 await image.scrollIntoViewIfNeeded();
 return image.evaluate(async element=>{const img=element as HTMLImageElement;await img.decode();return {width:img.getBoundingClientRect().width,requested:Number(new URL(img.currentSrc).searchParams.get('w')),dpr:devicePixelRatio,natural:img.naturalWidth,alt:img.alt,complete:img.complete,src:new URL(img.currentSrc).searchParams.get('url'),loading:img.loading};});
}
function appropriateResolution(image:Awaited<ReturnType<typeof imageResolution>>){
 expect(image.complete).toBe(true);expect(image.natural).toBeGreaterThan(0);expect(image.alt).not.toBe('');
 expect(image.requested).toBeGreaterThanOrEqual(image.width*image.dpr*.9);
 expect(image.requested).toBeLessThanOrEqual(image.width*image.dpr*1.35);
}
async function topScreenshot(page:Page,name:string){await page.evaluate(()=>scrollTo({top:0,left:0,behavior:'instant'}));await settled(page);await page.screenshot({path:test.info().outputPath(name),caret:'initial',animations:'disabled'});}

for(const viewport of viewports){
 test(`Inter fallback stays stable while the actual font loads at ${viewport.width}x${viewport.height}`,async({page})=>{
  await page.setViewportSize(viewport);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  let release=()=>{};let requested=0;const gate=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/bike-buyer/inter-latin.woff2',async route=>{requested++;await gate;await route.continue();});
  await page.addInitScript(()=>{const entries:{value:number;startTime:number}[]=[];(window as unknown as {fontLayout:typeof entries}).fontLayout=entries;new PerformanceObserver(list=>{for(const entry of list.getEntries()){const shift=entry as PerformanceEntry&{value:number;hadRecentInput:boolean};if(!shift.hadRecentInput)entries.push({value:shift.value,startTime:shift.startTime});}}).observe({type:'layout-shift',buffered:true});});
  try{
   expect((await page.goto('/sell-your-honda-motorcycle/',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);
   await expect(page.getByRole('heading',{level:1,name:'Sell Your Honda Motorcycle',exact:true})).toBeVisible();
   await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0);
   expect(requested).toBe(1);await expect(page.locator('link[rel="preload"][as="font"][href="/bike-buyer/inter-latin.woff2"]')).toHaveCount(1);
   expect(await page.evaluate(()=>Array.from(document.fonts).some(face=>face.family.replaceAll('"','')==='BBInter'&&face.status==='loading'))).toBe(true);
   await page.waitForTimeout(250);release();await page.evaluate(()=>document.fonts.load('400 17px BBInter'));await settled(page);
   expect(await page.evaluate(()=>Array.from(document.fonts).some(face=>face.family.replaceAll('"','')==='BBInter'&&face.status==='loaded'))).toBe(true);
   const cls=await page.evaluate(()=>{const entries=(window as unknown as {fontLayout:{value:number;startTime:number}[]}).fontLayout;let maximum=0,sum=0,start=0,previous=0;for(const entry of entries){if(entry.startTime-previous>1000||entry.startTime-start>5000){sum=0;start=entry.startTime;}sum+=entry.value;maximum=Math.max(maximum,sum);previous=entry.startTime;}return maximum;});
   test.info().annotations.push({type:'measured-font-cls',description:String(cls)});expect(cls).toBeLessThan(.1);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   await expect(page.locator('main article p').first()).toBeVisible();
   expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
   expect(errors).toEqual([]);await topScreenshot(page,`font-honda-${viewport.width}.png`);
  }finally{release();}
 });

 test(`grid, article and logo images select suitable pixels at ${viewport.width}x${viewport.height}`,async({page})=>{
  await page.setViewportSize(viewport);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  expect((await page.goto('/blog/'))?.status()).toBe(200);await settled(page);
  const images=page.locator('main article figure img');await expect(images).toHaveCount(12);
  const thumbnails=[];for(let index=0;index<3;index++){const image=await imageResolution(images.nth(index));appropriateResolution(image);expect(image.loading).toBe('lazy');thumbnails.push(image);}
  expect(new Set(thumbnails.map(image=>image.src)).size).toBe(3);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await topScreenshot(page,`blog-images-${viewport.width}.png`);
  expect((await page.goto('/bike/triumph-street-twin-motorcycle-purchased-in-hythe-hampshire-hampshire/'))?.status()).toBe(200);await settled(page);
  const article=await imageResolution(page.locator('main article figure img').first());appropriateResolution(article);expect(article.src).toContain('triumph-street-twin');expect(article.width).toBeGreaterThanOrEqual(viewport.width>800?740:viewport.width-65);expect(article.width).toBeLessThanOrEqual(761);
  await topScreenshot(page,`article-image-${viewport.width}.png`);
  expect((await page.goto('/manufacturer/'))?.status()).toBe(200);await settled(page);
  const logo=await imageResolution(page.locator('main article img[alt="BMW"]').first());appropriateResolution(logo);expect(Math.abs(logo.width-76)).toBeLessThan(1);
  test.info().annotations.push({type:'measured-image-resolution',description:JSON.stringify({viewport,thumbnails,article,logo})});expect(errors).toEqual([]);
 });
}
