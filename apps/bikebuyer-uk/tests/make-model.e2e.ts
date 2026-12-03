import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {motorcycleCatalogue} from '../src/content/motorcycle-catalogue';
import {mockFormApi,chooseBike} from './helpers/form-api';

const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const screenshotStyle='nextjs-portal{display:none!important}';
const modelValues=(page:Page)=>page.getByLabel('Model *',{exact:true}).locator('option').evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value).filter(Boolean));
async function seedDraft(page:Page,answers:Record<string,string|boolean>,step=0){
 await page.addInitScript(({answers,step})=>localStorage.setItem('bbuk-valuation-autosave-v2',JSON.stringify({id:'91000000-0000-4000-8000-000000000070',token:'synthetic-draft-token-'.repeat(3),version:0,expires:Date.now()+604800000,dirty:false,payload:{answers,photos:[],photoToken:'',step,saved:null,pendingPhotoCount:0}})),{answers,step});
}

for(const viewport of viewports)test(`real catalogue dependent dropdowns in both forms at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);await mockFormApi(page);
 // Exercise the actual local API and imported TSV registry for the normal UI.
 await page.route('**/api/bike-buyer/catalogue**',route=>route.continue());
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/');await page.getByRole('button',{name:'Select your make & model',exact:false}).first().click();
 const manual=page.getByRole('form',{name:'Manual motorcycle valuation'}).first(),make=manual.getByLabel('Make',{exact:true}),model=manual.getByLabel('Model',{exact:true});
 await expect(model).toBeDisabled();await make.selectOption('Yamaha');await model.selectOption('XT1200 Super Tenere');
 expect(await model.locator('option').evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value).filter(Boolean))).toEqual(motorcycleCatalogue('Yamaha').models);
 await expect(manual.locator('input[name="make"],input[name="model"],datalist')).toHaveCount(0);
 await expect(make.locator('option')).toHaveCount(motorcycleCatalogue().makes.length+1);
 await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:testInfo.outputPath(`homepage-manual-${viewport.width}.png`),animations:'disabled',caret:'initial',style:screenshotStyle});
 await manual.screenshot({path:testInfo.outputPath(`homepage-manual-fields-${viewport.width}.png`),animations:'disabled',caret:'initial',style:screenshotStyle});
 await make.selectOption('Zero');await expect(model).toHaveValue('');await model.selectOption('S');
 expect(await model.locator('option').evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value).filter(Boolean))).toEqual(motorcycleCatalogue('Zero').models);
 await manual.getByLabel('Year',{exact:true}).fill('2020');await manual.getByLabel('Mileage',{exact:true}).fill('0');await manual.getByRole('button',{name:'Request a personal valuation',exact:false}).click();
 await expect(page).toHaveURL(/\/get-a-valuation\/$/);await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Zero');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('S');await expect(page.getByLabel('Mileage (miles) *',{exact:true})).toHaveValue('0');
 await page.getByLabel('Make *',{exact:true}).selectOption('Yamaha');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('');await page.getByLabel('Model *',{exact:true}).selectOption('XT1200 Super Tenere');expect(await modelValues(page)).toEqual(motorcycleCatalogue('Yamaha').models);
 await page.getByLabel('Model *',{exact:true}).focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');expect(motorcycleCatalogue('Yamaha').models).toContain(await page.getByLabel('Model *',{exact:true}).inputValue());
 await page.getByLabel('Model *',{exact:true}).selectOption('XT1200 Super Tenere');await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.getByRole('heading',{name:'Condition & history',exact:true})).toBeVisible();await page.getByRole('button',{name:'Back',exact:false}).click();await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('XT1200 Super Tenere');
 await page.getByText('Saved securely',{exact:true}).waitFor();await page.reload();await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('XT1200 Super Tenere');
 await page.evaluate(()=>{scrollTo(0,0);return document.fonts.ready;});await page.screenshot({path:testInfo.outputPath(`journey-dropdowns-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const axe=await new AxeBuilder({page}).exclude('nextjs-portal').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(axe.violations).toEqual([]);expect(errors).toEqual([]);
});

test('late model responses cannot mix Honda models into Yamaha and old model clears immediately',async({page})=>{
 await mockFormApi(page);
 await page.route('**/api/bike-buyer/catalogue**',async route=>{const make=new URL(route.request().url()).searchParams.get('make');if(make==='Honda')await new Promise(resolve=>setTimeout(resolve,900));await route.fulfill({json:motorcycleCatalogue(make)}).catch(()=>undefined);});
 await page.goto('/get-a-valuation/');await page.getByLabel('Make *',{exact:true}).selectOption('Honda');await page.getByLabel('Make *',{exact:true}).selectOption('Yamaha');await page.getByLabel('Model *',{exact:true}).selectOption('MT-07');await page.waitForTimeout(1100);expect(await modelValues(page)).toEqual(motorcycleCatalogue('Yamaha').models);
 await page.getByLabel('Make *',{exact:true}).selectOption('Zero');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('');expect(await modelValues(page)).not.toContain('MT-07');
});

