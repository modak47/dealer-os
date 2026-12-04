import type {PreviewSnapshot} from './cms-page-renderer';
import {bikeBuyerSourceRedirect} from './bike-buyer-redirects.ts';
import {sourceArchivePurchases,sourceRelations,sourceArchiveMakeName} from './bike-buyer-source-archive.ts';
import {purchaseDisplay} from './bike-buyer-purchase-display.ts';

export type PurchaseNavigationLink={pageId:string;label:string;relationship?:string};
type Resolve=(path:string)=>string|null;
const normalized=(value:string)=>value.toLocaleLowerCase('en-GB').replace(/[^a-z0-9]/g,'');

/** Resolve display destinations only. The source relationships remain untouched. */
export function purchaseNavigationPath(path:string):string{
 const seen=new Set<string>();let current=path;
 while(!seen.has(current)){
  seen.add(current);const next=bikeBuyerSourceRedirect(current);
  if(!next)return current;current=next;
 }
 return path;
}
export function uniquePurchaseNavigationLinks<T extends PurchaseNavigationLink>(links:readonly T[],resolve:Resolve=purchaseNavigationPath):T[]{
 const seen=new Set<string>();return links.filter(link=>{
  const destination=resolve(link.pageId);if(!destination||seen.has(destination))return false;
  seen.add(destination);return true;
 });
}

function locationName(page:PreviewSnapshot):string|null{
 return page.h1.match(/^Sell your motorbike in (.+)$/i)?.[1]
  ??page.h1.match(/^Motorbikes and scooters we have purchased in (.+)$/i)?.[1]
  ??null;
}
function makeName(page:PreviewSnapshot):string|null{
 return page.type==='manufacturer'?page.h1.match(/^Sell Your (.+) (?:Motorcycle|Scooter)$/i)?.[1]??null:null;
}
function purchaseLocation(page:PreviewSnapshot){
 const location=purchaseDisplay(page).location;if(!location)return null;
 const parts=location.split(',').map(part=>part.trim()).filter(Boolean);
 return {full:location,town:parts.slice(0,-1).join(', ')||parts[0],county:parts.length>1?parts.at(-1)!:null};
}

/** All additions require both an existing source relationship and matching public
 * purchase identity, or the explicitly recorded town/county in that purchase. */
export function verifiedPurchaseNavigation(page:PreviewSnapshot,catalog:readonly PreviewSnapshot[]):{heading:string;links:PurchaseNavigationLink[];purchases:PreviewSnapshot[]}{
 const byPath=new Map(catalog.map(record=>[record.path,record]));
 const canonical=(path:string)=>byPath.get(purchaseNavigationPath(path));
 const sourceLink=(record:PreviewSnapshot,target:PreviewSnapshot)=>sourceRelations(record).some(link=>purchaseNavigationPath(link.pageId)===target.path);
 const manufacturers=catalog.flatMap(record=>{const make=makeName(record);return make?[{page:record,make}]:[];});
 const manufacturerFor=(record:PreviewSnapshot)=>manufacturers.find(({page:manufacturer,make})=>purchaseDisplay(record).name.toLocaleLowerCase('en-GB').startsWith(make.toLocaleLowerCase('en-GB')+' ')&&sourceLink(record,manufacturer));
 const make=makeName(page),place=locationName(page);
 const purchases=page.sourceArchive?sourceArchivePurchases(page,catalog):catalog.filter(record=>{
  if(record.type!=='purchase')return false;
  if(make)return purchaseDisplay(record).name.toLocaleLowerCase('en-GB').startsWith(make.toLocaleLowerCase('en-GB')+' ')&&sourceLink(record,page);
  if(page.type==='location'&&place){
   const location=purchaseLocation(record);
   return !!location&&(normalized(location.town)===normalized(place)||normalized(location.county??'')===normalized(place));
  }
  return false;
 });
 if(!['manufacturer','model','location'].includes(page.type)||!purchases.length)return {heading:'',links:[],purchases};

 const commonMake=make??manufacturers.find(({make:brand})=>page.type==='model'&&normalized(sourceArchiveMakeName(page)??'')===normalized(brand))?.make;
 const models:PurchaseNavigationLink[]=[],towns:PurchaseNavigationLink[]=[],parents:PurchaseNavigationLink[]=[];
 for(const record of purchases){
  const identity=purchaseDisplay(record),location=purchaseLocation(record),manufacturer=manufacturerFor(record);
  if(manufacturer)parents.push({pageId:manufacturer.page.path,label:manufacturer.page.h1});
  for(const relation of sourceRelations(record).filter(link=>link.relationship==='source-archive-membership')){
   const target=canonical(relation.pageId);if(!target||target.path===page.path)continue;
   if(target.type==='model'&&target.sourceArchive){
    const stem=sourceArchiveMakeName(target)??target.h1;
    if(!manufacturers.some(({make:brand})=>normalized(stem)===normalized(brand)))models.push({pageId:target.path,label:identity.name});
   }
   if(target.type==='location'&&target.sourceArchive&&location&&normalized(locationName(target)??'')===normalized(location.town)){
    towns.push({pageId:target.path,label:location.full});
   }
  }
 }
 const gallery=commonMake?catalog.find(record=>record.sourceArchive&&record.type==='model'&&normalized(sourceArchiveMakeName(record)??'')===normalized(commonMake))
  :place?catalog.find(record=>record.sourceArchive&&record.type==='location'&&normalized(locationName(record)??'')===normalized(place)):undefined;
 const counties=new Set(purchases.map(purchaseLocation).filter(location=>location?.county).map(location=>normalized(location!.county!)));
 if(page.type==='location'&&page.sourceArchive&&counties.size===1){
  const county=catalog.find(record=>record.type==='location'&&!record.sourceArchive&&counties.has(normalized(locationName(record)??'')));
  if(county&&county.path!==page.path)parents.unshift({pageId:county.path,label:county.h1});
 }
 // These two reviewed journeys are deliberately visible among the short link list.
 const preferred=commonMake&&normalized(commonMake)==='honda'?'/bike-model/cb125r/'
  :place&&normalized(place)==='hampshire'?'/bike-place/havant/':null;
 const order=(links:PurchaseNavigationLink[])=>uniquePurchaseNavigationLinks(links).sort((a,b)=>Number(b.pageId===preferred)-Number(a.pageId===preferred)||a.label.localeCompare(b.label,'en-GB'));
 const choices=commonMake?order(models).slice(0,4)
  :page.type==='location'&&!page.sourceArchive?order(towns).slice(0,4)
  :page.type==='model'?order(towns).slice(0,4):order(models).slice(0,3);
 const additions:PurchaseNavigationLink[]=[];
 if(gallery&&gallery.path!==page.path)additions.push({pageId:gallery.path,label:commonMake?`${commonMake} purchase gallery`:`${place} purchase gallery`});
 else additions.push(...uniquePurchaseNavigationLinks(parents).filter(link=>link.pageId!==page.path).slice(0,2));
 if(byPath.has('/bike/'))additions.push({pageId:'/bike/',label:'All motorcycles and scooters we’ve bought'});
 const links=uniquePurchaseNavigationLinks([...choices,...additions]).filter(link=>link.pageId!==page.path).slice(0,7);
 const heading=commonMake?`Browse ${commonMake} motorcycles we’ve bought`:page.type==='location'&&!page.sourceArchive?'Browse motorcycle purchases by town':'Explore related motorcycle purchases';
 return {heading,links,purchases};
}
