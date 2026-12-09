const http = require('http');

function getJSON(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: 9222, path }, r => {
      let d = '';
      r.on('data', c => (d += c));
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function main() {
  const tabs = await getJSON('/json/list');
  const target = tabs.find(t => t.type === 'page' && t.url.includes('ads.google.com'));
  if (!target) { console.log('NO ADS TAB'); return; }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const send = (method, params = {}) => new Promise(resolve => {
    const mid = ++id; pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  ws.onmessage = e => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  await new Promise(r => (ws.onopen = r));

  // Wait for the SPA to settle
  await send('Runtime.evaluate', { expression: 'new Promise(r=>setTimeout(r,4000))', awaitPromise: true });

  const out = await send('Runtime.evaluate', {
    expression: `(() => {
      const txt = document.body.innerText || '';
      return {
        url: location.href,
        title: document.title,
        len: txt.length,
        text: txt.slice(0, 6000)
      };
    })()`,
    returnByValue: true,
  });
  console.log(JSON.stringify(out.result.result.value, null, 1));
  ws.close();
}
main().catch(e => console.log('FATAL', e.message));
