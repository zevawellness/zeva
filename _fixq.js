const fs = require('fs');
const files = fs.readdirSync('.').filter((f) => f.endsWith('.html') && f !== 'googlea6b9e2c9682ac22c.html');
let n = 0;
for (const f of files) {
  let h = fs.readFileSync(f, 'utf8');
  const before = h;
  h = h.replace(/form:\s*AW-(\d+)\/([A-Za-z0-9_-]+)'/g, (m, a, b) => `form: 'AW-${a}/${b}'`);
  if (h !== before) { fs.writeFileSync(f, h, 'utf8'); n++; }
}
console.log('fixed quote on', n, 'of', files.length);

// Full verification of every page's tracking block
let bad = 0;
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  const m = h.match(/window\.ZEVA_TRACK\s*=\s*\{[\s\S]*?\};/);
  const block = m ? m[0] : '(missing)';
  const keys = ['call', 'whatsapp', 'form'];
  const missing = keys.filter((k) => !new RegExp(k + ":\\s*'AW-").test(block));
  const deadLabel = block.includes('4lHpCKfrvLMdEInrj');
  if (missing.length || deadLabel) { bad++; console.log('BAD', f, { missing, deadLabel, block }); }
}
console.log('pages with bad tracking block:', bad);
