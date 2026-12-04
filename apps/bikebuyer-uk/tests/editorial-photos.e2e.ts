import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi} from './helpers/form-api';
import assets from '../data/bike-buyer/editorial-media-20261203.json';
import originalHome from '../data/bike-buyer/homepage-draft.json';
import originalMedia from '../data/bike-buyer/media-provenance.json';
import originalPages from '../data/bike-buyer/staged-pages.json';
import type {PreviewSnapshot} from '../src/content/cms-page-renderer';
const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const hero=(page:Page)=>page.getByRole('region',{name:'Motorcycle photographs',exact:true});
const active=(page:Page)=>hero(page).locator('img:not([aria-hidden="true"])');
const originalTriumph=originalMedia.find(asset=>asset.id==='hero-triumph-street-twin-photo')!;
const heroAssets=[{...originalTriumph,alt:'Red Triumph Street Twin photographed beside a flint wall',caption:'Purchase archive: Triumph Street Twin.'},...['stock-triumph-brighton','stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-forest','stock-kawasaki-street'].map(id=>assets.find(asset=>asset.id===id)!)];
const titles=heroAssets.map(asset=>asset.alt);
const originalProcess=originalHome.modules.find(module=>module.type==='bb-process')!.fields.items! as {imageId:string;alt:string;pageId:string}[];
type ArticleImage={src:string;width:number;height:number;alt:string;caption?:string};
const sourcePages=originalPages as unknown as PreviewSnapshot[];
const purchaseImages=sourcePages.filter(page=>page.type==='purchase').flatMap(page=>{
 const image=page.modules.find(module=>module.type==='bb-article')?.fields.image as ArticleImage|undefined;
 return image?[{...image,pageId:page.path}]:[];
});
const originalGuidePaths=new Set(sourcePages.filter(page=>page.type==='guide').map(page=>page.path));
function localImagePath(src:string,origin:string){const url=new URL(src,origin);return url.searchParams.get('url')??url.pathname;}
async function expectTruthfulPhoto(figure:ReturnType<Page['locator']>,page:Page,archiveOnly=false){
 const image=figure.locator('img').first();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
 const src=localImagePath((await image.getAttribute('src'))!,page.url());
 const archive=purchaseImages.find(photo=>photo.src===src),stock=assets.find(photo=>photo.path===src);
 expect(Boolean(archive||!archiveOnly&&stock),'image must come from the genuine archive or approved stock').toBe(true);
 const caption=(await figure.locator('figcaption').textContent())!;
 expect(caption).toMatch(archive?/^Purchase archive:/ :/^Stock photograph:/);
 return {src,caption};
}
async function ready(page:Page){await page.evaluate(async()=>{await document.fonts.ready;});await expect(active(page)).toHaveAttribute('alt',titles[0]);await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();}
async function decode(page:Page){await active(page).evaluate(async node=>{await(node as HTMLImageElement).decode();});}
async function browseHero(page:Page,direction=1){
 const control=hero(page).getByRole('button',{name:/^(?:Play|Pause) motorcycle photo rotation$/});
 await control.focus();await page.keyboard.press(direction<0?'ArrowLeft':'ArrowRight');
}
async function expectClipped(locator:ReturnType<Page['locator']>){
 expect(await locator.evaluate(node=>{const rect=node.getBoundingClientRect(),style=getComputedStyle(node);return rect.width<=1&&rect.height<=1&&style.clip!=='auto';})).toBe(true);
}
async function decodePageImages(page:Page){
 // Scroll lazy images into view as a visitor would. Mutating loading before
 // React hydrates changes the server DOM and creates a test-induced mismatch.
 for(const image of await page.locator('img').all()){
  if(!await image.isVisible())continue;
  await image.scrollIntoViewIfNeeded();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
 }
 await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});
}
async function topForCapture(page:Page){await page.evaluate(async()=>{scrollTo({top:0,left:0,behavior:'instant'});await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});}
async function photoCapture(page:Page,path:string){await topForCapture(page);const clip=await hero(page).boundingBox();await page.screenshot({path,clip:clip!,fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});}

