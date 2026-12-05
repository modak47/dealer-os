import type {PhotoReference} from '../integrations/dealeros/photos';

export type DraftPayload={answers:Record<string,string|boolean>;photos:PhotoReference[];photoToken:string;step:number;saved:unknown;pendingPhotoCount?:number};

function object(value:unknown):value is Record<string,unknown>{return !!value&&typeof value==='object'&&!Array.isArray(value);}

/** Receipt identities predate the current notice and token format. Never regenerate them on recovery. */
export function hasFrozenEnquiry(value:unknown):value is Record<string,unknown>&{id:string}{return object(value)&&typeof value.id==='string'&&value.id.length>0;}

export function hasUnexpiredValuationReceipt(value:unknown,now=Date.now()){
 return hasFrozenEnquiry(value)&&typeof value.token==='string'&&value.token.trim().length>0&&typeof value.expires==='number'&&value.expires>now&&object(value.answers);
}

/** A receipt from this tab takes precedence over an editable autosave, including a stale online copy. */
export function recoverValuationDraft(payload:DraftPayload,legacy:unknown,now=Date.now()):DraftPayload{
 if(hasFrozenEnquiry(payload.saved))return payload;
 if(hasUnexpiredValuationReceipt(legacy,now)){
  const receipt=legacy as Record<string,unknown>;
  return {answers:receipt.answers as DraftPayload['answers'],photos:Array.isArray(receipt.photos)?receipt.photos as PhotoReference[]:[],photoToken:typeof receipt.photoToken==='string'?receipt.photoToken:'',step:3,saved:legacy,pendingPhotoCount:0};
 }
 // Resuming an unfinished enquiry must never silently restore a marketing opt-in.
 return payload.answers.consent_marketing===true?{...payload,answers:{...payload.answers,consent_marketing:false}}:payload;
}
