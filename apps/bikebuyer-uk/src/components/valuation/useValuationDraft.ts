'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {draftRetryDelay,DRAFT_AUTO_SAVE_ATTEMPTS} from '@/content/valuation-save-retry';
import {hasValuationToResume,valuationStartKey} from '@/content/valuation-entry';
import {hasFrozenEnquiry,hasUnexpiredValuationReceipt,recoverValuationDraft,type DraftPayload} from '@/content/valuation-recovery';
export type {DraftPayload} from '@/content/valuation-recovery';
type Local={id:string;token:string;version:number;expires:number;payload:DraftPayload;dirty:boolean};
export const draftKey='bbuk-valuation-autosave-v2';
const days=7*86400000;
export function useValuationDraft(payload:DraftPayload,restore:(value:DraftPayload)=>void){
 const [ready,setReady]=useState(false),[status,setStatus]=useState('Loading saved valuation…'),[canContinue,setCanContinue]=useState(false),[storageAvailable,setStorageAvailable]=useState(true);
 const record=useRef<Local|null>(null),latest=useRef(payload),callback=useRef(restore),active=useRef(false),inflight=useRef(false),blocked=useRef(false),retry=useRef<()=>void>(()=>{}),last=useRef('');
 const failures=useRef(0),nextAttempt=useRef(0),retryTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const store=useCallback((value:Local)=>{try{localStorage.setItem(draftKey,JSON.stringify(value));}catch{setStorageAvailable(false);}},[]);
 const sync=useCallback(async()=>{
  if(!active.current||inflight.current||blocked.current||!record.current?.dirty||failures.current>=DRAFT_AUTO_SAVE_ATTEMPTS||Date.now()<nextAttempt.current)return;
  if(!navigator.onLine){setStatus('Offline — saved on this browser; waiting to sync.');return;}
  inflight.current=true;setStatus('Saving…');const item=record.current,snapshot=JSON.stringify(item.payload);let retryAfter:string|null=null;
  try{const r=await fetch(`/api/bike-buyer/drafts/${item.id}`,{method:'PUT',headers:{'Content-Type':'application/json','x-draft-token':item.token},body:JSON.stringify({version:item.version,payload:item.payload}),signal:AbortSignal.timeout(12000)});
   retryAfter=r.headers.get('Retry-After');if(r.status===409){blocked.current=true;throw new Error('conflict');}if(!r.ok)throw new Error('unavailable');const result=await r.json();if(!active.current||record.current?.id!==item.id)return;
   failures.current=0;nextAttempt.current=0;record.current={...record.current,version:result.version,expires:Date.parse(result.expires_at),dirty:JSON.stringify(record.current.payload)!==snapshot};store(record.current);setStatus(record.current.dirty?'Saving…':'Saved securely');
  }catch(e){failures.current++;nextAttempt.current=Date.now()+draftRetryDelay(failures.current,retryAfter);if(active.current)setStatus(e instanceof Error&&e.message==='conflict'?'Failed to save — draft changed in another tab or expired. Local answers are safe; start again to create a separate draft.':navigator.onLine?(failures.current>=DRAFT_AUTO_SAVE_ATTEMPTS?'Failed to save online — saved on this browser. Automatic retries paused; choose Retry saving.':'Failed to save online — saved on this browser; retrying when connected.'):'Offline — saved on this browser; waiting to sync.');}
  finally{inflight.current=false;if(active.current&&record.current?.dirty&&!blocked.current&&failures.current<DRAFT_AUTO_SAVE_ATTEMPTS){if(retryTimer.current)clearTimeout(retryTimer.current);retryTimer.current=setTimeout(()=>retry.current(),Math.max(0,nextAttempt.current-Date.now()));}}
 },[store]);
 useEffect(()=>{latest.current=payload;callback.current=restore;retry.current=()=>void sync();});
 useEffect(()=>{
  active.current=true;let cancelled=false;
  void(async()=>{
   let legacy;try{legacy=JSON.parse(sessionStorage.getItem('bbuk-valuation-draft-v1')??'null');}catch{/* Optional recovery only. */}
   let item:Local|null=null;try{const raw=localStorage.getItem(draftKey);if(raw){const parsed=JSON.parse(raw);if(parsed.expires>Date.now()&&parsed.id&&parsed.token&&parsed.payload)item=parsed;else localStorage.removeItem(draftKey);}}catch{setStorageAvailable(false);}
   if(!item){
    const value=legacy?.expires>Date.now()?{answers:legacy.answers??{},photos:legacy.photos??[],photoToken:legacy.photoToken??'',step:hasUnexpiredValuationReceipt(legacy)?3:0,saved:hasUnexpiredValuationReceipt(legacy)?legacy:null}:latest.current;
    item={id:crypto.randomUUID(),token:Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),version:0,expires:Date.now()+days,payload:value,dirty:false};
   }else{
    if(!item.dirty&&item.version>0&&navigator.onLine&&!hasFrozenEnquiry(item.payload.saved)&&!hasUnexpiredValuationReceipt(legacy))try{const r=await fetch(`/api/bike-buyer/drafts/${item.id}`,{headers:{'x-draft-token':item.token},cache:'no-store',signal:AbortSignal.timeout(8000)});if(r.ok){const v=await r.json();item={...item,version:v.version,payload:v.payload,expires:Date.parse(v.expires_at)};}else if(r.status===404){item={...item,id:crypto.randomUUID(),version:0,dirty:true};}}catch{/* Offline copy remains usable. */}
   }
   try{const start=JSON.parse(sessionStorage.getItem(valuationStartKey)??'null');if(start?.expires>Date.now()&&!hasValuationToResume(item,null)){item={...item,payload:{...item.payload,answers:start.answers??{}},dirty:true};}sessionStorage.removeItem(valuationStartKey);}catch{/* Existing recovery remains authoritative. */}
   const recovered=recoverValuationDraft(item.payload,legacy);if(recovered!==item.payload)item={...item,payload:recovered,dirty:true};
   if(cancelled)return;record.current=item;store(item);last.current=JSON.stringify(item.payload);callback.current(item.payload);setCanContinue(hasValuationToResume(item,null));setStatus(!navigator.onLine?'Offline — saved on this browser; waiting to sync.':item.dirty?'Saved on this browser — waiting to sync.':item.version?'Saved securely':'Automatic saving is ready');setReady(true);
  })();
  const online=()=>{failures.current=0;nextAttempt.current=0;setStatus(blocked.current?'Failed to save — draft changed in another tab or expired. Local answers are safe; start again to create a separate draft.':record.current?.dirty?'Saving…':record.current?.version?'Saved securely':'Automatic saving is ready');retry.current();},offline=()=>setStatus('Offline — saved on this browser; waiting to sync.');window.addEventListener('online',online);window.addEventListener('offline',offline);
  return()=>{cancelled=true;active.current=false;if(retryTimer.current)clearTimeout(retryTimer.current);window.removeEventListener('online',online);window.removeEventListener('offline',offline);};
 },[store]);
 useEffect(()=>{if(!ready||!record.current)return;const serial=JSON.stringify(payload);if(serial!==last.current){last.current=serial;record.current={...record.current,payload,dirty:true,expires:Date.now()+days};store(record.current);setStatus(blocked.current?'Failed to save — draft changed in another tab or expired. Local answers are safe; start again to create a separate draft.':navigator.onLine?(failures.current>=DRAFT_AUTO_SAVE_ATTEMPTS?'Failed to save online — saved on this browser. Automatic retries paused; choose Retry saving.':'Saving…'):'Offline — saved on this browser; waiting to sync.');}const timer=setTimeout(()=>void sync(),600);return()=>clearTimeout(timer);},[payload,ready,store,sync]);
 function clear(){failures.current=0;nextAttempt.current=0;const old=record.current;if(old)void fetch(`/api/bike-buyer/drafts/${old.id}`,{method:'DELETE',signal:AbortSignal.timeout(8000),headers:{'x-draft-token':old.token}}).catch(()=>{});blocked.current=false;const empty={answers:{},photos:[],photoToken:'',step:0,saved:null};record.current={id:crypto.randomUUID(),token:Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),version:0,expires:Date.now()+days,payload:empty,dirty:false};last.current=JSON.stringify(empty);store(record.current);setCanContinue(false);callback.current(empty);setStatus('Started a new valuation');}
 function saveLocal(value:DraftPayload){if(record.current){record.current={...record.current,payload:value,dirty:true,expires:Date.now()+days};last.current=JSON.stringify(value);store(record.current);setStatus(blocked.current?'Failed to save — draft changed in another tab or expired. Local answers are safe; start again to create a separate draft.':navigator.onLine?(failures.current>=DRAFT_AUTO_SAVE_ATTEMPTS?'Failed to save online — saved on this browser. Automatic retries paused; choose Retry saving.':'Saving…'):'Offline — saved on this browser; waiting to sync.');}}
 return {saveLocal,ready,status:!storageAvailable&&status!=='Saved securely'?'Failed to save locally — keep this page open.':status,canContinue,storageAvailable,clear,retry:()=>{failures.current=0;nextAttempt.current=0;void sync();}};
}
