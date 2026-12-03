import type {PreviewSnapshot} from './cms-page-renderer';
import {explicitRelations} from './bike-buyer-staging';
export const helpTopics=[
 {label:'Valuation & pricing',path:'/faqs/valuations-and-pricing/'},
 {label:'Payment & collection',path:'/faqs/payment-and-collection/'},
 {label:'Documents & DVLA',path:'/faqs/dvla-and-paperwork/'},
 {label:'Finance & problem bikes',path:'/faqs/problem-bikes/'},
 {label:'Fees & costs',path:'/faqs/fees-and-costs/'},
 {label:'Condition & bikes we buy',path:'/faqs/what-bikes-we-buy/'},
 {label:'Preparing your motorcycle',path:'/faqs/preparing-your-bike/'},
 {label:'How selling works',path:'/faqs/selling-process/'},
 {label:'Collection areas',path:'/faqs/nationwide-motorcycle-scooter-collection/'},
 {label:'Urgent sales',path:'/faqs/same-day-sales/'},
 {label:'Safety & trust',path:'/faqs/safety-and-trust/'},
 {label:'After the sale',path:'/faqs/after-the-sale/'},
 {label:'Dealer & trade options',path:'/faqs/dealer-options/'}
];
function stableHash(value:string){let h=2166136261;for(const c of value)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
/** Pure/stable per path, with first-pass make diversity. Never manufacture relevance or purchase dates. */
export function variedPurchases(pages:readonly PreviewSnapshot[],seed:string,count=6){const sorted=pages.filter(p=>p.type==='purchase').slice().sort((a,b)=>stableHash(seed+a.path)-stableHash(seed+b.path)||a.path.localeCompare(b.path)),seen=new Set<string>(),first:PreviewSnapshot[]=[],rest:PreviewSnapshot[]=[];
 for(const p of sorted){const make=explicitRelations(p).find(l=>/^\/sell-your-.*motorcycle/.test(l.pageId))?.pageId??p.path;if(seen.has(make))rest.push(p);else{seen.add(make);first.push(p);}}return [...first,...rest].slice(0,count);}
