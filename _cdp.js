// Robust CDP helper for driving an already-logged-in Chrome tab.
//   node _cdp.js nav <url> [waitMs]
//   node _cdp.js text [selector]
//   node _cdp.js eval '<js expr>'
//   node _cdp.js click "<visible text>"
//   node _cdp.js links [filterSubstring]
const http = require('http');

function getJSON(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: 9222, path }, (r) => {
      let d = '';
      r.on('data', (c) => (d += c));
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function connect() {
  const tabs = await getJSON('/json/list');
  const pages = tabs.filter((t) => t.type === 'page' && !t.url.startsWith('chrome'));
  const target =
    pages.find((t) => t.url.includes('ads.google.com')) ||
    pages.find((t) => t.url.includes('search.google.com')) ||
    pages[0];
  if (!target) throw new Error('NO PAGE TAB');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const mid = ++id;
      pending.set(mid, resolve);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  await new Promise((r) => (ws.onopen = r));
  return { ws, send, target };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function evalJs(send, expression) {
  const out = await send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true, userGesture: true,
  });
  if (out.result && out.result.exceptionDetails) {
    return 'ERR: ' + JSON.stringify(out.result.exceptionDetails).slice(0, 500);
  }
  return out.result && out.result.result ? out.result.result.value : out;
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { ws, send, target } = await connect();

  try {
    if (cmd === 'nav') {
      const url = rest[0];
      const wait = Number(rest[1] || 6000);
      await send('Page.enable');
      await send('Page.navigate', { url });
      await sleep(wait);
      console.log(await evalJs(send, 'location.href + " || " + document.title'));
    } else if (cmd === 'text') {
      const sel = rest[0] || 'body';
      const limit = Number(rest[1] || 8000);
      console.log(await evalJs(send, `(document.querySelector(${JSON.stringify(sel)})||{}).innerText ? document.querySelector(${JSON.stringify(sel)}).innerText.slice(0,${limit}) : 'NO MATCH'`));
    } else if (cmd === 'eval') {
      const v = await evalJs(send, rest[0]);
      console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    } else if (cmd === 'click') {
      const txt = rest[0];
      const r = await evalJs(send, `(() => {
        const want = ${JSON.stringify(txt)};
        const els = [...document.querySelectorAll('button, a, [role=button], material-button, [role=tab], [role=menuitem], [role=option], li, span, div')];
        const hit = els.find(e => {
          const t = (e.innerText || e.getAttribute('aria-label') || '').trim();
          return t === want;
        }) || els.find(e => {
          const t = (e.innerText || e.getAttribute('aria-label') || '').trim();
          return t.startsWith(want) && t.length < want.length + 40;
        }) || els.find(e => {
          const t = (e.innerText || e.getAttribute('aria-label') || '').trim();
          return t.includes(want);
        });
        if (!hit) return 'NOT FOUND: ' + want;
        hit.scrollIntoView({block:'center'});
        hit.click();
        return 'CLICKED: ' + (hit.innerText || '').trim().slice(0, 60);
      })()`);
      console.log(r);
    } else if (cmd === 'links') {
      const needle = rest[0] || '';
      const v = await evalJs(send, `[...document.querySelectorAll('a')].map(a=>({t:(a.innerText||'').trim().replace(/\\s+/g,' ').slice(0,70),h:a.href})).filter(x=>x.h && x.h.includes(${JSON.stringify(needle)})).slice(0,40)`);
      console.log(JSON.stringify(v, null, 1));
    } else {
      console.log('commands: nav | text | eval | click | links');
      console.log('current:', target.url);
    }
  } finally {
    ws.close();
  }
}

main().catch((e) => console.log('FATAL', e.message));
