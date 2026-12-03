import type {HomepageContext} from './HomepageTemplate';
import {PreviewHeader,PreviewFooter} from './BrandFrame';
import s from './homepage-template.module.css';
export function BikeBuyerNotFound({base,context}:{base:string;context?:HomepageContext}){return <div className={s.site} data-brand="bike-buyer-uk"><PreviewHeader base={base} context={context}/><main id="bike-main"><section className={s.section}><p>404</p><h1>Let’s get you back on the road.</h1><p>We couldn’t find this page. Explore our motorcycle buying information or start a personal valuation.</p><p><a href={base||'/'}>Bike Buyer UK homepage →</a></p><p><a href={`${base}/get-a-valuation/`}>Tell us about your motorcycle →</a></p></section></main><PreviewFooter base={base} context={context}/></div>;}
