import snapshots from '../../data/bike-buyer/staged-pages.json';
import type {PreviewSnapshot} from './cms-page-renderer';
import {applyLegalPageContent} from './bike-buyer-legal.ts';
import {applyAuditContentCorrections} from './bike-buyer-content-corrections.ts';
import {applyPhaseOneSeoCorrections} from './bike-buyer-phase-one-seo.ts';
import {applyPhaseTwoContentCorrections} from './bike-buyer-phase-two-content.ts';
import {applyLaunchContentCorrections} from './bike-buyer-launch-content.ts';
import editorialMedia from '../../data/bike-buyer/editorial-media-20261203.json';
import sourcePins from '../../data/bike-buyer/frontend-source-integrity.json';
import {withDistinctEditorialImages,type EditorialImageAsset} from './bike-buyer-editorial-images.ts';
/** Effective presentation overlays; the original 617 source snapshots stay byte-pinned. */
export const stagedPages=withDistinctEditorialImages(applyLaunchContentCorrections(applyPhaseTwoContentCorrections(applyPhaseOneSeoCorrections(applyAuditContentCorrections((snapshots as unknown as PreviewSnapshot[]).map(applyLegalPageContent))))),editorialMedia as readonly EditorialImageAsset[],sourcePins.files);
export const stagedPage=(path:string)=>stagedPages.find(p=>p.path===path);
export function explicitRelations(page:PreviewSnapshot){const links=page.modules.find(m=>m.type==='links')?.fields.items;return Array.isArray(links)?links as {pageId:string;label:string;relationship?:string}[]:[];}
export function relatedPurchases(page:PreviewSnapshot){return stagedPages.filter(p=>p.type==='purchase'&&p.path!==page.path&&explicitRelations(p).some(l=>l.pageId===page.path));}
