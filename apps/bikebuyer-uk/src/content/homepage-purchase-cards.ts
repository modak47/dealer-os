import type {PreviewSnapshot} from './cms-page-renderer';
import type {ArchiveRecord} from './bike-buyer-archive';
import {sourceRelations} from './bike-buyer-source-archive.ts';
import {canonicalInternalPath} from './brand-links.ts';
import {preservedArticleBlocks} from './bike-buyer-preservation.ts';
import {articleLinkMatches} from './bike-buyer-article-links.ts';
import {purchaseDisplay} from './bike-buyer-purchase-display.ts';

export type HomepagePurchaseImage={src:string;width:number;height:number;alt:string};
export type HomepagePurchaseMedia={id:string;path:string;width:number;height:number};
export type HomepagePurchaseCard={
 id:string;pageId:string;title:string;image:HomepagePurchaseImage;locationLabel:string;collectionLabel?:string;
 makePageId:string|null;makeLabel:string|null;
 locationPageId:string|null;locationPageLabel:string|null;
};
const sourceHosts=new Set(['www.bikebuyeruk.co.uk','bikebuyeruk.co.uk']);
const key=(value:string)=>value.normalize('NFC').trim().replace(/[‘’]/gu,"'").replace(/\s+/gu,' ').toLocaleLowerCase('en-GB');
function pathFor(value:string):string|null{
 try{const url=new URL(value,'https://www.bikebuyeruk.co.uk');return url.protocol==='https:'&&!url.username&&!url.password&&sourceHosts.has(url.hostname)?canonicalInternalPath(url.pathname):null;}catch{return null;}
}
function imageFor(value:unknown,alt:string):HomepagePurchaseImage|null{
 if(!value||typeof value!=='object')return null;
 const image=value as Record<string,unknown>;
 return typeof image.src==='string'&&image.src.startsWith('/bike-buyer/')&&!image.src.includes('..')&&typeof image.width==='number'&&Number.isFinite(image.width)&&image.width>0&&typeof image.height==='number'&&Number.isFinite(image.height)&&image.height>0?{src:image.src,width:image.width,height:image.height,alt}:null;
}
function makeLabel(page:PreviewSnapshot):string|null{return page.type==='manufacturer'?page.h1.match(/^Sell Your (.+) (?:Motorcycle|Scooter)$/i)?.[1]??null:null;}
function placeLabel(page:PreviewSnapshot):string|null{
 if(page.type!=='location')return null;
 return page.path.startsWith('/bike-place/')?page.h1.match(/^Motorbikes and scooters we have purchased in (.+)$/i)?.[1]??null:page.h1.match(/\bin (.+)$/i)?.[1]??null;
}

/** All real purchase records, with no dates, generated photos or invented routes.
 * Callers retain their normal brand/publication/available-route href checks.
 * Existing featured records may preserve the initial frame's approved assets
 * and links; every override must still refer to a supplied real purchase. */
