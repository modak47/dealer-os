import type {NextConfig} from 'next';
import assetAliases from './data/bike-buyer/asset-url-aliases.json';
import legacyMedia from './data/bike-buyer/legacy-media-routes.json';
import {siteIndexable} from './src/content/site-deployment';
const config:NextConfig={
 poweredByHeader:false,trailingSlash:true,reactStrictMode:true,turbopack:{root:process.cwd()},
 images:{qualities:[75,90],formats:['image/avif','image/webp'],deviceSizes:[360,390,480,640,750,828,1080,1200,1600,1920,2560]},
 async rewrites(){return [...assetAliases,...legacyMedia.map(({source,destination})=>({source,destination}))];},
 async headers(){return [{source:'/:path*',headers:[
  {key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
  {key:'X-Frame-Options',value:'SAMEORIGIN'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
  ...(!siteIndexable()?[{key:'X-Robots-Tag',value:'noindex, follow, noarchive'}]:[]),
 ]},{source:'/:path*',has:[{type:'host',value:'.*\\.vercel\\.app'}],headers:[{key:'X-Robots-Tag',value:'noindex, follow, noarchive'}]},
 {source:'/api/bike-buyer/:path*',headers:[{key:'Cache-Control',value:'private, no-store, max-age=0'},{key:'Referrer-Policy',value:'no-referrer'},{key:'X-Robots-Tag',value:'noindex, nofollow, noarchive'}]}];},
};
export default config;
