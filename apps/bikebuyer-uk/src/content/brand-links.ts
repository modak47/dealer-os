export type BrandPage = { id: string; brandId: string; url: string; state: string; indexable: boolean };
/** Exact entity/page IDs only. Never guess a route or fall through to another brand. */
export function resolveBrandLink(pages: readonly BrandPage[], brandId: string, pageId: string, environment?: {basePath:string;availablePaths?:readonly string[];allowNoindexPaths?:readonly string[]}): string | null {
  const matches = pages.filter(page => page.id === pageId && page.brandId === brandId && page.state === 'published' && (page.indexable||environment?.allowNoindexPaths?.includes(page.id)));
  if (matches.length !== 1) return null;
  try {
    const url = new URL(matches[0].url);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if(environment){
      if(!/^\/[a-zA-Z0-9/_-]*$/.test(environment.basePath)||environment.basePath.startsWith('//'))return null;
      if(environment.availablePaths&&!environment.availablePaths.includes(url.pathname))return null;
      return (environment.basePath.replace(/\/$/,'')+(url.pathname==='/'?'':url.pathname))||'/';
    }
    return url.href;
  } catch { return null; }
}
