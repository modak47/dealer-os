import {NavigationMenu} from './NavigationMenu';
import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';
import type { PreviewModule, PreviewSnapshot } from '@/content/cms-page-renderer';
import type { BrandPage } from '@/content/brand-links';
import { resolveBrandLink } from '@/content/brand-links';
import { archiveRecords, selectArchiveRecords } from '@/content/bike-buyer-archive';
import { homepagePurchaseCards } from '@/content/homepage-purchase-cards';
import { stagedPages } from '@/content/bike-buyer-staging';
import originalMedia from '../../../data/bike-buyer/media-provenance.json';
import editorialMedia from '../../../data/bike-buyer/editorial-media-20261203.json';
import { footerGroups } from '@/content/bike-buyer-home';
import { ContactDetails } from './ContactDetails';
import { MobileValuationLink, ValuationAction } from './MobileValuationLink';
import { ReviewCarousel } from './ReviewCarousel';
import { PurchaseCarousel, type PurchaseSlide } from './PurchaseCarousel';
import {HeroPhotoCarousel} from './HeroPhotoCarousel';
import {heroPhotos} from '@/content/bike-buyer-photography';
import { HomepageValuation } from './HomepageValuation';
import { PreviewSeo } from './PreviewSeo';
import s from './homepage-template.module.css';

