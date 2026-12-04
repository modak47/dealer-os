import {test as base,expect,type Page,type TestInfo} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import snapshots from '../data/bike-buyer/staged-pages.json';
import AxeBuilder from '@axe-core/playwright';
import {mockFormApi,chooseBike} from './helpers/form-api';

const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const baselineOrigin=process.env.BIKEBUYER_BASELINE_ORIGIN;
const baselinePrefix=process.env.BIKEBUYER_BASELINE_PATH??'/design-review/bike-buyer-uk';
const screenshotStyle='nextjs-portal{display:none!important}*,*::before,*::after{caret-color:transparent!important}';
const loadModule=createRequire(path.join(process.cwd(),'package.json'));
const {PNG}=loadModule(path.join(path.dirname(loadModule.resolve('playwright-core/package.json')),'lib/utilsBundle.js'));
// Chromium can retain differently sized decoded responsive-image bitmaps across
// contexts. Give every source/copy pair one fresh browser and the same viewport.
const test=base.extend({page:async({playwright,browserName,launchOptions,headless,contextOptions,baseURL},runTest)=>{
 const browser=await playwright[browserName].launch({...launchOptions,headless});
 const context=await browser.newContext({...contextOptions,baseURL});
 try{await runTest(await context.newPage());}finally{await browser.close();}
}});

async function settle(page:Page){
 await page.evaluate(async()=>{await document.fonts.ready;for(const image of document.images){image.loading='eager';await image.decode().catch(()=>undefined);}});
 await page.evaluate(()=>window.scrollTo(0,0));
 await expect(page.locator('h1')).toHaveCount(1);
}
async function markEditorialPhotosForComparison(page:Page){
 await page.locator('main figure').evaluateAll(figures=>{
  for(const figure of figures){
   const caption=figure.querySelector('figcaption')?.textContent??'';
   if(/^(?:Stock photograph|Purchase archive):/.test(caption))figure.setAttribute('data-comparison-editorial-photo','true');
  }
 });
}
async function formStep(page:Page,step:number){
 if(step===0)return;
 if(await page.getByLabel('Make *',{exact:true}).evaluate(element=>element.tagName)==='SELECT')await chooseBike(page);else{await page.getByLabel('Make *',{exact:true}).fill('Honda');await page.getByLabel('Model *',{exact:true}).fill('CB500');}
 for(const [label,value] of [['Year *','2020'],['Mileage (miles) *','1234']])await page.getByLabel(label,{exact:true}).fill(value);
 await page.getByRole('button',{name:'Continue →',exact:true}).click();
 if(step===1)return;
 await page.getByLabel('Overall condition (optional)',{exact:true}).selectOption('Good');
 await page.getByRole('button',{name:'Continue →',exact:true}).click();
 await expect(page.getByLabel('Add photographs', {exact:false})).toBeVisible();
 if(step===2)return;
 await page.getByRole('button',{name:'Continue →',exact:true}).click();
}
async function captureAndCompare(page:Page,testInfo:TestInfo,name:string,route:string,step?:number){
 await settle(page);
 // The owner requested an additional floating contact control. Compare the
 // unchanged original template independently; contact.e2e.ts checks the real
 // new controls and their footer clearance without masking them.
 // The owner also requested replacing the three static purchase cards with an
 // all-purchase carousel. Exclude that deliberately changed section on BOTH
 // copies for the optional original-template comparison; purchase-carousel.e2e.ts
 // captures and checks the actual section, unmasked, at every viewport.
 // The approved real-photo selection deliberately replaces editorial images,
 // adds truthful stock captions and adds primary images to articles. Keep the
 // original references intact and compare the surrounding original template;
 // editorial-photos.e2e.ts captures the changed regions unmasked at every size.
 const photoComparisonStyle=route==='/'
  ?'[class*="heroArt"],#guides img,#about img{visibility:hidden!important}#guides figcaption,#about figcaption{display:none!important}'
  :'figure[data-comparison-editorial-photo="true"]{display:none!important}';
 if(baselineOrigin&&route!=='/')await markEditorialPhotosForComparison(page);
 const comparisonStyle=screenshotStyle+(baselineOrigin?'nav[aria-label="Quick contact"]{visibility:hidden!important}body footer::after{display:none!important}'+(route==='/'?'section[class*="purchases"]{display:none!important}':'')+photoComparisonStyle:'');
 const actual=await page.screenshot({fullPage:true,animations:'disabled',caret:'initial',style:comparisonStyle});
 await fs.writeFile(testInfo.outputPath(name+'-actual.png'),actual);
 await testInfo.attach(name,{body:actual,contentType:'image/png'});
 // Native dependent selectors are an explicit owner-requested change from RC701d1b4.
 // Keep their approved source reference intact; make-model.e2e.ts verifies the new UI.
 if(!baselineOrigin||route==='/get-a-valuation/'&&step===0)return;
 const baseline=await page.context().browser()!.newPage({viewport:page.viewportSize()!,reducedMotion:'reduce'});
 try{
  await mockFormApi(baseline);
  await baseline.goto(baselineOrigin+baselinePrefix+(route==='/'?'':route));
  if(step!==undefined)await formStep(baseline,step);
  await settle(baseline);
  if(route!=='/')await markEditorialPhotosForComparison(baseline);
  const reference=await baseline.screenshot({fullPage:true,animations:'disabled',caret:'initial',style:comparisonStyle});
  await testInfo.attach(name+'-RC701d1b4',{body:reference,contentType:'image/png'});
  // Fresh captures of the preserved RC server are comparison inputs, never
  // replacements for an approved static reference. They live in ignored output.
  const referencePath=testInfo.snapshotPath(name+'.png');await fs.mkdir(path.dirname(referencePath),{recursive:true});await fs.writeFile(referencePath,reference);
  const a=PNG.sync.read(actual),b=PNG.sync.read(reference);let differentPixels=0;
  if(a.width===b.width&&a.height===b.height)for(let index=0;index<a.data.length;index+=4)if(a.data[index]!==b.data[index]||a.data[index+1]!==b.data[index+1]||a.data[index+2]!==b.data[index+2]||a.data[index+3]!==b.data[index+3])differentPixels++;
  const comparison={name,route,viewport:page.viewportSize(),actual:{width:a.width,height:a.height},reference:{width:b.width,height:b.height},differentPixels};
  await fs.writeFile(testInfo.outputPath(name+'-comparison.json'),JSON.stringify(comparison,null,2));
  if(differentPixels){const details={actual:await page.locator('img').evaluateAll(nodes=>nodes.map(node=>{const image=node as HTMLImageElement;return {src:image.currentSrc,width:image.width,height:image.height,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight};})),reference:await baseline.locator('img').evaluateAll(nodes=>nodes.map(node=>{const image=node as HTMLImageElement;return {src:image.currentSrc,width:image.width,height:image.height,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight};}))};await testInfo.attach(name+'-image-details',{body:Buffer.from(JSON.stringify(details,null,2)),contentType:'application/json'});console.log(JSON.stringify(details));}
  await testInfo.attach(name+'-comparison',{body:Buffer.from(JSON.stringify(comparison,null,2)),contentType:'application/json'});
  console.log(JSON.stringify(comparison));
  expect(actual).toMatchSnapshot(name+'.png',{maxDiffPixels:0,threshold:0});
 }finally{await baseline.close();}
}

