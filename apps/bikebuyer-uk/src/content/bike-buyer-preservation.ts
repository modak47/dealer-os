import type {PreviewSnapshot} from './cms-page-renderer';
export type ArticleBlock={tag:string;text:string;links:{href:string;text:string}[]};
/** Omit a purchase heading only when its section has no body before a peer or
 * ancestor heading. Keep genuine parent/child outlines and all populated copy. */
export function omitEmptyPurchaseSections(page:PreviewSnapshot,blocks:readonly ArticleBlock[]):ArticleBlock[]{
 if(page.type!=='purchase')return [...blocks];
 return blocks.filter((block,index)=>{
  if(!/^h[2-4]$/.test(block.tag))return true;
  const next=blocks.slice(index+1).find(item=>item.text.trim()||item.links?.length);
  return !!next&&(!/^h[2-4]$/.test(next.tag)||Number(next.tag[1])>Number(block.tag[1]));
 });
}
/** Preserve source wording and levels. Only close skipped heading levels for an accessible article outline. */
export function preservedArticleBlocks(page:PreviewSnapshot):ArticleBlock[]{
 const visible=page.sourceArchive||page.type!=='archive'||['/explore-bikes/','/sell-your-motorcycle/','/sell-your-scooter/','/about-us/areas-we-serve/'].includes(page.path);
 if(!visible)return [];
 const fields=page.modules.find(m=>m.type==='bb-article')?.fields??{};let depth=1;
 return omitEmptyPurchaseSections(page,(fields.blocks??[]) as ArticleBlock[]).map(block=>{
  const edit=(fields.corrections as {original:string;replacement:string;replacementLinks?:ArticleBlock['links']}[]|undefined)?.find(e=>e.original===block.text);
  let tag=block.tag;if(/^h[2-4]$/.test(tag)){depth=Math.min(Number(tag[1]),depth+1);tag=`h${depth}`;}
  return {...block,tag,text:edit?.replacement??block.text,links:edit?.replacementLinks??block.links};
 });
}
