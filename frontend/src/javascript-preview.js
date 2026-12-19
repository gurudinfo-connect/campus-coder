// The preview runs on an opaque sandbox origin, with no application data or network access.
// Console output stays in the frame; no cross-window messaging is used.
function captureConsole(){
 const entries=[];let panel;const limit=200;
 function display(){if(panel)panel.textContent=entries.join('\n')||'No console output yet.'}
 function fmt(value){if(typeof value==='string')return value;if(typeof value==='bigint')return String(value)+'n';if(value instanceof Error)return value.name+': '+value.message;if(value===undefined)return 'undefined';try{return JSON.stringify(value,(_,v)=>typeof v==='bigint'?String(v)+'n':v)??String(value)}catch{return String(value)}}
 function record(level,args){if(entries.length>=limit)return;entries.push((level==='log'?'':level+': ')+args.map(fmt).join(' ').slice(0,4000));display()}
 for(const name of ['log','info','warn','error','debug','table'])console[name]=(...args)=>record(name,args);
 console.assert=(condition,...args)=>{if(!condition)record('assert',args.length?args:['Assertion failed'])};console.clear=()=>{entries.length=0;display()};
 addEventListener('error',e=>record('error',[e.message||'Script error']));addEventListener('unhandledrejection',e=>record('error',[e.reason]));
 addEventListener('DOMContentLoaded',()=>{const section=document.createElement('section');section.style.cssText='margin:20px 0 0;padding:12px;background:#172b4d;color:#eaf2ff;border-radius:8px;';const heading=document.createElement('strong');heading.textContent='Console output';heading.style.fontFamily='system-ui';panel=document.createElement('pre');panel.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.55 monospace;max-height:260px;overflow:auto;';panel.setAttribute('aria-live','polite');section.append(heading,panel);document.body.append(section);display()});
}
export function javascriptPreview(code){
 const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'; connect-src data:; frame-src 'none'">`;
 const bootstrap='<script>('+captureConsole.toString()+')();</script>';
 const styles='<style>'+code.css.replace(/<\/style/gi,'<\\/style')+'</style>';
 const script='<script>'+code.js.replace(/<\/script/gi,'<\\/script')+'</script>';
 const html=code.html;
 if(/<head\b[^>]*>/i.test(html))return '<!doctype html>'+csp+bootstrap+styles+html.replace(/^\s*<!doctype[^>]*>/i,'').replace(/<\/body>/i,m=>script+m)+(!/<\/body>/i.test(html)?script:'');
 return '<!doctype html><html><head>'+csp+bootstrap+styles+'</head><body>'+html+script+'</body></html>';
}
