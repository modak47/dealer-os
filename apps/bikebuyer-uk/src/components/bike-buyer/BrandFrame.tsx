import {NavigationMenu} from './NavigationMenu';
import homepage from '../../../data/bike-buyer/homepage-draft.json';
import reviewSource from '../../../data/bike-buyer/review-provenance.json';
import type {HomepageContext} from './HomepageTemplate';
import {resolveBrandLink} from '@/content/brand-links';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { bikeBuyer, footerGroups } from '@/content/bike-buyer-home';
import { ContactDetails } from './ContactDetails';
import { designLink } from '@/content/bike-buyer-design-links';
import s from './home.module.css';

export function Arrow() { return <svg className={s.arrow} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" /></svg>; }
export function Wordmark({ priority = false }: { priority?: boolean }) { return <Image src="/bike-buyer/logo.webp" width={218} height={32} alt="Bike Buyer UK" className={s.brandLogo} priority={priority} unoptimized />; }
export function BrandLink({ id, base, children, className, context }: { context?:HomepageContext; id: string; base: string; children: ReactNode; className?: string }) {
  const href = context?resolveBrandLink(context.pages,context.brandId,id,{basePath:base||'/',availablePaths:context.availablePaths,allowNoindexPaths:context.allowNoindexPaths}):designLink(id, base);
  return href ? <a href={href} className={className}>{children}</a> : <span className={className}>{children}</span>;
}
export function PreviewHeader({ base,context }: { base: string;context?:HomepageContext }) {
  const reviews=(context?.contentPages?context.contentPages.find(p=>p.path==='/'):homepage)?.modules.find(m=>m.type==='bb-reviews');
  const rating=String(reviews?.fields.rating??'');
  return <><a className={s.skip} href="#bike-main">Skip to content</a><header className={s.header}><BrandLink context={context} id="/" base={base}><Wordmark priority /></BrandLink><nav className={s.desktopNav} aria-label="Main navigation">{bikeBuyer.navigation.map(n => <BrandLink context={context} key={n.label} id={n.id} base={base}>{n.label}</BrandLink>)}</nav>{/^[0-5](?:\.[0-9])?$/.test(rating)&&<a className={s.frameRating} href={reviewSource.businessUrl} title="Read Bike Buyer UK reviews on Google"><span aria-hidden="true">★★★★★</span><strong>{rating} out of 5</strong><small> on Google <span aria-hidden="true">→</span></small></a>}<BrandLink context={context} id="/get-a-valuation/" base={base} className={`${s.headerCta} bbuk-primary bbuk-header-cta`}>Get a valuation <Arrow /></BrandLink><NavigationMenu className={s.mobileMenu}><nav aria-label="Mobile navigation">{bikeBuyer.navigation.map(n => <BrandLink context={context} key={n.label} id={n.id} base={base}>{n.label}</BrandLink>)}<BrandLink context={context} id="/get-a-valuation/" base={base}>Get a valuation</BrandLink></nav></NavigationMenu></header></>;
}
export function PreviewFooter({ base,context }: { base: string;context?:HomepageContext }) {
  return <footer className={s.footer}><div className={s.footerTop}><div><Wordmark /><p>A trading name of Sell Your Motorbike Ltd.</p><ContactDetails /></div>{footerGroups.map(g => <details open className={s.footerGroup} key={g.title}><summary>{g.title}</summary><ul>{g.links.map(l => <li key={l.label}>{'anchor' in l ? <a href={`${base}${l.anchor}`}>{l.label}</a> : <BrandLink context={context} id={l.id!} base={base}>{l.label}</BrandLink>}</li>)}</ul></details>)}</div><div className={s.footerBottom}><span>© {new Date().getFullYear()} Bike Buyer UK</span><span>Personal offers · Free mainland collection</span><a href="#bike-main">Back to top ↑</a></div></footer>;
}
