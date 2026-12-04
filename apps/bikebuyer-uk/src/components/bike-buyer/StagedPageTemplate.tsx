import {ContactDetails} from './ContactDetails';
import {preservedArticleBlocks} from '@/content/bike-buyer-preservation';
import {helpTopics,variedPurchases} from '@/content/bike-buyer-help';
import {manufacturers} from '@/content/bike-buyer-home';
import media from '../../../data/bike-buyer/media-provenance.json';
import {bikeBuyerBreadcrumbs} from '@/content/bike-buyer-breadcrumbs';
import {bikeBuyerSourceRedirect} from '@/content/bike-buyer-redirects';
import {notFound} from 'next/navigation';
import Image from 'next/image';
import {createElement,type ReactNode} from 'react';
import type {PreviewSnapshot} from '@/content/cms-page-renderer';
import {resolveBrandLink} from '@/content/brand-links';
import {stagedPages,relatedPurchases,explicitRelations} from '@/content/bike-buyer-staging';
import {sourceArchivePurchases} from '@/content/bike-buyer-source-archive';
import {purchaseDisplay} from '@/content/bike-buyer-purchase-display';
import {uniquePurchaseNavigationLinks,verifiedPurchaseNavigation} from '@/content/bike-buyer-purchase-navigation';
import {articleLinkMatches} from '@/content/bike-buyer-article-links';
import {AUTO_TRADER_ARTICLE_PATH,AUTO_TRADER_ARTICLE_H1} from '@/content/bike-buyer-launch-content';
import type {HomepageContext} from './HomepageTemplate';
import {PreviewHeader,PreviewFooter} from './BrandFrame';
import {PreviewSeo} from './PreviewSeo';
import {ValuationJourney} from '../valuation/ValuationJourney';
import s from './homepage-template.module.css';
import d from './staged-page.module.css';
import e from './editorial-photo.module.css';
type Block={tag:string;text:string;links:{href:string;text:string}[]};
type Picture={src:string;width:number;height:number;alt:string;title?:string;caption?:string};
function target(path:string,c:HomepageContext){const canonical=c.brandId==='bike-buyer-uk'?bikeBuyerSourceRedirect(path):null;return resolveBrandLink(c.pages,c.brandId,canonical??path,c.previewBase!==undefined?{basePath:c.previewBase||'/',availablePaths:c.availablePaths,allowNoindexPaths:c.allowNoindexPaths}:undefined);}
function linkedText(block:Block,c:HomepageContext){
 const result:ReactNode[]=[];let cursor=0;
 for(const link of articleLinkMatches(block)){const at=link.start;result.push(block.text.slice(cursor,at));let href:string|null=null;
  try{const u=new URL(link.href,'https://www.bikebuyeruk.co.uk');if(['www.bikebuyeruk.co.uk','bikebuyeruk.co.uk'].includes(u.hostname))href=target(u.pathname,c);else if(['https:','mailto:','tel:'].includes(u.protocol))href=u.href;}catch{/* Keep unresolved source labels readable. */}
  result.push(href?<a key={`${at}-${result.length}`} href={href}>{link.text}</a>:link.text);cursor=link.end;
 }
 result.push(block.text.slice(cursor));return result;
}
// Match the existing container padding, grid gaps and column breakpoints.
const articleImageSizes='(max-width: 500px) calc(100vw - 40px), (max-width: 800px) calc(100vw - 64px), (max-width: 1060px) calc(100vw - 300px), 760px';
const gridImageSizes='(max-width: 500px) calc(100vw - 40px), (max-width: 800px) calc((100vw - 90px) / 2), (max-width: 1200px) calc((100vw - 116px) / 3), 362px';
function Picture({image,priority=false,sizes=articleImageSizes}:{image:Picture;priority?:boolean;sizes?:string}){return <Image src={image.src} alt={image.alt} title={image.title} width={image.width} height={image.height} sizes={sizes} style={{maxWidth:image.width,marginInline:'auto'}} priority={priority}/>;}
export function StagedPageTemplate({page,context:c,pageNumber=1}:{page:PreviewSnapshot;context:HomepageContext;pageNumber?:number}){
 const article=page.modules.find(m=>m.type==='bb-article'),fields=article?.fields??{},image=fields.image as Picture|undefined;
 const catalog=c.contentPages??stagedPages;
 const isArchive=page.type==='archive'||page.sourceArchive===true;
 const crumbs=bikeBuyerBreadcrumbs(page,catalog,path=>!!target(path,c));
 const base=c.previewBase??'',valuation=target('/get-a-valuation/',c),privacy=target('/privacy-policy/',c),terms=target('/terms-and-conditions/',c);
 let listings:PreviewSnapshot[]=[];
 if(page.sourceArchive){listings=sourceArchivePurchases(page,catalog);}
 else if(isArchive){
  listings=catalog.filter(p=>page.path==='/bike/'||page.path==='/explore-bikes/'?p.type==='purchase':page.path==='/blog/'?p.type==='guide':page.path==='/about-us/areas-we-serve/'?p.type==='location':p.type==='manufacturer'&&(page.path!=='/sell-your-scooter/'||p.path.includes('scooter')));
 }else listings=c.contentPages?catalog.filter(p=>p.type==='purchase'&&p.path!==page.path&&explicitRelations(p).some(l=>l.pageId===page.path)):relatedPurchases(page);
 // Staged source pages are not a license to leak other tenants' catalogue records.
 if(!isArchive&&['faq','guide','company'].includes(page.type)&&!listings.length)listings=variedPurchases(catalog,page.path);
 listings=listings.filter(p=>!!target(p.path,c));
 const pages=Math.max(1,Math.ceil(listings.length/12)),current=Math.max(1,Math.min(pageNumber,pages));
 if(!Number.isInteger(pageNumber)||pageNumber<1||pageNumber>pages||!isArchive&&pageNumber>1)notFound();
 const selected=isArchive?listings.slice((current-1)*12,current*12):listings.slice(0,6);
 const related=uniquePurchaseNavigationLinks(page.type==='archive'?[]:explicitRelations(page).filter(l=>!l.pageId.startsWith('/bike/')&&target(l.pageId,c)).sort((a,b)=>{const rank=(r:typeof a)=>r.relationship==='geography-parent'?-2:r.relationship==='relevant-faq'?4:r.relationship==='nearby-location'?3:r.pageId.startsWith('/sell-your-')?0:r.pageId.startsWith('/bike-model/')?1:r.pageId.startsWith('/bike-place/')||r.pageId.startsWith('/sell-my-bike-in-')?2:5;return rank(a)-rank(b);}),path=>target(path,c));
 const navigation=verifiedPurchaseNavigation(page,catalog),navigationLinks=navigation.links.filter(link=>target(link.pageId,c));
 const purchase=page.type==='purchase'?purchaseDisplay(page):null;
 const visibleBlocks=preservedArticleBlocks(page);
 // Keep this approved long heading on the same mobile phrase lines in the
 // fallback and loaded fonts; every other heading retains its natural wrapping.
 const articleHeadingPhrases=['Auto Trader','Bike Valuation:','How Much Is My','Motorbike Worth?'];
 const articleHeadingText=page.path===AUTO_TRADER_ARTICLE_PATH&&page.h1===AUTO_TRADER_ARTICLE_H1&&articleHeadingPhrases.join(' ')===page.h1?articleHeadingPhrases.join('\n'):null;
 const renderBlocks=()=>visibleBlocks.map((b,i)=>{const tag=['p','h2','h3','h4','li'].includes(b.tag)?b.tag:'p';return createElement(tag==='li'?'ul':tag,{key:i},tag==='li'?<li>{linkedText(b,c)}</li>:linkedText(b,c));});
 return <div className={s.site} data-brand="bike-buyer-uk"><PreviewHeader base={base} context={c}/><main id="bike-main"><PreviewSeo path={page.path} title={page.title} page={page} breadcrumbs={crumbs} pageNumber={current}/>
 {page.type==='valuation'?<><ValuationJourney heading={page.h1} intro={typeof fields.intro==='string'?fields.intro:undefined} privacyUrl={privacy} termsUrl={terms} contactUrl={target('/about-us/contact-us/',c)} faqUrl={target('/faqs/',c)}/>{visibleBlocks.length>0&&<section className={`${d.container} ${d.content}`} aria-label="About your motorcycle valuation"><article>{renderBlocks()}</article></section>}</>:<>
 <header className={d.intro}><div className={d.container}><nav aria-label="Breadcrumb">{crumbs.map((crumb,i)=><span key={crumb.path}>{i>0&&<span aria-hidden="true"> / </span>}{i<crumbs.length-1&&target(crumb.path,c)?<a href={target(crumb.path,c)!}>{crumb.label}</a>:<span aria-current="page">{crumb.label}</span>}</span>)}</nav><h1 className={articleHeadingText?d.articleHeading:undefined}>{articleHeadingText??page.h1}</h1>{page.type==='purchase'?<p>A motorcycle bought by Bike Buyer UK.</p>:page.type!=='legal'&&<p>Personal offers. Free mainland collection. Payment before loading.</p>}{valuation&&page.type!=='legal'&&<a href={valuation} className={`${s.button} bbuk-primary`}>Request a personal valuation →</a>}</div></header>
 {page.path==='/about-us/contact-us/'&&<section className={`${d.container} ${d.contactActions}`} aria-label="Contact Bike Buyer UK"><ContactDetails/></section>}
 {page.path==='/faqs/'&&<section className={`${d.container} ${d.helpTopics}`} aria-label="FAQ topics"><h2>Find answers about selling your motorcycle</h2><div>{helpTopics.filter(t=>target(t.path,c)).map(t=><a key={t.path} href={target(t.path,c)!}>{t.label} →</a>)}</div></section>}
 {(visibleBlocks.length>0||image||related.length>0)&&<div className={`${d.container} ${d.content}`}>
 <article aria-label="Motorcycle buying information">{purchase&&<dl className={d.purchaseFacts}><div><dt>Motorcycle</dt><dd>{purchase.name}</dd></div>{purchase.location&&<div><dt>Collection location</dt><dd>{purchase.location}</dd></div>}{related.filter(l=>/^\/sell-your-|^\/bike-model\/|^\/sell-my-bike-in-/.test(l.pageId)).slice(0,4).map(l=><div key={l.pageId}><dt>{l.pageId.startsWith('/sell-your-')?'Manufacturer':l.pageId.startsWith('/bike-model/')?'Purchase gallery':'Collection area'}</dt><dd><a href={target(l.pageId,c)!}>{l.label}</a></dd></div>)}</dl>}{image&&<figure className={d.primaryImage}><Picture image={image} priority/>{image.caption&&<figcaption className={e.caption}>{image.caption}</figcaption>}</figure>}
 {renderBlocks()}
 </article>
 {related.length>0&&<aside className={d.related}><h2>Useful next steps</h2><ul>{related.slice(0,12).map(l=><li key={l.pageId}><a href={target(l.pageId,c)!}>{l.label} →</a></li>)}</ul></aside>}
 </div>}
 {navigationLinks.length>0&&<section className={`${d.container} ${d.contextFaq}`} aria-label="Related purchase galleries"><h2>{navigation.heading}</h2><ul>{navigationLinks.map(link=><li key={link.pageId}><a href={target(link.pageId,c)!}>{link.label} →</a></li>)}</ul></section>}
 {['manufacturer','model','location'].includes(page.type)&&related.some(l=>l.relationship==='relevant-faq')&&<section className={`${d.container} ${d.contextFaq}`}><h2>Valuation, collection and payment questions</h2><p>Find out how a personal offer works and what to prepare before selling your motorcycle.</p><ul>{related.filter(l=>l.relationship==='relevant-faq').map(l=><li key={l.pageId}><a href={target(l.pageId,c)!}>{l.label} →</a></li>)}</ul></section>}
 {selected.length>0&&<section className={`${d.container} ${d.listing}`}><h2>{isArchive?page.sourceArchive?'Motorcycles and scooters we’ve bought':page.path==='/bike/'||page.path==='/explore-bikes/'?'Motorcycles and scooters we’ve bought':page.path==='/blog/'?'Selling guides':page.path==='/about-us/areas-we-serve/'?'Collection areas':'Find your motorcycle brand':['faq','guide','company'].includes(page.type)?'Motorcycles & scooters we’ve bought':'Related motorcycle purchases'}</h2><div className={d.grid}>{selected.map(p=>{const display=purchaseDisplay(p);const brand=manufacturers.find(m=>m.id===p.path||p.path.startsWith(m.id.replace(/-(?:motorcycle|scooter)\/$/,'-'))),logo=brand?media.find(m=>m.id===brand.image):null;const image:Picture|undefined=p.type==='manufacturer'?(logo?{src:logo.path,width:logo.width,height:logo.height,alt:brand!.name}:undefined):p.modules.find(m=>m.type==='bb-article')?.fields.image as Picture|undefined;const relations=uniquePurchaseNavigationLinks(p.type==='manufacturer'?[]:explicitRelations(p).filter(l=>l.pageId!==p.path&&(/sell-your-.*(?:motorcycle|scooter)/.test(l.pageId)||l.pageId.startsWith('/sell-my-bike-in-'))&&target(l.pageId,c)),path=>target(path,c));return <article key={p.path} className={p.type==='manufacturer'?d.brandCard:undefined}>{image&&(image.caption&&p.type!=='purchase'?<figure className={e.thumbnail}><a href={target(p.path,c)!} tabIndex={-1} aria-hidden="true"><Picture image={image} sizes={p.type==='manufacturer'?'76px':gridImageSizes}/></a><figcaption className={e.caption}>{image.caption}</figcaption></figure>:<a href={target(p.path,c)!} tabIndex={-1} aria-hidden="true"><Picture image={image} sizes={p.type==='manufacturer'?'76px':gridImageSizes}/></a>)}<div><h3><a href={target(p.path,c)!}>{display.name}</a></h3>{p.type==='purchase'&&display.location&&<p className={d.purchaseLocation}>Collected in {display.location}</p>}<a href={target(p.path,c)!}>{p.type==='purchase'?'View purchased motorcycle':p.type==='manufacturer'?p.h1:'Read more'} →</a>{relations.length>0&&<ul>{relations.slice(0,2).map(l=><li key={l.pageId}><a href={target(l.pageId,c)!}>{l.label} →</a></li>)}</ul>}</div></article>;})}</div>
 {isArchive&&pages>1&&<nav aria-label="Pagination" className={d.pagination}>{current>1&&<a rel="prev" href={`${target(page.path,c)}?page=${current-1}`}>← Previous</a>}<span>Page {current} of {pages}</span>{current<pages&&<a rel="next" href={`${target(page.path,c)}?page=${current+1}`}>Next →</a>}</nav>}
 </section>}
 {valuation&&page.type!=='legal'&&<section className={d.cta}><div className={d.container}><h2>Sell your motorbike to Bike Buyer UK</h2><p>Tell us about your motorcycle or scooter for a personal offer.</p><a href={valuation} className={`${s.button} bbuk-primary`}>Enter your make &amp; model →</a></div></section>}
 </>}
 </main><PreviewFooter base={base} context={c}/></div>;
}
