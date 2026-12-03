import type {MetadataRoute} from 'next';
import {siteIndexable,siteOrigin} from '@/content/site-deployment';
export const dynamic='force-dynamic';
export default function robots():MetadataRoute.Robots{
 if(!siteIndexable())return {rules:{userAgent:'*',disallow:'/'}};
 return {rules:{userAgent:'*',allow:'/',disallow:['/api/','/get-a-valuation/']},sitemap:`${siteOrigin()}/sitemap.xml`};
}
