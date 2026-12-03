import type {PreviewSnapshot} from './cms-page-renderer';
export type Crumb={path:string;label:string};
/** Uses saved, exact relationships; no route guessing or unavailable-page fallback. */
export function bikeBuyerBreadcrumbs(page:PreviewSnapshot,pages:readonly PreviewSnapshot[],available:(path:string)=>boolean){
 const out:Crumb[]=[{path:'/',label:'Home'}];
 const add=(path:string,label?:string)=>{const p=pages.find(p=>p.path===path);if(p&&path!==page.path&&!out.some(c=>c.path===path)&&available(path))out.push({path,label:label??p.h1});};
 const items=page.modules.find(m=>m.type==='links')?.fields.items as {pageId:string;relationship?:string}[]|undefined;
 if(page.type==='purchase')add('/bike/','Motorcycles we have bought');
 else if(page.type==='manufacturer')add('/manufacturer/','Motorcycle manufacturers');
 else if(page.type==='model'){add('/manufacturer/','Motorcycle manufacturers');const make=items?.find(i=>i.relationship==='source-shared-purchase'&&/^\/sell-your-.+-(motorcycle|scooter)\/$/.test(i.pageId));if(make)add(make.pageId);}
 else if(page.type==='location'){add('/about-us/areas-we-serve/','Collection areas');const parent=items?.find(i=>i.relationship==='geography-parent');if(parent)add(parent.pageId);}
 else if(page.type==='guide')add('/blog/','Selling and valuation guides');
 else if(page.type==='faq')add('/faqs/','Motorcycle selling FAQs');
 if(page.path!=='/')out.push({path:page.path,label:page.h1});return out;
}
