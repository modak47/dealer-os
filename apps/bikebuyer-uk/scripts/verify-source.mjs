import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=new URL('../',import.meta.url);
export function verifySourceSnapshot(){
 const manifest=JSON.parse(fs.readFileSync(new URL('data/bike-buyer/frontend-source-integrity.json',root),'utf8'));
 const failures=[],approvedExceptions=[];
 for(const entry of manifest.files){try{const bytes=fs.readFileSync(new URL(entry.path,root));const value=entry.normalization==='lf'?bytes.toString('utf8').replaceAll('\r\n','\n'):bytes;const hash=createHash('sha256').update(value).digest('hex');if(hash!==entry.sha256){if(entry.approvedException?.sha256===hash)approvedExceptions.push(entry.path);else failures.push(entry.path);}}catch{failures.push(entry.path);}}
 const pages=JSON.parse(fs.readFileSync(new URL('data/bike-buyer/staged-pages.json',root),'utf8'));
 if(pages.length!==617||new Set(pages.map(page=>page.path)).size!==617)failures.push('source_route_inventory');
 return {ready:failures.length===0,sourceCommit:manifest.sourceCommit,filesChecked:manifest.files.length,routes:pages.length,approvedExceptions,failures};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const result=verifySourceSnapshot();console.log(JSON.stringify(result));if(!result.ready)process.exitCode=1;}
