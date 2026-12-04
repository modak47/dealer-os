'use client';

import {useCallback,useEffect,useRef,useState,type ReactNode} from 'react';
import s from './homepage-template.module.css';
import controls from './carousel-controls.module.css';
import {CarouselControlIcon} from './CarouselControlIcon';

export function ReviewCarousel({children,count}:{children:ReactNode;count:number}) {
 const root=useRef<HTMLDivElement>(null),pointerWasPlaying=useRef(false),interacted=useRef(false);
 const viewport=useRef<HTMLDivElement>(null);
 const [playing,setPlaying]=useState(false);
 const [hovered,setHovered]=useState(false);
 const [inView,setInView]=useState(false);
 const [position,setPosition]=useState(1);
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const frame=requestAnimationFrame(()=>setPlaying(!preference.matches&&!interacted.current&&!root.current?.contains(document.activeElement)));
  const change=()=>{if(preference.matches)setPlaying(false);};
  preference.addEventListener('change',change);
  const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:0.15});
  if(viewport.current)observer.observe(viewport.current);
  return()=>{cancelAnimationFrame(frame);preference.removeEventListener('change',change);observer.disconnect();};
 },[]);
 useEffect(()=>{
  const el=viewport.current;if(!el)return;
  const fit=()=>{const bounds=el.getBoundingClientRect();const visible=[...el.children].filter(card=>{const r=card.getBoundingClientRect();return r.right>bounds.left+2&&r.left<bounds.right-2;});const height=Math.ceil(Math.max(0,...visible.map(card=>card.getBoundingClientRect().height))+24);if(height>24&&el.style.height!==`${height}px`)el.style.height=`${height}px`;};
  const observer=new ResizeObserver(fit);observer.observe(el);for(const card of el.children)observer.observe(card);
  el.addEventListener('scroll',fit,{passive:true});fit();
  return()=>{observer.disconnect();el.removeEventListener('scroll',fit);};
 },[count]);
 const move=useCallback((direction:number)=>{const el=viewport.current;if(!el)return;const gap=24;const card=el.firstElementChild as HTMLElement|null;const step=(card?.offsetWidth??el.clientWidth)+gap;const end=el.scrollWidth-el.clientWidth;let left=el.scrollLeft+direction*step;if(left>end+2)left=0;if(left< -2)left=end;el.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},[]);
 useEffect(()=>{
  if(!playing||hovered||!inView||count<2)return;
  const timer=setInterval(()=>{if(!document.hidden)move(1);},7000);
  return()=>clearInterval(timer);
 },[playing,hovered,inView,count,move]);
 function stopPlayback(){interacted.current=true;setPlaying(false);}
 return <div ref={root} className={s.reviewCarousel} role="region" aria-roledescription="carousel" aria-label="Customer reviews" onPointerEnter={event=>{if(event.pointerType==='mouse')setHovered(true);}} onPointerLeave={event=>{if(event.pointerType==='mouse')setHovered(false);}} onFocusCapture={stopPlayback}>
  <div className={`${controls.controls} ${controls.review}`}>
   <span className={controls.status} aria-live={playing?'off':'polite'} aria-atomic="true">Review {position} of {count}</span>
   <div className={controls.buttons}>
    <button type="button" className={controls.button} aria-controls="google-review-slides" aria-label={playing?'Pause rotation':'Play rotation'} title={playing?'Pause rotation':'Play rotation'} onPointerDown={()=>{pointerWasPlaying.current=playing;}} onClick={event=>{interacted.current=true;setPlaying(event.detail>0?!pointerWasPlaying.current:!playing);}}><CarouselControlIcon kind={playing?'pause':'play'}/></button>
    <button type="button" className={controls.button} aria-controls="google-review-slides" aria-label="Previous review" title="Previous review" onClick={()=>{stopPlayback();move(-1);}}><CarouselControlIcon kind="previous"/></button>
    <button type="button" className={controls.button} aria-controls="google-review-slides" aria-label="Next review" title="Next review" onClick={()=>{stopPlayback();move(1);}}><CarouselControlIcon kind="next"/></button>
   </div>
  </div>
  <div id="google-review-slides" ref={viewport} className={`${s.reviewGrid} ${s.reviewTrack}`} tabIndex={0} aria-label="Scroll through customer reviews" aria-live="off" onScroll={()=>{const el=viewport.current;const card=el?.firstElementChild as HTMLElement|null;if(el&&card)setPosition(Math.min(count,Math.round(el.scrollLeft/(card.offsetWidth+24))+1));}}>{children}</div>
 </div>;
}
