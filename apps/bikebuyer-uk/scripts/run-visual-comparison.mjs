import {spawn,execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
const app=fileURLToPath(new URL('..',import.meta.url));
const baseline=process.env.BIKEBUYER_BASELINE_SOURCE;
if(!baseline)throw new Error('Set BIKEBUYER_BASELINE_SOURCE to the preserved RC701d1b4 source checkout.');
const output=process.env.BIKEBUYER_VISUAL_OUTPUT||path.join(app,'test-results');await fs.mkdir(output,{recursive:true});
const children=[];const logs={app:'',baseline:''};
function server(name,cwd,port){
 const child=spawn(process.execPath,[path.join(cwd,'node_modules/next/dist/bin/next'),'dev','--webpack','--hostname','127.0.0.1','--port',String(port)],{cwd,env:{...process.env,NODE_ENV:'development',VERCEL:'',VERCEL_ENV:'',BBUK_PUBLIC_INDEXABLE:'false'},windowsHide:true,stdio:['ignore','pipe','pipe']});
 children.push(child);for(const stream of [child.stdout,child.stderr])stream.on('data',chunk=>{logs[name]+=chunk.toString();});return child;
}
async function ready(url,child){
 const limit=Date.now()+120000;
 while(Date.now()<limit){if(child.exitCode!==null)throw new Error('Visual server exited before readiness.');try{const response=await fetch(url,{signal:AbortSignal.timeout(3000)});await response.body?.cancel();if(response.ok)return;}catch{}await new Promise(resolve=>setTimeout(resolve,300));}
 throw new Error('Local visual server did not become ready.');
}
try{
 const original=server('baseline',baseline,3212),copy=server('app',app,3211);
 await Promise.all([ready('http://127.0.0.1:3212/preview/bike-buyer-uk',original),ready('http://127.0.0.1:3211/',copy)]);
 console.log('Both local source and copy are ready; running browser comparison with synthetic API responses.');
 const test=spawn(process.execPath,[path.join(app,'node_modules/@playwright/test/cli.js'),'test','-c','playwright.config.ts',...process.argv.slice(2)],{cwd:app,env:{...process.env,BIKEBUYER_VISUAL_MANAGED:'1',BIKEBUYER_BASELINE_ORIGIN:'http://127.0.0.1:3212',BIKEBUYER_BASELINE_PATH:'/preview/bike-buyer-uk'},windowsHide:true,stdio:'inherit'});
 process.exitCode=await new Promise(resolve=>test.on('exit',code=>resolve(code??1)));
}finally{
 for(const child of children){try{if(process.platform==='win32')execFileSync('taskkill',['/pid',String(child.pid),'/t','/f'],{stdio:'ignore',windowsHide:true});else child.kill('SIGTERM');}catch{}}
 await fs.mkdir(output,{recursive:true});for(const [name,log] of Object.entries(logs))await fs.writeFile(path.join(output,name+'-server.log'),log);
}
