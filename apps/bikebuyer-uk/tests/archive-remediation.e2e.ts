import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const viewports=[{width:1440,height:900},{width:1280,height:800},{width:768,height:1024},{width:390,height:844}];
const originalArchive=(page:Page)=>page.locator('section').filter({has:page.getByRole('heading',{name:'Motorcycles and scooters we’ve bought',exact:true})});
const links=[
 ['/sell-my-bike-brighton/','We Buy Any Bike Brighton','/sell-my-bike-in-brighton/'],
 ['/sell-your-aprilia-motorcycle/','dedicated Aprilia Scooters page','/sell-your-aprilia-scooter/'],
 ['/sell-your-aprilia-scooter/','dedicated Aprilia Motorcycles page','/sell-your-aprilia-motorcycle/'],
 ['/sell-your-bmw-motorcycle/','BMW Scooters page','/sell-your-bmw-scooter/'],
 ['/sell-your-honda-motorcycle/','Honda Scooters page','/sell-your-honda-scooter/'],
 ['/sell-your-honda-scooter/','dedicated Honda motorcycles page','/sell-your-honda-motorcycle/'],
 ['/sell-your-kawasaki-motorcycle/','dedicated Kawasaki Scooters page','/sell-your-kawasaki-scooter/'],
 ['/sell-your-peugeot-motorcycle/','dedicated Peugeot Scooters page','/sell-your-peugeot-scooter/'],
 ['/sell-your-suzuki-motorcycle/','dedicated Suzuki Scooters page','/sell-your-suzuki-scooter/'],
 ['/sell-your-yamaha-motorcycle/','dedicated Yamaha Scooters page','/sell-your-yamaha-scooter/'],
];
async function settle(page:Page){
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(async image=>{image.loading='eager';await Promise.race([image.decode().catch(()=>undefined),new Promise(resolve=>setTimeout(resolve,1200))]);}));});
}

