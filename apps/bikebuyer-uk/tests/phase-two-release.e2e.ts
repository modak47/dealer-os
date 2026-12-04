import {test,expect} from '@playwright/test';
import {mockFormApi} from './helpers/form-api';
const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];

for(const viewport of sizes)test(`approved homepage cards and branding preserve the journey at ${viewport.width}x${viewport.height}`,async({page,request,baseURL})=>{
 await page.setViewportSize(viewport);await mockFormApi(page);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 const response=await page.goto('/');expect(response!.status()).toBe(200);expect(response!.headers()['x-robots-tag']).toContain('noindex');
 await expect(page.getByRole('heading',{name:'Sell your motorbike with Bike Buyer UK',exact:true})).toBeVisible();
 const cards=page.getByRole('region',{name:'Bought motorcycles and scooters',exact:true});await cards.scrollIntoViewIfNeeded();
 await expect(cards.getByText('PURCHASE ARCHIVE',{exact:true})).toHaveCount(0);
 const count=viewport.width<=700?1:3;await expect(cards.locator('article')).toHaveCount(count);
 for(const card of await cards.locator('article').all()){
  await expect(card.locator('h3')).not.toHaveText('');await expect(card.getByText(/^Collected in .+, .+$/)).toBeVisible();await expect(card.locator('img')).toBeVisible();
  for(const link of await card.locator('a').all()){const href=await link.getAttribute('href');expect(href).toMatch(/^\//);}
 }
 for(const link of await page.locator('link[rel="icon"],link[rel="apple-touch-icon"]').all()){
  const href=await link.getAttribute('href');expect(href).toBeTruthy();const url=new URL(href!,baseURL);expect(url.origin).toBe(new URL(baseURL!).origin);expect((await request.get(url.href)).status()).toBe(200);
 }
 await expect(page.locator('link[rel="icon"][sizes="96x96"]')).toHaveAttribute('href','/bike-buyer/branding/icon-96.png');
 await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href','/bike-buyer/branding/icon-180.png');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
});

test('public valuation and every pilot remain noindex while private delivery protections stay intact',async({page,request})=>{
 await mockFormApi(page);
 for(const path of ['/get-a-valuation/','/bike-model/cb125f/','/bike-model/cb125r/','/bike-model/cb500x/','/bike-model/honda/','/bike-model/yamaha/','/bike-model/sinnis/']){
  const response=await page.goto(path);expect(response!.status(),path).toBe(200);expect(response!.headers()['x-robots-tag'],path).toContain('noindex');await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex, follow/);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://www.bikebuyeruk.co.uk'+path);
 }
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Disallow: /api/');const xml=await request.get('/sitemap.xml');expect(await xml.text()).not.toContain('<loc>');
 const api=await request.get('/api/bike-buyer/enquiries/no-such-enquiry/');expect(api.status()).not.toBe(200);expect(api.headers()['cache-control']).toContain('no-store');expect(api.headers()['x-robots-tag']).toContain('noindex');
});
