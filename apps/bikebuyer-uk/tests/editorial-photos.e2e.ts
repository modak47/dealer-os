import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi} from './helpers/form-api';
import assets from '../data/bike-buyer/editorial-media-20261203.json';
const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const hero=(page:Page)=>page.getByRole('region',{name:'Motorcycle photographs',exact:true});
const active=(page:Page)=>hero(page).locator('img:not([aria-hidden="true"])');
const heroAssets=['stock-triumph-brighton','stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-forest','stock-kawasaki-street'].map(id=>assets.find(asset=>asset.id===id)!);
const titles=heroAssets.map(asset=>asset.alt);
async function ready(page:Page){await page.evaluate(async()=>{await document.fonts.ready;});await expect(active(page)).toHaveAttribute('alt',titles[0]);await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();}
async function decode(page:Page){await active(page).evaluate(async node=>{await(node as HTMLImageElement).decode();});}
async function photoCapture(page:Page,path:string){await page.evaluate(()=>scrollTo(0,0));const clip=await hero(page).boundingBox();await page.screenshot({path,clip:clip!,fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});}

for(const size of sizes)test(`all hero photos, form continuity and editorial sections at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);await mockFormApi(page);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.status()>=400&&r.url().includes('/bike-buyer/'))errors.push(`${r.status()} ${r.url()}`);});
 await page.goto('/');await ready(page);await decode(page);
 const registration=page.getByLabel('Your registration number').first();await registration.fill('AB12 CDE');
 const height=(await hero(page).boundingBox())!.height;
 for(let index=0;index<5;index++){
  await expect(active(page)).toHaveAttribute('alt',titles[index]);await decode(page);
  await expect(hero(page).locator('figcaption')).toHaveText(heroAssets[index].caption);
  await expect(registration).toHaveValue('AB12 CDE');expect(Math.abs((await hero(page).boundingBox())!.height-height)).toBeLessThan(1);
  await hero(page).scrollIntoViewIfNeeded();
  for(const control of await hero(page).getByRole('button').all()){
   const box=await control.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(44);
   expect(await control.evaluate(node=>{const r=node.getBoundingClientRect();return node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));})).toBe(true);
  }
  await photoCapture(page,info.outputPath(`hero-${size.width}-${index+1}.png`));
  await hero(page).getByRole('button',{name:'Next motorcycle photograph'}).click();
 }
 await expect(active(page)).toHaveAttribute('alt',titles[0]);await hero(page).getByRole('button',{name:'Previous motorcycle photograph'}).click();await expect(active(page)).toHaveAttribute('alt',titles[4]);
 const process=page.locator('#how-it-works');await expect(process.locator('img')).toHaveCount(3);await expect(process.locator('figcaption')).toHaveCount(3);
 await expect(process.locator('img').last()).toHaveAttribute('alt',assets.find(asset=>asset.id==='stock-kawasaki-street')!.alt);
 await expect(process.locator('figcaption').last()).toHaveText('Stock photograph: Kawasaki Ninja.');
 await expect(page.locator('#guides figure figcaption')).toHaveCount(3);await expect(page.locator('#about figcaption')).toHaveText('Stock photograph: Triumph Bonneville T100.');
 await expect(page.locator('#guides img').nth(1)).toHaveAttribute('alt',assets.find(asset=>asset.id==='stock-yamaha-sports')!.alt);
 await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',new RegExp(heroAssets[0].path.replaceAll('.','\\.')));
 await page.locator('#about').scrollIntoViewIfNeeded();await page.evaluate(async()=>{for(const img of document.images){img.loading='eager';await img.decode().catch(()=>undefined);}});
 await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:info.outputPath(`home-${size.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 const a11y=await new AxeBuilder({page}).include('[aria-label="Motorcycle photographs"]').analyze();expect(a11y.violations).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 // Advancing photographs never remounts or submits the valuation form.
 await registration.scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Get my valuation',exact:true}).first().click();await expect(page).toHaveURL(/\/get-a-valuation\/$/);await expect(page.getByLabel('Registration (optional)',{exact:true})).toHaveValue('AB12 CDE');
});

