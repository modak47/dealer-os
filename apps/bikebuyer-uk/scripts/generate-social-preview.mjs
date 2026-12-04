import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
const logo=await sharp(await fs.readFile(new URL('../public/bike-buyer/logo.webp',import.meta.url))).png().toBuffer();
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#07171a"/><stop offset="1" stop-color="#123a2c"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<path d="M990 -100 730 730M1220 -100 960 730" stroke="#03ff02" stroke-opacity=".08" stroke-width="80"/>
<image href="data:image/png;base64,${logo.toString('base64')}" x="72" y="66" width="436" height="64"/>
<text x="72" y="245" font-family="Arial,sans-serif" font-weight="700" font-size="78" fill="#ffffff">Sell your motorbike</text>
<rect x="72" y="281" width="110" height="7" rx="3.5" fill="#03ff02"/>
<text x="72" y="359" font-family="Arial,sans-serif" font-size="34" fill="#e2ebe6">Personal offers. Free mainland collection.</text>
<text x="72" y="412" font-family="Arial,sans-serif" font-size="34" fill="#e2ebe6">Payment before loading.</text>
<text x="72" y="550" font-family="Arial,sans-serif" font-size="28" fill="#03ff02">www.bikebuyeruk.co.uk</text>
</svg>`;
await fs.writeFile(new URL('../public/bike-buyer/social-preview.svg',import.meta.url),svg);
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/bike-buyer/social-preview.png',import.meta.url)));
console.log('Generated branded social preview: 1200 × 630, using the existing logo and confirmed service copy.');
