/** Browser conversion only. Byte signatures, never filenames/MIME labels, select allowed decoders. */
async function photoKind(file:File){
 const b=new Uint8Array(await file.slice(0,80).arrayBuffer()),text=(start:number,end:number)=>String.fromCharCode(...b.slice(start,end));
 if(b[0]===255&&b[1]===216&&b[2]===255)return 'jpeg';
 if([137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v))return 'png';
 if(text(0,4)==='RIFF'&&text(8,12)==='WEBP')return 'webp';
 if(text(4,8)==='ftyp'&&/heic|heix|hevc|hevx|heim|heis|mif1|msf1/.test(text(8,80)))return 'heic';
 throw new Error('Choose a genuine JPEG, PNG, WebP, HEIC or HEIF photograph. Renaming a different file will not convert it.');
}
async function preflightPixels(file:File,kind:string){
 const b=new Uint8Array(await file.slice(0,1024*1024).arrayBuffer()),view=new DataView(b.buffer);let width=0,height=0;
 if(kind==='png'&&b.length>=24){width=view.getUint32(16);height=view.getUint32(20);}
 if(kind==='jpeg'){let i=2;while(i+8<b.length){if(b[i++]!==255)break;while(b[i]===255)i++;const marker=b[i++];if(marker===217||marker===218)break;if(marker===1||marker>=208&&marker<=215)continue;const size=(b[i]<<8)|b[i+1];if(size<2)break;if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){height=(b[i+3]<<8)|b[i+4];width=(b[i+5]<<8)|b[i+6];break;}i+=size;}}
 if(kind==='webp'&&b.length>=30){const tag=String.fromCharCode(...b.slice(12,16));if(tag==='VP8X'){width=1+b[24]+(b[25]<<8)+(b[26]<<16);height=1+b[27]+(b[28]<<8)+(b[29]<<16);}else if(tag==='VP8L'&&b[20]===47){width=1+((b[21]|b[22]<<8)&16383);height=1+((b[22]>>6|b[23]<<2|b[24]<<10)&16383);}else if(tag==='VP8 '&&b[23]===157&&b[24]===1&&b[25]===42){width=(b[26]|b[27]<<8)&16383;height=(b[28]|b[29]<<8)&16383;}}
 if(kind==='heic'){for(let i=4;i+16<=b.length;i++)if(b[i]===105&&b[i+1]===115&&b[i+2]===112&&b[i+3]===101&&view.getUint32(i-4)===20&&view.getUint32(i+4)===0){const w=view.getUint32(i+8),h=view.getUint32(i+12);if(w*h>width*height){width=w;height=h;}}}
 if(!width||!height)throw new Error('This photo’s dimensions could not be checked safely. Export it as JPEG and try again.');
 if(width*height>25000000)throw new Error('This photo is over 25 megapixels. Export a smaller JPEG or use your phone’s standard-resolution camera setting.');
}
async function decodedImage(blob:Blob){
 if(typeof createImageBitmap==='function')try{const image=await createImageBitmap(blob,{imageOrientation:'from-image'});return {source:image as CanvasImageSource,width:image.width,height:image.height,close:()=>image.close()};}catch{/* Safari/older engines can use their native image element decoder. */}
 const url=URL.createObjectURL(blob),image=new Image();
 try{await new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error('This photograph could not be opened. Export it as JPEG and try again.'));image.src=url;});return {source:image as CanvasImageSource,width:image.naturalWidth,height:image.naturalHeight,close:()=>URL.revokeObjectURL(url)};}catch(error){URL.revokeObjectURL(url);throw error;}
}
export async function preparePhonePhoto(file:File):Promise<Blob>{
 if(file.size>20*1024*1024)throw new Error('Choose a photograph under 20 MB, or export a smaller JPEG on your phone.');
 const kind=await photoKind(file);await preflightPixels(file,kind);let blob:Blob=new Blob([file],{type:`image/${kind}`});
 if(kind==='heic')try{const {heicTo}=await import('heic-to/csp');blob=await heicTo({blob,type:'image/jpeg',quality:0.85}) as Blob;}catch{throw new Error('This HEIC/HEIF image could not be converted. On your phone, export or share it as JPEG, then choose that file.');}
 const image=await decodedImage(blob);
 try{
  if(image.width*image.height>25000000)throw new Error('This photo is over 25 megapixels. Export a smaller JPEG or use your phone’s standard-resolution camera setting.');
  if(image.width<100||image.height<100)throw new Error('Choose a photograph at least 100 × 100 pixels.');
  const ratio=Math.min(1,2048/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*ratio));canvas.height=Math.max(1,Math.round(image.height*ratio));const context=canvas.getContext('2d');if(!context)throw new Error('This browser could not prepare the photo. Export a smaller JPEG and try again.');
  context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image.source,0,0,canvas.width,canvas.height);
  for(const quality of [0.85,0.75,0.65]){const encoded=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));if(encoded?.size&&encoded.size<=3*1024*1024)return encoded;}
  throw new Error('Image is too large after resizing. Please export a smaller JPEG.');
 }finally{image.close();}
}

/** Stable per file/owner/replacement, including after reselecting an interrupted upload. */
export async function photoRequestId(file:File,prepared:Blob,owner:string,replaceId=''){
 const prefix=new TextEncoder().encode(JSON.stringify([owner,replaceId,file.name,file.size])),bytes=new Uint8Array(await prepared.arrayBuffer()),input=new Uint8Array(prefix.length+bytes.length);input.set(prefix);input.set(bytes,prefix.length);
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',input));digest[6]=(digest[6]&15)|128;digest[8]=(digest[8]&63)|128;const hex=Array.from(digest.slice(0,16),b=>b.toString(16).padStart(2,'0')).join('');return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}