for(const size of sizes)test(`editorial article and guide thumbnails at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['/faqs/payment-and-collection/','/faqs/preparing-your-bike/','/faqs/valuations-and-pricing/','/best-instant-free-motorbike-valuation-online/','/sell-my-bike-in-brighton/','/about-us/','/blog/']){
  expect((await page.goto(route))!.status()).toBe(200);await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images){img.loading='eager';await img.decode();}});
  if(route==='/blog/'){await expect(page.locator('main article figure figcaption')).toHaveCount(12);}
  else{
   const article=page.locator('article[aria-label="Motorcycle buying information"]');await expect(article.locator('figure').first().locator('figcaption')).toContainText('Stock photograph:');
   const src=await article.locator('figure img').first().getAttribute('src');const path=new URL(src!,page.url()).searchParams.get('url')!;expect(assets.some(asset=>asset.path===path&&asset.generated===false)).toBe(true);
   const meta=await page.locator('meta[property="og:image"]').getAttribute('content');expect(meta).toContain(path);
   const graph=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent()||'{}');expect(graph['@graph'].find((node:{'@type':string})=>node['@type']==='WebPage').primaryImageOfPage.caption).toMatch(/^Stock photograph:/);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:info.outputPath(`${route.split('/').filter(Boolean).join('_')}-${size.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 }
 expect(errors).toEqual([]);
});

test('hero autoplay pauses on keyboard and form focus, hover and reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);await page.goto('/');await expect(hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'})).toBeAttached();await decode(page);
 await hero(page).scrollIntoViewIfNeeded();await page.mouse.move(1,1);await expect(active(page)).toHaveAttribute('alt',titles[1],{timeout:14000});await page.clock.install();
 await hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'}).focus();await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeFocused();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[1]);
 await page.keyboard.press('Enter');await page.clock.fastForward(9100);await expect(active(page)).toHaveAttribute('alt',titles[2]);
 await page.getByLabel('Your registration number').first().focus();await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[2]);
 await hero(page).getByRole('button',{name:'Play motorcycle photo rotation'}).click();await page.mouse.move(1,1);await page.clock.fastForward(9100);await expect(active(page)).toHaveAttribute('alt',titles[3]);
 await hero(page).hover();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[3]);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();await page.mouse.move(1,1);await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[3]);
});

test('a failed incoming photo keeps the current photo and leaves manual controls usable',async({page})=>{
 await page.route('**/_next/image/**',route=>{const src=new URL(route.request().url()).searchParams.get('url')||'';return src===heroAssets[1].path?route.fulfill({status:404,body:'synthetic image failure'}):route.continue();});
 await page.goto('/');await ready(page);await decode(page);await hero(page).getByRole('button',{name:'Next motorcycle photograph'}).click();
 await expect(hero(page).getByRole('button',{name:'Next motorcycle photograph'})).toBeEnabled();await expect(active(page)).toHaveAttribute('alt',titles[0]);await decode(page);
 await hero(page).getByRole('button',{name:'Next motorcycle photograph'}).click();await expect(active(page)).toHaveAttribute('alt',titles[2]);await decode(page);
});

test('a failed first photo recovers while paused; total image failure can be retried without affecting the form',async({page})=>{
 const failed=new Set(heroAssets.map(asset=>asset.path));
 await page.route('**/_next/image/**',route=>failed.has(new URL(route.request().url()).searchParams.get('url')||'')?route.fulfill({status:404,body:'synthetic photo outage'}):route.continue());
 await page.goto('/');await expect(hero(page).getByRole('status')).toContainText('Motorcycle photos are unavailable right now.');await expect(hero(page).locator('img')).toHaveCount(0);
 await page.getByLabel('Your registration number').first().fill('AB12 CDE');
 failed.clear();await hero(page).getByRole('button',{name:'Retry photos',exact:true}).click();await expect(active(page)).toHaveAttribute('alt',titles[0]);await decode(page);
 await expect(page.getByLabel('Your registration number').first()).toHaveValue('AB12 CDE');await expect(hero(page).getByRole('status')).toHaveCount(0);
});

test('form focus cancels an in-flight automatic photo, while a requested manual photo can finish',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);
 let release!:()=>void,requested!:()=>void;const gate=new Promise<void>(resolve=>{release=resolve;}),seen=new Promise<void>(resolve=>{requested=resolve;});
 await page.route('**/_next/image/**',async route=>{if(new URL(route.request().url()).searchParams.get('url')===heroAssets[1].path){requested();await gate;await route.continue().catch(()=>undefined);}else await route.continue();});
 await page.goto('/');await decode(page);await hero(page).scrollIntoViewIfNeeded();await page.mouse.move(1,1);await seen;
 const registration=page.getByLabel('Your registration number').first();await registration.fill('AB12 CDE');await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();
 release();await page.clock.install();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[0]);await expect(registration).toHaveValue('AB12 CDE');
 await hero(page).getByRole('button',{name:'Next motorcycle photograph'}).click();await registration.focus();await expect(active(page)).toHaveAttribute('alt',titles[1]);await expect(registration).toHaveValue('AB12 CDE');
});
