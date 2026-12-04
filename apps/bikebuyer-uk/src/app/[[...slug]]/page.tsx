import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';
import {BikeBuyerHomepageTemplate} from '@/components/bike-buyer/HomepageTemplate';
import {StagedPageTemplate} from '@/components/bike-buyer/StagedPageTemplate';
import {designMetadata} from '@/components/bike-buyer/PreviewSeo';
import {bikeBuyerSourceRedirect} from '@/content/bike-buyer-redirects';
import {sourceContext,sourcePage} from '@/content/site-snapshot';
import {archivePageNumber} from '@/content/bike-buyer-source-archive';
export const dynamic='force-dynamic';
type Props={params:Promise<{slug?:string[]}>;searchParams:Promise<{page?:string}>};
function routePath(slug:string[]=[]){return slug.length?`/${slug.join('/')}/`:'/';}
export async function generateMetadata({params,searchParams}:Props):Promise<Metadata>{const query=await searchParams;return designMetadata(routePath((await params).slug),Number(query.page)||1,query);}
export default async function Page({params,searchParams}:Props){
 const path=routePath((await params).slug);
 const alias=bikeBuyerSourceRedirect(path);
 if(alias&&sourcePage(alias))permanentRedirect(alias);
 const page=sourcePage(path);if(!page)notFound();
 const context=sourceContext();
 return path==='/'?<BikeBuyerHomepageTemplate page={page} context={context}/>:<StagedPageTemplate page={page} context={context} pageNumber={archivePageNumber((await searchParams).page)}/>;
}