for(const viewport of viewports){
 test(`confirmed homepage at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
  await page.setViewportSize(viewport);await mockFormApi(page);
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');await expect(page.locator('h1')).toHaveText('Sell your motorbike with Bike Buyer UK');
  await expect(page.locator('header img[alt="Bike Buyer UK"]')).toHaveCount(1);
  await expect(page.getByText('CMS operator workspace',{exact:true})).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await captureAndCompare(page,testInfo,'home-'+viewport.width,'/');expect(errors).toEqual([]);
 });
 for(const step of [0,1,2,3])test(`enquiry stage ${step+1} at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
  await page.setViewportSize(viewport);await mockFormApi(page);await page.goto('/get-a-valuation/');await formStep(page,step);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await captureAndCompare(page,testInfo,`form-${step+1}-${viewport.width}`,'/get-a-valuation/',step);
 });
}

for(const route of ['/sell-your-bmw-motorcycle/','/sell-my-bike-in-brighton/','/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/','/faqs/','/privacy-policy/','/terms-and-conditions/','/about-us/contact-us/']){
 test(`root-mounted source route ${route}`,async({page},testInfo)=>{
  await page.setViewportSize({width:390,height:844});await mockFormApi(page);
  expect((await page.goto(route))?.status()).toBe(200);await settle(page);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  for(const href of await page.locator('a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')||'')))expect(href).not.toContain('/design-review/');
  await captureAndCompare(page,testInfo,route.replaceAll('/','_'),route);
 });
}
test('root handoff, validation, retained answers, aliases and 404 remain functional',async({page,request})=>{
 await mockFormApi(page);await page.goto('/');await page.getByLabel('Your registration number').first().fill('AB12 CDE');await page.getByRole('button',{name:'Get my valuation',exact:true}).first().click();
 await expect(page).toHaveURL(/\/get-a-valuation\/$/);await expect(page.getByLabel('Registration (optional)',{exact:true})).toHaveValue('AB12 CDE');
 // React development Strict Mode repeats/cancels the source's automatic lookup
 // effect. Exercise the preserved explicit lookup control without changing UI.
 await page.getByRole('button',{name:'Look up registration',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Check your motorcycle details'})).toBeVisible();
 await page.getByRole('button',{name:'Use these bike details'}).click();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Honda');
 await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.locator('form [role="alert"]').last()).toContainText('highlighted');
 await page.getByLabel('Mileage (miles) *',{exact:true}).fill('1234');await page.getByRole('button',{name:'Continue →',exact:true}).click();await page.getByRole('button',{name:'Back',exact:false}).click();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Honda');
 const alias=await request.get('/five-easy-steps/',{maxRedirects:0});expect(alias.status()).toBe(301);expect(alias.headers().location).toContain('/faqs/selling-process/');
 expect((await request.get('/not-an-existing-bikebuyer-route/')).status()).toBe(404);
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Allow: /');expect(await robots.text()).toContain('Disallow: /api/');expect(await robots.text()).not.toContain('Disallow: /\n');
 const sitemap=await request.get('/sitemap.xml');expect(await sitemap.text()).not.toContain('<loc>');
});
test('synthetic photo failure, retry, retained thumbnail and receipt remain usable on mobile',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await mockFormApi(page);
 let uploads=0;
 await page.route('**/api/bike-buyer/photos',route=>{
  if(route.request().method()==='GET')return route.fulfill({json:{available:true,retention_days:30}});
  uploads++;
  return uploads===1?route.fulfill({status:503,json:{error:'synthetic_upload_interrupted'}}):route.fulfill({json:{photo:{id:'91000000-0000-4000-8000-000000000099',url:new URL('/bike-buyer/honda-bike-1307b5158c.webp',page.url()).href,width:2880,height:1920}}});
 });
 await page.goto('/get-a-valuation/');await formStep(page,2);
 await page.getByLabel('Add photographs',{exact:false}).setInputFiles(path.join(process.cwd(),'public/bike-buyer/honda-bike-1307b5158c.webp'));
 await expect(page.getByRole('button',{name:'Retry photograph',exact:true})).toBeVisible();
 await page.screenshot({path:testInfo.outputPath('synthetic-photo-error-mobile.png'),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
 await page.getByRole('button',{name:'Retry photograph',exact:true}).click();await expect(page.getByAltText('Your motorcycle photograph 1')).toBeVisible();expect(uploads).toBe(2);
 await page.getByRole('button',{name:'Continue →',exact:true}).click();
 for(const [label,value] of [['First name *','Synthetic'],['Last name *','Visual test'],['Email address *','test@example.invalid'],['Phone number *','07700 900123'],['Collection postcode *','BN1 1AA']])await page.getByLabel(label,{exact:true}).fill(value);
 await page.locator('#valuation-consent_terms').check();await page.getByRole('button',{name:'Request my personal valuation',exact:false}).click();
 await expect(page.getByRole('heading',{name:'Your enquiry is safely saved'})).toBeVisible();
 await expect(page.getByText('BBUK-SYNTHETIC',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:testInfo.outputPath('synthetic-receipt-mobile.png'),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
});
test('unknown route keeps the source 404 design and genuine 404 response',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await mockFormApi(page);
 expect((await page.goto('/not-an-existing-bikebuyer-route/'))?.status()).toBe(404);
 await expect(page.getByRole('heading',{name:'Let’s get you back on the road.'})).toBeVisible();
 await captureAndCompare(page,testInfo,'not-found-390','/not-an-existing-bikebuyer-route/');
});
test('home and enquiry pass relevant WCAG accessibility checks',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await mockFormApi(page);
 for(const route of ['/','/get-a-valuation/']){
  await page.goto(route);await settle(page);
  const result=await new AxeBuilder({page}).exclude('nextjs-portal').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  const actual=result.violations.map(violation=>({id:violation.id,impact:violation.impact,nodes:violation.nodes.map(node=>node.target)}));
  await testInfo.attach(route==='/'?'home-accessibility':'enquiry-accessibility',{body:Buffer.from(JSON.stringify(actual,null,2)),contentType:'application/json'});
  expect(actual).toEqual([]);
 }
});
test('all 617 original routes remain addressable',async({request})=>{
 test.skip(process.env.BIKEBUYER_ROUTE_SWEEP!=='1','Set BIKEBUYER_ROUTE_SWEEP=1 for the full source-route HTTP sweep.');test.setTimeout(600000);
 const pending=[...snapshots];const failures:string[]=[];
 await Promise.all(Array.from({length:4},async()=>{while(pending.length){const page=pending.pop()!;const response=await request.get(page.path);if(response.status()!==200)failures.push(`${page.path}: ${response.status()}`);}}));
 expect(failures).toEqual([]);
});
