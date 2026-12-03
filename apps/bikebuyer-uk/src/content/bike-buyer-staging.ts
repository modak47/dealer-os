import snapshots from '../../data/bike-buyer/staged-pages.json';
import type {PreviewSnapshot} from './cms-page-renderer';
export const stagedPages=snapshots as unknown as PreviewSnapshot[];
export const stagedPage=(path:string)=>stagedPages.find(p=>p.path===path);
export function explicitRelations(page:PreviewSnapshot){const links=page.modules.find(m=>m.type==='links')?.fields.items;return Array.isArray(links)?links as {pageId:string;label:string;relationship?:string}[]:[];}
export function relatedPurchases(page:PreviewSnapshot){return stagedPages.filter(p=>p.type==='purchase'&&p.path!==page.path&&explicitRelations(p).some(l=>l.pageId===page.path));}
