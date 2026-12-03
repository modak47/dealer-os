import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';
import {chooseBike,mockFormApi} from './helpers/form-api';

const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const photoFile=path.join(process.cwd(),'public/bike-buyer/honda-bike-1307b5158c.webp');
const imagePath='/bike-buyer/honda-bike-1307b5158c.webp';
const syntheticAnswers={make:'Honda',model:'CB500',year:'2020',mileage:'1234',fname:'Synthetic',lname:'Trouble test',email:'synthetic@example.invalid',phone:'07700 900123',postcode:'BN1 1AA',consent_terms:true};

async function openPhotos(page:Page){
  await page.goto('/get-a-valuation/');await chooseBike(page);
  await page.getByLabel('Year *',{exact:true}).fill('2020');await page.getByLabel('Mileage (miles) *',{exact:true}).fill('1234');
  await page.getByRole('button',{name:'Continue →',exact:true}).click();await page.getByRole('button',{name:'Continue →',exact:true}).click();
  await expect(page.getByLabel('Add photographs',{exact:false})).toBeVisible();
}

for(const viewport of viewports)test(`photo trouble keeps retry and offers accessible contacts at ${viewport.width}`,async({page},testInfo)=>{
  await page.setViewportSize(viewport);await mockFormApi(page);
  let posts=0;const errors:string[]=[],failedAssets:string[]=[],external:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('requestfailed',request=>{if(!request.url().includes('/api/'))failedAssets.push(request.url());});
  page.on('request',request=>{if(!['127.0.0.1','localhost'].includes(new URL(request.url()).hostname))external.push(request.url());});
  await page.route('**/api/bike-buyer/photos',route=>{
    if(route.request().method()==='GET')return route.fulfill({json:{available:true,retention_days:30}});
    posts++;
    return posts===1?route.fulfill({status:503,json:{error:'Synthetic upload unavailable. Please retry.'}}):route.fulfill({json:{photo:{id:'91000000-0000-4000-8000-000000000099',url:new URL(imagePath,page.url()).href,width:2880,height:1920}}});
  });
  await openPhotos(page);const location=page.url();
  await page.getByLabel('Add photographs',{exact:false}).setInputFiles(photoFile);
  const panel=page.getByRole('complementary',{name:'Help with photographs'}),heading=panel.getByRole('heading',{name:'Help with photographs'});
  await expect(panel).toBeVisible();await expect(heading).toBeFocused();
  await expect(page.getByRole('button',{name:'Retry photograph',exact:true})).toBeVisible();
  expect(await heading.evaluate(node=>{const r=node.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;})).toBe(true);
  expect(await heading.evaluate(node=>getComputedStyle(node).outlineStyle)).toBe('solid');
  const links=panel.getByRole('link');expect(await links.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')))).toEqual(['tel:+447984763470','https://wa.me/447984763470','mailto:info@bikebuyeruk.co.uk']);
  expect(await links.evaluateAll(nodes=>nodes.every(node=>{const r=node.getBoundingClientRect();return r.height>=44&&r.width>=44;}))).toBe(true);
  for(let index=0;index<3;index++){await page.keyboard.press('Tab');await expect(links.nth(index)).toBeFocused();}
  await expect(page).toHaveURL(location);expect(external).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const axe=await new AxeBuilder({page}).include('aside[aria-label="Help with photographs"]').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(axe.violations).toEqual([]);
  await panel.screenshot({path:testInfo.outputPath(`photo-trouble-panel-${viewport.width}.png`),animations:'disabled'});
  await page.screenshot({path:testInfo.outputPath(`photo-trouble-context-${viewport.width}.png`),animations:'disabled',style:'nextjs-portal{display:none!important}'});
  await page.getByRole('button',{name:'Retry photograph',exact:true}).click();await expect(page.getByAltText('Your motorcycle photograph 1')).toBeVisible();await expect(panel).toHaveCount(0);expect(posts).toBe(2);
  await page.getByRole('button',{name:'Continue →',exact:true}).click();await expect(page.getByText('1 motorcycle photograph attached.',{exact:true})).toBeVisible();
  expect(errors).toEqual([]);expect(failedAssets).toEqual([]);
});

test('unsupported files and customer photo validation do not show the technical contact panel',async({page})=>{
  await mockFormApi(page);let posts=0;
  await page.route('**/api/bike-buyer/photos',route=>{
    if(route.request().method()==='GET')return route.fulfill({json:{available:true,retention_days:30}});
    posts++;return route.fulfill({status:400,json:{error:'Choose a supported photograph.'}});
  });
  await openPhotos(page);
  await page.getByLabel('Add photographs',{exact:false}).setInputFiles({name:'unsupported.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>')});
  await expect(page.getByRole('alert').filter({hasText:'Choose a genuine JPEG'})).toBeVisible();expect(posts).toBe(0);
  await expect(page.getByRole('complementary',{name:'Help with photographs'})).toHaveCount(0);
  await page.getByRole('button',{name:'Remove unsaved photograph 1',exact:true}).click();
  await page.getByLabel('Add photographs',{exact:false}).setInputFiles(photoFile);
  await expect(page.getByRole('alert').filter({hasText:'Choose a supported photograph.'})).toBeVisible();expect(posts).toBe(1);
  await expect(page.getByRole('complementary',{name:'Help with photographs'})).toHaveCount(0);
});

