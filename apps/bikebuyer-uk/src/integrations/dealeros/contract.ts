import {normaliseAskingPrice,unsureAskingPrice} from '../../content/asking-price.ts';
/** DealerOS v1: deliberately shared validation; no credentials or transport in this module. */
export type Lead = Record<string, string | number | boolean | string[]> & {
  external_submission_id:string; submitted_at:string; fname:string; lname:string; email:string;
  phone:string; postcode:string; make:string; model:string; year:number; mileage:number;
  consent_terms:true; consent_source:string;
};
export class LeadValidationError extends Error {
  fields: Record<string,string>;
  constructor(fields:Record<string,string>){super('Please check the highlighted answers.');this.fields=fields;}
}
export const additionalFields:Record<string,string>={vehicle_type:'Vehicle type',mileage_unit:'Odometer unit',key_count:'Number of keys',master_key:'Master/red key',keyless:'Keyless fobs',v5c:'V5C',ownership_since:'Owned since',running:'Running condition',mechanical_faults:'Mechanical faults',cosmetic_damage:'Cosmetic damage',warning_lights:'Warning lights',accident_history:'Accident/write-off history',modifications:'Modifications',original_parts:'Original parts',finance_status:'Outstanding finance status',contact_preference:'Contact preference',availability:'Availability',service_date:'Last service date',service_mileage:'Odometer at last service',mot_advisories:'MOT advisories'};
const additionalLimits:Record<string,number>={service_date:10,service_mileage:80,mot_advisories:1000};
const textLimits:Record<string,number>={fname:100,lname:100,email:160,phone:20,postcode:12,make:80,model:120,reg:12,engine:60,colour:60,spare_keys:40,owner:120,bike_condition:500,damage:1000,history:1000,service:1000,extras:1000,mot:120,finance_information:2000,customer_message:4000};
export const requiredFields=['make','model','year','mileage','fname','lname','email','phone','postcode','consent_terms'] as const;
export function validateAnswers(input:unknown,now=new Date()):Record<string,string|number|boolean> {
  const errors:Record<string,string>={};
  if(!input||typeof input!=='object'||Array.isArray(input))throw new LeadValidationError({form:'Enter your motorcycle and contact details.'});
  const values=input as Record<string,unknown>,out:Record<string,string|number|boolean>={};
  const allowed=new Set([...Object.keys(additionalFields),...Object.keys(textLimits),'year','mileage','owners','price','consent_terms','consent_marketing']);
  for(const key of Object.keys(values))if(!allowed.has(key))errors[key]='Unsupported field.';
  for(const [key,max] of Object.entries({...textLimits,...Object.fromEntries(Object.keys(additionalFields).map(k=>[k,additionalLimits[k]??500]))})){
    const value=values[key];
    if(value===undefined||typeof value==='string'&&value.trim()==='')continue;
    if(typeof value!=='string'||value.trim().length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)){errors[key]=`Enter no more than ${max} characters.`;continue;}
    if(value.trim())out[key]=value.trim();
  }
  for(const [key,max,min] of [['year',now.getUTCFullYear()+1,1900],['mileage',2000000,0],['owners',100,0]] as const){
    const value=values[key];if(value===undefined||typeof value==='string'&&value.trim()==='')continue;
    if(!/^[0-9]+$/.test(String(value))||typeof value==='boolean'||Number(value)<min||Number(value)>max)errors[key]=`Enter a whole number from ${min} to ${max}.`;
    else out[key]=Number(value);
  }
  try{const price=normaliseAskingPrice(values.price);if(price!==undefined)out.price=price;}
  catch{errors.price='Enter a price in pounds, such as 3,500, or leave this blank.';}
  if(out.service_date){const date=String(out.service_date);if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date>now.toISOString().slice(0,10))errors.service_date='Enter a valid service date that is not in the future, or leave it blank.';}
  if(out.mileage_unit&&!['Miles','Kilometres'].includes(String(out.mileage_unit)))errors.mileage_unit='Choose miles or kilometres.';
  if(out.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(out.email)))errors.email='Enter a valid email address.';
  if(out.phone&&(!/^\+?[0-9 ()-]{10,20}$/.test(String(out.phone))||String(out.phone).replace(/\D/g,'').length<10))errors.phone='Enter a valid phone number.';
  if(out.postcode){const pc=String(out.postcode).toUpperCase().replace(/\s/g,'');if(!/^(GIR0AA|[A-PR-UWYZ][A-HK-Y0-9][A-HJKPSTUW0-9]?[ABEHMNPRVWXY0-9]?[0-9][ABD-HJLNP-UW-Z]{2})$/.test(pc))errors.postcode='Enter a valid UK postcode.';else out.postcode=pc.slice(0,-3)+' '+pc.slice(-3);}
  if(out.reg){out.reg=String(out.reg).toUpperCase();if(!/^[A-Z0-9 ]{1,12}$/.test(out.reg))errors.reg='Use letters, numbers and spaces.';}
  if(values.consent_terms!==true)errors.consent_terms='Please accept the terms and privacy notice to continue.';else out.consent_terms=true;
  if(values.consent_marketing!==undefined&&typeof values.consent_marketing!=='boolean')errors.consent_marketing='Choose whether to receive marketing.';
  out.consent_marketing=values.consent_marketing===true;
  for(const key of requiredFields)if(out[key]===undefined||out[key]==='')errors[key]??='This answer is required.';
  if(Object.keys(errors).length)throw new LeadValidationError(errors);
  return out;
}
export function createLead(answers:unknown,id:string,submittedAt:string,consentSource:string,now=new Date()):Lead {
  if(!/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,119}$/.test(id))throw new LeadValidationError({form:'Invalid submission reference.'});
  if(!/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(submittedAt)||!Number.isFinite(Date.parse(submittedAt))||Date.parse(submittedAt)>now.getTime()+300000)throw new LeadValidationError({form:'Invalid submission time.'});
  if(!consentSource||consentSource.length>500)throw new Error('Configure the accepted notice version.');
  const validated=validateAnswers(answers,now),provider={...validated};
  const details=Object.entries(additionalFields).filter(([k])=>validated[k]!==undefined).map(([k,label])=>`${label}: ${validated[k]}`);
  for(const k of Object.keys(additionalFields))delete provider[k];
  if(provider.price===unsureAskingPrice){delete provider.price;details.push("Asking price: I'm not sure — I'd like a valuation");}
  if(validated.mileage_unit==='Kilometres'){details.push(`Original odometer: ${validated.mileage} km (converted to miles for DealerOS)`);provider.mileage=Math.round(Number(validated.mileage)/1.609344);}
  if(details.length){provider.customer_message=[provider.customer_message,...details].filter(Boolean).join('\n');if(String(provider.customer_message).length>4000)throw new LeadValidationError({customer_message:'Combined optional details are too long. Please shorten the notes before sending.'});}
  const payload={...provider,external_submission_id:id,submitted_at:submittedAt,consent_source:consentSource,form_name:'Bike Buyer UK personal valuation',images:[]} as unknown as Lead;
  if(new TextEncoder().encode(JSON.stringify(payload)).length>32768)throw new LeadValidationError({form:'Your answers are too long. Please shorten your notes.'});
  return payload;
}
