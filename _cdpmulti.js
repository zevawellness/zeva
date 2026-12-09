const http = require('http');
function getJSON(path){return new Promise((res,rej)=>{http.get({host:'127.0.0.1',port:9222,path},r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})}).on('error',rej)})}
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function main(){
  const tabs=await getJSON('/json/list');
  const t=tabs.filter(x=>x.type==='page'&&!x.url.startsWith('chrome')).find(x=>x.url.includes('ads.google.com'));
  if(!t){console.log('NO TAB');return}
  const ws=new WebSocket(t.webSocketDebuggerUrl);let id=0;const p=new Map();
  const send=(m,params={})=>new Promise(r=>{const i=++id;p.set(i,r);ws.send(JSON.stringify({id:i,method:m,params}))});
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&p.has(m.id)){p.get(m.id)(m);p.delete(m.id)}};
  await new Promise(r=>ws.onopen=r);
  const ev=async(expr)=>{const o=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true,userGesture:true});if(o.result&&o.result.exceptionDetails)return 'ERR '+JSON.stringify(o.result.exceptionDetails).slice(0,300);return o.result.result.value};
  const pages=JSON.parse(process.argv[2]);
  for(const [name,url,wait] of pages){
    await send('Page.enable');
    await send('Page.navigate',{url});
    await sleep(wait||7000);
    // strip chrome nav boilerplate
    const txt=await ev(`(()=>{const t=document.body.innerText||'';return t})()`);
    console.log('\n########## '+name+' ##########');
    console.log(String(txt).slice(0,3500));
  }
  ws.close();
}
main().catch(e=>console.log('FATAL',e.message));
