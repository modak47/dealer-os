import {test,expect,type Locator,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi} from './helpers/form-api';
const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const reviews=(page:Page)=>page.getByRole('region',{name:'Customer reviews',exact:true});
const purchases=(page:Page)=>page.getByRole('region',{name:'Bought motorcycles and scooters',exact:true});
async function show(region:Locator){await region.evaluate(node=>node.scrollIntoView({block:'center',behavior:'instant'}));}
async function settled(page:Page){await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));});}
async function quietControls(region:Locator){
 await expect(region.getByRole('button')).toHaveCount(3);
 const status=region.locator('span[aria-atomic="true"]');await expect(status).toHaveCount(1);
 expect(await status.evaluate(node=>{const r=node.getBoundingClientRect(),s=getComputedStyle(node);return r.width<=1&&r.height<=1&&s.clip!=='auto';})).toBe(true);
 for(const button of await region.getByRole('button').all()){
  expect((await button.textContent())!.trim()).toBe('');await expect(button.locator('svg[aria-hidden="true"]')).toHaveCount(1);
  const box=await button.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(44);
 }
}
for(const size of sizes)test(`quiet review navigation, counters and expanded text at ${size.width}x${size.height}`,async({page},info)=>{
 await page.setViewportSize(size);await mockFormApi(page);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.goto('/');const region=reviews(page),track=region.locator('#google-review-slides');await show(region);await settled(page);await quietControls(region);
 const initial=await track.evaluate(node=>node.scrollLeft);
 await region.getByRole('button',{name:'Next review',exact:true}).click();await expect.poll(()=>track.evaluate(node=>node.scrollLeft)).toBeGreaterThan(initial+100);
 await region.getByRole('button',{name:'Previous review',exact:true}).click();await expect.poll(()=>track.evaluate(node=>Math.abs(node.firstElementChild!.getBoundingClientRect().left-node.getBoundingClientRect().left))).toBeLessThan(6);
 const details=region.locator('details').first();await details.locator('summary').click();await expect(details).toHaveAttribute('open','');
 await expect.poll(async()=>{const heights=await track.evaluate(node=>({track:node.getBoundingClientRect().height,card:node.firstElementChild!.getBoundingClientRect().height}));return heights.track>=heights.card;}).toBe(true);
 await details.locator('summary').click();await region.getByRole('button',{name:'Next review',exact:true}).focus();await page.keyboard.press('Enter');await expect(region.getByRole('button',{name:'Next review',exact:true})).toBeFocused();
 await region.getByRole('button',{name:'Previous review',exact:true}).click();await settled(page);
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await settled(page);
 await page.screenshot({path:info.outputPath('reviews-'+size.width+'.png'),fullPage:true,clip:(await region.boundingBox())!,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect((await new AxeBuilder({page}).include('[aria-label="Customer reviews"]').analyze()).violations).toEqual([]);expect(errors).toEqual([]);
});
test('review rotation stays paused after keyboard focus leaves until explicit play',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await mockFormApi(page);await page.goto('/');const region=reviews(page),track=region.locator('#google-review-slides');
 await expect(region.getByRole('button',{name:'Pause rotation',exact:true})).toBeAttached();await show(region);await page.mouse.move(1,1);const initial=await track.evaluate(node=>node.scrollLeft);
 await expect.poll(()=>track.evaluate(node=>node.scrollLeft),{timeout:12000}).toBeGreaterThan(initial+100);
 await region.getByRole('button',{name:'Pause rotation',exact:true}).focus();await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeFocused();
 await settled(page);await expect.poll(async()=>{const before=await track.evaluate(node=>node.scrollLeft);await page.waitForTimeout(100);return Math.abs((await track.evaluate(node=>node.scrollLeft))-before);}).toBeLessThan(1);const paused=await track.evaluate(node=>node.scrollLeft);await page.clock.install();
 await page.getByLabel('Your registration number').first().focus();await show(region);await page.mouse.move(1,1);await page.clock.runFor(100);await page.clock.fastForward(15000);
 await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeAttached();expect(await track.evaluate(node=>node.scrollLeft)).toBeCloseTo(paused,0);
 await region.getByRole('button',{name:'Play rotation',exact:true}).click();await page.mouse.move(1,1);await page.clock.runFor(100);await page.clock.fastForward(7100);
 await expect.poll(()=>track.evaluate(node=>node.scrollLeft)).not.toBeCloseTo(paused,0);
 await region.getByRole('button',{name:'Pause rotation',exact:true}).click();await expect(region.getByRole('button',{name:'Play rotation',exact:true})).toBeAttached();
});
test('touch play does not latch hover in the lower carousels',async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'no-preference'});
 try{
  const page=await context.newPage();await mockFormApi(page);await page.goto('/');const region=reviews(page),track=region.locator('#google-review-slides');await show(region);
  await region.getByRole('button',{name:'Pause rotation',exact:true}).tap();await region.getByRole('button',{name:'Play rotation',exact:true}).tap();await expect(region.getByRole('button',{name:'Pause rotation',exact:true})).toBeAttached();
  const initial=await track.evaluate(node=>node.scrollLeft);await expect.poll(()=>track.evaluate(node=>node.scrollLeft),{timeout:12000}).toBeGreaterThan(initial+100);
  const bought=purchases(page);await show(bought);const first=await bought.locator('article h3').first().innerText();
  await bought.getByRole('button',{name:'Pause rotation',exact:true}).tap();await bought.getByRole('button',{name:'Play rotation',exact:true}).tap();
  await expect(bought.locator('article h3').first()).not.toHaveText(first,{timeout:13000});
 }finally{await context.close();}
});
