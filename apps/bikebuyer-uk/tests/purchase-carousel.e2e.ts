import {test, expect, type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import snapshots from '../data/bike-buyer/staged-pages.json';
import {mockFormApi} from './helpers/form-api';

const viewports = [{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const carousel = (page:Page) => page.getByRole('region', {name:'Bought motorcycles and scooters',exact:true});
const purchaseSection = (page:Page) => page.locator('section').filter({has:page.getByRole('heading',{name:'Motorcycles & scooters we’ve bought',exact:true})});
const sourcePages=new Map(snapshots.map(item=>[item.path,item]));
const sourceMakeLabels=[...new Set(snapshots.flatMap(item=>{
  const label=item.type==='manufacturer'?item.h1.match(/^Sell Your (.+) (?:Motorcycle|Scooter)$/i)?.[1]:item.path.startsWith('/bike-model/')?item.h1.match(/^(.+) models we have purchased$/i)?.[1]:undefined;
  return label?[label]:[];
}))].sort((a,b)=>b.length-a.length);
const purchaseFacts=new Map(snapshots.filter(item=>item.type==='purchase').map(item=>{
  const fact=item.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in (.+)$/i)!;
  const make=sourceMakeLabels.find(label=>fact[1].toLowerCase().startsWith(label.toLowerCase()+' '))??null;
  return [item.path,{title:fact[1],town:fact[2].split(',')[0].trim(),collection:fact[2].split(',').map(part=>part.trim()).filter(Boolean).join(', '),make}];
}));
const originalProcessPaths=new Set([
  '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',
  '/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/',
  '/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/',
]);
async function load(page:Page) {
  await mockFormApi(page); await page.goto('/');
  await expect(carousel(page).getByRole('button',{name:'Play rotation',exact:true})).toBeVisible();
  await carousel(page).scrollIntoViewIfNeeded();
  await settled(page);
}
async function settled(page:Page){await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});}
async function decodeVisible(page:Page) {
  const images=carousel(page).locator('img');
  // Trigger lazy loading through normal scrolling, without changing React's DOM.
  for(const image of await images.all()){
    await image.scrollIntoViewIfNeeded();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
  }
  for(const image of await images.all())expect(await image.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await settled(page);
}
async function capture(page:Page,path:string){
  for(const image of await page.locator('img').all()){
    if(!await image.isVisible())continue;
    await image.scrollIntoViewIfNeeded();await image.evaluate(async node=>{await(node as HTMLImageElement).decode();});
  }
  // Explicit instant scrolling avoids CSS smooth-scroll distorting full-page captures.
  await page.evaluate(()=>scrollTo({top:0,left:0,behavior:'instant'}));await settled(page);
  await page.screenshot({path,fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
}
async function visibleFacts(page:Page){
  const facts=[];
  for(const article of await carousel(page).locator('article').all()){
    const title=await article.locator('h3').innerText(),path=(await article.locator('h3 a').getAttribute('href'))!;
    const source=purchaseFacts.get(path);expect(source,`visible purchase ${path} must exist in the source catalogue`).toBeDefined();
    expect(title).toBe(source!.title);
    await expect(article.locator(':scope>a')).toHaveAttribute('href',path);
    await expect(article.getByRole('link',{name:'View purchase',exact:false})).toHaveAttribute('href',path);
    await expect(article.getByText(`Collected in ${source!.collection}`,{exact:true})).toBeVisible();
    await expect(article.getByText('PURCHASE ARCHIVE',{exact:true})).toHaveCount(0);
    await expect(article.locator('img')).toHaveAttribute('alt',`${title} photographed for the ${source!.town} purchase page`);
    const make=source!.make;
    for(const link of await article.locator('a').all()){
      const href=(await link.getAttribute('href'))!,target=sourcePages.get(href);
      expect(target,`card link ${href} must resolve to a real source page`).toBeDefined();
      if(target?.type==='manufacturer'){
        const label=target.h1.match(/^Sell Your (.+) (?:Motorcycle|Scooter)$/i)?.[1];
        expect(label).toBeDefined();expect(title.toLowerCase().startsWith(label!.toLowerCase()+' ')).toBe(true);
        await expect(link).toContainText(`Sell your ${label}`);expect(label).toBe(make);
      }
      if(target?.type==='location')await expect(link).toContainText('Motorcycle buyers in');
    }
    facts.push({path,title,make});
  }
  return facts;
}
async function expectMixedOpening(page:Page){
  const region=carousel(page),opening=await visibleFacts(page),single=opening.length===1;
  if(single){
    for(let index=0;index<2;index++){
      await region.getByRole('button',{name:'Next bought bikes'}).click();opening.push(...await visibleFacts(page));
    }
    for(let index=0;index<2;index++)await region.getByRole('button',{name:'Previous bought bikes'}).click();
  }
  expect(opening).toHaveLength(3);expect(new Set(opening.map(card=>card.path)).size).toBe(3);
  expect(opening.every(card=>card.make!==null)).toBe(true);expect(new Set(opening.map(card=>card.make)).size).toBe(3);
  for(const card of opening){expect(originalProcessPaths.has(card.path)).toBe(false);expect(card.title).not.toBe('Triumph Street Twin');}
}
async function expectIconControls(page:Page){
  const region=carousel(page),status=region.locator('[aria-live][aria-atomic="true"]');
  await expect(status).toHaveCount(1);await expect(status).toContainText(/Bikes? .* of 199/);
  // A clipped live region remains available to screen readers; toBeHidden would
  // incorrectly reject the intended accessible implementation.
  expect(await status.evaluate(node=>{
    const css=getComputedStyle(node),rect=node.getBoundingClientRect();
    return css.position==='absolute'&&rect.width<=1&&rect.height<=1&&css.overflow==='hidden'&&(css.clip!=='auto'||css.clipPath!=='none');
  })).toBe(true);
  for(const button of await region.getByRole('button').all()){
    expect((await button.textContent())!.trim()).toBe('');await expect(button.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    const bounds=await button.boundingBox();expect(bounds!.width).toBeGreaterThanOrEqual(44);expect(bounds!.height).toBeGreaterThanOrEqual(44);
  }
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
  const firstTitle=await region.locator('article h3').first().innerText();
  await expectMixedOpening(page);await expectIconControls(page);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await decodeVisible(page);
  await capture(page,testInfo.outputPath(`home-${viewport.width}.png`));
  const before=await region.locator('article').first().getAttribute('aria-label');
  await region.getByRole('button',{name:'Next bought bikes'}).click();
  await expect(region.locator('article').first()).not.toHaveAttribute('aria-label',before!);
  await visibleFacts(page);await expectIconControls(page);await decodeVisible(page);
  await capture(page,testInfo.outputPath(`rotated-${viewport.width}.png`));
  await region.getByRole('button',{name:'Previous bought bikes'}).click();
  await expect(region.locator('article h3').first()).toHaveText(firstTitle);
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
      await decodeVisible(page);await capture(page,testInfo.outputPath(`long-title-${viewport.width}.png`));
    }
    if(batch<Math.ceil(199/count)-1)await region.getByRole('button',{name:'Next bought bikes'}).click();
  }
  expect(Math.max(...heights)-Math.min(...heights)).toBeLessThanOrEqual(1);
});

test('every real purchase is reachable, wraps both ways, and only visible photos mount',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await load(page);
  const region=carousel(page), expected=new Set(snapshots.filter(item=>item.type==='purchase').map(item=>item.path));
  expect(expected.size).toBe(199);
  const firstTitle=await region.locator('article h3').first().innerText();
  await region.getByRole('button',{name:'Previous bought bikes'}).click();
  await expect(region.locator('article').first()).toHaveAttribute('aria-label',/^197 of 199:/);
  await region.getByRole('button',{name:'Next bought bikes'}).click();
  await expect(region.locator('article h3').first()).toHaveText(firstTitle);
  const found=new Set<string>();
  for(let batch=0;batch<67;batch++){
    await expect(region.locator('article')).toHaveCount(3);
    await expect(region.locator('img')).toHaveCount(3);
    const visible=await region.locator('article').evaluateAll(cards=>cards.map(card=>({href:card.querySelector('h3 a')!.getAttribute('href')!,imageHref:card.querySelector(':scope>a')!.getAttribute('href'),title:card.querySelector('h3')!.textContent!.trim(),alt:card.querySelector('img')!.alt})));
    for(const card of visible){
      const source=purchaseFacts.get(card.href);expect(source).toBeDefined();expect(card.title).toBe(source!.title);
      expect(card.imageHref).toBe(card.href);expect(card.alt).toBe(`${source!.title} photographed for the ${source!.town} purchase page`);found.add(card.href);
    }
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
  const firstTitle=await region.locator('article h3').first().innerText();
  await page.clock.install();
  await page.clock.fastForward(17000);await expect(region.locator('article h3').first()).toHaveText(firstTitle);
  await region.scrollIntoViewIfNeeded();await page.mouse.move(1,1);
  await expect.poll(()=>region.evaluate(node=>{const r=node.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;})).toBe(true);
  // Let the IntersectionObserver report before advancing the controlled clock.
  await page.clock.runFor(100);
  await page.clock.fastForward(8100);await expect(region.locator('article h3').first()).not.toHaveText(firstTitle);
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
