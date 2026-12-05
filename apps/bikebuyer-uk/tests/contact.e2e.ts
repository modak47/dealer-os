import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {motorcycleCatalogue} from '../src/content/motorcycle-catalogue';
const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const routes=['/','/get-a-valuation/','/bike/','/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/','/privacy-policy/','/about-us/contact-us/','/contact-audit-missing-page/','/about-us/company-information/'];

for(const viewport of viewports)test(`ordinary scrolling never suppresses contact buttons at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);const errors:string[]=[],failed:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('requestfailed',request=>{if(!request.failure()?.errorText?.includes('ERR_ABORTED'))failed.push(request.url());});
 await page.goto('/');await page.evaluate(()=>document.fonts.ready);
 const rail=page.getByRole('navigation',{name:'Quick contact'});await expect(rail).toBeVisible();
 await page.evaluate(()=>{const nav=document.querySelector<HTMLElement>('nav[aria-label="Quick contact"]')!;const log:boolean[]=[];(window as unknown as {contactHiddenTransitions:boolean[]}).contactHiddenTransitions=log;new MutationObserver(()=>log.push(nav.hidden)).observe(nav,{attributes:true,attributeFilter:['hidden']});});
 const maximum=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight),positions:number[]=[];
 for(let y=0;y<maximum;y+=Math.round(viewport.height*.55))positions.push(y);positions.push(maximum);positions.push(...positions.slice(0,-1).reverse());
 for(const y of positions){
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(25);await expect(rail).toBeVisible();
  expect(await rail.getByRole('link').evaluateAll(links=>links.every(link=>{const r=link.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!hit&&link.contains(hit);}))).toBe(true);
 }
 // Mouse focus on a carousel button must not reintroduce scroll suppression.
 const reviewControl=page.locator('#customer-reviews button').first();await reviewControl.evaluate(e=>scrollTo({top:scrollY+e.getBoundingClientRect().top-innerHeight/2,behavior:'instant'}));await reviewControl.click();
 const reviews=await page.locator('#customer-reviews').evaluate(e=>({top:scrollY+e.getBoundingClientRect().top,height:e.getBoundingClientRect().height}));
 for(let offset=-100;offset<=reviews.height;offset+=90){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),reviews.top+offset);await page.waitForTimeout(25);await expect(rail).toBeVisible();}
 expect(await page.evaluate(()=>(window as unknown as {contactHiddenTransitions:boolean[]}).contactHiddenTransitions.filter(Boolean))).toEqual([]);
 await page.locator('#customer-reviews').evaluate(e=>scrollTo({top:scrollY+e.getBoundingClientRect().top-110,behavior:'instant'}));await expect(rail).toBeVisible();
 await page.screenshot({path:testInfo.outputPath(`contacts-through-reviews-${viewport.width}.png`),caret:'initial',animations:'disabled',style:'nextjs-portal{display:none!important}'});
 expect(errors).toEqual([]);expect(failed).toEqual([]);
});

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
  await expect(contact).toBeVisible();
  {
   const boxes=await contact.getByRole('link').evaluateAll(links=>links.map(link=>{const r=link.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};}));
   expect(boxes.every(b=>b.width>=44&&b.height>=44&&b.x>=0&&b.y>=0&&b.right<=viewport.width&&b.bottom<=viewport.height)).toBe(true);
   expect(await contact.getByRole('link').evaluateAll(links=>links.every(link=>{const r=link.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!hit&&link.contains(hit);}))).toBe(true);
   await phone.focus();await expect(phone).toBeFocused();await expect(phone.locator('span')).toBeVisible();await page.locator('h1').click();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:testInfo.outputPath(`contact-${index}-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  await expect(contact).toBeVisible();
  const footerContacts=page.locator('footer address a');
  await expect(footerContacts).toHaveCount(3);
  expect(await footerContacts.evaluateAll(links=>links.map(link=>link.getAttribute('href')))).toEqual(['tel:+447984763470','https://wa.me/447984763470','mailto:info@bikebuyeruk.co.uk']);
  for(const link of await footerContacts.all()){
   await link.scrollIntoViewIfNeeded();
   expect(await link.evaluate(element=>{const box=element.getBoundingClientRect();return box.height>=44&&getComputedStyle(element).textDecorationLine.includes('underline');})).toBe(true);
   await link.focus();await expect(link).toBeFocused();
   // Exercise the actual hit target without opening a dialler, mailbox or chat.
   await link.evaluate(element=>element.addEventListener('click',event=>{event.preventDefault();element.setAttribute('data-activation-checked','true');},{once:true}));
   await link.click();await expect(link).toHaveAttribute('data-activation-checked','true');
  }
  await expect(footerContacts.nth(1)).toHaveAttribute('target','_blank');
  await expect(footerContacts.nth(1)).toHaveAttribute('rel',/noopener/);
  await expect(page.locator('footer').getByRole('link',{name:'Company information',exact:true})).toHaveAttribute('href','/about-us/company-information/');
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  expect(await contact.evaluate(nav=>{const a=nav.getBoundingClientRect();return [...document.querySelectorAll('footer a')].every(link=>{const b=link.getBoundingClientRect();return !(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top);});})).toBe(true);
  await page.screenshot({path:testInfo.outputPath(`footer-${index}-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 }
 expect(errors).toEqual([]);expect(network).toEqual([]);
});

for(const viewport of viewports)test(`floating contacts clear purchase article links at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);await page.goto('/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/');
 const link=page.locator('main article').getByRole('link',{name:'How do you pay for AJS motorcycles?',exact:true});
 await expect(link).toBeVisible();await page.evaluate(()=>document.fonts.ready);
 // Put a real long link in the screen area occupied by the phone shortcut.
 await link.evaluate(element=>{const r=element.getBoundingClientRect();window.scrollBy({top:r.top-(innerHeight-65),behavior:'instant'});});
 const contact=page.getByRole('navigation',{name:'Quick contact',includeHidden:true});
 await expect(contact).toBeVisible();
 // Keyboard use clears an actually overlapping target without hiding the
 // shortcuts just because the surrounding article is passing underneath.
 await page.keyboard.press('Tab');await link.focus();
 await link.evaluate(element=>{const r=element.getBoundingClientRect();window.scrollBy({top:r.top-(innerHeight-65),behavior:'instant'});});
 const hit=await link.evaluate(element=>{const r=element.getClientRects()[0];return element.contains(document.elementFromPoint(Math.min(r.right-2,innerWidth-28),r.top+Math.min(r.height/2,12)));});expect(hit).toBe(true);
 await page.screenshot({path:testInfo.outputPath(`purchase-link-clearance-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect(contact).toBeVisible();
});

for(const viewport of viewports)test(`floating contacts clear footer navigation throughout scrolling at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);await page.goto('/');await page.evaluate(()=>document.fonts.ready);
 const link=page.locator('footer').getByRole('link',{name:'Company information',exact:true});
 await link.evaluate(element=>scrollBy({top:element.getBoundingClientRect().top-(innerHeight-125),behavior:'instant'}));
 const rail=page.getByRole('navigation',{name:'Quick contact',includeHidden:true});
 await expect(rail).toBeVisible();
 await page.keyboard.press('Tab');await link.focus();
 await link.evaluate(element=>scrollBy({top:element.getBoundingClientRect().top-(innerHeight-125),behavior:'instant'}));
 expect(await link.evaluate(element=>{const r=element.getClientRects()[0];return element.contains(document.elementFromPoint(r.right-2,r.top+r.height/2));})).toBe(true);
 await page.screenshot({path:testInfo.outputPath(`footer-navigation-clearance-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await link.click();await expect(page).toHaveURL(/\/about-us\/company-information\/$/);await expect(page.locator('h1')).toHaveText('Company Information');
 await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));await expect(rail).toBeVisible();
});

for(const viewport of viewports)test(`current company and privacy information at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 for(const [name,path] of [['company','/about-us/company-information/'],['privacy','/privacy-policy/']]){
  await page.goto(path);const article=page.locator('article[aria-label="Motorcycle buying information"]');await expect(article).toBeVisible();
  const copy=await article.innerText();expect(copy).toContain('15370058');expect(copy).toContain('England and Wales');expect(copy).toContain('72 Brentwood Road, Brighton, England, BN1 7ES');
  expect(copy).not.toMatch(/679612|authorised and regulated|policy generator|signing in to your account|reviewed before activation|December 21, 2024/i);
  if(name==='privacy'){
   for(const phrase of ['taking steps at your request','legitimate interests','Marketing updates are optional','seven days','24 hours','30 days','right to object to direct marketing','Information Commissioner'])expect(copy).toContain(phrase);
   await expect(article.getByRole('link',{name:'Information Commissioner’s Office (ICO)'})).toHaveAttribute('href','https://ico.org.uk/make-a-complaint/');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const a11y=await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(a11y.violations).toEqual([]);
  await page.screenshot({path:testInfo.outputPath(`legal-${name}-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 }
 expect(errors).toEqual([]);
});

test('mobile contact buttons return after scrolling away from a focused field',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 const contact=page.getByRole('navigation',{name:'Quick contact',includeHidden:true});
 const field=page.getByLabel('Your registration number',{exact:true}).first();
 await field.focus();await expect(contact).toBeHidden();
 await page.locator('#customer-reviews').evaluate(element=>scrollTo({top:scrollY+element.getBoundingClientRect().top-110,behavior:'instant'}));
 await expect(field).toBeFocused();await expect(contact).toBeVisible();
 await page.screenshot({path:testInfo.outputPath('mobile-contacts-after-focused-field.png'),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await expect(contact).toBeHidden();
 await page.locator('h1').click();await expect(contact).toBeVisible();
});

test('mobile contact controls clear valuation action, focused fields, navigation and dialogs',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 // Passive content never hides the rail; editing and overlays still do.
 const contact=page.getByRole('navigation',{name:'Quick contact',includeHidden:true});
 await expect(contact).toBeVisible();await page.getByLabel('Your registration number',{exact:true}).first().focus();await expect(contact).toBeHidden();
 await page.locator('h1').click();await expect(contact).toBeVisible();
 await page.locator('#customer-reviews').scrollIntoViewIfNeeded();const valuation=page.locator('.bbuk-mobile-cta');await expect(valuation).toBeVisible();await expect(contact).toHaveAttribute('data-above-valuation','true');
 await expect(contact).toBeVisible();
 const a=await contact.boundingBox(),b=await valuation.boundingBox();expect(a&&b&&a.y+a.height<=b.y-8).toBeTruthy();
 await page.screenshot({path:testInfo.outputPath('mobile-contact-above-valuation.png'),animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await page.evaluate(()=>scrollTo(0,0));await page.getByRole('button',{name:'Open navigation'}).count().then(async count=>{if(count)await page.getByRole('button',{name:'Open navigation'}).click();else await page.locator('header summary').click();});
 await expect(contact).toBeHidden();await page.locator('header summary').press('Escape');await expect(contact).toBeVisible();
 await page.goto('/get-a-valuation/');await page.getByLabel('Make *',{exact:true}).focus();await expect(contact).toBeHidden();await page.locator('h1').click();
 await expect(contact).toBeVisible();
 // Read-only browser fixture checks modal suppression without activating any
 // external dialler, WhatsApp chat or native file dialog.
 await page.evaluate(()=>{const dialog=document.createElement('dialog');dialog.textContent='Synthetic audit dialog';document.body.append(dialog);dialog.showModal();});await expect(contact).toBeHidden();
 await page.evaluate(()=>document.querySelector('dialog')?.remove());await expect(contact).toBeVisible();
 const axe=await new AxeBuilder({page}).include('nav[aria-label="Quick contact"]').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(axe.violations).toEqual([]);
});
