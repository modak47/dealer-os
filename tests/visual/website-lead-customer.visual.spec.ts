import {expect,test,type Locator,type Page} from '@playwright/test';
import {mockLeadWorkspace} from './website-leads-fixtures';

const sizes=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const message='Seller supplied: heated grips and luggage.\nPlease contact me after 5pm.\n<script>window.customerInjected=true</script><img src="/synthetic-injected-image" onerror="window.customerInjected=true">\n'+ 'LongSyntheticReference'.repeat(12);
const finance='Approximate settlement: £1,200.\nPlease discuss collection timing.';
const privateNotes='STAFF-ONLY-SYNTHETIC-NOTE';
const valuationNotes='STAFF-ONLY-SYNTHETIC-VALUATION';

function row(panel:Locator,label:string){return panel.locator('dt').filter({hasText:new RegExp(`^${label}$`)}).locator('..').locator('dd');}

async function fixture(page:Page,patch:Record<string,unknown>={}){
 const {leads}=await mockLeadWorkspace(page);
 const lead={...leads[0],reg:'AB12CDE',make:'Honda',model:'CB500',website:'bikebuyeruk',date:'2026-12-05T12:00:00Z',created_at:'2026-12-05T12:00:00Z',fname:'Synthetic',lname:'Acceptance',phone:'07700 900123',email:'test@example.invalid',postcode:'BN1 1AA',owner:'Yes',price:'3500',spare_keys:'1',finance_information:finance,customer_message:message,consent_terms:true,consent_marketing:false,internal_notes:privateNotes,valuation_notes:valuationNotes,retail_estimate:9000,suggested_offer:7000,images:[],resolved_images:['/bike-placeholder.svg?photo=1','/bike-placeholder.svg?photo=2'],latitude:50.8,longitude:-1.08,...patch};
 const writes:string[]=[];
 page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/api/')&&!['GET','HEAD','OPTIONS'].includes(request.method()))writes.push(`${request.method()} ${new URL(request.url()).pathname}`);});
 await page.route('**/api/website-leads/1408',route=>route.request().method()==='GET'?route.fulfill({json:{lead}}):route.fulfill({status:503,json:{error:'Synthetic read-only fixture'}}));
 return {lead,writes};
}

