'use client';
import {useEffect,useState} from 'react';
import {TechnicalTroublePanel} from '../bike-buyer/TechnicalTroublePanel';

type List={state:'loading'|'ready'|'error';values:string[];make?:string};
const same=(left:string,right:string)=>left.trim().replace(/\s+/g,' ').toLocaleLowerCase('en-GB')===right.trim().replace(/\s+/g,' ').toLocaleLowerCase('en-GB');
const listedValue=(values:string[],value:string)=>values.find(item=>same(item,value));
function list(value:unknown){return Array.isArray(value)?[...new Set(value.filter((item):item is string=>typeof item==='string'&&!!item.trim()))]:[];}

/** Fetch state is keyed by make, so an old response can never populate a new make. */
export function useMakeModelCatalogue(make:string,model:string,enabled=true){
 const [makes,setMakes]=useState<List>({state:'loading',values:[]}),[models,setModels]=useState<List>({state:'loading',values:[],make:''});
 const [attempt,setAttempt]=useState(0),[reviewedPair,setReviewedPair]=useState('');
 useEffect(()=>{
  if(!enabled)return;const controller=new AbortController();let current=true;
  void(async()=>{try{const response=await fetch('/api/bike-buyer/catalogue',{signal:controller.signal});const value=await response.json();if(!response.ok||value.available!==true)throw new Error('catalogue_unavailable');if(current)setMakes({state:'ready',values:list(value.makes)});}catch{if(current)setMakes({state:'error',values:[]});}})();
  return()=>{current=false;controller.abort();};
 },[attempt,enabled]);
 useEffect(()=>{
  if(!enabled||!make)return;const controller=new AbortController();let current=true;
  void(async()=>{try{const response=await fetch(`/api/bike-buyer/catalogue?make=${encodeURIComponent(make)}`,{signal:controller.signal});const value=await response.json();if(!response.ok||value.available!==true)throw new Error('catalogue_unavailable');if(current)setModels({state:'ready',values:list(value.models),make});}catch{if(current)setModels({state:'error',values:[],make});}})();
  return()=>{current=false;controller.abort();};
 },[attempt,enabled,make]);
 const currentModels:List=models.make===make?models:{state:'loading',values:[],make};
 const makeValue=listedValue(makes.values,make),modelValue=listedValue(currentModels.values,model);
 const pending=makes.state==='loading'||!!make&&currentModels.state==='loading';
 const hasPair=!!make&&!!model;
 const requiresReview=hasPair&&!pending&&(!makeValue||!modelValue||makes.state==='error'||currentModels.state==='error');
 const pair=JSON.stringify([make,model]),reviewed=reviewedPair===pair;
 const blockingMessage=pending?'Please wait while the matching make and model list loads.':!hasPair&&(makes.state==='error'||!!make&&currentModels.state==='error')?'The matching list is unavailable. Retry it or contact the team.':!!make&&!model&&currentModels.state==='ready'&&!currentModels.values.length?'No matching models are listed for this make. Contact the team for help.':requiresReview&&!reviewed?'Please check and confirm the saved or looked-up make and model below.':'';
 return {makes,models:currentModels,makeValue:makeValue??make,modelValue:modelValue??model,unlistedMake:!!make&&!makeValue,unlistedModel:!!model&&!modelValue,pending,requiresReview,reviewed,blockingMessage,review:(checked:boolean)=>setReviewedPair(checked?pair:''),retry:()=>{setMakes({state:'loading',values:[]});setModels({state:'loading',values:[],make});setAttempt(value=>value+1);}};
}

type Catalogue=ReturnType<typeof useMakeModelCatalogue>;
export function MakeModelFields({idPrefix,make,model,onChange,catalogue,required=false,errors={},contactUrl,wideClassName,helpClassName,reviewClassName,errorClassName}:{idPrefix:string;make:string;model:string;onChange:(value:{make:string;model:string})=>void;catalogue:Catalogue;required?:boolean;errors?:Record<string,string>;contactUrl?:string|null;wideClassName?:string;helpClassName?:string;reviewClassName?:string;errorClassName?:string}){
 const makeId=`${idPrefix}-make`,modelId=`${idPrefix}-model`,helpId=`${idPrefix}-catalogue-help`;
 return <>
  <div><label htmlFor={makeId}>Make{required?' *':''}</label><select name="make" id={makeId} value={catalogue.makeValue} disabled={catalogue.makes.state!=='ready'&&!make} onChange={event=>onChange({make:event.target.value,model:''})} aria-required={required} aria-invalid={!!errors.make} aria-describedby={errors.make?'error-make':helpId}>
   <option value="">{catalogue.makes.state==='loading'?'Loading makes…':catalogue.makes.state==='error'?'Makes unavailable':'Select make'}</option>
   {catalogue.unlistedMake&&<option value={make}>{make} — saved or looked-up value</option>}
   {catalogue.makes.values.map(value=><option key={value}>{value}</option>)}
  </select>{errors.make&&<p id="error-make" role="alert" className={errorClassName}>{errors.make}</p>}</div>
  <div><label htmlFor={modelId}>Model{required?' *':''}</label><select name="model" id={modelId} value={catalogue.modelValue} disabled={!make||catalogue.models.state!=='ready'||!catalogue.models.values.length&&!model} onChange={event=>onChange({make:catalogue.makeValue,model:event.target.value})} aria-required={required} aria-invalid={!!errors.model} aria-describedby={errors.model?'error-model':helpId}>
   <option value="">{!make?'Select a make first':catalogue.models.state==='loading'?'Loading matching models…':catalogue.models.state==='error'?'Models unavailable':'Select model'}</option>
   {catalogue.unlistedModel&&<option value={model}>{model} — saved or looked-up value</option>}
   {catalogue.models.values.map(value=><option key={value}>{value}</option>)}
  </select>{model&&<small className={helpClassName}>Selected model: <strong>{model}</strong></small>}{errors.model&&<p id="error-model" role="alert" className={errorClassName}>{errors.model}</p>}</div>
  <div className={wideClassName} id={helpId} tabIndex={-1}>
   {catalogue.pending&&<small role="status" className={helpClassName}>Loading the matching make and model list…</small>}
   {!catalogue.pending&&make&&!catalogue.models.values.length&&catalogue.models.state==='ready'&&<small role="status" className={helpClassName}>No matching models are listed for this make.</small>}
   {(catalogue.makes.state==='error'||!!make&&catalogue.models.state==='error')&&<><TechnicalTroublePanel context="catalogue"/><button type="button" onClick={catalogue.retry}>Retry make and model list</button></>}
   {catalogue.requiresReview&&<div><p className={helpClassName}>Your saved or looked-up details are not in the current matching list: <strong>{make} {model}</strong>. Check that both match your motorcycle before continuing, or choose a listed make and model.</p><label className={reviewClassName}><input id={`${idPrefix}-catalogue-review`} type="checkbox" checked={catalogue.reviewed} onChange={event=>catalogue.review(event.target.checked)}/> <span>I have checked that these make and model details are correct.</span></label></div>}
   {contactUrl&&<small className={helpClassName}><a href={contactUrl}>Make or model not listed? Contact the team →</a></small>}
  </div>
 </>;
}
