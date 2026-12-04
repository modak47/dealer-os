import {NextRequest,NextResponse} from 'next/server';
import {bikeBuyerWebsiteRedirect} from './content/bike-buyer-migration';
/** Same request-scoped CSP and private-photo optimizer protection as the source. */
export function proxy(request:NextRequest){
 if(request.nextUrl.pathname==='/_next/image'){
  try{let value=request.nextUrl.searchParams.get('url')??'';if(value.length>4096)throw new Error();for(let i=0;i<3&&/%[a-f0-9]{2}/i.test(value);i++)value=decodeURIComponent(value);if(new URL(value,request.url).pathname.toLowerCase().startsWith('/api/bike-buyer/photos/'))return new NextResponse(null,{status:403,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});}catch{return new NextResponse(null,{status:400});}
  return NextResponse.next();
 }
 const redirect=bikeBuyerWebsiteRedirect(request.nextUrl,request.method);
 if(redirect){const response=NextResponse.redirect(redirect.url,redirect.status);response.headers.set('X-Robots-Tag','noindex, follow');return response;}
 const nonce=Buffer.from(crypto.randomUUID()).toString('base64'),dev=process.env.NODE_ENV==='development';
 const csp=`default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev?" 'unsafe-eval'":''}; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'${dev?' ws:':''}; frame-src 'self'; frame-ancestors 'self'; form-action 'self'; base-uri 'none'; object-src 'none'`;
 const requestHeaders=new Headers(request.headers);requestHeaders.set('x-nonce',nonce);requestHeaders.set('Content-Security-Policy',csp);
 const response=NextResponse.next({request:{headers:requestHeaders}});response.headers.set('Content-Security-Policy',csp);response.headers.set('Cache-Control','private, no-store, max-age=0');response.headers.set('Pragma','no-cache');return response;
}
export const config={matcher:['/_next/image','/((?!api|_next/static|_next/image|bike-buyer/|favicon.ico|robots.txt|sitemap.xml).*)']};
