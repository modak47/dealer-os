import sharp from 'sharp';
import {randomBytes,randomUUID} from 'node:crypto';
import {digest,QueueError,type Database} from './outbox.ts';
export const PHOTO_LIMIT=10,PHOTO_INPUT_BYTES=3*1024*1024;
export type PhotoReference={id:string;url:string;width:number;height:number};
export async function normalisePhoto(bytes:Buffer,type:string){
 const magic=bytes.subarray(0,12);
 const detected=magic[0]===0xff&&magic[1]===0xd8?'image/jpeg':magic.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))?'image/png':magic.subarray(0,4).toString()==='RIFF'&&magic.subarray(8,12).toString()==='WEBP'?'image/webp':null;
 if(!detected||type!==detected||bytes.length>PHOTO_INPUT_BYTES)throw new QueueError(415,'invalid_photo');
 try{
  const image=sharp(bytes,{limitInputPixels:25000000,animated:false,failOn:'warning'}),meta=await image.metadata();
  if(!meta.width||!meta.height||meta.width<100||meta.height<100||(meta.pages??1)>1)throw new Error();
  // Decode and re-encode; removes EXIF/GPS, original names and executable/trailing content.
  const {data,info}=await image.rotate().resize({width:2048,height:2048,fit:'inside',withoutEnlargement:true}).jpeg({quality:85,mozjpeg:true}).toBuffer({resolveWithObject:true});
  if(data.length>4194304)throw new Error();return {bytes:data,width:info.width,height:info.height};
 }catch{throw new QueueError(415,'invalid_photo');}
}
export async function reservePhotoRate(db:Database,key:string){
 for(const [name,limit] of [[key,20],['global',200]] as const){const r=await db.query<{count:number}>("insert into bike_buyer_private.rate_windows(key,expires_at) values($1,now()+interval '20 minutes') on conflict(key) do update set count=bike_buyer_private.rate_windows.count+1 returning count",[`photos:${Math.floor(Date.now()/600000)}:${name}`]);if(Number(r.rows[0]?.count)>limit)throw new QueueError(429,'rate_limited');}
}
export async function savePhoto(db:Database,owner:string,photo:{bytes:Buffer;width:number;height:number},origin:string,budgetBytes=100*1024*1024,options:{requestId?:string;replaceId?:string}={}):Promise<PhotoReference>{
 const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
 if(options.requestId&&!uuid.test(options.requestId)||options.replaceId&&!uuid.test(options.replaceId))throw new QueueError(400,'invalid_photo');
 const hash=digest(owner),id=options.requestId??randomUUID(),read=options.requestId?digest('bbuk_photo_read:'+owner+':'+id+':'+(options.replaceId??'')):randomBytes(32).toString('hex');
 const result={id,url:`${origin}/api/bike-buyer/photos/${id}?key=${read}`,width:photo.width,height:photo.height};
 const global='0'.repeat(64);await db.query('insert into bike_buyer_private.photo_sessions(owner_hash) values($1) on conflict do nothing',[global]);await db.query('select owner_hash from bike_buyer_private.photo_sessions where owner_hash=$1 for update',[global]);
 await db.query('insert into bike_buyer_private.photo_sessions(owner_hash) values($1) on conflict do nothing',[hash]);await db.query('select owner_hash from bike_buyer_private.photo_sessions where owner_hash=$1 for update',[hash]);
 await db.query('delete from bike_buyer_private.photos where owner_hash=$1 and submission_id is null and expires_at<now()',[hash]);
 if(options.requestId){const existing=(await db.query<{bytes:Uint8Array;read_hash:string;submission_id:string|null}>('select bytes,read_hash,submission_id from bike_buyer_private.photos where id=$1 and owner_hash=$2',[id,hash])).rows[0];if(existing){if(existing.submission_id!==null||existing.read_hash!==digest(read)||!Buffer.from(existing.bytes).equals(photo.bytes))throw new QueueError(409,'photo_conflict');return result;}}
 let replacement=false;
 if(options.replaceId){replacement=(await db.query('select id from bike_buyer_private.photos where id=$1 and owner_hash=$2 and submission_id is null and expires_at>now()',[options.replaceId,hash])).rows.length===1;if(!replacement)throw new QueueError(409,'photo_conflict');}
 const used=await db.query<{bytes:number}>('select coalesce(sum(octet_length(bytes)),0)::bigint as bytes from bike_buyer_private.photos');if(Number(used.rows[0]?.bytes)+photo.bytes.length>budgetBytes)throw new QueueError(503,'photo_budget_reached');
 const count=await db.query<{count:number}>('select count(*)::int as count from bike_buyer_private.photos where owner_hash=$1',[hash]);
 // One bounded temporary replacement slot keeps the original safe until acknowledgement.
 if(Number(count.rows[0]?.count)>=PHOTO_LIMIT+(replacement?1:0))throw new QueueError(400,'photo_limit');
 const inserted=await db.query('insert into bike_buyer_private.photos(id,owner_hash,read_hash,bytes,width,height) values($1,$2,$3,$4,$5,$6) on conflict(id) do nothing returning id',[id,hash,digest(read),photo.bytes,photo.width,photo.height]);if(!inserted.rows.length)throw new QueueError(409,'photo_conflict');
 return result;
}
export async function claimPhotos(db:Database,refs:unknown,owner:string|null,id:string,origin:string,permanentOrigin=origin){
 if(refs===undefined)return [];
 if(!Array.isArray(refs)||refs.length>PHOTO_LIMIT||refs.length&&!owner?.match(/^[a-f0-9]{64}$/))throw new QueueError(400,'invalid_photos');
 const urls:string[]=[],seen=new Set();
 for(const ref of refs){
  if(!ref||typeof ref!=='object'||typeof ref.id!=='string'||typeof ref.url!=='string'||!ref.id.match(/^[a-f0-9-]{36}$/i)||seen.has(ref.id))throw new QueueError(400,'invalid_photos');
  seen.add(ref.id);const prefix=[origin,permanentOrigin].map(base=>`${base}/api/bike-buyer/photos/${ref.id}?key=`).find(candidate=>ref.url.startsWith(candidate));
  if(!prefix||!ref.url.slice(prefix.length).match(/^[a-f0-9]{64}$/))throw new QueueError(400,'invalid_photos');
  const r=await db.query('update bike_buyer_private.photos set submission_id=$1,expires_at=null where id=$2 and owner_hash=$3 and read_hash=$4 and (submission_id=$1 or submission_id is null and expires_at>now()) returning id',[id,ref.id,digest(owner!),digest(ref.url.slice(prefix.length))]);
  if(!r.rows.length)throw new QueueError(400,'invalid_photos');urls.push(ref.url);
 }
 return urls;
}
export async function cleanupPhotos(db:Database,days:number){
 const r=await db.query(`delete from bike_buyer_private.photos where id in (select p.id from bike_buyer_private.photos p left join bike_buyer_private.outbox o on o.id=p.submission_id where (p.submission_id is null and p.expires_at<now()) or (o.state='delivered' and o.updated_at<now()-($1::text||' days')::interval) limit 100) returning id`,[days]);
 await db.query("delete from bike_buyer_private.photo_sessions s where owner_hash<>'0000000000000000000000000000000000000000000000000000000000000000' and created_at<now()-interval '1 day' and not exists(select 1 from bike_buyer_private.photos p where p.owner_hash=s.owner_hash)");return r.rows.length;
}
