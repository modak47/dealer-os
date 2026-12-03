type ArticleText={text:string;links?:readonly {text:string;href:string}[]};
export type ArticleLinkMatch={index:number;start:number;end:number;text:string;href:string};
/** Search whitespace equivalently, with an explicit map back to original UTF-16
 * positions. Neither whitespace runs nor any other displayed characters change. */
export function articleLinkMatches(block:ArticleText):ArticleLinkMatch[]{
 let searchable='';const starts:number[]=[],ends:number[]=[],matches:ArticleLinkMatch[]=[];
 for(let index=0;index<block.text.length;){
  const start=index;
  if(/\s/u.test(block.text[index])){while(index<block.text.length&&/\s/u.test(block.text[index]))index++;searchable+=' ';}
  else searchable+=block.text[index++];
  starts.push(start);ends.push(index);
 }
 let cursor=0;
 for(const [index,link]of(block.links??[]).entries()){
  const label=link.text.trim().replace(/\s+/gu,' ');if(!label)continue;
  const at=searchable.indexOf(label,cursor);if(at<0)continue;
  const start=starts[at],end=ends[at+label.length-1];
  matches.push({index,start,end,text:block.text.slice(start,end),href:link.href});cursor=at+label.length;
 }
 return matches;
}
