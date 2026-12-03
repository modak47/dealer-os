'use client';

import Image from 'next/image';
import {useCallback,useEffect,useId,useReducer,useRef,useState} from 'react';
import s from './homepage-template.module.css';
import styles from './hero-photo-carousel.module.css';

export type HeroPhoto={id:string;src:string;width:number;height:number;alt:string;caption:string};

const icon=(kind:'play'|'pause'|'previous'|'next')=><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{kind==='pause'?<><path d="M8 5v14M16 5v14"/></>:kind==='play'?<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>:kind==='next'?<path d="m9 5 7 7-7 7"/>:<path d="m15 5-7 7 7 7"/>}</svg>;

type PhotoRequest={position:number;requestId:number;reason:'automatic'|'manual'|'recovery'};
type ActivePhoto={position:number;requestId:number;ready:boolean};
type PhotoState={count:number;sequence:number;active:ActivePhoto|null;pending:PhotoRequest|null;failed:readonly number[]};
type PhotoAction=
 |{type:'advance';direction:number;automatic:boolean}
 |{type:'loaded';position:number;requestId:number;allowAutomatic:boolean}
 |{type:'failed';position:number;requestId:number}
 |{type:'cancel-automatic'}
 |{type:'retry'};
type Environment={playing:boolean;hovered:boolean;inView:boolean;pageVisible:boolean};
const canAutoplay=(environment:Environment)=>environment.playing&&!environment.hovered&&environment.inView&&environment.pageVisible;

function initialPhotos(count:number):PhotoState{
 return {count,sequence:0,active:count?{position:0,requestId:0,ready:false}:null,pending:null,failed:[]};
}
function requestPhoto(state:PhotoState,position:number,reason:PhotoRequest['reason']):PhotoState{
 const requestId=state.sequence+1;
 return {...state,sequence:requestId,pending:{position,requestId,reason}};
}
function recoverPhoto(state:PhotoState,after:number):PhotoState{
 if(state.active)return state;
 if(state.pending)return {...state,pending:{...state.pending,reason:'recovery'}};
 for(let offset=1;offset<=state.count;offset++){
  const position=(after+offset+state.count)%state.count;
  if(!state.failed.includes(position))return requestPhoto(state,position,'recovery');
 }
 return state;
}
function photoReducer(state:PhotoState,action:PhotoAction):PhotoState{
 if(action.type==='cancel-automatic')return state.pending?.reason==='automatic'?{...state,pending:null}:state;
 if(action.type==='retry')return requestPhoto({...state,active:null,pending:null,failed:[]},0,'recovery');
 if(action.type==='advance'){
  if(!state.active||state.pending||action.automatic&&!state.active.ready)return state;
  for(let offset=1;offset<state.count;offset++){
   const position=(state.active.position+action.direction*offset+state.count)%state.count;
   if(!state.failed.includes(position))return requestPhoto(state,position,action.automatic?'automatic':'manual');
  }
  return state;
 }
 const pending=state.pending?.requestId===action.requestId&&state.pending.position===action.position?state.pending:null;
 const active=state.active?.requestId===action.requestId&&state.active.position===action.position?state.active:null;
 // A cancelled, timed-out or replaced request cannot change a later frame.
 if(!pending&&!active)return state;
 if(action.type==='loaded'){
  if(pending){
   if(pending.reason==='automatic'&&!action.allowAutomatic)return {...state,pending:null};
   return {...state,active:{position:pending.position,requestId:pending.requestId,ready:true},pending:null};
  }
  return active?.ready?state:{...state,active:{...active!,ready:true}};
 }
 const failed=[...new Set([...state.failed,action.position])];
 return recoverPhoto({...state,failed,active:active?null:state.active,pending:pending?null:state.pending},action.position);
}

/** Reset just the pictures if the supplied image list changes; the sibling form stays mounted. */
export function HeroPhotoCarousel({photos}:{photos:readonly HeroPhoto[]}){
 return photos.length?<HeroPhotoSequence key={JSON.stringify(photos.map(photo=>[photo.id,photo.src]))} photos={photos}/>:null;
}

