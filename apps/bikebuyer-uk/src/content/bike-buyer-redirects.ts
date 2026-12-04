import editorial from '../../data/bike-buyer/editorial-redirects.json' with {type:'json'};
import aliases from '../../data/bike-buyer/source-redirects.json' with {type:'json'};
import phaseTwo from '../../data/bike-buyer/phase-two-redirects-20261204.json' with {type:'json'};
import {MODEL_ARCHIVE_ALIASES} from './bike-buyer-model-aliases.ts';
import {canonicalInternalPath} from './brand-links.ts';
/** Owner approved the commercial scooter destination on 4 December 2026. */
const launchApprovedRedirects=[{from:'/sell-my-scooter/',to:'/sell-your-scooter/'}];
/** Exact reviewed aliases only; a duplicate source fails closed rather than silently choosing a target. */
const sourceRedirects=new Map<string,string|null>();
for(const {from,to}of [...aliases,...editorial,...MODEL_ARCHIVE_ALIASES,...phaseTwo,...launchApprovedRedirects])sourceRedirects.set(from,sourceRedirects.has(from)?null:to);
/** Source-observed aliases and explicitly reviewed equivalents; destination publication is checked by each caller. */
export function bikeBuyerSourceRedirect(path:string){const normalized=canonicalInternalPath(path),to=sourceRedirects.get(normalized);return typeof to==='string'&&/^\/(?:[a-z0-9-]+\/)*$/.test(to)&&to!==normalized?to:null;}

/** Current12-per-page destination bounds, pinned to199 purchases and37 guides by tests. */
export const LEGACY_PAGINATION_BOUNDS=Object.freeze({
 '/bike/':17,
 '/blog/':4,
});
export const LEGACY_OLD_PAGINATION_BOUNDS=Object.freeze({'/bike/':20,'/blog/':4});
/** Source page-one301 aliases retain their archive-root canonical destination.
 * Other old-page memberships checked4December2026 use maximum record overlap;
 * ties retain identity where possible, otherwise the nearest valid target page.
 * Full public-source evidence is test-only, never bundled into proxy. */
export const LEGACY_ARCHIVE_PAGE_MAP:Readonly<Record<'/bike/'|'/blog/',Readonly<Record<number,number>>>>=Object.freeze({
 '/bike/':Object.freeze({1:1,2:2,3:16,4:9,5:4,6:8,7:4,8:12,9:9,10:9,11:10,12:10,13:15,14:13,15:16,16:16,17:6,18:14,19:14,20:1}),
 '/blog/':Object.freeze({1:1,2:1,3:3,4:2}),
});
/** The three child sitemap filenames are the WordPress source's advertised sitemap families. */
export const LEGACY_SITEMAP_PATHS=Object.freeze(['/sitemap_index.xml','/post-sitemap.xml','/page-sitemap.xml','/bike-sitemap.xml'] as const);

/** Canonical spellings of the305 exact migration sources, before general host/query normalization.
 * Derived only from small approved alias tables and the original pagination bounds. */
export const BIKE_BUYER_EXPLICIT_REDIRECT_PATHS=Object.freeze([
 ...sourceRedirects.keys(),
 ...LEGACY_SITEMAP_PATHS,
 ...Object.entries(LEGACY_OLD_PAGINATION_BOUNDS).flatMap(([base,count])=>Array.from({length:count},(_,index)=>`${base}page/${index+1}/`)),
]);

/** Pure destination resolution; callers emit HTTP301 and decide canonical host independently.
 * Query parameters survive aliases; legacy page numbers replace only the page query. */
export function bikeBuyerPermanentRedirect(path:string,searchParams:URLSearchParams=new URLSearchParams()):{destination:string;status:301}|null{
 let destination=bikeBuyerSourceRedirect(path);
 if(!destination&&LEGACY_SITEMAP_PATHS.some(source=>path===source||path===source+'/'))destination='/sitemap.xml';
 const pagination=path.match(/^\/(bike|blog)\/page\/(\d+)\/?$/);
 const query=new URLSearchParams(searchParams);
 if(!destination&&pagination){
  const base=`/${pagination[1]}/` as keyof typeof LEGACY_PAGINATION_BOUNDS;
  const page=Number(pagination[2]);
  if(!Number.isSafeInteger(page)||page<1||page>LEGACY_OLD_PAGINATION_BOUNDS[base])return null;
  const targetPage=LEGACY_ARCHIVE_PAGE_MAP[base][page];
  if(!Number.isSafeInteger(targetPage)||targetPage<1||targetPage>LEGACY_PAGINATION_BOUNDS[base])return null;
  destination=base;query.delete('page');if(targetPage>1)query.set('page',String(targetPage));
 }
 if(!destination)return null;
 return {destination:destination+(query.size?'?'+query.toString():''),status:301};
}