for(const viewport of sizes)test(`Customer-supplied information remains readable at ${viewport.width} @visual`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);const {writes}=await fixture(page);
 const errors:string[]=[],failed:string[]=[],external:string[]=[],consoleErrors:string[]=[],localDiagnostics:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('requestfailed',request=>{if(request.failure()?.errorText!=='net::ERR_ABORTED'&&!new URL(request.url()).pathname.startsWith('/__nextjs_'))failed.push(request.url());});
 page.on('console',entry=>{
  if(entry.type()!=='error'||entry.location().url.includes('/__nextjs_'))return;
  const text=entry.text();
  // This fixture server intentionally has no production Supabase configuration.
  if(text.includes('Unable to load dealer settings')&&text.includes('NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required'))localDiagnostics.push('Local dealer settings unavailable: Supabase is not configured.');
  else consoleErrors.push(text);
 });
 page.on('request',request=>{if(!['127.0.0.1','localhost'].includes(new URL(request.url()).hostname))external.push(request.url());});
 await page.goto('/website-leads/1408');
 await expect(page.getByRole('heading',{level:1})).toContainText('AB12CDE');
 await expect(page.locator('.website-thumbs img')).toHaveCount(2);
 expect(await page.locator('.website-main-image img').evaluate((image:HTMLImageElement)=>image.complete&&image.naturalWidth>0)).toBe(true);
 await page.locator('.website-thumbs button').nth(1).click();await expect(page.locator('.website-main-image img')).toHaveAttribute('src','/bike-placeholder.svg?photo=2');
 await page.locator('.website-thumbs button').first().click();
 await page.getByRole('button',{name:'Customer',exact:true}).click();const supplied=page.getByRole('region',{name:'Customer-supplied information',exact:true});
 await expect(supplied).toBeVisible();await expect(row(supplied,'Registered keeper')).toHaveText('Yes');await expect(row(supplied,'Seller asking price')).toHaveText('£3,500');await expect(row(supplied,'Spare keys')).toHaveText('1');
 expect(await row(supplied,'Customer message').textContent()).toBe(message);expect(await row(supplied,'Finance details').textContent()).toBe(finance);
 await expect(row(supplied,'Customer message')).toHaveCSS('white-space','pre-wrap');await expect(row(supplied,'Terms accepted')).toHaveText('Yes');await expect(row(supplied,'Marketing consent')).toHaveText('No');
 await expect(supplied.locator('script,img,a')).toHaveCount(0);expect(await page.evaluate(()=>Object.prototype.hasOwnProperty.call(window,'customerInjected'))).toBe(false);
 await expect(page.getByRole('link',{name:'Call Customer',exact:true})).toHaveAttribute('href','tel:07700 900123');await expect(page.getByRole('link',{name:'Email Customer',exact:true})).toHaveAttribute('href','mailto:test@example.invalid');
 for(const label of ['Copy Phone Number','Copy Email','Copy Postcode'])await expect(page.getByRole('button',{name:label,exact:true})).toBeEnabled();
 await expect(page.locator('.lead-tab-card')).not.toContainText(privateNotes);await expect(page.locator('.lead-tab-card')).not.toContainText(valuationNotes);
 await page.getByRole('button',{name:'Valuation',exact:true}).focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('textbox',{name:'Internal notes',exact:true})).toHaveValue(privateNotes);await expect(page.getByRole('textbox',{name:'Valuation notes',exact:true})).toHaveValue(valuationNotes);await expect(page.getByRole('textbox',{name:'Suggested offer',exact:true})).toHaveValue('7000');await expect(supplied).toHaveCount(0);
 await page.getByRole('button',{name:'Customer',exact:true}).focus();await page.keyboard.press('Enter');await expect(supplied).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 expect(await supplied.locator('dd').evaluateAll(nodes=>nodes.every(node=>node.scrollWidth<=node.clientWidth+1))).toBe(true);
 await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
 const violations=await page.evaluate(async()=>{
  const axe=(window as unknown as {axe:{run:(scope:string,options:unknown)=>Promise<{violations:unknown[]}>}}).axe;
  return (await axe.run('.lead-tab-card',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations;
 });
 expect(violations).toEqual([]);expect(writes).toEqual([]);expect(errors).toEqual([]);expect(failed).toEqual([]);expect(consoleErrors).toEqual([]);expect(external).toEqual([]);
 await testInfo.attach('browser-checks',{body:JSON.stringify({viewport,violations,writes,errors,failed,consoleErrors,external,localDiagnostics},null,2),contentType:'application/json'});
 await page.screenshot({path:testInfo.outputPath(`customer-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
});

for(const viewport of sizes)test(`missing customer answers and zero price keep their meaning at ${viewport.width} @visual`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);
 const {lead,writes}=await fixture(page,{owner:null,price:null,spare_keys:null,finance_information:null,customer_message:null,consent_terms:null,consent_marketing:undefined});
 await page.goto('/website-leads/1408');await page.getByRole('button',{name:'Customer',exact:true}).click();const supplied=page.getByRole('region',{name:'Customer-supplied information',exact:true});
 for(const label of ['Registered keeper','Spare keys','Finance details','Customer message'])await expect(row(supplied,label)).toHaveText('Not recorded');
 await expect(row(supplied,'Seller asking price')).toHaveText('Not supplied');for(const label of ['Terms accepted','Marketing consent'])await expect(row(supplied,label)).toHaveText('Unknown');
 await page.screenshot({path:testInfo.outputPath(`customer-empty-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 Object.assign(lead,{price:'0',spare_keys:'0',owner:'No — selling on their behalf',consent_terms:false,consent_marketing:true});
 await page.reload();await page.getByRole('button',{name:'Customer',exact:true}).click();await expect(row(supplied,'Seller asking price')).toHaveText('£0');await expect(row(supplied,'Spare keys')).toHaveText('0');await expect(row(supplied,'Registered keeper')).toHaveText('No — selling on their behalf');await expect(row(supplied,'Terms accepted')).toHaveText('No');await expect(row(supplied,'Marketing consent')).toHaveText('Yes');
 expect(writes).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