for(const size of sizes)test(`all hero photos, form continuity and editorial sections at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);await mockFormApi(page);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.status()>=400&&r.url().includes('/bike-buyer/'))errors.push(`${r.status()} ${r.url()}`);});
 await page.goto('/');await ready(page);await decode(page);
 const registration=page.getByLabel('Your registration number').first();await registration.fill('AB12 CDE');
 const height=(await hero(page).boundingBox())!.height;
 for(let index=0;index<heroAssets.length;index++){
  await expect(active(page)).toHaveAttribute('alt',titles[index]);await decode(page);
  await expect(hero(page).locator('figcaption')).toHaveText(heroAssets[index].caption);
  await expectClipped(hero(page).locator('figcaption'));
  await expectClipped(hero(page).getByLabel(`Photo ${index+1} of ${heroAssets.length}`,{exact:true}));
  await expect(hero(page).getByRole('button')).toHaveCount(1);
  await expect(registration).toHaveValue('AB12 CDE');expect(Math.abs((await hero(page).boundingBox())!.height-height)).toBeLessThan(1);
  await hero(page).scrollIntoViewIfNeeded();
  for(const control of await hero(page).getByRole('button').all()){
   const box=await control.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(44);
   expect(await control.evaluate(node=>{const r=node.getBoundingClientRect();return node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));})).toBe(true);
  }
  await photoCapture(page,info.outputPath(`hero-${size.width}-${index+1}.png`));
  await browseHero(page);
 }
 await expect(active(page)).toHaveAttribute('alt',titles[0]);await browseHero(page,-1);await expect(active(page)).toHaveAttribute('alt',titles.at(-1)!);
 const process=page.locator('#how-it-works');await expect(process.locator('img')).toHaveCount(3);await expect(process.locator('figcaption')).toHaveCount(0);
 for(const [index,item]of originalProcess.entries()){
  const photo=originalMedia.find(asset=>asset.id===item.imageId)!;
  const image=process.locator('img').nth(index);await expect(image).toHaveAttribute('alt',item.alt);
  expect(localImagePath((await image.getAttribute('src'))!,page.url())).toBe(photo.path);
  await expect(process.locator('li').nth(index).getByRole('link')).toHaveAttribute('href',item.pageId);
 }
 await expect(page.locator('#guides figure figcaption')).toHaveCount(3);await expect(page.locator('#about figcaption')).toHaveText('Stock photograph: Triumph Bonneville T100.');
 await expect(page.locator('#guides img').nth(1)).toHaveAttribute('alt',assets.find(asset=>asset.id==='stock-yamaha-sports')!.alt);
 await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',new RegExp(heroAssets[0].path.replaceAll('.','\\.')));
 await page.locator('#about').scrollIntoViewIfNeeded();await decodePageImages(page);
 await topForCapture(page);await page.screenshot({path:info.outputPath(`home-${size.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 const a11y=await new AxeBuilder({page}).include('[aria-label="Motorcycle photographs"]').analyze();expect(a11y.violations).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 // Advancing photographs never remounts or submits the valuation form.
 await registration.scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Get my valuation',exact:true}).first().click();await expect(page).toHaveURL(/\/get-a-valuation\/$/);await expect(page.getByLabel('Registration (optional)',{exact:true})).toHaveValue('AB12 CDE');
});

for(const size of sizes)test(`editorial article and guide thumbnails at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.status()>=400&&r.request().resourceType()==='image')errors.push(`${r.status()} ${r.url()}`);});
 for(const route of ['/faqs/payment-and-collection/','/faqs/preparing-your-bike/','/faqs/valuations-and-pricing/','/best-instant-free-motorbike-valuation-online/','/sell-my-bike-in-brighton/','/about-us/','/blog/']){
  expect((await page.goto(route))!.status()).toBe(200);await decodePageImages(page);
  if(route==='/blog/'){
   const figures=page.locator('main article figure');await expect(figures).toHaveCount(12);
   const photos=[];for(const figure of await figures.all())photos.push((await expectTruthfulPhoto(figure,page,true)).src);
   expect(new Set(photos).size).toBe(12);
  }
  else{
   const article=page.locator('article[aria-label="Motorcycle buying information"]');const photo=await expectTruthfulPhoto(article.locator('figure').first(),page);
   const path=photo.src;
   const meta=await page.locator('meta[property="og:image"]').getAttribute('content');expect(meta).toContain(path);
   const graph=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent()||'{}');expect(graph['@graph'].find((node:{'@type':string})=>node['@type']==='WebPage').primaryImageOfPage.caption).toBe(photo.caption);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await topForCapture(page);await page.screenshot({path:info.outputPath(`${route.split('/').filter(Boolean).join('_')}-${size.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 }
 expect(errors).toEqual([]);
});

