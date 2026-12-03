import {isDeepStrictEqual} from 'node:util';
import {digest,QueueError,type Database} from './outbox.ts';
export const DRAFT_DAYS=7;
export function draftData(value:unknown){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new QueueError(400,'invalid_draft');
 const v=value as Record<string,unknown>;
 if(Object.keys(v).some(k=>!['answers','photos','photoToken','step','saved','pendingPhotoCount'].includes(k))||!v.answers||typeof v.answers!=='object'||Array.isArray(v.answers)||Object.keys(v.answers).length>70)throw new QueueError(400,'invalid_draft');
 for(const [k,x] of Object.entries(v.answers))if(!/^[a-z_]{1,40}$/.test(k)||!['string','boolean'].includes(typeof x)||typeof x==='string'&&(x.length>4000||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x)))throw new QueueError(400,'invalid_draft');
 if(v.pendingPhotoCount!==undefined&&(!Number.isInteger(v.pendingPhotoCount)||Number(v.pendingPhotoCount)<0||Number(v.pendingPhotoCount)>10))throw new QueueError(400,'invalid_draft');
 if(!Number.isInteger(v.step)||Number(v.step)<0||Number(v.step)>3||!Array.isArray(v.photos)||v.photos.length>(Number(v.pendingPhotoCount)>0?11:10)||typeof v.photoToken!=='string'||v.photoToken!==''&&!/^[a-f0-9]{64}$/.test(v.photoToken)||JSON.stringify(v).length>48000)throw new QueueError(400,'invalid_draft');
 // Frozen submission data may only be constructed by the existing explicit submission path, not executed by autosave.
 if(v.saved!==null&&v.saved!==undefined&&(typeof v.saved!=='object'||Array.isArray(v.saved)))throw new QueueError(400,'invalid_draft');
 return v;
}
export async function readDraft(db:Database,id:string,token:string){return (await db.query('select version,payload,expires_at from bike_buyer_private.drafts where id=$1 and token_hash=$2 and expires_at>now()',[id,digest(token)])).rows[0];}
export async function writeDraft(db:Database,id:string,token:string,version:number,payload:unknown){
 const data=draftData(payload);if(!Number.isInteger(version)||version<0||version>1000000)throw new QueueError(400,'invalid_version');
 const locked=await db.query('select id,token_hash,version,payload,expires_at from bike_buyer_private.drafts where id=$1 for update',[id]);
 const current=locked.rows[0];if(current&&current.token_hash===digest(token)&&current.version===version+1&&isDeepStrictEqual(current.payload,data)&&new Date(String(current.expires_at)).getTime()>Date.now())return {version:current.version,expires_at:current.expires_at};
 let result;
 if(!locked.rows.length){if(version!==0)throw new QueueError(409,'draft_conflict');result=await db.query(`insert into bike_buyer_private.drafts(id,token_hash,version,payload,expires_at) values($1,$2,1,$3::jsonb,now()+interval '7 days') on conflict do nothing returning version,expires_at`,[id,digest(token),JSON.stringify(data)]);}
 else result=await db.query(`update bike_buyer_private.drafts set version=version+1,payload=$4::jsonb,updated_at=now(),expires_at=now()+interval '7 days' where id=$1 and token_hash=$2 and version=$3 and expires_at>now() returning version,expires_at`,[id,digest(token),version,JSON.stringify(data)]);
 if(!result.rows.length)throw new QueueError(409,'draft_conflict');
 // Keep only owned, unsubmitted attached photos alive with this draft. No foreign reference is trusted for attachment.
 if(typeof data.photoToken==='string'&&data.photoToken)for(const p of data.photos as {id?:string}[])if(typeof p?.id==='string'&&/^[a-f0-9-]{36}$/i.test(p.id))await db.query("update bike_buyer_private.photos set expires_at=now()+interval '7 days' where id=$1 and owner_hash=$2 and submission_id is null and expires_at>now()",[p.id,digest(data.photoToken)]);
 return result.rows[0];
}
