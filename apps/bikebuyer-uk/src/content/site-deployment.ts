/** This standalone deployment has no CMS publication or authentication dependency. */
export const PRODUCTION_CANONICAL_ORIGIN='https://www.bikebuyeruk.co.uk';
/** SEO identity is prepared independently of the current delivery/receipt origin. */
export function siteCanonicalOrigin():string{return PRODUCTION_CANONICAL_ORIGIN;}
export function siteOrigin(environment:NodeJS.ProcessEnv=process.env):string {
 const value=environment.BBUK_PUBLIC_ORIGIN||'https://bikebuyer-uk-production.vercel.app';
 try {
  const url=new URL(value);
  if(!/^https:\/\/[^/?#]+\/?$/i.test(value)||/[\s\\]/.test(value)||url.username||url.password||url.protocol!=='https:'||url.pathname!=='/'||url.search||url.hash)throw new Error();
  return url.origin;
 }catch{throw new Error('BBUK_PUBLIC_ORIGIN must be an HTTPS origin without credentials, path, query or fragment.');}
}
/** Keep the separate address out of search until its intended domain is approved. */
export function siteIndexable(environment:NodeJS.ProcessEnv=process.env):boolean {
 return environment.BBUK_PUBLIC_INDEXABLE==='true'&&environment.VERCEL_ENV==='production'&&siteOrigin(environment)===PRODUCTION_CANONICAL_ORIGIN;
}
