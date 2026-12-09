const http = require('http');
const fs = require('fs');
function getJSON(path){return new Promise((res,rej)=>{http.get({host:'127.0.0.1',port:9222,path},r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})}).on('error',rej)})}
async function main(){
  const tabs=await getJSON('/json/list');
  const pages=tabs.filter(t=>t.type==='page'&&!t.url.startsWith('chrome'));
  const target=pages.filter(t=>t.url.includes('ads.google.com')).pop()||pages[0];
  const ws=new WebSocket(target.webSocketDebuggerUrl);
  let id=0;const p=new Map();
  const send=(m,params={})=>new Promise(r=>{const i=++id;p.set(i,r);ws.send(JSON.stringify({id:i,method:m,params}))});
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&p.has(m.id)){p.get(m.id)(m);p.delete(m.id)}};
  await new Promise(r=>ws.onopen=r);
  const o=await send('Page.captureScreenshot',{format:'png'});
  const out=process.argv[2]||'shot.png';
  fs.writeFileSync(out, Buffer.from(o.result.data,'base64'));
  console.log('saved '+out+' '+(o.result.data.length/1024|0)+'KB');
  ws.close();
}
main().catch(e=>console.log('FATAL',e.message));
