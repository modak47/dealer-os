'use client';
import {useEffect,useState} from 'react';
import {hasValuationToResume,valuationDraftKey} from '@/content/valuation-entry';
import s from './homepage-template.module.css';
function useResume(){
 const [resume,setResume]=useState(false);
 useEffect(()=>{const update=()=>{try{setResume(hasValuationToResume(JSON.parse(localStorage.getItem(valuationDraftKey)??'null'),JSON.parse(sessionStorage.getItem('bbuk-valuation-draft-v1')??'null')));}catch{setResume(false);}};update();window.addEventListener('focus',update);window.addEventListener('storage',update);return()=>{window.removeEventListener('focus',update);window.removeEventListener('storage',update);};},[]);
 return resume;
}
export function ValuationAction({href,resumeHref,className}:{href:string;resumeHref?:string|null;className:string}){
 const resume=useResume();return <a href={resume&&resumeHref?resumeHref:href} className={className}>{resume?'Continue your enquiry':'Get a valuation'}</a>;
}
/** Show one mobile action only after the main panel has passed; never cover forms or the keyboard. */
export function MobileValuationLink({resumeHref}:{resumeHref?:string|null}){
 const [visible,setVisible]=useState(false);const resume=useResume();
 useEffect(()=>{const hero=document.getElementById('hero-valuation');const footer=document.getElementById('valuation');if(!hero)return;
 let passed=false,footerVisible=false;
 const update=()=>{const editing=!!document.activeElement?.matches('input,textarea,select');const keyboard=window.visualViewport?window.innerHeight-window.visualViewport.height>120:false;setVisible(passed&&!footerVisible&&!editing&&!keyboard&&!document.querySelector('dialog[open]'));};
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.target===hero)passed=entry.boundingClientRect.bottom<=88;if(entry.target===footer)footerVisible=entry.isIntersecting;}update();},{rootMargin:'-88px 0px 0px'});
 observer.observe(hero);if(footer)observer.observe(footer);document.addEventListener('focusin',update);document.addEventListener('focusout',update);window.visualViewport?.addEventListener('resize',update);
 return()=>{observer.disconnect();document.removeEventListener('focusin',update);document.removeEventListener('focusout',update);window.visualViewport?.removeEventListener('resize',update);};},[]);
 return visible?<a href={resume&&resumeHref?resumeHref:'#hero-valuation'} className={`${s.button} ${s.mobileValuation} bbuk-primary bbuk-mobile-cta`}>{resume?'Continue your enquiry':'Get my valuation'} <span aria-hidden="true">→</span></a>:null;
}
