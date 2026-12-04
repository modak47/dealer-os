import type {MetadataRoute} from 'next';
import {siteIndexable,siteCanonicalOrigin} from '@/content/site-deployment';
import {sourcePages,indexableSourcePage} from '@/content/site-snapshot';
export const dynamic='force-dynamic';
export default function sitemap():MetadataRoute.Sitemap{
 if(!siteIndexable())return [];
 return sourcePages.filter(page=>indexableSourcePage(page.path)).map(page=>({url:`${siteCanonicalOrigin()}${page.path}`}));
}
