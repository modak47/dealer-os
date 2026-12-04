import type {MetadataRoute} from 'next';
import {siteIndexable,siteCanonicalOrigin} from '@/content/site-deployment';
export const dynamic='force-dynamic';
export default function robots():MetadataRoute.Robots{
 // Public noindex pages must remain crawlable so their directives can be read.
 return {rules:{userAgent:'*',allow:'/',disallow:'/api/'},...(siteIndexable()?{sitemap:`${siteCanonicalOrigin()}/sitemap.xml`}:{})};
}
