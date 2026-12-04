import {siteCanonicalOrigin,siteIndexable} from './site-deployment.ts';
import {bikeBuyerPermanentRedirect} from './bike-buyer-redirects.ts';

/** These URLs remain on their original host, including signed workers and frozen photos. */
export function preservedDeliveryOrAssetPath(path:string):boolean{
 return /^\/(?:api|_next|bike-buyer|wp-content)(?:\/|$)/.test(path)||/\.[a-z0-9]{1,8}\/?$/i.test(path);
}

/** Public GET/HEAD redirects only. Enabling the canonical host is a later, explicit cutover. */
export function bikeBuyerWebsiteRedirect(requestUrl:URL,method:string,environment:NodeJS.ProcessEnv=process.env):{url:string;status:301}|null{
 if(!['GET','HEAD'].includes(method.toUpperCase())||/^\/(?:api|_next|bike-buyer|wp-content)(?:\/|$)/.test(requestUrl.pathname))return null;
 const legacy=bikeBuyerPermanentRedirect(requestUrl.pathname,requestUrl.searchParams);
 const next=legacy?new URL(legacy.destination,requestUrl):new URL(requestUrl);
 if(next.pathname==='/'&&next.searchParams.has('page'))next.searchParams.delete('page');
 if(siteIndexable(environment)&&(legacy||!preservedDeliveryOrAssetPath(requestUrl.pathname))){
  const canonical=new URL(siteCanonicalOrigin());next.protocol=canonical.protocol;next.host=canonical.host;
 }
 return next.href===requestUrl.href?null:{url:next.href,status:301};
}
