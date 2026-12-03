'use client';
import { useEffect, useState } from 'react';
import {hasValuationToResume,valuationDraftKey,valuationStartKey,valuationLookupKey} from '@/content/valuation-entry';
import {RegistrationPlate} from './RegistrationPlate';
import {MakeModelFields,useMakeModelCatalogue} from '../valuation/MakeModelFields';
import s from './homepage-template.module.css';
/** Starts the brand-scoped manual journey; no registration lookup is implied. */
export function HomepageValuation({idPrefix,contactUrl,valuationUrl}:{idPrefix:string;contactUrl?:string|null;valuationUrl?:string|null}) {
  const [manual,setManual]=useState(false),[notice,setNotice]=useState(false);
  const [resume,setResume]=useState(false);
  const [bike,setBike]=useState({make:'',model:''});
  const catalogue=useMakeModelCatalogue(bike.make,bike.model,manual);
  function existing(){try{return hasValuationToResume(JSON.parse(localStorage.getItem(valuationDraftKey)??'null'),JSON.parse(sessionStorage.getItem('bbuk-valuation-draft-v1')??'null'));}catch{return false;}}
  useEffect(()=>{const update=()=>setResume(existing());update();window.addEventListener('focus',update);window.addEventListener('storage',update);return()=>{window.removeEventListener('focus',update);window.removeEventListener('storage',update);};},[]);
  return <div id={`${idPrefix}-valuation`} className={s.valuation}>
    <form onSubmit={event=>{event.preventDefault();if(valuationUrl){if(!existing()){const data=new FormData(event.currentTarget);const answers=Object.fromEntries([...data.entries()].map(([key,value])=>[key,String(value)]));try{sessionStorage.setItem(valuationStartKey,JSON.stringify({answers,expires:Date.now()+900000}));if(!manual&&answers.reg?.trim())sessionStorage.setItem(valuationLookupKey,JSON.stringify({reg:answers.reg.replace(/\s/g,'').toUpperCase(),expires:Date.now()+900000}));}catch{/* Manual entry still works without browser storage. */}}window.location.assign(valuationUrl);}else setNotice(true);}} aria-label={manual?'Manual motorcycle valuation':'Motorcycle registration valuation'}>
      {resume?<><p className={s.resumeNotice}>Your saved answers, photographs and enquiry reference will be kept.</p><button className={`${s.button} bbuk-primary`} type="submit">Continue your enquiry <span aria-hidden="true">→</span></button></>:!manual?<><label htmlFor={`${idPrefix}-registration`}>Your registration number</label><div className={s.registrationRow}><RegistrationPlate id={`${idPrefix}-registration`} name="reg" placeholder="ENTER REG" maxLength={12} autoComplete="off" spellCheck={false}/><button className={`${s.button} bbuk-primary`} type="submit">Get my valuation <span aria-hidden="true">→</span></button></div></>:<><fieldset><legend>Select your make & model</legend><div className={s.manualGrid}><MakeModelFields idPrefix={idPrefix} make={bike.make} model={bike.model} onChange={setBike} catalogue={catalogue} contactUrl={contactUrl} wideClassName={s.catalogueWide} helpClassName={s.catalogueHelp}/><label htmlFor={`${idPrefix}-year`}>Year<input name="year" id={`${idPrefix}-year`} inputMode="numeric" maxLength={4}/></label><label htmlFor={`${idPrefix}-mileage`}>Mileage<input name="mileage" id={`${idPrefix}-mileage`} inputMode="numeric"/></label></div></fieldset><button className={`${s.button} bbuk-primary`} type="submit">Request a personal valuation <span aria-hidden="true">→</span></button></>}
      {!resume&&<button className={s.manualToggle} type="button" aria-expanded={manual} onClick={()=>{setManual(!manual);setNotice(false);}}>{manual?'Use my registration number':'Select your make & model'} <span aria-hidden="true">→</span></button>}
      {notice&&<p role="status" className={s.formNotice}>Online valuations are currently unavailable. Nothing has been sent or saved. {contactUrl&&<a href={contactUrl}>Contact the team for a personal valuation.</a>}</p>}
    </form>
  </div>;
}
