// Targets a dedicated tab (creates one if needed) so it never collides with other CDP scripts.
//   node _tab.js <url> [waitMs]         -> navigate + print location/title
//   node _tab.js --text [sel] [limit]   -> print text of current dedicated tab
//   node _tab.js --eval '<expr>'
const http = require('http');

function req(path, method = 'GET') {
  return new Promise((res, rej) => {
    const r = http.request({ host: '127.0.0.1', port: 9222, path, method }, (resp) => {
      let d = ''; resp.on('data', (c) => (d += c)); resp.on('end', () => res(d));
    });
    r.on('error', rej); r.end();
  });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findTab() {
  const tabs = JSON.parse(await req('/json/list'));
  return tabs.find((t) => t.type === 'page' && t.url.includes('zz-marker'));
}

async function openTab(url) {
  const created = JSON.parse(await req('/json/new?' + encodeURIComponent(url), 'PUT'));
  return created;
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  let tab = await findTab();

  if (cmd === '--new' || !tab) {
    const target = cmd === '--new' ? rest[0] : 'https://www.google.com/';
    tab = await openTab(target);
    await sleep(1500);
  }

  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const send = (m, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params })); });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  await new Promise((r) => (ws.onopen = r));

  const ev = async (expr) => {
    const o = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true });
    if (o.result && o.result.exceptionDetails) return 'ERR ' + JSON.stringify(o.result.exceptionDetails).slice(0, 400);
    return o.result && o.result.result ? o.result.result.value : null;
  };

  try {
    if (cmd === '--text') {
      const sel = rest[0] || 'body';
      const limit = Number(rest[1] || 8000);
      console.log(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});return e?e.innerText.slice(0,${limit}):'NO MATCH'})()`));
    } else if (cmd === '--eval') {
      const v = await ev(rest[0]);
      console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    } else {
      const url = cmd === '--new' ? rest[0] : cmd;
      const wait = Number(rest[0] === url ? rest[1] : 0) || 6000;
      await send('Page.enable');
      await send('Page.navigate', { url });
      await sleep(wait);
      console.log(await ev('location.href + " || " + document.title'));
    }
  } finally { ws.close(); }
}
main().catch((e) => console.log('FATAL', e.message));
