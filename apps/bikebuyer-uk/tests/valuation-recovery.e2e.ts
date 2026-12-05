import {test,expect,type Page} from '@playwright/test';
import {mockFormApi} from './helpers/form-api';

const modernKey='bbuk-valuation-autosave-v2',legacyKey='bbuk-valuation-draft-v1';
const answers={make:'Honda',model:'CB500',year:'2020',mileage:'1234',fname:'Synthetic',lname:'Recovery fixture',email:'synthetic@example.invalid',phone:'07700 900123',postcode:'BN1 1AA',consent_terms:true,consent_marketing:true};
const editable={answers,photos:[],photoToken:'',step:1,saved:null,pendingPhotoCount:0};
const frozen={answers,id:'91000000-0000-4000-8000-000000000041',token:'synthetic-old-private-receipt-token',submittedAt:'2026-12-05T11:00:00Z',noticeVersion:'bbuk-valuation-v1',photos:[],photoToken:'',expires:Date.now()+86400000,state:'delivered',reference:'BBUK-SYNTHETIC-RECOVERY'};
const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];

async function seed(page:Page,payload:unknown,legacy:unknown=null){
 await page.addInitScript(({payload,legacy,modernKey,legacyKey})=>{
  // Seed once per browser tab so a reload exercises the application's own persistence.
  if(sessionStorage.getItem('synthetic-recovery-seeded'))return;
  sessionStorage.setItem('synthetic-recovery-seeded','1');
  localStorage.setItem(modernKey,JSON.stringify({id:'91000000-0000-4000-8000-000000000042',token:'synthetic-private-draft-token',version:3,expires:Date.now()+604800000,dirty:false,payload}));
  if(legacy)sessionStorage.setItem(legacyKey,JSON.stringify(legacy));
 },{payload,legacy,modernKey,legacyKey});
}

