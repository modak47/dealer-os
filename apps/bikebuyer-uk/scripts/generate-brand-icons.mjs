import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const root=new URL('../',import.meta.url),source=await fs.readFile(new URL('data/bike-buyer/branding/bbuk-square-source.jpg',root));
const metadata=await sharp(source).metadata();
if(metadata.width!==256||metadata.height!==256)throw Error('Expected the supplied 256 by 256 source; do not upscale a replacement.');
const destination=new URL('public/bike-buyer/branding/',root);await fs.mkdir(destination,{recursive:true});
const sizes=[16,32,48,96,180,192],pngs=new Map();
for(const size of sizes){const png=await sharp(source).resize(size,size,{withoutEnlargement:true}).png().toBuffer();pngs.set(size,png);await fs.writeFile(new URL(`icon-${size}.png`,destination),png);}
const frames=[16,32,48],directory=Buffer.alloc(6+16*frames.length);directory.writeUInt16LE(1,2);directory.writeUInt16LE(frames.length,4);let offset=directory.length;
for(const[size,index]of frames.map((size,index)=>[size,index])){const frame=pngs.get(size),entry=6+16*index;directory.writeUInt8(size,entry);directory.writeUInt8(size,entry+1);directory.writeUInt16LE(1,entry+4);directory.writeUInt16LE(32,entry+6);directory.writeUInt32LE(frame.length,entry+8);directory.writeUInt32LE(offset,entry+12);offset+=frame.length;}
await fs.writeFile(new URL('public/favicon.ico',root),Buffer.concat([directory,...frames.map(size=>pngs.get(size))]));
await fs.writeFile(new URL('data/bike-buyer/branding/icon-provenance.json',root),JSON.stringify({source:'Owner-supplied blue and green BBUK square JPEG, 4 December 2026',sourceFile:'bbuk-square-source.jpg',sourceSha256:createHash('sha256').update(source).digest('hex'),sourceWidth:256,sourceHeight:256,outputSizes:sizes,icoFrames:frames,upscaled:false,wordmarkAndSocialImageChanged:false},null,2)+'\n');
console.log(JSON.stringify({source:[256,256],pngSizes:sizes,icoFrames:frames,upscaled:false}));
