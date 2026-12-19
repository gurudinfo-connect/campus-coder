import {execFile} from 'node:child_process';
import {fileURLToPath} from 'node:url';
let running=0;
export async function practiceSQL(sql){
 if(typeof sql!=='string'||!sql.trim()||sql.length>10000)return {error:'Enter a SQL script of 1–10,000 characters.'};
 if(running>=2)return {error:'Practice editor is busy. Try again.'};
 running++;
 try{return await new Promise(resolve=>{execFile(process.execPath,['--no-warnings','--max-old-space-size=32',fileURLToPath(new URL('./sql-practice-worker.mjs',import.meta.url)),JSON.stringify({sql})],{timeout:2000,killSignal:'SIGKILL',maxBuffer:1024*1024,windowsHide:true},(err,stdout)=>{if(err)return resolve({error:'Practice query exceeded its limits or could not run.'});try{resolve(JSON.parse(stdout))}catch{resolve({error:'Invalid practice result.'})}})});}finally{running--}
}
