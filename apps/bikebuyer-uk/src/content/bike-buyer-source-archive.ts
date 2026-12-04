import type {PreviewSnapshot} from './cms-page-renderer';
import {modelArchiveFamilyPaths} from './bike-buyer-model-aliases.ts';

type Relation={pageId:string;label:string;relationship?:string};
const sourceOrigin='https://www.bikebuyeruk.co.uk';
const sourceHosts=new Set(['www.bikebuyeruk.co.uk','bikebuyeruk.co.uk']);
/** Reviewed pilot identities stay stable when their customer-facing H1 changes. */
export function sourceArchiveMakeName(page:PreviewSnapshot):string|undefined{
 const reviewed:Record<string,string>={'/bike-model/honda/':'Honda','/bike-model/yamaha/':'Yamaha','/bike-model/sinnis/':'Sinnis'};
 return reviewed[page.path]??page.h1.match(/^(.+) models we have purchased$/)?.[1];
}
export function archivePageNumber(value:string|string[]|undefined):number{
 if(value===undefined)return 1;
 if(typeof value!=='string'||!/^\d+$/.test(value))return Number.NaN;
 const page=Number(value);return Number.isSafeInteger(page)&&page>0?page:Number.NaN;
}
export function sourceRelations(page:PreviewSnapshot):Relation[]{
 const items=page.modules.find(module=>module.type==='links')?.fields.items;
 return Array.isArray(items)?items as Relation[]:[];
}
function internalPath(value:string):string|null{
 try{const url=new URL(value,sourceOrigin);return sourceHosts.has(url.hostname)?url.pathname.replace(/\/?$/,'/'):null;}catch{return null;}
}

/** Existing source memberships remain authoritative for model/place categories.
 * A make group may additionally include a real purchase only when its headline
 * and explicit article manufacturer link both confirm that same make. */
export function sourceArchivePurchases(page:PreviewSnapshot,catalog:readonly PreviewSnapshot[]):PreviewSnapshot[]{
 const family=new Set(modelArchiveFamilyPaths(page.path));
 const explicit=new Set(catalog.filter(record=>family.has(record.path)).flatMap(record=>sourceRelations(record))
  .concat(sourceRelations(page)).filter(link=>link.relationship==='source-archive-purchase').map(link=>link.pageId));
 const slug=page.path.match(/^\/bike-model\/([a-z0-9-]+)\/$/)?.[1];
 const make=sourceArchiveMakeName(page);
 const manufacturerPaths=new Set(slug?catalog.filter(record=>record.type==='manufacturer'&&new RegExp(`^/sell-your-${slug}-(?:motorcycle|scooter)/$`).test(record.path)).map(record=>record.path):[]);
 return catalog.filter(record=>{
  if(record.type!=='purchase')return false;
  if(explicit.has(record.path)||sourceRelations(record).some(link=>link.relationship==='source-archive-membership'&&family.has(link.pageId)))return true;
  if(!make||!manufacturerPaths.size||!record.h1.toLocaleLowerCase('en-GB').startsWith(make.toLocaleLowerCase('en-GB')+' '))return false;
  const blocks=record.modules.find(module=>module.type==='bb-article')?.fields.blocks;
  return Array.isArray(blocks)&&blocks.some(block=>Array.isArray(block.links)&&block.links.some((link:{href:string})=>manufacturerPaths.has(internalPath(link.href)??'')));
 });
}
