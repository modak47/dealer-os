import type {Page} from '@playwright/test';
import {motorcycleCatalogue} from '../../src/content/motorcycle-catalogue';

/** Local-only browser fixtures. Catalogue options come from the real supplied registry. */
export async function mockFormApi(page:Page){
 const drafts=new Map<string,{version:number;payload:unknown;expires_at:string}>();
 await page.route('**/api/bike-buyer/**',async route=>{
  const request=route.request(),url=new URL(request.url()),pathname=url.pathname.replace(/\/$/,'');
  if(pathname==='/api/bike-buyer/catalogue')return route.fulfill({json:motorcycleCatalogue(url.searchParams.get('make'))});
  if(pathname==='/api/bike-buyer/vrm-lookup')return route.fulfill({json:request.method()==='GET'?{available:true}:{ok:true,vehicle:{reg:'AB12CDE',make:'Honda',model:'CB500',year:2020}}});
  if(pathname==='/api/bike-buyer/photos'&&request.method()==='GET')return route.fulfill({json:{available:true,retention_days:30}});
  if(pathname.includes('/drafts/')){
   if(request.method()==='GET'){const value=drafts.get(pathname);return route.fulfill(value?{json:value}:{status:404,json:{error:'not_found'}});}
   if(request.method()==='PUT'){const body=request.postDataJSON();const value={version:body.version+1,payload:body.payload,expires_at:new Date(Date.now()+604800000).toISOString()};drafts.set(pathname,value);return route.fulfill({json:value});}
   drafts.delete(pathname);return route.fulfill({json:{removed:true}});
  }
  if(pathname==='/api/bike-buyer/enquiries')return route.fulfill({status:202,json:{id:request.postDataJSON().id,reference:'BBUK-SYNTHETIC',state:'pending'}});
  if(pathname.includes('/enquiries/'))return route.fulfill({json:{state:'pending',reference:'BBUK-SYNTHETIC'}});
  return route.fulfill({status:503,json:{error:'synthetic_visual_fixture'}});
 });
}

export async function chooseBike(page:Page,make='Honda',model='CB500'){
 await page.getByLabel('Make *',{exact:true}).selectOption(make);
 await page.getByLabel('Model *',{exact:true}).selectOption(model);
}