export function homepagePurchaseCards(pages:readonly PreviewSnapshot[],media:readonly HomepagePurchaseMedia[],featuredRecords:readonly ArchiveRecord[]=[]):HomepagePurchaseCard[]{
 const catalog=new Map(pages.map(page=>[page.path,page])),seen=new Set<string>();
 const featured=featuredRecords.filter(record=>record.brandId==='bike-buyer-uk'&&catalog.get(record.pageId)?.type==='purchase');
 const cards:HomepagePurchaseCard[]=[];
 for(const page of pages){
  if(page.type!=='purchase'||!page.path.startsWith('/bike/')||seen.has(page.path))continue;
  seen.add(page.path);
  const fact=page.h1.match(/^(.+?) (motorcycle|scooter) purchased in (.+)$/i);if(!fact)continue;
  const title=fact[1],kind=fact[2].toLowerCase(),places=fact[3].split(',').map(part=>part.trim()).filter(Boolean),town=places[0];if(!town)continue;
  const image=imageFor(page.modules.find(module=>module.type==='bb-article')?.fields.image,`${title} photographed for the ${town} purchase page`);if(!image)continue;
  const references=new Set(sourceRelations(page).map(link=>pathFor(link.pageId)).filter((path):path is string=>!!path));
  for(const block of preservedArticleBlocks(page))for(const link of articleLinkMatches(block)){const path=pathFor(link.href);if(path)references.add(path);}
  const linked=[...references].flatMap(path=>{const target=catalog.get(path);return target?[target]:[];});
  const makes=linked.flatMap(target=>{const label=makeLabel(target);return label&&key(title).startsWith(key(label)+' ')?[{page:target,label}]:[];}).sort((a,b)=>Number(!a.page.path.endsWith(`-${kind}/`))-Number(!b.page.path.endsWith(`-${kind}/`))||b.label.length-a.label.length);
  const locations=linked.flatMap(target=>{const label=placeLabel(target);return label&&places.some(place=>key(place)===key(label))?[{page:target,label}]:[];}).sort((a,b)=>((key(a.label)===key(town)?0:2)+Number(a.page.sourceArchive===true))-((key(b.label)===key(town)?0:2)+Number(b.page.sourceArchive===true)));
  const make= makes[0],location=locations[0];
  const sourceMake=make?.label??linked.flatMap(target=>{const label=target.path.startsWith('/bike-model/')?target.h1.match(/^(.+) models we have purchased$/)?.[1]:undefined;return label&&key(title).startsWith(key(label)+' ')?[label]:[];}).sort((a,b)=>b.length-a.length)[0]??null;
  let card:HomepagePurchaseCard={id:page.path,pageId:page.path,title,image,locationLabel:town,collectionLabel:purchaseDisplay(page).location??town,makePageId:make?.page.path??null,makeLabel:sourceMake,locationPageId:location?.page.path??null,locationPageLabel:location?.label??null};
  const previous=featured.find(record=>record.pageId===page.path);
  if(previous&&key(previous.title)===key(title)&&key(previous.locationLabel)===key(town)){
   const asset=media.find(item=>item.id===previous.image),featuredImage=asset?imageFor({src:asset.path,width:asset.width,height:asset.height},`${previous.title} photographed for the ${previous.locationLabel} purchase page`):null;
   const oldMake=catalog.get(previous.makePageId),oldPlace=catalog.get(previous.locationPageId);
   const knownMake=oldMake&&makeLabel(oldMake),knownPlace=oldPlace&&placeLabel(oldPlace);
   card={...card,id:previous.id,title:previous.title,locationLabel:previous.locationLabel,image:featuredImage??card.image,
    ...(knownMake&&key(knownMake)===key(previous.makeLabel)&&key(title).startsWith(key(knownMake)+' ')?{makePageId:oldMake.path,makeLabel:previous.makeLabel}:{}),
    ...(knownPlace&&key(knownPlace)===key(previous.locationPageLabel)&&places.some(place=>key(place)===key(knownPlace))?{locationPageId:oldPlace.path,locationPageLabel:previous.locationPageLabel}:{}),
   };
  }
  cards.push(card);
 }
 const rank=new Map(featured.map((record,index)=>[record.pageId,index]));
 return cards.sort((a,b)=>(rank.get(a.pageId)??featured.length)-(rank.get(b.pageId)??featured.length));
}

const repeatedHomepagePurchases=[
 '/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/',
 '/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/',
 '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',
 '/bike/triumph-street-twin-motorcycle-purchased-in-hythe-hampshire-hampshire/',
] as const;
function purchaseOrderHash(value:string):number{
 let hash=2166136261;
 for(const character of value)hash=Math.imul(hash^character.charCodeAt(0),16777619);
 return hash>>>0;
}
const comparePurchaseCards=(a:HomepagePurchaseCard,b:HomepagePurchaseCard)=>
 purchaseOrderHash(a.pageId)-purchaseOrderHash(b.pageId)||a.pageId.localeCompare(b.pageId,'en')||a.id.localeCompare(b.id,'en');

/** Reorder existing cards only: mix confirmed makes and defer the four bikes
 * already shown above. All card objects, featured assets and factual links stay intact. */
export function mixHomepagePurchaseCards(cards:readonly HomepagePurchaseCard[]):HomepagePurchaseCard[]{
 const tailRank=new Map<string,number>(repeatedHomepagePurchases.map((path,index)=>[path,index]));
 const groups=new Map<string,HomepagePurchaseCard[]>(),unknown:HomepagePurchaseCard[]=[],tail:HomepagePurchaseCard[]=[];
 for(const card of cards){
  if(tailRank.has(card.pageId)){tail.push(card);continue;}
  const make=card.makeLabel?key(card.makeLabel):'';
  if(!make){unknown.push(card);continue;}
  if(!groups.has(make))groups.set(make,[]);
  groups.get(make)!.push(card);
 }
 const makes=[...groups.keys()].sort((a,b)=>purchaseOrderHash(a)-purchaseOrderHash(b)||a.localeCompare(b,'en'));
 for(const group of groups.values())group.sort(comparePurchaseCards);
 const mixed:HomepagePurchaseCard[]=[];
 const rounds=Math.max(0,...[...groups.values()].map(group=>group.length));
 for(let round=0;round<rounds;round++)for(const make of makes){
  const card=groups.get(make)![round];if(card)mixed.push(card);
 }
 unknown.sort(comparePurchaseCards);
 tail.sort((a,b)=>tailRank.get(a.pageId)!-tailRank.get(b.pageId)!||comparePurchaseCards(a,b));
 return [...mixed,...unknown,...tail];
}
