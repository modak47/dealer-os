import {test, expect, type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import snapshots from '../data/bike-buyer/staged-pages.json';
import {mockFormApi} from './helpers/form-api';

const viewports = [{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const carousel = (page:Page) => page.getByRole('region', {name:'Bought motorcycles and scooters',exact:true});
const purchaseSection = (page:Page) => page.locator('section').filter({has:page.getByRole('heading',{name:'Motorcycles & scooters we’ve bought',exact:true})});
async function load(page:Page) {
  await mockFormApi(page); await page.goto('/');
  await expect(carousel(page).getByRole('button',{name:'Play rotation',exact:true})).toBeVisible();
  await carousel(page).scrollIntoViewIfNeeded();
  await page.evaluate(async()=>{await document.fonts.ready;});
}
async function decodeVisible(page:Page) {
  const images=carousel(page).locator('img');
  await images.evaluateAll(async elements=>{await Promise.all(elements.map(async node=>{const img=node as HTMLImageElement;img.loading='eager';await img.decode();}));});
  for(const image of await images.all())expect(await image.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
}

for(const viewport of viewports) test(`purchase rotation, links and surrounding layout at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
  await page.setViewportSize(viewport);
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  page.on('response',response=>{if(response.status()>=400&&response.url().startsWith(new URL(page.url()).origin))errors.push(`${response.status()} ${response.url()}`);});
  await load(page);
  const region=carousel(page),count=viewport.width<=700?1:3;
  await expect(region.locator('article')).toHaveCount(count);
  await expect(region.locator('article h3').first()).toHaveText('BMW R1200GS');
  await expect(region.getByRole('link',{name:'View purchase',exact:false}).first()).toHaveAttribute('href','/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/');
  await expect(region.getByRole('link',{name:'Sell your BMW motorcycle',exact:false})).toHaveAttribute('href','/sell-your-bmw-motorcycle/');
  await expect(region.getByRole('link',{name:'Motorcycle buyers in Brighton',exact:false}).first()).toHaveAttribute('href','/sell-my-bike-in-brighton/');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  for(const button of await region.getByRole('button').all()){const bounds=await button.boundingBox();expect(bounds!.width).toBeGreaterThanOrEqual(44);expect(bounds!.height).toBeGreaterThanOrEqual(44);}
  await decodeVisible(page);
  // Whole-page captures avoid sticky-header artefacts from very tall element screenshots.
  await page.screenshot({path:testInfo.outputPath(`home-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
  const before=await region.locator('article').first().getAttribute('aria-label');
  await region.getByRole('button',{name:'Next bought bikes'}).click();
  await expect(region.locator('article').first()).not.toHaveAttribute('aria-label',before!);
  await decodeVisible(page);
  await page.screenshot({path:testInfo.outputPath(`rotated-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
  await region.getByRole('button',{name:'Previous bought bikes'}).click();
  await expect(region.locator('article h3').first()).toHaveText('BMW R1200GS');
  // Keyboard browsing retains focus on the control instead of moving it into a replaced card.
  await region.getByRole('button',{name:'Next bought bikes'}).focus();await page.keyboard.press('Enter');
  await expect(region.getByRole('button',{name:'Next bought bikes'})).toBeFocused();
  await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeVisible();
  const section=purchaseSection(page);
  await expect(section.getByRole('link',{name:'View motorcycles and scooters we’ve bought',exact:false})).toHaveAttribute('href','/bike/');
  await expect(section.getByRole('heading',{name:'Selling a similar motorcycle?',exact:true})).toBeVisible();
  const violations=await new AxeBuilder({page}).include('[aria-label="Bought motorcycles and scooters"]').analyze();
  expect(violations.violations).toEqual([]);
  expect(errors).toEqual([]);
});

for(const viewport of viewports) test(`all 199 purchase cards keep a steady height at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
  await page.setViewportSize(viewport);await load(page);
  const region=carousel(page),count=viewport.width<=700?1:3,heights:number[]=[];
  for(let batch=0;batch<Math.ceil(199/count);batch++){
    await expect(region.locator('article')).toHaveCount(count);
    heights.push((await region.boundingBox())!.height);
    const clipped=await region.locator('article').evaluateAll(cards=>cards.some(card=>{
      const bounds=card.getBoundingClientRect();
      return [...card.querySelectorAll('h3,p,a')].some(node=>{const r=node.getBoundingClientRect();return r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1;});
    }));expect(clipped).toBe(false);
    if(await region.getByRole('heading',{name:'Harley-Davidson 883 Sportster Iron',exact:true}).count()){
      await decodeVisible(page);await page.screenshot({path:testInfo.outputPath(`long-title-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
    }
    if(batch<Math.ceil(199/count)-1)await region.getByRole('button',{name:'Next bought bikes'}).click();
  }
  expect(Math.max(...heights)-Math.min(...heights)).toBeLessThanOrEqual(1);
});

test('every real purchase is reachable, wraps both ways, and only visible photos mount',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await load(page);
  const region=carousel(page), expected=new Set(snapshots.filter(item=>item.type==='purchase').map(item=>item.path));
  expect(expected.size).toBe(199);
  await region.getByRole('button',{name:'Previous bought bikes'}).click();
  await expect(region.locator('article').first()).toHaveAttribute('aria-label',/^197 of 199:/);
  await region.getByRole('button',{name:'Next bought bikes'}).click();
  await expect(region.locator('article h3').first()).toHaveText('BMW R1200GS');
  const found=new Set<string>();
  for(let batch=0;batch<67;batch++){
    await expect(region.locator('article')).toHaveCount(3);
    await expect(region.locator('img')).toHaveCount(3);
    for(const href of await region.locator('article>a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')!)))found.add(href);
    if(batch<66)await region.getByRole('button',{name:'Next bought bikes'}).click();
  }
  expect([...found].sort()).toEqual([...expected].sort());
  await expect(region.locator('article').first()).toHaveAttribute('aria-label',/^199 of 199:/);
  await decodeVisible(page);
  const destination=region.locator('article>a').first();const href=await destination.getAttribute('href');
  await destination.click();await expect(page).toHaveURL(new RegExp(href!.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));
  await expect(page.locator('h1')).toHaveCount(1);
});

test('autoplay waits for visibility and pauses for hover, card focus and reduced motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);await page.goto('/');
  const region=carousel(page);
  await expect(region.getByRole('button',{name:'Pause rotation',exact:true})).toBeAttached();
  await page.clock.install();
  await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText('BMW R1200GS');
  await region.scrollIntoViewIfNeeded();await page.mouse.move(1,1);
  await expect.poll(()=>region.evaluate(node=>{const r=node.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;})).toBe(true);
  // Let the IntersectionObserver report before advancing the controlled clock.
  await page.clock.runFor(100);
  await page.clock.fastForward(8100);await expect(region.locator('article h3').first()).not.toHaveText('BMW R1200GS');
  // Keyboard entry onto the rotation control itself must stop autoplay, too.
  await region.getByRole('button',{name:'Pause rotation',exact:true}).focus();
  await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeFocused();
  const focused=await region.locator('article h3').first().innerText();
  await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(focused);
  await page.keyboard.press('Enter');await page.clock.fastForward(8100);await expect(region.locator('article h3').first()).not.toHaveText(focused);
  const title=await region.locator('article h3').first().innerText();
  await region.hover();await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(title);
  await region.locator('article h3 a').first().focus();await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeAttached();
  await page.mouse.move(1,1);await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(title);
  await region.getByRole('button',{name:'Play rotation',exact:true}).click();await page.mouse.move(1,1);await page.clock.fastForward(8100);await expect(region.locator('article h3').first()).not.toHaveText(title);
  await region.getByRole('button',{name:'Pause rotation',exact:true}).click();await page.mouse.move(1,1);
  const paused=await region.locator('article h3').first().innerText();await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(paused);
  await region.getByRole('button',{name:'Play rotation',exact:true}).click();await page.mouse.move(1,1);
  await page.emulateMedia({reducedMotion:'reduce'});await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeAttached();
  const reduced=await region.locator('article h3').first().innerText();await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(reduced);
});