for(const size of sizes)test(`all 37 guide cards stay distinct across pagination at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);
 const seenPhotos=new Set<string>(),seenGuides=new Set<string>(),errors:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 for(let number=1;number<=4;number++){
  const route='/blog/'+(number>1?`?page=${number}`:'');expect((await page.goto(route))!.status()).toBe(200);
  await decodePageImages(page);
  const cards=page.locator('main section[class*="listing"] article');await expect(cards).toHaveCount(number<4?12:1);
  for(const card of await cards.all()){
   const photo=await expectTruthfulPhoto(card.locator('figure'),page,true);expect(seenPhotos.has(photo.src),'no repeated guide photograph on later pages').toBe(false);seenPhotos.add(photo.src);
   const href=(await card.locator('h3 a').getAttribute('href'))!;expect(originalGuidePaths.has(href)).toBe(true);expect(seenGuides.has(href)).toBe(false);seenGuides.add(href);
   await expect(card.getByRole('link',{name:'Read more',exact:false})).toHaveAttribute('href',href);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await topForCapture(page);await page.screenshot({path:info.outputPath(`guide-page-${number}-${size.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
  const firstCard=cards.first(),expectedPhoto=localImagePath((await firstCard.locator('img').getAttribute('src'))!,page.url()),href=(await firstCard.locator('h3 a').getAttribute('href'))!;
  await firstCard.getByRole('link',{name:'Read more',exact:false}).click();await expect(page).toHaveURL(new URL(href,page.url()).href);
  const image=page.locator('article[aria-label="Motorcycle buying information"] figure img').first();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
  expect(localImagePath((await image.getAttribute('src'))!,page.url())).toBe(expectedPhoto);
 }
 expect(seenPhotos.size).toBe(37);expect(seenGuides.size).toBe(37);expect(errors).toEqual([]);
});

for(const size of sizes)test(`hero starts within one interval while hovered at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.goto('/');await decode(page);await expect(hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'})).toBeAttached();
 await hero(page).hover();await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve())));
 const initialHeight=(await hero(page).boundingBox())!.height,started=Date.now();
 // Repeated unchanged browser notifications must not restart the dwell timer.
 for(let index=0;index<5;index++){await page.waitForTimeout(1000);await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));}
 await expect(active(page)).toHaveAttribute('alt',titles[1],{timeout:Math.max(1,9500-(Date.now()-started))});
 const elapsed=Date.now()-started;expect(elapsed).toBeGreaterThanOrEqual(5500);expect(elapsed).toBeLessThan(9500);
 await expect(hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'})).toBeAttached();
 expect(Math.abs((await hero(page).boundingBox())!.height-initialHeight)).toBeLessThan(1);
 await expect(page.getByLabel('Your registration number').first()).toHaveValue('');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 await photoCapture(page,info.outputPath(`hover-rotation-${size.width}.png`));
});

test('hero autoplay pauses on keyboard and form focus and reduced motion, but not hover',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);await page.goto('/');await expect(hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'})).toBeAttached();await decode(page);
 await hero(page).scrollIntoViewIfNeeded();await page.mouse.move(1,1);await expect(active(page)).toHaveAttribute('alt',titles[1],{timeout:14000});await page.clock.install();
 await hero(page).getByRole('button',{name:'Pause motorcycle photo rotation'}).focus();await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeFocused();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[1]);
 await page.keyboard.press('Enter');await page.clock.fastForward(6100);await expect(active(page)).toHaveAttribute('alt',titles[2]);
 await page.getByLabel('Your registration number').first().focus();await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[2]);
 await hero(page).getByRole('button',{name:'Play motorcycle photo rotation'}).click();await page.mouse.move(1,1);await page.clock.fastForward(6100);await expect(active(page)).toHaveAttribute('alt',titles[3]);
 await hero(page).hover();await page.clock.fastForward(6100);await expect(active(page)).toHaveAttribute('alt',titles[4]);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(hero(page).getByRole('button',{name:'Play motorcycle photo rotation'})).toBeAttached();await page.mouse.move(1,1);await page.clock.fastForward(19000);await expect(active(page)).toHaveAttribute('alt',titles[4]);
});

test('a failed incoming photo keeps the current photo and leaves manual controls usable',async({page})=>{
 await page.route('**/_next/image/**',route=>{const src=new URL(route.request().url()).searchParams.get('url')||'';return src===heroAssets[1].path?route.fulfill({status:404,body:'synthetic image failure'}):route.continue();});
 await page.goto('/');await ready(page);await decode(page);await browseHero(page);
 await expect(hero(page).locator('img[aria-hidden="true"]')).toHaveCount(0);await expect(active(page)).toHaveAttribute('alt',titles[0]);await decode(page);
 await browseHero(page);await expect(active(page)).toHaveAttribute('alt',titles[2]);await decode(page);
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
 await browseHero(page);await registration.focus();await expect(active(page)).toHaveAttribute('alt',titles[1]);await expect(registration).toHaveValue('AB12 CDE');
});