test('accepted pending enquiry stays neutral; failed status check keeps its public saved reference',async({page},testInfo)=>{
  await page.setViewportSize({width:390,height:844});await mockFormApi(page);
  await page.addInitScript(answers=>sessionStorage.setItem('bbuk-valuation-draft-v1',JSON.stringify({answers,id:'e0bd1185-38c7-450c-8157-cf40011cde22',token:'synthetic-private-receipt-token',reference:'BBUK-SYNTHETIC',state:'pending',expires:Date.now()+604800000})),syntheticAnswers);
  await page.route('**/api/bike-buyer/enquiries/*',route=>route.fulfill({status:503,json:{error:'Synthetic status unavailable'}}));
  await page.goto('/get-a-valuation/');await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toBeVisible();
  const panel=page.getByRole('complementary',{name:'Your enquiry is safely saved'});await expect(panel).toHaveCount(0);
  await page.getByRole('button',{name:'Check delivery status',exact:true}).click();await expect(panel).toBeVisible();
  await expect(panel.getByText('BBUK-SYNTHETIC',{exact:true})).toBeVisible();await expect(panel).toContainText('Delivery to our team has not been confirmed yet.');
  await expect(panel).not.toContainText('not received');await expect(panel).not.toContainText('synthetic-private-receipt-token');
  for(const href of await panel.getByRole('link').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')??'')))expect(href).not.toMatch(/token|SYNTHETIC|text=|body=|\?/i);
  await panel.screenshot({path:testInfo.outputPath('saved-delivery-trouble-mobile.png'),animations:'disabled'});
});

test('starting a new enquiry clears a previous delivery status failure',async({page})=>{
  await mockFormApi(page);
  const previousId='91000000-0000-4000-8000-000000000001';
  await page.addInitScript(({answers,id})=>sessionStorage.setItem('bbuk-valuation-draft-v1',JSON.stringify({answers,id,token:'synthetic-private-receipt-token',reference:'BBUK-PREVIOUS',state:'pending',expires:Date.now()+604800000})),{answers:syntheticAnswers,id:previousId});
  await page.route('**/api/bike-buyer/enquiries/*',route=>route.fulfill({status:503,json:{error:'Synthetic status unavailable'}}));
  await page.goto('/get-a-valuation/');await page.getByRole('button',{name:'Check delivery status',exact:true}).click();
  const panel=page.getByRole('complementary',{name:'Your enquiry is safely saved'});await expect(panel).toBeVisible();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'Clear this tab’s answers (does not cancel your enquiry)',exact:true}).click();
  await expect(panel).toHaveCount(0);await chooseBike(page);
  await page.getByLabel('Year *',{exact:true}).fill('2020');await page.getByLabel('Mileage (miles) *',{exact:true}).fill('1234');
  for(let step=0;step<3;step++)await page.getByRole('button',{name:'Continue →',exact:true}).click();
  for(const [label,value] of [['First name *','Synthetic'],['Last name *','New enquiry'],['Email address *','synthetic@example.invalid'],['Phone number *','07700 900123'],['Collection postcode *','BN1 1AA']])await page.getByLabel(label,{exact:true}).fill(value);
  await page.locator('#valuation-consent_terms').check();
  const nextSubmission=page.waitForRequest(request=>new URL(request.url()).pathname.replace(/\/$/,'')==='/api/bike-buyer/enquiries'&&request.method()==='POST');
  await page.getByRole('button',{name:'Request my personal valuation',exact:false}).click();
  expect((await nextSubmission).postDataJSON().id).not.toBe(previousId);
  await expect(page.getByRole('heading',{name:'Your enquiry is safely saved',exact:true})).toBeVisible();
  await expect(page.getByText('BBUK-SYNTHETIC',{exact:true})).toBeVisible();
  await expect(panel).toHaveCount(0);await expect(page.getByText('We could not check delivery just now.',{exact:false})).toHaveCount(0);
});