test('Royal Alloy and Royal Enfield remain separate makes with separate model dropdowns',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await mockFormApi(page);await page.route('**/api/bike-buyer/catalogue**',route=>route.continue());await page.goto('/get-a-valuation/');
 await chooseBike(page,'Royal Alloy','GP 125');expect(await modelValues(page)).toEqual(motorcycleCatalogue('Royal Alloy').models);expect(await modelValues(page)).not.toContain('Interceptor 650');await page.screenshot({path:testInfo.outputPath('royal-alloy-390.png'),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
 await page.getByLabel('Make *',{exact:true}).selectOption('Royal Enfield');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('');await page.getByLabel('Model *',{exact:true}).selectOption('Interceptor 650');expect(await modelValues(page)).toEqual(motorcycleCatalogue('Royal Enfield').models);expect(await modelValues(page)).not.toContain('GP 125');await page.screenshot({path:testInfo.outputPath('royal-enfield-390.png'),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
});

test('footer manual selector keeps its long model readable in the final CTA on desktop and mobile',async({page},testInfo)=>{
 await mockFormApi(page);await page.route('**/api/bike-buyer/catalogue**',route=>route.continue());
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Select your make & model',exact:false}).last().click();const manual=page.getByRole('form',{name:'Manual motorcycle valuation'});
  await manual.getByLabel('Make',{exact:true}).selectOption('Yamaha');await manual.getByLabel('Model',{exact:true}).selectOption('XT1200 Super Tenere');await expect(manual.getByText('Selected model: XT1200 Super Tenere',{exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await manual.screenshot({path:testInfo.outputPath(`footer-manual-${viewport.width}.png`),animations:'disabled',caret:'initial',style:screenshotStyle});
 }
});

test('pending, unavailable, empty and retry states keep matching lists honest and provide contact help',async({page},testInfo)=>{
 await page.setViewportSize({width:390,height:844});await mockFormApi(page);let failure=true;
 await page.route('**/api/bike-buyer/catalogue**',async route=>{const make=new URL(route.request().url()).searchParams.get('make');if(failure)return route.fulfill({status:503,json:{available:false}});if(make)await new Promise(resolve=>setTimeout(resolve,700));return route.fulfill({json:motorcycleCatalogue(make)});});
 await page.goto('/get-a-valuation/');await expect(page.getByRole('heading',{name:'Help with the motorcycle list'})).toBeVisible();await expect(page.getByLabel('Make *',{exact:true})).toBeDisabled();await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.locator('#valuation-catalogue-help')).toBeFocused();
 await page.screenshot({path:testInfo.outputPath('catalogue-unavailable-390.png'),fullPage:true,animations:'disabled',caret:'initial',style:screenshotStyle});
 failure=false;await page.getByRole('button',{name:'Retry make and model list',exact:true}).click();await page.getByLabel('Make *',{exact:true}).selectOption('Yamaha');await expect(page.getByLabel('Model *',{exact:true})).toBeDisabled();await expect(page.getByLabel('Model *',{exact:true})).toContainText('Loading matching models');await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.locator('#valuation-catalogue-help')).toBeFocused();
 await page.getByLabel('Model *',{exact:true}).selectOption('MT-07');await expect(page.getByRole('heading',{name:'Help with the motorcycle list'})).toHaveCount(0);
 await page.route('**/api/bike-buyer/catalogue**',route=>route.fulfill({json:{available:true,makes:[],models:[],make:null}}));await page.reload();await expect(page.getByRole('link',{name:'Make or model not listed? Contact the team',exact:false})).toBeVisible();await expect(page.getByRole('checkbox',{name:'I have checked that these make and model details are correct.'})).toBeVisible();
});

test('restored unlisted values require explicit review and survive without becoming another make’s choices',async({page})=>{
 await mockFormApi(page);await seedDraft(page,{make:'Legacy rare make',model:'Legacy rare model',year:'2020',mileage:'0'});await page.goto('/get-a-valuation/');await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Legacy rare make');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('Legacy rare model');
 const review=page.getByRole('checkbox',{name:'I have checked that these make and model details are correct.'});await expect(review).toBeVisible();await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(review).toBeFocused();await review.check();await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.getByRole('heading',{name:'Condition & history',exact:true})).toBeVisible();await page.getByRole('button',{name:'Back',exact:false}).click();await page.getByLabel('Make *',{exact:true}).selectOption('Yamaha');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('');await page.getByLabel('Model *',{exact:true}).selectOption('MT-07');expect(await modelValues(page)).not.toContain('Legacy rare model');
});

test('verified lookup casing and unlisted model are preserved until a deliberate user choice',async({page})=>{
 await mockFormApi(page);await page.route('**/api/bike-buyer/vrm-lookup',route=>route.fulfill({json:route.request().method()==='GET'?{available:true}:{ok:true,vehicle:{reg:'AB12CDE',make:'YAMAHA',model:'Legacy verified model',year:2020}}}));
 await page.goto('/get-a-valuation/');await page.getByLabel('Registration (optional)',{exact:true}).fill('AB12CDE');await page.getByRole('button',{name:'Look up registration',exact:true}).click();await page.getByRole('button',{name:'Use these bike details',exact:true}).click();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('Yamaha');await expect(page.getByLabel('Model *',{exact:true})).toHaveValue('Legacy verified model');await expect(page.getByRole('checkbox',{name:'I have checked that these make and model details are correct.'})).toBeVisible();
 await page.getByText('Saved securely',{exact:true}).waitFor();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bbuk-valuation-autosave-v2')!).payload.answers.make)).toBe('YAMAHA');await page.getByLabel('Model *',{exact:true}).selectOption('MT-07');await page.getByText('Saved securely',{exact:true}).waitFor();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bbuk-valuation-autosave-v2')!).payload.answers.make)).toBe('Yamaha');await expect(page.getByRole('checkbox',{name:'I have checked that these make and model details are correct.'})).toHaveCount(0);
});

