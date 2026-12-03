import snapshots from '../../data/bike-buyer/staged-pages.json';
import type {PreviewSnapshot} from './cms-page-renderer';
import {applyLegalPageContent} from './bike-buyer-legal.ts';
import {applyAuditContentCorrections} from './bike-buyer-content-corrections.ts';
/** Effective presentation overlays; the original 617 source snapshots stay byte-pinned. */
export const stagedPages=applyAuditContentCorrections((snapshots as unknown as PreviewSnapshot[]).map(applyLegalPageContent));
export const stagedPage=(path:string)=>stagedPages.find(p=>p.path===path);
export function explicitRelations(page:PreviewSnapshot){const links=page.modules.find(m=>m.type==='links')?.fields.items;return Array.isArray(links)?links as {pageId:string;label:string;relationship?:string}[]:[];}
export function relatedPurchases(page:PreviewSnapshot){return stagedPages.filter(p=>p.type==='purchase'&&p.path!==page.path&&explicitRelations(p).some(l=>l.pageId===page.path));}
