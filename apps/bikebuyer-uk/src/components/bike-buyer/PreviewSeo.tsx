import {preservedArticleBlocks} from '@/content/bike-buyer-preservation';
import type {Crumb} from '@/content/bike-buyer-breadcrumbs';
import {bikeBuyerContact} from '@/content/bike-buyer-contact';
import {headers} from 'next/headers';
import {siteIndexable,siteOrigin} from '@/content/site-deployment';
import {indexableSourcePage} from '@/content/site-snapshot';
import type {PreviewSnapshot} from '@/content/cms-page-renderer';
import {stagedPage} from '@/content/bike-buyer-staging';
import additionalCopy from '../../../data/bike-buyer/design-source-pages.json';
import {archiveRecords} from '@/content/bike-buyer-archive';
import homepage from '../../../data/bike-buyer/homepage-draft.json';
import originalCopy from '../../../data/bike-buyer/preview-source-copy.json';
import media from '../../../data/bike-buyer/media-provenance.json';
import {heroPhotos} from '@/content/bike-buyer-photography';
import type { Metadata } from 'next';
import { designPageTitle } from '@/content/bike-buyer-design-links';

export function designMetadata(path:string,pageNumber=1):Metadata {
  const origin=siteOrigin();
  const source=stagedPage(path);
  const canonicalBase=origin+path;
  const canonical=canonicalBase?canonicalBase+(pageNumber>1?`?page=${pageNumber}`:''):undefined;
  const stagedImage=source?.modules.find(m=>m.type==='bb-article')?.fields.image as {src:string;width:number;height:number;alt:string;title?:string;caption?:string}|undefined;
  const primary=media.find(m=>m.id===(path==='/'?'hero-triumph-street-twin-photo':archiveRecords.find(r=>r.pageId===path)?.image??'site-logo'))!;
  const hero=path==='/'?heroPhotos[0]:undefined;
  const selectedImage=stagedImage??hero;
  const primaryUrl=new URL(selectedImage?.src??primary.path,origin).href;
  const description=path==='/'?homepage.seo.description:source?.seo?.description || [...originalCopy,...additionalCopy].find(r=>r.path===path)?.description || '';
  return {title:{absolute:`${designPageTitle(path)}${pageNumber>1?` — Page ${pageNumber}`:''}`},description,openGraph:{title:designPageTitle(path),description,url:canonical??undefined,siteName:'Bike Buyer UK',locale:'en_GB',type:'website',images:[{url:primaryUrl,width:selectedImage?.width??primary.width,height:selectedImage?.height??primary.height,alt:selectedImage?.alt??(path==='/'?'Red Triumph Street Twin photographed beside a flint wall':archiveRecords.find(r=>r.pageId===path)?.title??'Bike Buyer UK')}]},twitter:{card:'summary_large_image',title:designPageTitle(path),description,images:[primaryUrl]},robots:{index:siteIndexable()&&indexableSourcePage(path),follow:siteIndexable(),noarchive:true},icons:{icon:'/bike-buyer/preview-icon.svg'},...(canonical?{alternates:{canonical}}:{})};
}
/** Intended-page SEO for private inspection only. No offers, ratings or invented address. */
export async function PreviewSeo({path,title,page,breadcrumbs}:{path:string;title?:string;page?:PreviewSnapshot;breadcrumbs?:Crumb[]}) {
  const origin=siteOrigin();
  const url=page?.path===path?origin+path:null;
  if(!url)return null;
  const crumbs:{name:string;url:string}[]=[{name:'Home',url:origin+'/'}];
  if(path==='/sell-my-bike-in-brighton/')crumbs.push({name:'Collection areas',url:origin+'/about-us/areas-we-serve/'},{name:'Brighton',url});
  else if(path==='/sell-your-bmw-motorcycle/')crumbs.push({name:'BMW motorcycles',url});
  else if(path.startsWith('/bike/')&&path!=='/bike/')crumbs.push({name:'Bike archive',url:origin+'/bike/'},{name:[...originalCopy,...additionalCopy].find(r=>r.path===path)?.heading??designPageTitle(path),url});
  if(path!=='/'&&crumbs.length===1)crumbs.push({name:title??stagedPage(path)?.h1??designPageTitle(path),url});
  const image=((page??stagedPage(path))?.modules.find(m=>m.type==='bb-article')?.fields.image as {src:string;width:number;height:number;title?:string;caption?:string}|undefined)??(path==='/'?heroPhotos[0]:undefined);
  const imageOrigin=origin;
  const resolvedCrumbs=breadcrumbs?.map(c=>({name:c.label,url:origin+c.path}))??crumbs;
  const sourceBlocks=page?preservedArticleBlocks(page):[];
  const questions=page?.type==='faq'?(sourceBlocks??[]).flatMap((b,i,all)=>{if(!/^h[2-4]$/.test(b.tag)||!b.text.includes('?'))return [];let end=i+1;while(end<all.length&&!/^h[2-4]$/.test(all[end].tag))end++;const answer=all.slice(i+1,end).map(x=>x.text).join(' ');return answer?[{'@type':'Question',name:b.text,acceptedAnswer:{'@type':'Answer',text:answer}}]:[];}):[];
  const graph=[
    {'@type':'Organization','@id':origin+'/#business',name:'Bike Buyer UK',legalName:'Sell Your Motorbike Ltd',url:origin+'/',telephone:bikeBuyerContact.telephone,email:bikeBuyerContact.email,contactPoint:{'@type':'ContactPoint',contactType:'customer service',telephone:bikeBuyerContact.telephone,email:bikeBuyerContact.email,hoursAvailable:bikeBuyerContact.hoursAvailable},logo:{'@type':'ImageObject',url:new URL('/bike-buyer/logo.webp',imageOrigin).href,width:218,height:32}},
    {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Bike Buyer UK',publisher:{'@id':origin+'/#business'},inLanguage:'en-GB'},
    {'@type':'WebPage','@id':url+'#webpage',url,name:title??designPageTitle(path),...(image?{primaryImageOfPage:{'@type':'ImageObject',url:new URL(image.src,imageOrigin).href,width:image.width,height:image.height,...('title' in image&&image.title?{name:image.title}:{}),...(image.caption?{caption:image.caption}:{})}}:{}),isPartOf:{'@id':origin+'/#website'},inLanguage:'en-GB',...(resolvedCrumbs.length>1?{breadcrumb:{'@id':url+'#breadcrumbs'}}:{})},
    ...(questions.length?[{'@type':'FAQPage','@id':url+'#faq',mainEntity:questions}]:[]),
    ...(resolvedCrumbs.length>1?[{'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:resolvedCrumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))}]:[]),
  ];
  return <script nonce={(await headers()).get('x-nonce')??undefined} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>;
}
