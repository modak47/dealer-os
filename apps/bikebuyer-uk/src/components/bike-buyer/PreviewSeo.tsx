import {preservedArticleBlocks} from '@/content/bike-buyer-preservation';
import type {Crumb} from '@/content/bike-buyer-breadcrumbs';
import {bikeBuyerContact} from '@/content/bike-buyer-contact';
import {bikeBuyerCompany} from '@/content/bike-buyer-legal';
import {headers} from 'next/headers';
import {siteIndexable,siteOrigin,siteCanonicalOrigin} from '@/content/site-deployment';
import {indexableSourcePage,PUBLIC_VALUATION_PATH} from '@/content/site-snapshot';
import type {PreviewSnapshot} from '@/content/cms-page-renderer';
import {stagedPage} from '@/content/bike-buyer-staging';
import additionalCopy from '../../../data/bike-buyer/design-source-pages.json';
import homepage from '../../../data/bike-buyer/homepage-draft.json';
import originalCopy from '../../../data/bike-buyer/preview-source-copy.json';
import {heroPhotos} from '@/content/bike-buyer-photography';
import type { Metadata } from 'next';
import { designPageTitle } from '@/content/bike-buyer-design-links';
import {bikeBuyerIcons} from '@/content/bike-buyer-icons';

export function effectiveSeoTitle(path:string,pageNumber=1):string{
 const title=path==='/'?homepage.title:stagedPage(path)?.title??designPageTitle(path);
 return title+(path!=='/'&&path!==PUBLIC_VALUATION_PATH&&pageNumber>1?` — Page ${pageNumber}`:'');
}
export function canonicalPageUrl(path:string,pageNumber=1):string{
 return siteCanonicalOrigin()+path+(path!=='/'&&path!==PUBLIC_VALUATION_PATH&&pageNumber>1?`?page=${pageNumber}`:'');
}
export function designMetadata(path:string,pageNumber=1,requestQuery:Readonly<Record<string,unknown>>={}):Metadata {
  const assetOrigin=siteOrigin();
  const source=stagedPage(path);
  const canonical=canonicalPageUrl(path,pageNumber),title=effectiveSeoTitle(path,pageNumber);
  const stagedImage=source?.modules.find(m=>m.type==='bb-article')?.fields.image as {src:string;width:number;height:number;alt:string;title?:string;caption?:string}|undefined;
  const hero=path==='/'?heroPhotos[0]:undefined;
  const selectedImage=stagedImage??hero;
  const primaryUrl=new URL(selectedImage?.src??'/bike-buyer/social-preview.png',assetOrigin).href;
  const description=path==='/'?homepage.seo.description:source?.seo?.description || [...originalCopy,...additionalCopy].find(r=>r.path===path)?.description || '';
  // Only the clean public entry is eligible; query values are never copied into SEO output.
  const cleanPublicRequest=path!==PUBLIC_VALUATION_PATH||Object.keys(requestQuery).length===0;
  return {title:{absolute:title},description,openGraph:{title,description,url:canonical,siteName:'Bike Buyer UK',locale:'en_GB',type:'website',images:[{url:primaryUrl,width:selectedImage?.width??1200,height:selectedImage?.height??630,alt:selectedImage?.alt??'Bike Buyer UK — personal motorcycle offers, free mainland collection and payment before loading'}]},twitter:{card:'summary_large_image',title,description,images:[primaryUrl]},robots:{index:siteIndexable()&&indexableSourcePage(path)&&cleanPublicRequest,follow:true,noarchive:true},icons:bikeBuyerIcons,alternates:{canonical}};
}
/** Intended-page SEO for private inspection only. No offers, ratings or invented address. */
export async function PreviewSeo({path,title,page,breadcrumbs,pageNumber=1}:{path:string;title?:string;page?:PreviewSnapshot;breadcrumbs?:Crumb[];pageNumber?:number}) {
  const origin=siteCanonicalOrigin();
  const url=page?.path===path?canonicalPageUrl(path,pageNumber):null;
  if(!url)return null;
  const crumbs:{name:string;url:string}[]=[{name:'Home',url:origin+'/'}];
  if(path==='/sell-my-bike-in-brighton/')crumbs.push({name:'Collection areas',url:origin+'/about-us/areas-we-serve/'},{name:'Brighton',url});
  else if(path==='/sell-your-bmw-motorcycle/')crumbs.push({name:'BMW motorcycles',url});
  else if(path.startsWith('/bike/')&&path!=='/bike/')crumbs.push({name:'Bike archive',url:origin+'/bike/'},{name:[...originalCopy,...additionalCopy].find(r=>r.path===path)?.heading??designPageTitle(path),url});
  if(path!=='/'&&crumbs.length===1)crumbs.push({name:title??stagedPage(path)?.h1??designPageTitle(path),url});
  const image=((page??stagedPage(path))?.modules.find(m=>m.type==='bb-article')?.fields.image as {src:string;width:number;height:number;title?:string;caption?:string}|undefined)??(path==='/'?heroPhotos[0]:undefined);
  const imageOrigin=siteOrigin();
  const resolvedCrumbs=breadcrumbs?.map(c=>({name:c.label,url:c.path===path?url:origin+c.path}))??crumbs;
  const sourceBlocks=page?preservedArticleBlocks(page):[];
  const questions=page?.type==='faq'?(sourceBlocks??[]).flatMap((b,i,all)=>{if(!/^h[2-4]$/.test(b.tag)||!b.text.includes('?'))return [];let end=i+1;while(end<all.length&&!/^h[2-4]$/.test(all[end].tag))end++;const answer=all.slice(i+1,end).map(x=>x.text).join(' ');return answer?[{'@type':'Question',name:b.text,acceptedAnswer:{'@type':'Answer',text:answer}}]:[];}):[];
  const graph=[
    {'@type':'Organization','@id':origin+'/#business',name:'Bike Buyer UK',legalName:bikeBuyerCompany.name,url:origin+'/',identifier:{'@type':'PropertyValue',propertyID:'Companies House company number',value:bikeBuyerCompany.number},sameAs:[bikeBuyerCompany.registerUrl],address:bikeBuyerCompany.registeredOffice,telephone:bikeBuyerContact.telephone,email:bikeBuyerContact.email,contactPoint:{'@type':'ContactPoint',contactType:'customer service',telephone:bikeBuyerContact.telephone,email:bikeBuyerContact.email,hoursAvailable:bikeBuyerContact.hoursAvailable},logo:{'@type':'ImageObject',url:new URL('/bike-buyer/logo.webp',imageOrigin).href,width:218,height:32}},
    {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Bike Buyer UK',publisher:{'@id':origin+'/#business'},inLanguage:'en-GB'},
    {'@type':'Service','@id':origin+'/#motorcycle-buying',name:'Motorcycle and scooter buying',serviceType:'Personal motorcycle and scooter offers with collection by arrangement',provider:{'@id':origin+'/#business'},url:origin+'/',areaServed:['England','Scotland','Wales'].map(name=>({'@type':'AdministrativeArea',name})),description:'Personal offers for motorcycles and scooters. Free mainland collection by arrangement, with payment confirmed before loading.'},
    {'@type':'WebPage','@id':url+'#webpage',url,name:effectiveSeoTitle(path,pageNumber),...(image?{primaryImageOfPage:{'@type':'ImageObject',url:new URL(image.src,imageOrigin).href,width:image.width,height:image.height,...('title' in image&&image.title?{name:image.title}:{}),...(image.caption?{caption:image.caption}:{})}}:{}),isPartOf:{'@id':origin+'/#website'},about:{'@id':origin+'/#motorcycle-buying'},inLanguage:'en-GB',...(resolvedCrumbs.length>1?{breadcrumb:{'@id':url+'#breadcrumbs'}}:{})},
    ...(questions.length?[{'@type':'FAQPage','@id':url+'#faq',mainEntity:questions}]:[]),
    ...(resolvedCrumbs.length>1?[{'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:resolvedCrumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))}]:[]),
  ];
  return <script nonce={(await headers()).get('x-nonce')??undefined} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>;
}