for(const viewport of viewports)test(`complete archives, empty sections, crosslinks and404 at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 test.setTimeout(150000);await page.setViewportSize(viewport);const errors:string[]=[],failed:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('requestfailed',request=>{if(!request.failure()?.errorText.includes('ERR_ABORTED'))failed.push(request.url());});
 const cases=[
  {name:'honda-first',url:'/bike-model/honda/',count:12,pagination:'Page 1 of 5',make:'Honda'},
  {name:'honda-page2',url:'/bike-model/honda/?page=2',count:12,pagination:'Page 2 of 5',make:'Honda'},
  {name:'honda-last',url:'/bike-model/honda/?page=5',count:12,pagination:'Page 5 of 5',make:'Honda'},
  {name:'yamaha-last',url:'/bike-model/yamaha/?page=4',count:4,pagination:'Page 4 of 4',make:'Yamaha'},
  {name:'triumph-complete',url:'/bike-model/triumph/',count:12,pagination:null,make:'Triumph'},
 ];
 const hondaPages:string[][]=[];
 for(const item of cases){
  expect((await page.goto(item.url,{waitUntil:'domcontentloaded'}))?.status()).toBe(200);const section=originalArchive(page);await expect(section.locator('article')).toHaveCount(item.count);expect(await section.locator('article h3').allTextContents()).toEqual(expect.arrayContaining([expect.stringMatching(new RegExp('^'+item.make+' '))]));
  const paths=await section.locator('article h3 a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')??''));expect(paths.every(path=>path.startsWith('/bike/'+item.make.toLowerCase()+'-'))).toBe(true);if(item.make==='Honda')hondaPages.push(paths);
  if(item.pagination)await expect(page.getByRole('navigation',{name:'Pagination'})).toContainText(item.pagination);else await expect(page.getByRole('navigation',{name:'Pagination'})).toHaveCount(0);
  await settle(page);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:testInfo.outputPath(`${item.name}-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});
 }
 expect(new Set(hondaPages.flat()).size).toBe(36);
 expect((await page.goto('/bike/?page=17',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);await expect(page.getByRole('navigation',{name:'Pagination'})).toContainText('Page 17 of 17');await expect(originalArchive(page).locator('article')).toHaveCount(7);
 for(const url of ['/bike-model/honda/?page=6','/bike-model/triumph/?page=2','/bike/?page=18','/bike-model/honda/?page=0','/bike-model/honda/?page=garbage'])expect((await page.goto(url,{waitUntil:'domcontentloaded'}))?.status()).toBe(404);
 expect((await page.goto('/sell-your-indian-motorcycle/',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);await expect(page.getByRole('heading',{name:'Related motorcycle purchases',exact:true})).toHaveCount(0);await expect(page.locator('main h1')).toHaveText('Sell Your Indian Motorcycle');await settle(page);await page.screenshot({path:testInfo.outputPath(`empty-category-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});
 await page.goto('/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/',{waitUntil:'domcontentloaded'});const article=page.getByRole('article',{name:'Motorcycle buying information'});await expect(article.getByRole('heading',{name:'More Motorcycle Purchases in West Sussex'})).toHaveCount(0);expect(await article.locator('h2,h3,h4').evaluateAll(nodes=>nodes.some(node=>node.nextElementSibling?.matches(node.tagName)))).toBe(false);await expect(article.locator('p').first()).toContainText('AJS Cadwell');await settle(page);await page.screenshot({path:testInfo.outputPath(`purchase-sections-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});
 await page.goto('/sell-your-bmw-motorcycle/',{waitUntil:'domcontentloaded'});await expect(page.getByRole('article',{name:'Motorcycle buying information'}).getByRole('link',{name:'BMW Scooters page',exact:true})).toHaveAttribute('href','/sell-your-bmw-scooter/');await settle(page);await page.screenshot({path:testInfo.outputPath(`restored-crosslink-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});
 expect((await page.goto('/technical-audit-missing/',{waitUntil:'domcontentloaded'}))?.status()).toBe(404);await expect(page.locator('[data-brand="bike-buyer-uk"]')).toHaveCount(1);const cta=page.locator('header').getByRole('link',{name:'Get a valuation',exact:false});if(viewport.width>700){await expect(cta).toBeVisible();const color=await cta.evaluate(node=>({foreground:getComputedStyle(node).color,background:getComputedStyle(node).backgroundColor}));expect(color.foreground).not.toBe(color.background);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);const axe=await new AxeBuilder({page}).exclude('nextjs-portal').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(axe.violations).toEqual([]);await settle(page);await page.screenshot({path:testInfo.outputPath(`404-${viewport.width}.png`),fullPage:true,animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});
 expect(errors).toEqual([]);expect(failed).toEqual([]);
});

test('all ten legitimate article destinations become actual same-brand links',async({page,request})=>{
 await page.setViewportSize({width:390,height:844});for(const[from,label,to]of links){expect((await page.goto(from,{waitUntil:'domcontentloaded'}))?.status()).toBe(200);await expect(page.getByRole('article',{name:'Motorcycle buying information'}).getByRole('link',{name:label,exact:true})).toHaveAttribute('href',to);expect((await request.get(to)).status()).toBe(200);}
});

for(const viewport of viewports)test(`article whitespace links retain their original wording at ${viewport.width}x${viewport.height}`,async({page},testInfo)=>{
 await page.setViewportSize(viewport);await page.goto('/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/',{waitUntil:'domcontentloaded'});const article=page.getByRole('article',{name:'Motorcycle buying information'});
 for(const label of ['How quickly can you collect my AJS bike?','How do you pay for AJS motorcycles?'])await expect(article.getByRole('link',{name:label,exact:true})).toHaveAttribute('href','/faqs/payment-and-collection/');
 await expect(article.getByRole('link',{name:'We buy AJS motorcycles in any condition',exact:true})).toHaveAttribute('href','/faqs/problem-bikes/');
 await page.getByRole('heading',{name:'Selling Your AJS Motorcycle With Bike Buyer UK',exact:true}).scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath(`ajs-restored-links-${viewport.width}.png`),animations:'disabled',caret:'initial',style:'nextjs-portal{display:none!important}'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 for(const item of [
  {route:'/get-the-best-autotrader-bike-valuation-online-today/',links:[['valuation and pricing FAQs','/faqs/valuations-and-pricing/'],['payment and collection information','/faqs/payment-and-collection/']]},
  {route:'/instant-free-motorbike-valuation-value-my-motorbike-free/',links:[['Five easy steps to sell your motorcycle','/faqs/selling-process/'],['How do you pay for motorcycles?','/faqs/payment-and-collection/']]},
 ]){
  expect((await page.goto(item.route,{waitUntil:'domcontentloaded'}))?.status()).toBe(200);const body=page.getByRole('article',{name:'Motorcycle buying information'});
  for(const [label,href]of item.links)await expect(body.getByRole('link',{name:label,exact:true})).toHaveAttribute('href',href);
 }
});
