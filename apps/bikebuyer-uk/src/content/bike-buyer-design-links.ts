import {bikeBuyerSourceRedirect} from './bike-buyer-redirects';
import staged from '../../data/bike-buyer/staged-pages.json';
import additionalCopy from '../../data/bike-buyer/design-source-pages.json';
import homepage from '../../data/bike-buyer/homepage-draft.json';
import sourceCopy from '../../data/bike-buyer/preview-source-copy.json';
import registry from '../../data/bike-buyer/site-page-registry.json';
import { resolveBrandLink } from './brand-links';

export const DESIGN_PATHS:readonly string[] = [
  ...staged.map(p=>p.path),
  '/',
  '/get-a-valuation/',
  '/sell-my-bike-in-brighton/',
  '/sell-your-bmw-motorcycle/',
  '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',
] as const;
export type DesignPath = typeof DESIGN_PATHS[number];
export function isDesignPath(path: string): path is DesignPath { return (DESIGN_PATHS as readonly string[]).includes(path); }
export function designLink(id: string, base: string): string | null {
  return resolveBrandLink(registry,'bike-buyer-uk',bikeBuyerSourceRedirect(id)??id,{basePath:base,availablePaths:DESIGN_PATHS});
}

export function designPageTitle(path: string): string {
  if(path==='/') return homepage.title;
  return [...staged,...sourceCopy,...additionalCopy].find(r=>r.path===path)?.title ?? 'Page not found | Bike Buyer UK';
}
