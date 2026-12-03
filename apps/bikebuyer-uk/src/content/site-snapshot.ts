import homepage from '../../data/bike-buyer/homepage-draft.json';
import registry from '../../data/bike-buyer/site-page-registry.json';
import {stagedPages} from './bike-buyer-staging.ts';
import type {PreviewSnapshot} from './cms-page-renderer';
import type {HomepageContext} from '../components/bike-buyer/HomepageTemplate';

/** Frozen RC701d1b4 source snapshot. Independent of the original CMS and database. */
export const sourcePages:readonly PreviewSnapshot[]=[homepage as PreviewSnapshot,...stagedPages.filter(page=>page.path!=='/')];
export const sourcePaths:readonly string[]=sourcePages.map(page=>page.path);
export function sourcePage(path:string):PreviewSnapshot|undefined{return sourcePages.find(page=>page.path===path);}
/** Independent SEO eligibility follows the actual copied route registry, not CMS draft flags. */
export function indexableSourcePage(path:string):boolean {
 const page=sourcePage(path);
 return Boolean(page&&page.type!=='valuation'&&registry.some(entry=>entry.id===path&&entry.brandId==='bike-buyer-uk'&&entry.state==='published'&&entry.indexable));
}
/** Match Sean's complete source-preview context, changing only its mount point. */
export function sourceContext():HomepageContext {
 return {brandId:'bike-buyer-uk',pages:registry,previewBase:'',availablePaths:sourcePaths};
}