for(const viewport of viewports)test(`same-tab receipt replaces stale step two draft at ${viewport.width}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);await mockFormApi(page);await seed(page,editable,frozen);
 let draftReads=0,submissions=0;const errors:string[]=[],failed:string[]=[],external:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('requestfailed',request=>{
  // React cancels these optional discovery requests during strict-mode cleanup and reload.
  if(request.failure()?.errorText==='net::ERR_ABORTED'&&/\/api\/bike-buyer\/(catalogue|vrm-lookup)/.test(request.url()))return;
  failed.push(`${request.failure()?.errorText}: ${request.url()}`);
 });
 page.on('request',request=>{if(!['localhost','127.0.0.1'].includes(new URL(request.url()).hostname))external.push(request.url());});
 await page.route('**/api/bike-buyer/drafts/*',route=>{if(route.request().method()==='GET')draftReads++;return route.fulfill({json:{version:4,payload:editable,expires_at:new Date(Date.now()+604800000).toISOString()}});});
 await page.route('**/api/bike-buyer/enquiries',route=>{submissions++;return route.fulfill({status:503,json:{error:'unexpected synthetic submission'}});});
 await page.goto('/get-a-valuation/');
 await expect(page.getByRole('heading',{name:'Your enquiry has been delivered',exact:true})).toBeVisible();
 await expect(page.getByText(frozen.reference,{exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Continue →',exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:testInfo.outputPath(`recovered-receipt-${viewport.width}.png`),fullPage:true,animations:'disabled',style:'nextjs-portal{display:none!important}'});
 await page.reload();await expect(page.getByRole('heading',{name:'Your enquiry has been delivered',exact:true})).toBeVisible();
 expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).payload.saved,modernKey)).toEqual(frozen);
 expect(draftReads).toBe(0);expect(submissions).toBe(0);expect(errors).toEqual([]);expect(failed).toEqual([]);expect(external).toEqual([]);
});

test('a frozen local receipt beats stale online answers and another receipt; status refresh retains its submission',async({page})=>{
 await mockFormApi(page);const saved={...frozen,state:'pending'};await seed(page,{...editable,step:3,saved},{...frozen,id:'91000000-0000-4000-8000-000000000099',reference:'BBUK-OTHER'});
 let draftReads=0,submissions=0;const receiptTokens:string[]=[];
 await page.route('**/api/bike-buyer/drafts/*',route=>{if(route.request().method()==='GET')draftReads++;return route.fulfill({json:{version:4,payload:editable,expires_at:new Date(Date.now()+604800000).toISOString()}});});
 await page.route('**/api/bike-buyer/enquiries',route=>{submissions++;return route.fulfill({status:503,json:{error:'unexpected synthetic submission'}});});
 await page.route('**/api/bike-buyer/enquiries/*',route=>{receiptTokens.push(route.request().headers()['x-submission-token']);return route.fulfill({json:{state:'delivered',reference:frozen.reference}});});
 await page.goto('/get-a-valuation/');await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Check delivery status',exact:true}).click();await expect(page.getByRole('heading',{name:'Your enquiry has been delivered',exact:true})).toBeVisible();
 expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).payload.saved,modernKey)).toEqual({...saved,state:'delivered'});
 expect(receiptTokens).toEqual([saved.token]);expect(draftReads).toBe(0);expect(submissions).toBe(0);
});

test('editable online marketing consent resets; explicit opt-in is frozen unchanged across uncertain retry',async({page})=>{
 await mockFormApi(page);const payload={...editable,step:3};await seed(page,payload);let draftReads=0,accepted=false;
 const submissions:{body:unknown;token:string}[]=[];
 await page.route('**/api/bike-buyer/drafts/*',route=>{
  if(route.request().method()==='GET'){draftReads++;return route.fulfill({json:{version:4,payload,expires_at:new Date(Date.now()+604800000).toISOString()}});}
  const body=route.request().postDataJSON();return route.fulfill({json:{version:body.version+1,expires_at:new Date(Date.now()+604800000).toISOString()}});
 });
 await page.route('**/api/bike-buyer/enquiries',route=>{submissions.push({body:route.request().postDataJSON(),token:route.request().headers()['x-submission-token']});return accepted?route.fulfill({status:202,json:{state:'pending',reference:'BBUK-SYNTHETIC-OPTIN'}}):route.abort('connectionfailed');});
 await page.goto('/get-a-valuation/');const marketing=page.getByRole('checkbox',{name:'I would also like marketing updates from Bike Buyer UK. (Optional)',exact:true});
 await expect(marketing).not.toBeChecked();expect(draftReads).toBeGreaterThanOrEqual(1);const initialDraftReads=draftReads;await marketing.check();await expect(marketing).toBeChecked();
 await page.getByRole('button',{name:'Request my personal valuation',exact:false}).click();await expect(page.getByRole('heading',{name:'Trouble confirming your enquiry',exact:true})).toBeVisible();
 const first=submissions[0].body as {answers:typeof answers};expect(first.answers.consent_marketing).toBe(true);
 await page.reload();await expect(page.getByRole('heading',{name:'Trouble confirming your enquiry',exact:true})).toBeVisible();await expect(marketing).toBeChecked();
 accepted=true;await page.getByRole('button',{name:'Retry the same enquiry',exact:false}).click();await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toBeVisible();
 expect(submissions).toHaveLength(2);expect(submissions[1]).toEqual(submissions[0]);expect(draftReads).toBe(initialDraftReads);
});

test('confirming Clear removes the receipt and reload starts an empty enquiry',async({page})=>{
 await mockFormApi(page);await seed(page,editable,frozen);let submissions=0;
 await page.route('**/api/bike-buyer/enquiries',route=>{submissions++;return route.fulfill({status:503,json:{error:'unexpected synthetic submission'}});});
 await page.goto('/get-a-valuation/');await expect(page.getByRole('heading',{name:'Your enquiry has been delivered',exact:true})).toBeVisible();
 page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Clear this tab’s answers (does not cancel your enquiry)',exact:true}).click();
 await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('');expect(await page.evaluate(key=>sessionStorage.getItem(key),legacyKey)).toBeNull();
 await page.reload();await expect(page.getByRole('heading',{name:'Your motorcycle',exact:true})).toBeVisible();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('');expect(submissions).toBe(0);
});

test('an id-only legacy record retains editable answers without inventing a recoverable receipt',async({page})=>{
 await mockFormApi(page);
 await page.addInitScript(({answers,legacyKey})=>sessionStorage.setItem(legacyKey,JSON.stringify({answers,id:'synthetic-unretryable-legacy-id',state:'delivered',expires:Date.now()+86400000})),{answers,legacyKey});
 await page.goto('/get-a-valuation/');await expect(page.getByRole('heading',{name:'Your motorcycle',exact:true})).toBeVisible();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Honda');
 await expect(page.getByRole('heading',{name:'Your enquiry has been delivered',exact:true})).toHaveCount(0);
 const recovered=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).payload,modernKey);expect(recovered.saved).toBeNull();expect(recovered.answers.consent_marketing).toBe(false);
});