type Row = Record<string, unknown>;
const media=[...editorialMedia,...originalMedia];
const text=(v:unknown)=>typeof v==='string'?v:'';
const rows=(v:unknown):Row[]=>Array.isArray(v)?v.filter((x):x is Row=>!!x&&typeof x==='object'&&!Array.isArray(x)):[];
const strings=(v:unknown):string[]=>Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'):[];
export type HomepageContext={brandId:string;pages:readonly BrandPage[];previewBase?:string;availablePaths?:readonly string[];contentPages?:readonly PreviewSnapshot[];allowNoindexPaths?:readonly string[]};
const Arrow=()=> <span aria-hidden="true">→</span>;
function hrefFor(id:string,c:HomepageContext) {
  return resolveBrandLink(c.pages,c.brandId,id,c.previewBase!==undefined?{basePath:c.previewBase||'/',availablePaths:c.availablePaths,allowNoindexPaths:c.allowNoindexPaths}:undefined);
}
function PageLink({id,c,children,className}:{id:string;c:HomepageContext;children:ReactNode;className?:string}) {
  const href=hrefFor(id,c);return href?<a className={className} href={href}>{children}</a>:<span className={className}>{children}</span>;
}
function Photo({id,alt,priority=false,className,editorial=false,sizes='(max-width: 700px) calc(100vw - 48px), (max-width: 1000px) 45vw, (max-width: 1440px) 30vw, 420px'}:{id:string;alt:string;priority?:boolean;className?:string;editorial?:boolean;sizes?:string}) {
  const m=media.find(x=>x.id===id);if(editorial&&(!m||!('usage' in m)||typeof m.usage!=='string'||!['source-photograph','licensed-stock-photograph'].includes(m.usage)||!('generated'in m)||m.generated!==false))return null;return m?<Image className={className} src={m.path} width={m.width} height={m.height} alt={alt} priority={priority} quality={id==='hero-cutout'||id.startsWith('editorial-hero')||id==='hero-triumph-street-twin-photo'?90:75} sizes={sizes}/>:null;
}
function PhotoCaption({id}:{id:string}) {
  const asset=media.find(x=>x.id===id);
  return asset&&'caption'in asset&&typeof asset.caption==='string'?<figcaption>{asset.caption}</figcaption>:null;
}
function Icon({type}:{type:string}) {return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{type==='offer'?<><path d="M3 17 17 3h11v11L14 28Z"/><circle cx="23" cy="8" r="1.5"/></>:type==='van'?<><path d="M3 8h17v17H3zM20 14h5l5 7v4H20M1 13h6M1 18h5"/><circle cx="9" cy="25" r="3" fill="white"/><circle cx="24" cy="25" r="3" fill="white"/></>:type==='payment'?<><rect x="3" y="6" width="26" height="21" rx="2"/><path d="M3 12h26M8 21h7"/></>:<><path d="M8 3h10l7 7v19H8zM18 3v8h7M12 17h9m-9 6h9"/></>}</svg>}
function reviewUrl(value:unknown){try{const u=new URL(text(value));return u.protocol==='https:'&&(['share.google','maps.google.com'].includes(u.hostname)||(u.hostname==='www.google.com'&&u.pathname.startsWith('/maps/')))?u.href:undefined;}catch{return undefined;}}
function GoogleReviewBadge({rating,compact=false}:{rating:string;compact?:boolean}){return <a href="#customer-reviews" className={`${s.googleReviewBadge} ${compact?s.headerReviewBadge:''}`}><span className={s.badgeStars} aria-hidden="true">★★★★★</span><span><strong>{rating} out of 5</strong><small>on Google <Arrow/></small></span></a>;}
function ReviewBody({body}:{body:string}){if(body.length<=240)return <blockquote><p>{body}</p></blockquote>;const end=body.lastIndexOf(' ',180);const excerpt=body.slice(0,end>120?end:180);return <blockquote><p className={s.reviewExcerpt}>{excerpt}…</p><details className={s.reviewFull}><summary>Read full review</summary><p>{body}</p></details></blockquote>;}
function Module({module,page,c}:{module:PreviewModule;page:PreviewSnapshot;c:HomepageContext}) {
  const f=module.fields,items=rows(f.items),heading=text(f.heading),body=text(f.body);
  const practical=module.type==='bb-hero'?page.modules.find(m=>m.visible&&m.type==='bb-practical'):undefined;
  if(module.type==='bb-hero')return <section className={s.hero} aria-labelledby="hero-heading"><div className={s.heroBackdrop} aria-hidden="true"/><div className={s.heroInner}>
    <div className={s.heroCopy}><h1 id="hero-heading">{page.h1==='Sell your motorbike with Bike Buyer UK'?<><span>Sell your</span>{' '}<span>motorbike</span>{' '}<span className={s.heroBrandLine}>with Bike Buyer UK</span></>:page.h1}</h1>{text(f.proposition)&&<p className={s.proposition}>{text(f.proposition)}</p>}<p className={s.heroIntro}>{body}</p></div>
    <div className={s.heroPanel}><h2>Get a valuation</h2><p>Start with your registration, or enter your bike details.</p><HomepageValuation valuationUrl={hrefFor('/get-a-valuation/',c)} idPrefix="hero" contactUrl={hrefFor('/about-us/contact-us/',c)}/><p className={s.panelNote}>Free personal valuation · No obligation</p>{page.modules.find(m=>m.visible&&m.type==='bb-reviews')&&<GoogleReviewBadge rating={text(page.modules.find(m=>m.visible&&m.type==='bb-reviews')?.fields.rating)}/>}</div>
    <HeroPhotoCarousel photos={heroPhotos}/>
    <div className={s.heroTrust}><ul className={s.reassurances}>{strings(f.reassurances).map((x,i)=><li key={x}><span aria-hidden="true"><Icon type={i===0?'offer':i===1?'van':'payment'}/></span><div><strong>{x}</strong><small>{body.split(/(?<=\.)\s+/)[i]??''}</small></div></li>)}</ul>{practical&&<PageLink c={c} id={text(practical.fields.documentPageId)} className={s.paperworkBenefit}><Icon type="document"/><span><strong>{text(practical.fields.documentHeading)}</strong><small>{text(practical.fields.documentLinkLabel)} <Arrow/></small></span></PageLink>}</div>
  </div></section>;
  if(module.type==='bb-reviews')return <section id="customer-reviews" className={`${s.section} ${s.reviews}`} aria-labelledby="reviews-heading"><div className={s.sectionHeading}><div><h2 id="reviews-heading">{heading}</h2><p>{body}</p>{text(f.asOf)&&<p className={s.reviewSnapshot}>Google profile: {text(f.rating)}/5{typeof f.reviewCount==='number'?` from ${f.reviewCount} reviews`:''} · Snapshot {text(f.asOf)}</p>}</div><a href={reviewUrl(f.sourceUrl)} className={s.reviewSummary}><strong>{text(f.rating)}<small> / 5</small></strong><span>Google reviews <Arrow/></span></a></div><ReviewCarousel count={items.length}>{items.map((r,i)=><figure key={text(r.importKey)||i} className={s.reviewCard} role="group" aria-roledescription="slide" aria-label={`Review ${i+1} of ${items.length}`}><div className={s.reviewStars} role="img" aria-label={`${typeof r.rating==='number'?r.rating:5} out of 5 stars`}><span aria-hidden="true">★★★★★</span></div>{text(r.body)?<ReviewBody body={text(r.body)}/>:<p>No written comment.</p>}<figcaption><strong>{text(r.name)}</strong><a href={reviewUrl(r.sourceUrl)} rel="nofollow">View reviewer on Google <Arrow/></a></figcaption></figure>)}</ReviewCarousel></section>;
  if(module.type==='bb-process')return <section className={`${s.section} ${s.process}`} id="how-it-works"><h2>{heading}</h2><ol className={s.processGrid}>{items.map((r,i)=><li key={i}><figure className={s.editorialPhoto}><Photo id={text(r.imageId)} alt={text(r.alt)} editorial className={s.processPhoto}/><PhotoCaption id={text(r.imageId)}/></figure><div className={s.processCaption}><span className={s.number}>{String(i+1).padStart(2,'0')}</span><div><h3>{text(r.title)}</h3><p>{text(r.body)}</p><PageLink c={c} id={text(r.pageId)} className={s.underlined}>{text(r.linkLabel)} <Arrow/></PageLink></div></div></li>)}</ol></section>;
  if(module.type==='bb-purchases') {
    const allowed=new Set(strings(f.recordIds));const records=selectArchiveRecords(archiveRecords.filter(r=>allowed.has(r.id)),{brandId:c.brandId,count:3});
    const cards=c.brandId==='bike-buyer-uk'?homepagePurchaseCards(c.contentPages??stagedPages,media,records).flatMap((record):PurchaseSlide[]=>{
      const href=hrefFor(record.pageId,c);if(!href)return [];
      const {id,title,image,locationLabel,makeLabel,locationPageLabel}=record;const card={id,title,image,locationLabel,makeLabel,locationPageLabel};
      return [{...card,href,makeHref:record.makePageId?hrefFor(record.makePageId,c)??null:null,locationHref:record.locationPageId?hrefFor(record.locationPageId,c)??null:null}];
    }):[];
    return cards.length?<section className={`${s.section} ${s.purchases}`}><div className={s.sectionHeading}><div><h2>{heading}</h2><p>{body}</p></div><PageLink c={c} id={text(f.pageId)} className={s.underlined}>{text(f.linkLabel)} <Arrow/></PageLink></div><PurchaseCarousel cards={cards} purchaseLabel={text(f.purchaseLinkLabel)} manufacturerLabel={text(f.manufacturerLinkLabel)} locationLabel={text(f.locationLinkLabel)}/><div className={s.inlineCta}><div><h3>{text(f.ctaHeading)}</h3><p>{text(f.ctaBody)}</p></div><a href="#valuation" className={`${s.button} bbuk-primary`}>{text(f.ctaLinkLabel)} <Arrow/></a></div></section>:null;
  }
  if(module.type==='bb-manufacturers')return <section className={s.soft}><div className={s.section} id="manufacturers"><h2>{heading}</h2><p className={s.sectionIntro}>{body}</p><div className={s.makeGrid}>{items.map(r=><PageLink c={c} key={text(r.pageId)} id={text(r.pageId)} className={s.make}><Photo id={text(r.imageId)} alt="" sizes="52px"/><span><strong>{text(r.title)}</strong><small>{text(r.linkLabel)} <Arrow/></small></span></PageLink>)}</div><div className={s.hubLinks}>{rows(f.moreLinks).map(r=><PageLink key={text(r.pageId)} c={c} id={text(r.pageId)}>{text(r.label)} <Arrow/></PageLink>)}</div></div></section>;
  if(module.type==='bb-practical')return <section className={s.section}><p className={s.eyebrow}>THE PRACTICAL DETAILS</p><h2>{heading}</h2><p className={s.sectionIntro}>{body}</p><div className={s.practicalGrid}>{items.map(r=><article key={text(r.title)}><span className={s.icon}><Icon type={text(r.icon)}/></span><h3>{text(r.title)}</h3><p>{text(r.body)}</p><PageLink c={c} id={text(r.pageId)} className={s.underlined}>{text(r.linkLabel)} <Arrow/></PageLink></article>)}</div><div className={s.paperwork}><strong>{text(f.documentHeading)}</strong><PageLink c={c} id={text(f.documentPageId)} className={s.underlined}>{text(f.documentLinkLabel)} <Arrow/></PageLink></div></section>;
  if(module.type==='bb-team')return <section className={`${s.section} ${s.team}`} id="about"><figure className={s.teamPhoto}><Photo id={text(f.imageId)} alt={text(f.alt)} editorial sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1440px) 45vw, 614px"/><PhotoCaption id={text(f.imageId)}/></figure><div><p className={s.eyebrow}>PEOPLE WHO KNOW MOTORCYCLES</p><h2>{heading}</h2><p>{body}</p><PageLink c={c} id={text(f.pageId)} className={s.underlined}>{text(f.linkLabel)} <Arrow/></PageLink><PageLink c={c} id={text(f.contactPageId)} className={`${s.underlined} ${s.teamContact}`}>{text(f.contactLinkLabel)} <Arrow/></PageLink></div></section>;
  if(module.type==='bb-areas')return <section className={s.soft}><div className={s.section} id="areas"><div className={s.sectionHeading}><div><h2>{heading}</h2><p>{body}</p></div><PageLink c={c} id={text(f.pageId)} className={s.underlined}>{text(f.linkLabel)} <Arrow/></PageLink></div><div className={s.areaGrid}>{items.map(r=><PageLink c={c} key={text(r.pageId)} id={text(r.pageId)} className={s.area}><h3>{text(r.title)} <Arrow/></h3><p>{text(r.body)}</p><span className={s.underlined}>{text(r.linkLabel)}</span></PageLink>)}</div><div className={s.paperwork}><strong>{text(f.featuredTitle)}</strong><PageLink c={c} id={text(f.featuredPageId)} className={s.underlined}>{text(f.featuredLinkLabel)} <Arrow/></PageLink></div></div></section>;
  if(module.type==='bb-guides')return <section className={s.section} id="guides"><div className={s.sectionHeading}><h2>{heading}</h2><PageLink c={c} id={text(f.pageId)} className={s.underlined}>{text(f.linkLabel)} <Arrow/></PageLink></div><div className={s.threeGrid}>{items.map(r=><article className={s.guide} key={text(r.pageId)}><figure className={s.editorialPhoto}><PageLink c={c} id={text(r.pageId)}><Photo id={text(r.imageId)} alt={text(r.alt)} editorial/></PageLink><PhotoCaption id={text(r.imageId)}/></figure><h3><PageLink c={c} id={text(r.pageId)}>{text(r.title)}</PageLink></h3><PageLink c={c} id={text(r.pageId)} className={s.underlined}>{text(r.linkLabel)} <Arrow/></PageLink></article>)}</div></section>;
  if(module.type==='faq')return <section className={`${s.section} ${s.faq}`}><div><h2>{heading}</h2><p>{body}</p><PageLink c={c} id={text(f.pageId)} className={s.underlined}>{text(f.linkLabel)} <Arrow/></PageLink></div><div>{items.map((r,i)=><details key={text(r.question)} open={i===0}><summary>{text(r.question)}<span aria-hidden="true">+</span></summary><p>{text(r.answer)}</p><PageLink c={c} id={text(r.pageId)} className={s.underlined}>{text(r.linkLabel)} <Arrow/></PageLink></details>)}</div></section>;
  if(module.type==='bb-cta')return <section className={s.finalCta} id="valuation"><div><h2>{heading}</h2><p>{body}</p></div><HomepageValuation valuationUrl={hrefFor('/get-a-valuation/',c)} idPrefix="footer" contactUrl={hrefFor('/about-us/contact-us/',c)}/></section>;
  if(module.type==='links'){const related=items.filter(r=>hrefFor(text(r.pageId),c));return related.length?<section className={s.section}><h2>{heading}</h2><p>{body}</p><ul>{related.map((r,i)=><li key={i}><PageLink c={c} id={text(r.pageId)}>{text(r.label)}</PageLink></li>)}</ul></section>:null;}
  if(module.type==='body')return <section className={`${s.section} ${s.editorial}`}><h2>{heading}</h2><p>{body}</p></section>;
  return <section className={s.section}><p>Section unavailable: {module.type}. Review this saved module in the CMS.</p></section>;
}
export function BikeBuyerHomepageTemplate({page,context}:{page:PreviewSnapshot;context:HomepageContext}) {
  const c=context;
  const nav=[['How it works','how-it-works'],['Manufacturers','manufacturers'],['Areas','areas'],['Guides','guides'],['About','about']];
  const itemSections=new Set(['bb-process','bb-manufacturers','bb-practical','bb-areas','bb-guides','bb-reviews','faq']);
  const visible=page.modules.filter(m=>m.visible && (!itemSections.has(m.type)||rows(m.fields.items).length>0));
  const availableNav=nav.filter(([,id])=>visible.some(m=>m.id===id||id==='about'&&m.id==='team'||id==='how-it-works'&&m.id==='process'));
  const valuationTarget='#hero-valuation';
  return <div className={s.site} data-brand="bike-buyer-uk"><a className={s.skip} href="#bike-main">Skip to content</a><header className={s.header}><div className={s.headerInner}><PageLink c={c} id="/" className={s.logo}><Image src="/bike-buyer/logo.webp" width={218} height={32} alt="Bike Buyer UK" priority unoptimized/></PageLink><nav className={s.desktopNav} aria-label="Main navigation">{availableNav.map(([label,id])=><a href={`#${id}`} key={id}>{label}</a>)}<PageLink c={c} id="/faqs/">FAQs</PageLink></nav><ValuationAction href={valuationTarget} resumeHref={hrefFor('/get-a-valuation/',c)} className={`${s.button} ${s.headerCta} bbuk-primary bbuk-header-cta`}/><NavigationMenu className={s.mobileMenu}><nav aria-label="Mobile navigation">{availableNav.map(([label,id])=><a href={`#${id}`} key={id}>{label}</a>)}<PageLink c={c} id="/faqs/">FAQs</PageLink><a href={valuationTarget}>Get a valuation</a></nav></NavigationMenu></div></header><main id="bike-main"><PreviewSeo path="/" title={page.title} page={page}/>{visible.map(module=><Fragment key={module.id}><Module module={module} page={page} c={c}/></Fragment>)}</main><MobileValuationLink resumeHref={hrefFor('/get-a-valuation/',c)}/><footer className={s.footer}><div className={s.footerGrid}><div><Image src="/bike-buyer/logo.webp" width={218} height={32} alt="Bike Buyer UK" unoptimized/><p>A trading name of Sell Your Motorbike Ltd.</p><ContactDetails /></div>{footerGroups.map(g=><div key={g.title}><h2>{g.title}</h2><ul>{g.links.map(l=><li key={l.label}><PageLink c={c} id={l.id!}>{l.label}</PageLink></li>)}</ul></div>)}</div><div className={s.footerBottom}><span>© {new Date().getFullYear()} Bike Buyer UK</span><a href="#bike-main">Back to top ↑</a></div></footer></div>;
}
