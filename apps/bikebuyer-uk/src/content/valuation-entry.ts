export const valuationDraftKey = 'bbuk-valuation-autosave-v2';
export const valuationStartKey = 'bbuk-valuation-start-v1';
export const valuationLookupKey = 'bbuk-valuation-lookup-v1';
type Stored = {expires?:number;id?:string;answers?:Record<string,unknown>;payload?:{answers?:Record<string,unknown>;photos?:unknown[];saved?:unknown}};
export function hasValuationToResume(modern:Stored|null,legacy:Stored|null,now=Date.now()) {
  const meaningful=(answers?:Record<string,unknown>)=>Object.values(answers??{}).some(v=>typeof v==='string'?v.trim().length>0:v===true);
  const frozen=modern?.payload?.saved;const saved=!!(frozen&&typeof frozen==='object'&&'id' in frozen&&typeof frozen.id==='string'&&frozen.id);
  return !!(modern?.expires&&modern.expires>now&&(meaningful(modern.payload?.answers)||modern.payload?.photos?.length||saved)) ||
    !!(legacy?.expires&&legacy.expires>now&&(legacy.id||meaningful(legacy.answers)));
}
