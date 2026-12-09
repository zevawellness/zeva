const http = require('http');

function getJSON(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: 9222, path }, r => {
      let d = ''; r.on('data', c => (d += c));
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function run(url, expr, waitMs = 5000) {
  const tabs = await getJSON('/json/list');
  const target = tabs.find(t => t.type === 'page' && t.url.includes('ads.google.com'));
  if (!target) return 'NO ADS TAB';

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

  if (url) {
    await send('Page.enable');
    await send('Page.navigate', { url });
    await send('Runtime.evaluate', { expression: `new Promise(r=>setTimeout(r,${waitMs}))`, awaitPromise: true });
  }
  const out = await send('Runtime.evaluate', {
    expression: expr, returnByValue: true, awaitPromise: true
  });
  ws.close();
  if (out.result && out.result.exceptionDetails) return 'ERR: ' + JSON.stringify(out.result.exceptionDetails).slice(0, 300);
  return out.result.result.value;
}

module.exports = { run, getJSON };

if (require.main === module) {
  const url = process.argv[2] === 'none' ? null : process.argv[2];
  const expr = process.argv[3] || 'document.body.innerText.slice(0,6000)';
  run(url, expr).then(v => console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1))).catch(e => console.log('FATAL', e.message));
}
