import type {PreviewSnapshot} from './cms-page-renderer';

/** Customer labels use the recorded display facts, never the historical URL slug. */
export function purchaseDisplay(page:Pick<PreviewSnapshot,'type'|'h1'>):{name:string;location:string|null}{
 if(page.type!=='purchase')return {name:page.h1,location:null};
 const facts=page.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in (.+)$/i);
 return facts?{name:facts[1].trim(),location:facts[2].split(',').map(place=>place.trim()).filter(Boolean).join(', ')}:{name:page.h1,location:null};
}
