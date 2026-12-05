export const unsureAskingPrice='unsure';

/** Preserve previously accepted decimal bytes; only new formatted entries need cleaning. */
export function normaliseAskingPrice(value:unknown):string|undefined{
 if(value===undefined||typeof value==='string'&&!value.trim())return undefined;
 if(value===unsureAskingPrice)return unsureAskingPrice;
 if(typeof value!=='string'&&typeof value!=='number')throw new Error('invalid_price');
 const raw=String(value),plain=raw.trim().replace(/^£\s*/,'');
 if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(plain))throw new Error('invalid_price');
 const price=plain.replaceAll(',','');
 if(!Number.isFinite(Number(price))||Number(price)>10000000)throw new Error('invalid_price');
 return price;
}