test('starting again resets review before the same unlisted lookup details are reused',async({page})=>{
 test.setTimeout(20000);
 await mockFormApi(page);await seedDraft(page,{make:'Legacy rare make',model:'Legacy rare model',year:'2020',mileage:'0'});await page.route('**/api/bike-buyer/vrm-lookup',route=>route.fulfill({json:route.request().method()==='GET'?{available:true}:{ok:true,vehicle:{reg:'AB12CDE',make:'Legacy rare make',model:'Legacy rare model',year:2020}}}));await page.goto('/get-a-valuation/');const review=page.getByRole('checkbox',{name:'I have checked that these make and model details are correct.'});await review.check();await expect(review).toBeChecked();page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Start again',exact:true}).click();await expect(page.getByLabel('Make *',{exact:true})).toHaveValue('');await page.getByLabel('Registration (optional)',{exact:true}).fill('AB12CDE');await page.getByRole('button',{name:'Look up registration',exact:true}).click();await page.getByRole('button',{name:'Use these bike details',exact:true}).click();await expect(review).toBeVisible();await expect(review).not.toBeChecked();
});

test('unknown receipt reload retains the same frozen enquiry and explicit retry identity',async({page})=>{
 await mockFormApi(page);let accepted=false;const bodies:unknown[]=[];
 await page.route('**/api/bike-buyer/enquiries',async route=>{bodies.push(route.request().postDataJSON());return accepted?route.fulfill({status:202,json:{reference:'BBUK-SYNTHETIC',state:'pending'}}):route.abort('connectionfailed');});
 await page.goto('/get-a-valuation/');await chooseBike(page);for(const [label,value]of [['Year *','2020'],['Mileage (miles) *','0']])await page.getByLabel(label,{exact:true}).fill(value);for(let step=0;step<3;step++)await page.getByRole('button',{name:'Continue →',exact:true}).click();for(const [label,value]of [['First name *','Synthetic'],['Last name *','Visual test'],['Email address *','test@example.invalid'],['Phone number *','07700 900123'],['Collection postcode *','BN1 1AA']])await page.getByLabel(label,{exact:true}).fill(value);await page.locator('#valuation-consent_terms').check();await page.getByRole('button',{name:'Request my personal valuation',exact:false}).click();await expect(page.getByRole('heading',{name:'Trouble confirming your enquiry',exact:true})).toBeFocused();await page.getByText('Saved securely',{exact:true}).waitFor();await page.reload();await expect(page.getByRole('heading',{name:'Trouble confirming your enquiry',exact:true})).toBeVisible();await expect(page.getByLabel('Make *',{exact:true})).toHaveCount(0);accepted=true;await page.getByRole('button',{name:'Retry the same enquiry',exact:false}).click();await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toBeVisible();expect(bodies).toHaveLength(2);expect(bodies[1]).toEqual(bodies[0]);await expect(page.getByRole('heading',{name:'Trouble confirming your enquiry',exact:true})).toHaveCount(0);await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toHaveCount(1);
});
