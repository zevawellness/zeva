// Real (trusted) mouse clicks via CDP Input domain — needed for Angular Material widgets.
//   node _realclick.js x y
//   node _realclick.js --text "Button text"    (finds element, clicks its center)
//   node _realclick.js --type x y "text"       (click then type)
//   node _realclick.js --key Enter
const http = require('http');

function getJSON(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: 9222, path }, (r) => {
      let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const tabs = await getJSON('/json/list');
  const pages = tabs.filter((t) => t.type === 'page' && !t.url.startsWith('chrome'));
  const target =
    pages.filter((t) => t.url.includes('ads.google.com')).pop() ||
    pages.filter((t) => t.url.includes('search.google.com')).pop() ||
    pages[0];
  if (!target) throw new Error('NO PAGE');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const send = (m, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params })); });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  await new Promise((r) => (ws.onopen = r));

  const ev = async (expr) => {
    const o = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true });
    if (o.result && o.result.exceptionDetails) return { err: JSON.stringify(o.result.exceptionDetails).slice(0, 300) };
    return o.result && o.result.result ? o.result.result.value : null;
  };

  const clickAt = async (x, y) => {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none', clickCount: 0 });
    await sleep(60);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await sleep(60);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
  };

  const args = process.argv.slice(2);
  try {
    if (args[0] === '--text') {
      const want = args[1];
      const rect = await ev(`(() => {
        const want = ${JSON.stringify(want)};
        const all = [...document.querySelectorAll('*')].filter(e => e.offsetParent !== null);
        const leaf = all.filter(e => (e.innerText||'').trim() === want && e.children.length <= 1);
        const any = leaf.length ? leaf : all.filter(e => (e.innerText||'').trim() === want);
        const el = any.sort((a,b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
        if (!el) return { err: 'NOT FOUND: ' + want };
        el.scrollIntoView({ block: 'center' });
        const r = el.getBoundingClientRect();
        return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2), w: Math.round(r.width), h: Math.round(r.height), tag: el.tagName };
      })()`);
      if (rect && rect.err) { console.log(rect.err); return; }
      if (!rect || rect.w === 0) { console.log('zero-size target', JSON.stringify(rect)); return; }
      await clickAt(rect.x, rect.y);
      console.log('clicked', JSON.stringify(rect));
    } else if (args[0] === '--type') {
      const x = Number(args[1]), y = Number(args[2]);
      await clickAt(x, y);
      await sleep(400);
      await send('Input.insertText', { text: args[3] });
      console.log('typed into', x, y);
    } else if (args[0] === '--key') {
      const key = args[1];
      const map = { Enter: [13, 'Enter'], Tab: [9, 'Tab'], Escape: [27, 'Escape'], ArrowDown: [40, 'ArrowDown'] };
      const [code, k] = map[key] || [0, key];
      await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: code, code: k, key: k });
      await sleep(50);
      await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: code, code: k, key: k });
      console.log('key', key);
    } else if (args[0] === '--eval') {
      const v = await ev(args[1]);
      console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    } else {
      await clickAt(Number(args[0]), Number(args[1]));
      console.log('clicked', args[0], args[1]);
    }
  } finally { ws.close(); }
}
main().catch((e) => console.log('FATAL', e.message));
