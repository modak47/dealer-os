import {test,expect,type Page,type TestInfo} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi} from './helpers/form-api';

const havant='/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/';
const camberley='/bike/piaggio-mp3-300-scooter-purchased-in-camberley-surrey/';
const views=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];

async function inspect(page:Page,info:TestInfo,name:string){
 await expect(page.locator('main h1')).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name).toBe(true);
 for(const image of await page.locator('main img').all()){
  await image.scrollIntoViewIfNeeded();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
 }
 await page.evaluate(async()=>{await document.fonts.ready;scrollTo({top:0,left:0,behavior:'instant'});await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
 await page.screenshot({path:info.outputPath(`${name}.png`),fullPage:true,animations:'disabled'});
 const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(axe.violations,name).toEqual([]);
}
async function galleryLink(page:Page,path:string){
 return page.getByRole('region',{name:'Related purchase galleries'}).locator(`a[href="${path}"]`);
}

for(const viewport of views)test(`verified purchase journeys and form explanation at ${viewport.width}x${viewport.height}`,async({page},info)=>{
 await page.setViewportSize(viewport);await mockFormApi(page);
 const errors:string[]=[],failed:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});page.on('requestfailed',request=>{if(!request.failure()?.errorText.includes('ERR_ABORTED'))failed.push(request.url());});
 await page.goto('/sell-your-honda-motorcycle/');await expect(await galleryLink(page,'/bike-model/cb125r/')).toBeVisible();
 await inspect(page,info,'honda');await(await galleryLink(page,'/bike-model/cb125r/')).click();
 await expect(page).toHaveURL(/\/bike-model\/cb125r\/$/);await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex, follow/);
 await inspect(page,info,'cb125r');await page.locator(`main h3 a[href="${havant}"]`).click();
 await expect(page).toHaveURL(new RegExp(havant+'$'));await expect(page.locator('main dl')).toContainText('Havant, Hampshire');
 await expect(page.locator('main dl')).toContainText('Honda CB125R');await inspect(page,info,'havant-purchase');

 await page.goto('/about-us/areas-we-serve/');await page.locator('main a[href="/sell-my-bike-in-hampshire/"]').first().click();
 await expect(await galleryLink(page,'/bike-place/havant/')).toBeVisible();await inspect(page,info,'hampshire');
 await(await galleryLink(page,'/bike-place/havant/')).click();await page.locator(`main h3 a[href="${havant}"]`).click();
 await expect(page).toHaveURL(new RegExp(havant+'$'));

 await page.goto('/sell-your-piaggio-scooter/');await(await galleryLink(page,'/bike-model/mp3-300/')).click();
 await page.locator(`main h3 a[href="${camberley}"]`).click();await expect(page.locator('main dl')).toContainText('Camberley, Surrey');

 await page.goto('/bike/?page=17');await expect(page.getByRole('navigation',{name:'Pagination'})).toContainText('Page 17 of 17');
 await expect(page.locator('main h3 a[href^="/bike/"]')).toHaveCount(7);await expect(page.locator('main')).toContainText('Collected in');
 await inspect(page,info,'purchase-page-17');

 await page.goto('/get-a-valuation/');await expect(page.getByRole('region',{name:'About your motorcycle valuation'})).toBeAttached();
 await expect(page.getByRole('region',{name:'About your motorcycle valuation'}).locator('h1')).toHaveCount(0);
 await inspect(page,info,'public-valuation');expect(errors).toEqual([]);expect(failed).toEqual([]);
});
