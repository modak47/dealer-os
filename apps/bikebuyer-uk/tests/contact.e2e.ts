import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {motorcycleCatalogue} from '../src/content/motorcycle-catalogue';
const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const routes=['/','/get-a-valuation/','/bike/','/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/','/privacy-policy/','/about-us/contact-us/','/contact-audit-missing-page/'];

test.beforeEach(async({page})=>{
 await page.route('**/api/bike-buyer/**',route=>{
  const request=route.request(),url=new URL(request.url());
  if(url.pathname.includes('/drafts/')){if(request.method()==='GET')return route.fulfill({status:404,json:{error:'not_found'}});if(request.method()==='PUT'){const body=request.postDataJSON();return route.fulfill({json:{version:body.version+1,payload:body.payload,expires_at:new Date(Date.now()+604800000).toISOString()}});}return route.fulfill({json:{removed:true}});}
  if(url.pathname.includes('/catalogue'))return route.fulfill({json:motorcycleCatalogue(url.searchParams.get('make'))});
  if(url.pathname.includes('/photos'))return route.fulfill({json:{available:true,max_files:10,retention_days:30}});
  if(url.pathname.includes('/vrm-lookup'))return route.fulfill({json:{available:false,manual_entry_available:true}});
  return route.fulfill({status:503,json:{available:false,makes:[],models:[]}});
 });
});

for(const viewport of viewports)test(`floating contacts across page types at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);const errors:string[]=[],network:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('requestfailed',request=>{if(!request.url().includes('/api/'))network.push(request.url());});
 for(let index=0;index<routes.length;index++){
  const response=await page.goto(routes[index]);expect(response?.status()).toBe(index===6?404:200);
  await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);
  const contact=page.locator('nav[aria-label="Quick contact"]');await expect(contact).toHaveCount(1);
  const whatsapp=contact.getByRole('link',{name:'Chat with Bike Buyer UK on WhatsApp',includeHidden:true}),phone=contact.getByRole('link',{name:'Call Bike Buyer UK on 07984 763470',includeHidden:true});
  await expect(whatsapp).toHaveAttribute('href','https://wa.me/447984763470');await expect(whatsapp).toHaveAttribute('target','_blank');await expect(whatsapp).toHaveAttribute('rel',/noopener/);await expect(phone).toHaveAttribute('href','tel:+447984763470');
  if(await contact.isVisible()){
   const boxes=await contact.getByRole('link').evaluateAll(links=>links.map(link=>{const r=link.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};}));
   expect(boxes.every(b=>b.width>=44&&b.height>=44&&b.x>=0&&b.y>=0&&b.right<=viewport.width&&b.bottom<=viewport.height)).toBe(true);
   expect(await contact.evaluate(nav=>{const a=nav.getBoundingClientRect();return [...document.querySelectorAll('form,section[aria-busy]')].every(form=>{const b=form.getBoundingClientRect();return !(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top);});})).toBe(true);
   await phone.focus();await expect(phone).toBeFocused();await expect(phone.locator('span')).toBeVisible();await page.locator('h1').click();
  }else expect(index).toBe(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:testInfo.outputPath(`contact-${index}-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  await expect(contact).toBeVisible();
  expect(await contact.evaluate(nav=>{const a=nav.getBoundingClientRect();return [...document.querySelectorAll('footer a')].every(link=>{const b=link.getBoundingClientRect();return !(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top);});})).toBe(true);
  await page.screenshot({path:testInfo.outputPath(`footer-${index}-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 }
 expect(errors).toEqual([]);expect(network).toEqual([]);
});

test('mobile contact controls clear valuation action, focused fields, navigation and dialogs',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 const contact=page.getByRole('navigation',{name:'Quick contact'});
 await expect(contact).toBeVisible();await page.getByLabel('Your registration number',{exact:true}).first().focus();await expect(contact).toBeHidden();
 await page.locator('h1').click();await expect(contact).toBeVisible();
 await page.locator('#customer-reviews').scrollIntoViewIfNeeded();const valuation=page.locator('.bbuk-mobile-cta');await expect(valuation).toBeVisible();await expect(contact).toHaveAttribute('data-above-valuation','true');
 const a=await contact.boundingBox(),b=await valuation.boundingBox();expect(a&&b&&a.y+a.height<=b.y-8).toBeTruthy();
 await page.screenshot({path:testInfo.outputPath('mobile-contact-above-valuation.png'),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await page.evaluate(()=>scrollTo(0,0));await page.getByRole('button',{name:'Open navigation'}).count().then(async count=>{if(count)await page.getByRole('button',{name:'Open navigation'}).click();else await page.locator('header summary').click();});
 await expect(contact).toBeHidden();await page.locator('header summary').press('Escape');await expect(contact).toBeVisible();
 await page.goto('/get-a-valuation/');await page.getByLabel('Make *',{exact:true}).focus();await expect(contact).toBeHidden();await page.locator('h1').click();
 // The form itself occupies the shortcut rail at this size. Controls return
 // once scrolling has moved the form clear, rather than covering its fields.
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect(contact).toBeVisible();
 // Read-only browser fixture checks modal suppression without activating any
 // external dialler, WhatsApp chat or native file dialog.
 await page.evaluate(()=>{const dialog=document.createElement('dialog');dialog.textContent='Synthetic audit dialog';document.body.append(dialog);dialog.showModal();});await expect(contact).toBeHidden();
 await page.evaluate(()=>document.querySelector('dialog')?.remove());await expect(contact).toBeVisible();
 const axe=await new AxeBuilder({page}).include('nav[aria-label="Quick contact"]').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(axe.violations).toEqual([]);
});
