'use client';
import {useValuationDraft,type DraftPayload} from './useValuationDraft';
import {valuationLookupKey} from '@/content/valuation-entry';
import {LEGACY_VALUATION_NOTICE} from '@/content/valuation-notice';
import { useEffect, useMemo, useRef, useState } from 'react';
import { additionalFields, LeadValidationError, validateAnswers } from '@/integrations/dealeros/contract';
import s from './valuation.module.css';
import {PhotoUploader} from './PhotoUploader';
import {MakeModelFields,useMakeModelCatalogue} from './MakeModelFields';
import {TechnicalTroublePanel} from '../bike-buyer/TechnicalTroublePanel';
import type {PhotoReference} from '@/integrations/dealeros/photos';
import {RegistrationPlate} from '../bike-buyer/RegistrationPlate';
import {applyVehiclePrefill} from '@/content/valuation-prefill';
import {createFrozenEnquiry} from '@/content/valuation-submission';
import {unsureAskingPrice} from '@/content/asking-price';
import type {VehiclePrefill} from '@/integrations/dealeros/vrm-core';
const storageKey='bbuk-valuation-draft-v1';
type Answers=Record<string,string|boolean>;
type Saved={reference?:string;noticeVersion?:string;photos?:PhotoReference[];photoToken?:string;answers:Answers;id?:string;submittedAt?:string;token?:string;state?:string;expires:number};
const stages=['Your motorcycle','Condition & history','Photos','Your details'];
const fieldsByStep=[['vehicle_type','mileage_unit','key_count','master_key','keyless','v5c','ownership_since','reg','make','model','year','mileage','engine','colour','owners','spare_keys','owner'],['running','mechanical_faults','cosmetic_damage','warning_lights','accident_history','modifications','original_parts','finance_status','bike_condition','damage','history','service','service_date','service_mileage','mot','mot_advisories','extras','finance_information','price','customer_message'],[],['contact_preference','availability','fname','lname','email','phone','postcode','consent_terms','consent_marketing']];
export function ValuationJourney({privacyUrl,termsUrl,contactUrl,faqUrl,heading:pageHeading='Tell us about your motorcycle',intro='All brands, ages and conditions. A personal offer, free mainland collection and payment before loading.'}:{privacyUrl:string|null;termsUrl:string|null;contactUrl:string|null;faqUrl?:string|null;heading?:string;intro?:string}){
 const [answers,setAnswers]=useState<Answers>({}),[step,setStep]=useState(0),[errors,setErrors]=useState<Record<string,string>>({}),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[saved,setSaved]=useState<Saved|null>(null),[storageAvailable,setStorageAvailable]=useState(true);
 const [technicalTrouble,setTechnicalTrouble]=useState(false),[statusTrouble,setStatusTrouble]=useState(false);
 const [marketingChosen,setMarketingChosen]=useState(false);
 const [photoBusy,setPhotoBusy]=useState(false),[pendingPhotoCount,setPendingPhotoCount]=useState(0);
 const lookupButton=useRef<HTMLButtonElement>(null);
 const [photos,setPhotos]=useState<PhotoReference[]>([]),[photoToken,setPhotoToken]=useState('');
 const catalogue=useMakeModelCatalogue(String(answers.make??''),String(answers.model??''));
 const [lookupAvailable,setLookupAvailable]=useState<boolean|null>(null),[lookupBusy,setLookupBusy]=useState(false),[lookupMessage,setLookupMessage]=useState(''),[candidate,setCandidate]=useState<VehiclePrefill|null>(null),[lookupCooldown,setLookupCooldown]=useState(0);
 const lookupRequest=useRef<AbortController|null>(null),lookupGeneration=useRef(0),looking=useRef(false);
 useEffect(()=>{const controller=new AbortController();fetch('/api/bike-buyer/vrm-lookup',{signal:controller.signal,cache:'no-store'}).then(r=>r.ok?r.json():null).then(value=>setLookupAvailable(value?.available===true)).catch(()=>setLookupAvailable(false));return()=>{controller.abort();lookupRequest.current?.abort();};},[]);
 useEffect(()=>{if(!lookupCooldown)return;const timer=setTimeout(()=>setLookupCooldown(0),Math.max(0,lookupCooldown-Date.now()));return()=>clearTimeout(timer);},[lookupCooldown]);
 const heading=useRef<HTMLHeadingElement>(null),sending=useRef(false);
 const draftPayload=useMemo(()=>({answers,photos,photoToken,step,saved,pendingPhotoCount}),[answers,photos,photoToken,step,saved,pendingPhotoCount]);
 const latestDraft=useRef<DraftPayload>(draftPayload);useEffect(()=>{latestDraft.current=draftPayload;},[draftPayload]);
 const draft=useValuationDraft(draftPayload,value=>{latestDraft.current={...value,pendingPhotoCount:value.pendingPhotoCount??0};setPendingPhotoCount(value.pendingPhotoCount??0);setAnswers(value.answers);setMarketingChosen(false);setPhotos(value.photos);setPhotoToken(value.photoToken);setStep(value.step);setSaved(value.saved as Saved|null);});
 function changePhotoDraft(patch:Partial<Pick<typeof draftPayload,'photos'|'photoToken'|'pendingPhotoCount'>>){if(patch.pendingPhotoCount!==undefined)patch={...patch,pendingPhotoCount:Math.max(0,Math.min(10,patch.pendingPhotoCount))};const next={...latestDraft.current,...patch};latestDraft.current=next;draft.saveLocal(next);if(patch.photos)setPhotos(patch.photos);if(patch.photoToken!==undefined)setPhotoToken(patch.photoToken);if(patch.pendingPhotoCount!==undefined)setPendingPhotoCount(patch.pendingPhotoCount);}
 const ready=draft.ready;
 useEffect(()=>{if(!ready||lookupAvailable===null||saved)return;try{const request=JSON.parse(sessionStorage.getItem(valuationLookupKey)??'null');if(!request)return;if(request.expires<=Date.now()){sessionStorage.removeItem(valuationLookupKey);return;}if(request.reg!==String(answers.reg??'').replace(/\s/g,'').toUpperCase())return;sessionStorage.removeItem(valuationLookupKey);if(lookupAvailable)lookupButton.current?.click();}catch{/* Manual entry is always available. */}},[ready,lookupAvailable,answers.reg,saved]);
 // Legacy submitted receipts remain for compatibility; unfinished recovery now uses local + backend drafts.
 function persist(value:Saved|{answers:Answers}){draft.saveLocal({...draftPayload,answers:value.answers,saved:'id' in value&&value.id?value:null});try{sessionStorage.setItem(storageKey,JSON.stringify(value));}catch{setStorageAvailable(false);}}
 function move(next:number){setStep(next);setErrors({});setNotice('');setTechnicalTrouble(false);requestAnimationFrame(()=>heading.current?.focus());}
 function update(key:string,value:string|boolean){if(saved)return;if(key==='reg'){cancelLookup();setLookupMessage('');}if(key==='consent_marketing')setMarketingChosen(value===true);setAnswers(a=>key==='finance_status'&&value!=='Yes'?{...a,[key]:value,finance_information:''}:{...a,[key]:value});setErrors(e=>{const rest={...e};delete rest[key];return rest;});}
 function chooseMakeModel(value:{make:string;model:string}){if(saved)return;setAnswers(a=>({...a,...value}));setErrors(e=>{const rest={...e};delete rest.make;delete rest.model;return rest;});}
 function cancelLookup(){lookupGeneration.current++;lookupRequest.current?.abort();looking.current=false;setLookupBusy(false);setCandidate(null);}
 function enterManually(){cancelLookup();setLookupMessage('Enter or correct your bike details below. Your existing answers have been kept.');requestAnimationFrame(()=>document.getElementById('valuation-make')?.focus());}
 async function runLookup(){
  if(looking.current||busy||saved||Date.now()<lookupCooldown)return;
  const registration=String(answers.reg??'').replace(/\s/g,'').toUpperCase();
  if(!/^[A-Z0-9]{2,8}$/.test(registration)){setErrors(e=>({...e,reg:'Enter a valid UK registration, or continue with manual entry.'}));document.getElementById('valuation-reg')?.focus();return;}
  looking.current=true;setLookupBusy(true);setCandidate(null);setLookupMessage('Looking up your registration…');
  const generation=++lookupGeneration.current,controller=new AbortController();lookupRequest.current=controller;const timer=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch('/api/bike-buyer/vrm-lookup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({registration}),signal:controller.signal});
   const result=await response.json();if(generation!==lookupGeneration.current)return;
   if(!response.ok){if(response.status===429){const seconds=Number(response.headers.get('Retry-After'));setLookupCooldown(Date.now()+Math.min(86400,Number.isFinite(seconds)&&seconds>0?seconds:60)*1000);}setLookupMessage(response.status===404?'We could not find that registration. Please enter your bike details manually.':response.status===429?'Registration lookup has reached its current limit. Please enter your bike details manually.':'Registration lookup is unavailable. Your answers are safe; enter your bike details manually.');return;}
   if(result.ok!==true||!result.vehicle||result.vehicle.reg!==registration||result.dry_run===true)throw new Error('lookup_not_confirmed');
   setCandidate(result.vehicle);setLookupMessage('Check these details match your motorcycle before using them. Missing details and mileage must be entered by you.');
  }catch{if(generation===lookupGeneration.current)setLookupMessage('Registration lookup is unavailable. Your answers are safe; enter your bike details manually.');}
  finally{clearTimeout(timer);if(generation===lookupGeneration.current){looking.current=false;setLookupBusy(false);}}
 }
 function acceptVehicle(){if(!candidate||saved)return;setAnswers(a=>applyVehiclePrefill(a,candidate));setErrors(e=>{const next={...e};for(const key of ['reg','make','model','year','engine','colour'])delete next[key];return next;});setCandidate(null);setLookupMessage('Bike details added. Please confirm or correct all answers below, including your current mileage. This lookup is not a valuation or a vehicle history check.');requestAnimationFrame(()=>document.getElementById('valuation-make')?.focus());}
 function field(key:string,label:string,opts:{required?:boolean;type?:string;max?:number;hint?:string;area?:boolean;auto?:string;choices?:string[];suggestions?:string[]}={}){
  return <div className={opts.area?s.wide:undefined} key={key}><label htmlFor={`valuation-${key}`}>{label}{opts.required?' *':' (optional)'}</label>{opts.choices?<select id={`valuation-${key}`} value={String(answers[key]??'')} onChange={e=>update(key,e.target.value)} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`error-${key}`:undefined}><option value="">Please choose</option>{answers[key]&&!opts.choices.includes(String(answers[key]))&&<option>{String(answers[key])}</option>}{opts.choices.map(v=><option key={v}>{v}</option>)}</select>:opts.area?<textarea id={`valuation-${key}`} rows={3} maxLength={opts.max} value={String(answers[key]??'')} onChange={e=>update(key,e.target.value)} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`error-${key}`:undefined}/>:key==='reg'?<RegistrationPlate id="valuation-reg" value={String(answers.reg??'')} onChange={e=>update('reg',e.target.value)} aria-invalid={!!errors.reg} aria-describedby={errors.reg?'error-reg':'hint-reg'}/>:<input id={`valuation-${key}`} list={opts.suggestions?.length?`choices-${key}`:undefined} type={opts.type==='number'?'text':opts.type??'text'} inputMode={opts.type==='number'?'numeric':undefined} autoComplete={opts.auto??'off'} maxLength={opts.max??120} value={String(answers[key]??'')} onChange={e=>update(key,e.target.value)} aria-required={opts.required} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`error-${key}`:opts.hint?`hint-${key}`:undefined}/>}{opts.suggestions&&<datalist id={`choices-${key}`}>{opts.suggestions.map(v=><option value={v} key={v}/>)}</datalist>} {opts.hint&&<small id={`hint-${key}`}>{opts.hint}</small>}{errors[key]&&<p className={s.error} id={`error-${key}`}>{errors[key]}</p>}</div>;
 }
 function check(keys?:readonly string[]){
  if(!saved&&(!keys||keys.includes('make'))&&catalogue.blockingMessage){setErrors({model:catalogue.blockingMessage});setTimeout(()=>{const input=document.getElementById(catalogue.requiresReview?'valuation-catalogue-review':'valuation-model') as HTMLInputElement|null;(input&&!input.disabled?input:document.getElementById('valuation-catalogue-help'))?.focus();},0);return false;}
  try{validateAnswers(answers);return true;}catch(error){if(error instanceof LeadValidationError){const selected=Object.fromEntries(Object.entries(error.fields).filter(([key])=>!keys||keys.includes(key)));setErrors(selected);if(Object.keys(selected).length){setTimeout(()=>{const input=document.getElementById(`valuation-${Object.keys(selected)[0]}`);let parent=input?.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.setAttribute('open','');parent=parent.parentElement;}input?.focus();},0);return false;}return true;}return false;}
 }
 async function refreshStatus(value:Saved){
  setBusy(true);setStatusTrouble(false);try{const response=await fetch(`/api/bike-buyer/enquiries/${encodeURIComponent(value.id!)}`,{headers:{'x-submission-token':value.token!},cache:'no-store',signal:AbortSignal.timeout(10000)});const result=await response.json();if(!response.ok)throw new Error(result.error);const next={...value,state:result.state,reference:result.reference??value.reference};setSaved(next);persist(next);setNotice('Status checked.');}catch{setStatusTrouble(true);setNotice('We could not check delivery just now. Keep your reference and try again.');}finally{setBusy(false);}
 }
 async function send(){if(pendingPhotoCount>0){setNotice('Review unsaved photographs before sending, or explicitly remove those selections.');return;}
  if(sending.current||busy)return;
  for(const [index,keys] of fieldsByStep.entries()){if(!check(keys)){setStep(index);return;}}
  if(!check())return;
  if(!privacyUrl||!termsUrl){setNotice('The terms and privacy notice must be available before this form can accept enquiries.');return;}
  sending.current=true;setBusy(true);setNotice('');setTechnicalTrouble(false);setStatusTrouble(false);
  const value:Saved=saved??{...createFrozenEnquiry({...answers,consent_marketing:marketingChosen&&answers.consent_marketing===true}),photos,photoToken},token=value.token!;
  let responseError:string|undefined;
  try{
   // Preserve exact answers/reference BEFORE a request; ambiguous failures must reuse these.
   persist(value);setSaved(value);
   const response=await fetch('/api/bike-buyer/enquiries',{method:'POST',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json','x-submission-token':token,...(value.photoToken?{'x-upload-token':value.photoToken}:{})},body:JSON.stringify({answers:value.answers,id:value.id,submittedAt:value.submittedAt,noticeVersion:value.noticeVersion??LEGACY_VALUATION_NOTICE,photos:value.photos??[]})});
   const result=await response.json();
   if(!response.ok){
    if([400,413,415].includes(response.status)){setTechnicalTrouble(false);setSaved(null);persist({...value,id:undefined,submittedAt:undefined,token:undefined});}else setTechnicalTrouble(true);
    if(result.fields){setErrors(result.fields);const first=Object.keys(result.fields)[0];const at=fieldsByStep.findIndex(v=>v.includes(first));if(at>=0)setStep(at);}
    responseError=typeof result.error==='string'?result.error:'We could not confirm receipt. Retry using the same reference.';throw new Error('submission_not_confirmed');
   }
   const next={...value,state:result.state,reference:result.reference??value.reference};setTechnicalTrouble(false);setStatusTrouble(false);setSaved(next);persist(next);requestAnimationFrame(()=>heading.current?.focus());
  }catch{if(!responseError)setTechnicalTrouble(true);setNotice(responseError??'We could not confirm receipt. Keep this tab open and retry using the same enquiry reference. Your answers are retained.');}
  finally{setBusy(false);sending.current=false;}
 }
 function clear(){if(busy||photoBusy)return;if(!window.confirm('Clear these saved answers and start a new enquiry? This does not cancel an enquiry already sent or whose receipt is uncertain.'))return;catalogue.review(false);setStatusTrouble(false);setTechnicalTrouble(false);cancelLookup();setLookupMessage('');try{sessionStorage.removeItem(storageKey);}catch{/* In-memory state is still cleared. */}setSaved(null);setAnswers({});setMarketingChosen(false);setPhotos([]);setPhotoToken('');move(0);draft.clear();}
 const financeField=field('finance_information','Finance details',{area:true,max:2000,hint:'An approximate settlement amount or any details you would like to explain. This is optional.'});
 const extrasField=field('extras','Previously saved fitted extras',{area:true,max:1000});
 const received=saved?.state==='pending'||saved?.state==='delivered'||saved?.state==='failed';
 return <section className={s.journey} aria-busy={busy}>
  <p className={s.eyebrow}>PERSONAL MOTORBIKE VALUATION</p><h1>{pageHeading}</h1><p>{intro}</p>
  {!received&&<><ol className={s.progress} aria-label="Valuation progress">{stages.map((label,i)=><li key={label} aria-current={step===i?'step':undefined}><span>{i+1}</span>{label}</li>)}</ol><p className={s.step}>Step {step+1} of 4 · Required answers are marked *</p></>}
  <h2 ref={heading} tabIndex={-1}>{received?saved?.state==='delivered'?'Your enquiry has been delivered':saved?.state==='failed'?'Your enquiry needs attention':'Your enquiry is safely saved':stages[step]}</h2>
  {!ready?<p role="status" className={s.loadingAnswers}>Loading your answers…</p>:received?<div className={s.confirmation}><p>{saved?.state==='delivered'?'Bike Buyer UK has received your details for a personal review. This is an enquiry, not an instant valuation or a confirmed sale.':saved?.state==='failed'?'Your answers are saved, but delivery needs attention. Please contact the team with your reference; do not submit the same enquiry again.':'Your enquiry is saved securely and is waiting to be forwarded to the team. Delivery has not yet been confirmed.'}</p><p>Reference: <strong>{saved?.reference??saved?.id}</strong></p>{saved?.state!=='delivered'&&<button className="bbuk-primary" onClick={()=>refreshStatus(saved!)} disabled={busy}>Check delivery status</button>}{contactUrl&&<a href={contactUrl}>Contact Bike Buyer UK →</a>}<button className={`${s.secondary} bbuk-secondary`} onClick={clear} disabled={busy}>Clear this tab’s answers (does not cancel your enquiry)</button></div>:<form noValidate onSubmit={e=>{e.preventDefault();if(lookupBusy||photoBusy||pendingPhotoCount>0&&step>=2)return;if(step<3){if(check(fieldsByStep[step]))move(step+1);}else void send();}}>
   <fieldset disabled={busy||!!saved}><legend className={s.srOnly}>{stages[step]}</legend><div className={s.grid}>
    {step===0&&<><div className={s.wide}>{field('reg','Registration',{max:12,hint:'Registration is optional. You can always enter your bike details manually.'})}{lookupAvailable&&<div className={s.lookupActions}><button ref={lookupButton} className="bbuk-primary" type="button" onClick={()=>void runLookup()} disabled={lookupBusy||lookupCooldown!==0}>{lookupBusy?'Looking up…':lookupCooldown!==0?'Lookup limit reached':'Look up registration'}</button><button type="button" className={`${s.secondary} bbuk-secondary`} onClick={enterManually}>Enter bike details manually</button></div>}{lookupMessage&&<p role="status" className={s.lookupNotice}>{lookupMessage}</p>}{candidate&&<div className={s.lookupResult}><h3>Check your motorcycle details</h3><dl>{(['reg','make','model','year','engine','colour'] as const).filter(key=>candidate[key]!==undefined).map(key=><div key={key}><dt>{({reg:'Registration',engine:'Engine capacity (cc)'} as Record<string,string>)[key]??key}</dt><dd>{String(candidate[key])}</dd></div>)}</dl><button className="bbuk-primary" type="button" onClick={acceptVehicle}>Use these bike details</button></div>}</div><MakeModelFields idPrefix="valuation" make={String(answers.make??'')} model={String(answers.model??'')} onChange={chooseMakeModel} catalogue={catalogue} required errors={errors} contactUrl={contactUrl} wideClassName={s.wide} helpClassName={s.catalogueHelp} reviewClassName={s.checkbox} errorClassName={s.error}/>{field('year','Year',{required:true,type:'number',max:4})}{field('mileage',answers.mileage_unit==='Kilometres'?'Mileage (km)':'Mileage (miles)',{required:true,type:'number',max:7,hint:'Enter the odometer reading; choose kilometres below if needed.'})}
     {field('mileage_unit','Odometer unit',{choices:['Miles','Kilometres']})}
     {field('engine','Engine capacity (cc)',{max:60})}
     {field('colour','Colour',{max:60})}
     {field('owners','Previous owners',{type:'number',max:3})}
     {field('key_count','Number of keys',{choices:['0','1','2','3 or more',"Don't know"]})}
     {field('owner','Are you the registered keeper?',{choices:['Yes','No — selling on their behalf']})}
    </>}
    {step===1&&<>
     <div className={`${s.wide} ${s.askingPrice}`}>
      <label htmlFor="valuation-price">What are you looking to get for your bike? <span className={s.optionalLabel}>(optional)</span></label>
      <p id="hint-price">Give us an idea of what you&apos;re hoping to receive.</p>
      <div className={s.currencyInput}><span aria-hidden="true">£</span><input id="valuation-price" aria-label="What are you looking to get for your bike? (optional, in pounds)" type="text" inputMode="decimal" maxLength={20} placeholder="e.g. 3,500" value={answers.price===unsureAskingPrice?'':String(answers.price??'')} disabled={answers.price===unsureAskingPrice} onChange={event=>update('price',event.target.value)} aria-invalid={!!errors.price} aria-describedby={errors.price?'hint-price error-price':'hint-price'}/></div>
      <label className={s.checkbox}><input type="checkbox" checked={answers.price===unsureAskingPrice} onChange={event=>update('price',event.target.checked?unsureAskingPrice:'')}/><span>I&apos;m not sure — I&apos;d like a valuation</span></label>
      {errors.price&&<p className={s.error} id="error-price">{errors.price}</p>}
     </div>
     {field('bike_condition','Overall condition',{choices:['Excellent','Good','Fair','Poor']})}
     {field('service','Service history',{choices:['Full dealer history','Full independent history','Partial history','No history',"Don't know"]})}
     {field('running','Does the bike run?',{choices:['Runs and rides','Starts but does not ride','Does not start',"Don't know"]})}
     {field('accident_history','Has the bike been recorded as a write-off?',{choices:['Yes','No','Not sure']})}
     {field('finance_status','Is there outstanding finance?',{choices:['Yes','No','Not sure']})}
     {(answers.finance_status==='Yes'||!!answers.finance_information||!!errors.finance_information)&&financeField}
     {field('mechanical_faults','Any mechanical faults?',{choices:['Yes','No','Not sure']})}
     {field('cosmetic_damage','Any cosmetic damage?',{choices:['Yes','No','Not sure']})}
     {field('damage','Tell us about any faults or damage',{area:true,max:1000})}
     {field('service_date','Last service date',{type:'date',max:10})}
     {field('service_mileage','Odometer at last service',{max:80})}
     {field('mot','MOT expiry or status',{max:120})}
     {field('mot_advisories','Previous MOT advisories',{area:true,max:1000})}
     {(!!answers.extras||!!errors.extras)&&extrasField}
     <div className={s.wide}><label htmlFor="valuation-customer_message">Anything else we should know? <span className={s.optionalLabel}>(optional)</span></label><textarea id="valuation-customer_message" rows={3} maxLength={2000} placeholder="Any extras, modifications, outstanding finance or other information about your bike..." value={String(answers.customer_message??'')} onChange={event=>update('customer_message',event.target.value)} aria-invalid={!!errors.customer_message} aria-describedby={errors.customer_message?'error-customer_message':undefined}/>{errors.customer_message&&<p className={s.error} id="error-customer_message">{errors.customer_message}</p>}</div>
    </>}
    {step===2&&<div className={s.wide}><PhotoUploader photos={photos} token={photoToken} onToken={value=>changePhotoDraft({photoToken:value})} onChange={value=>changePhotoDraft({photos:value})} onPendingCount={value=>changePhotoDraft({pendingPhotoCount:value})} pendingCount={pendingPhotoCount} onBusy={setPhotoBusy} disabled={busy||!!saved}/></div>}
    {step===3&&<>{field('fname','First name',{required:true,max:100,auto:'given-name'})}{field('lname','Last name',{required:true,max:100,auto:'family-name'})}{field('email','Email address',{required:true,type:'email',max:160,auto:'email'})}{field('phone','Phone number',{required:true,type:'tel',max:20,auto:'tel'})}{field('postcode','Collection postcode',{required:true,max:12,auto:'postal-code'})}</>}
    {step===3&&<div className={s.wide}><p>Please check your answers. We will review your motorcycle personally; submitting does not commit you to selling.</p>{photos.length>0&&<p>{photos.length} motorcycle photograph{photos.length===1?'':'s'} attached.</p>}<dl className={s.summary}>{Object.entries(answers).filter(([k,v])=>v!==''&&!k.startsWith('consent')).map(([key,value])=><div key={key}><dt>{({...additionalFields,fname:'First name',lname:'Last name',reg:'Registration',price:'Seller asking price (GBP)',phone:'Phone number',bike_condition:'Condition',finance_information:'Finance'} as Record<string,string>)[key]??key.replaceAll('_',' ')}</dt><dd>{key==='price'&&value===unsureAskingPrice?'I would like a valuation':String(value)}</dd></div>)}</dl><label className={s.checkbox}><input id="valuation-consent_terms" type="checkbox" checked={answers.consent_terms===true} onChange={e=>update('consent_terms',e.target.checked)} aria-invalid={!!errors.consent_terms} aria-describedby={errors.consent_terms?'error-consent_terms':undefined}/><span>I accept the {termsUrl?<a href={termsUrl} target="_blank" rel="noopener">terms and conditions (opens a new tab)</a>:'terms and conditions'} and have read the {privacyUrl?<a href={privacyUrl} target="_blank" rel="noopener">privacy notice (opens a new tab)</a>:'privacy notice'}. I agree to be contacted about this enquiry. *</span></label>{errors.consent_terms&&<p id="error-consent_terms" className={s.error}>{errors.consent_terms}</p>}<label className={s.checkbox}><input type="checkbox" checked={answers.consent_marketing===true} onChange={e=>update('consent_marketing',e.target.checked)}/><span>I would also like marketing updates from Bike Buyer UK. (Optional)</span></label></div>}
   </div></fieldset>
   {Object.keys(errors).length>0&&<p role="alert" className={s.error}>Please check the highlighted answers.</p>}
   <div className={s.actions}>{step>0&&<button type="button" className={`${s.secondary} bbuk-secondary`} onClick={()=>move(step-1)} disabled={busy||!!saved}>← Back</button>}<button className="bbuk-primary" type="submit" disabled={busy||lookupBusy||photoBusy||pendingPhotoCount>0&&step>=2}>{busy?'Saving…':step<3?'Continue →':saved?'Retry the same enquiry →':'Request my personal valuation →'}</button></div>
  </form>}
  {pendingPhotoCount>0&&step!==2&&!received&&<p role="alert">Some selected photographs have not been saved. <button type="button" className="bbuk-secondary" onClick={()=>move(2)}>Review unsaved photographs</button></p>}
  {notice&&<p role="status" className={s.notice}>{notice}</p>}{!busy&&!received&&(technicalTrouble||!!saved?.id)&&<TechnicalTroublePanel context="submission" reference={saved?.reference??saved?.id} focusOnMount/>} {received&&(saved?.state==='failed'||statusTrouble)&&<TechnicalTroublePanel context="delivery" reference={saved?.reference??saved?.id} focusOnMount={statusTrouble||saved?.state==='failed'}/>} {!storageAvailable&&<p role="alert">Browser storage is unavailable. Keep this page open and copy your enquiry reference after sending; unfinished answers cannot be recovered after closing or reloading this page.</p>}
  {!received&&draft.status.startsWith('Failed to save')&&<TechnicalTroublePanel context="draft"/>}{!received&&<div className={s.storage}><p role="status" aria-live="polite">{draft.status}</p><p>Unfinished answers are saved on this browser for 7 days after your last edit. Online saving depends on availability; check the save status above. Use the same browser to return. Avoid shared devices; starting again removes this browser’s draft. This is not cross-device recovery.</p>{draft.canContinue&&<button type="button" className="bbuk-secondary" onClick={()=>{setNotice('Your saved answers are ready to continue.');heading.current?.focus();}}>Continue valuation</button>} <button type="button" onClick={draft.retry}>Retry saving</button> <button type="button" onClick={clear} disabled={busy||photoBusy}>Start again</button>{!draft.storageAvailable&&<p role="alert">Local saving is unavailable. Keep this page open; browser-close recovery cannot work on this device.</p>}</div>}
  {contactUrl&&<p><a href={contactUrl}>Need help? Contact Bike Buyer UK →</a></p>}
  <aside className={s.explainer}>{faqUrl&&<p><a href={faqUrl}>Read motorcycle selling FAQs →</a></p>}<h2>What happens next?</h2><p>Bike Buyer UK reviews your details and discusses a personal offer with you. If you accept, we arrange free collection across mainland England, Scotland and Wales. Confirm payment is in your account before your motorcycle is loaded.</p></aside>
 </section>;
}
