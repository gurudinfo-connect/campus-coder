import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
let busy=false;
export const javaEnabled=()=>process.env.JAVA_PRACTICE_DOCKER==='1' && process.env.DEMO_MODE==='1' && (process.env.HOST||'127.0.0.1')==='127.0.0.1';
// No host execution or mounts. Optional trusted local demo only, not a public sandbox service.
export async function practiceJava(code,stdin=''){
 if(!javaEnabled())return {ok:false,output:'In-app Java execution is disabled. Download Main.java and use your local JDK, or enable the optional Docker runner as documented.'};
 if(typeof code!=='string'||!code.trim()||code.length>40000||typeof stdin!=='string'||stdin.length>8000)return {ok:false,output:'Source or input is invalid or exceeds practice limits.'};
 if(busy)return {ok:false,output:'Another Java exercise is running. Try again shortly.'};busy=true;
 const name='cc-java-'+randomBytes(10).toString('hex');
 const script='IFS= read -r src; IFS= read -r input; printf %s "$src" | base64 -d > Main.java || exit 2; printf %s "$input" | base64 -d > input.txt || exit 2; javac -J-Xmx128m -encoding UTF-8 --release 17 -proc:none Main.java && java -Xmx64m -XX:ActiveProcessorCount=1 Main < input.txt';
 try{return await new Promise(resolve=>{
  let output='',reason='',finished=false,timer,forceTimer;
  const child=spawn('docker',['run','--rm','--pull=never','--name',name,'--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--memory=384m','--memory-swap=384m','--cpus=1','--pids-limit=80','--user=10001:10001','--tmpfs','/work:rw,size=32m,mode=1777','--tmpfs','/tmp:rw,size=16m,mode=1777','--workdir','/work','-i','--entrypoint','/bin/sh','eclipse-temurin:21-jdk','-c',script],{stdio:['pipe','pipe','pipe'],windowsHide:true});
  function finish(ok,extra=''){if(finished)return;finished=true;clearTimeout(timer);clearTimeout(forceTimer);resolve({ok,output:(output+extra).slice(0,41000)});}
  function abort(msg){if(reason||finished)return;reason=msg;child.kill();try{const rm=spawn('docker',['rm','-f',name],{stdio:'ignore',windowsHide:true});rm.on('error',()=>{});rm.unref()}catch{}forceTimer=setTimeout(()=>finish(false,'\n'+reason),3000);}
  function capture(chunk){if(finished||reason)return;output+=chunk.toString();if(output.length>40000){output=output.slice(0,40000);abort('Output limit reached.')}}
  child.stdout.on('data',capture);child.stderr.on('data',capture);child.stdin.on('error',()=>{});
  child.on('error',e=>finish(false,'\nDocker could not start: '+e.message));child.on('close',status=>finish(status===0&&!reason,reason?'\n'+reason:''));
  timer=setTimeout(()=>abort('Execution stopped: 20-second limit.'),20000);
  child.stdin.end(Buffer.from(code).toString('base64')+'\n'+Buffer.from(stdin).toString('base64')+'\n');
 });}finally{busy=false;}
}