function HeroPhotoSequence({photos}:{photos:readonly HeroPhoto[]}){
 const root=useRef<HTMLDivElement>(null),pointerWasPlaying=useRef(false),interacted=useRef(false),photoId=useId();
 const [state,dispatch]=useReducer(photoReducer,photos.length,initialPhotos);
 const [environment,setEnvironment]=useState<Environment>({playing:false,hovered:false,inView:false,pageVisible:true});
 const environmentRef=useRef(environment);
 const updateEnvironment=useCallback((patch:Partial<Environment>)=>{
  const next={...environmentRef.current,...patch};environmentRef.current=next;setEnvironment(next);
  // This dispatch precedes any later load callback, even before React paints.
  if(!canAutoplay(next))dispatch({type:'cancel-automatic'});
 },[]);
 const stopPlayback=useCallback(()=>{interacted.current=true;updateEnvironment({playing:false});},[updateEnvironment]);
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)'),section=root.current?.closest('section');
  const frame=requestAnimationFrame(()=>updateEnvironment({playing:!preference.matches&&!interacted.current&&!section?.contains(document.activeElement),pageVisible:!document.hidden}));
  const motion=()=>{if(preference.matches)stopPlayback();};
  const visibility=()=>updateEnvironment({pageVisible:!document.hidden});
  const observer=new IntersectionObserver(([entry])=>updateEnvironment({inView:entry.isIntersecting}),{threshold:.15});
  if(root.current)observer.observe(root.current);
  const focus=(event:Event)=>{if(!root.current?.contains(event.target as Node))stopPlayback();};
  section?.addEventListener('focusin',focus);
  preference.addEventListener('change',motion);document.addEventListener('visibilitychange',visibility);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();section?.removeEventListener('focusin',focus);preference.removeEventListener('change',motion);document.removeEventListener('visibilitychange',visibility);};
 },[stopPlayback,updateEnvironment]);
 const activePosition=state.active?.position,activeRequestId=state.active?.requestId,activeReady=state.active?.ready;
 const pendingPosition=state.pending?.position,pendingRequestId=state.pending?.requestId;
 useEffect(()=>{
  if(activePosition===undefined||activeRequestId===undefined||activeReady)return;
  const timer=setTimeout(()=>dispatch({type:'failed',position:activePosition,requestId:activeRequestId}),15000);
  return()=>clearTimeout(timer);
 },[activePosition,activeRequestId,activeReady]);
 useEffect(()=>{
  if(pendingPosition===undefined||pendingRequestId===undefined)return;
  const timer=setTimeout(()=>dispatch({type:'failed',position:pendingPosition,requestId:pendingRequestId}),15000);
  return()=>clearTimeout(timer);
 },[pendingPosition,pendingRequestId]);
 useEffect(()=>{
  if(!canAutoplay(environment)||!state.active?.ready||state.pending||state.count-state.failed.length<2)return;
  const timer=setTimeout(()=>{if(canAutoplay(environmentRef.current))dispatch({type:'advance',direction:1,automatic:true});},9000);
  return()=>clearTimeout(timer);
 },[environment,state.active,state.pending,state.count,state.failed]);
 function move(direction:number){stopPlayback();dispatch({type:'advance',direction,automatic:false});}
 const active=state.active?photos[state.active.position]:null;
 const visible=[...(state.active?[{...state.active,hidden:false}]:[]),...(state.pending?[{...state.pending,hidden:true}]:[])];
 const available=state.count-state.failed.length;
 return <div ref={root} className={`${s.heroArt} ${styles.root}`} role="region" aria-roledescription="carousel" aria-label="Motorcycle photographs"
  onPointerEnter={event=>{if(event.pointerType==='mouse')updateEnvironment({hovered:true});}}
  onPointerLeave={event=>{if(event.pointerType==='mouse')updateEnvironment({hovered:false});}} onFocusCapture={stopPlayback}>
  <figure id={photoId} className={styles.frame} aria-live="off">
   {visible.map(request=>{const photo=photos[request.position];return <Image key={`${photo.id}:${request.requestId}`} src={photo.src} width={photo.width} height={photo.height}
    alt={request.hidden?'':photo.alt} aria-hidden={request.hidden?true:undefined} className={`${s.heroBike} ${request.hidden?styles.pending:''}`}
    sizes="(max-width: 1000px) 100vw, 76vw" quality={90} preload={request.position===0&&request.requestId===0} loading={request.hidden?'eager':undefined}
    onLoad={()=>dispatch({type:'loaded',position:request.position,requestId:request.requestId,allowAutomatic:canAutoplay(environmentRef.current)})}
    onError={()=>dispatch({type:'failed',position:request.position,requestId:request.requestId})}/>;})}
   {active?<figcaption className={styles.caption}>{active.caption}</figcaption>:<div className={styles.unavailable} role="status">
    <p className={styles.unavailableMessage}>{state.pending?'Loading motorcycle photos…':'Motorcycle photos are unavailable right now.'}</p>
    <button type="button" className={styles.retryButton} aria-controls={photoId} disabled={state.pending!==null} onClick={()=>{stopPlayback();dispatch({type:'retry'});}}>Retry photos</button>
   </div>}
  </figure>
  {photos.length>1&&state.active&&<div className={styles.controls}>
   <span aria-live={environment.playing?'off':'polite'} aria-label={`Photo ${state.active.position+1} of ${photos.length}`}>{state.active.position+1} / {photos.length}</span>
   <button type="button" title={environment.playing?'Pause photos':'Play photos'} aria-label={environment.playing?'Pause motorcycle photo rotation':'Play motorcycle photo rotation'} aria-controls={photoId}
    onPointerDown={()=>{pointerWasPlaying.current=environmentRef.current.playing;}} onClick={event=>{interacted.current=true;updateEnvironment({playing:event.detail>0?!pointerWasPlaying.current:!environmentRef.current.playing});}}>{icon(environment.playing?'pause':'play')}</button>
   <button type="button" title="Previous photo" aria-label="Previous motorcycle photograph" aria-controls={photoId} disabled={state.pending!==null||available<2} onClick={()=>move(-1)}>{icon('previous')}</button>
   <button type="button" title="Next photo" aria-label="Next motorcycle photograph" aria-controls={photoId} disabled={state.pending!==null||available<2} onClick={()=>move(1)}>{icon('next')}</button>
  </div>}
 </div>;
}
