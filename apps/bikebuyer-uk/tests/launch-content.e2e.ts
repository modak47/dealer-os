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
