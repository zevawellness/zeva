const fs = require('fs');

const OLD = 'AW-18230801801/4lHpCKfrvLMdEInrj_VD';   // points to a DELETED conversion action
const NEW = 'AW-18230801801/7-pDCNiL2cgdEInrj_VD';   // live "ZEVA Lead - Call / WhatsApp / Form"

const files = fs.readdirSync('.').filter((f) => f.endsWith('.html') && f !== 'googlea6b9e2c9682ac22c.html');
const report = [];

for (const f of files) {
  let h = fs.readFileSync(f, 'utf8');
  const before = h;

  // 1) Swap the dead label everywhere (tracker + inline gtag_report_conversion send_to)
  h = h.split(OLD).join(NEW);

  // 2) Normalise the ZEVA_TRACK object so every page tracks all three leads
  const blockRe = /window\.ZEVA_TRACK\s*=\s*\{[\s\S]*?\};/;
  const newBlock = [
    'window.ZEVA_TRACK = {',
    `      call: '${NEW}',`,
    `      whatsapp: '${NEW}',`,
    `      directions: '${NEW}'`,
    '    };',
  ].join('\n');

  if (blockRe.test(h)) {
    h = h.replace(blockRe, newBlock);
  } else {
    // Insert right after the ads config line if the object is missing entirely
    h = h.replace(/(gtag\('config', 'AW-18230801801'\);)/, `$1\n    ${newBlock}`);
  }

  // 3) Ensure gtag_report_conversion uses the live label
  if (h.includes('gtag_report_conversion')) {
    h = h.replace(/(send_to:\s*')[^']+(')/g, `$1${NEW}$2`);
  }

  if (h !== before) {
    fs.writeFileSync(f, h, 'utf8');
    report.push({ file: f, changed: true });
  } else {
    report.push({ file: f, changed: false });
  }
}

console.log('pages updated:', report.filter(r => r.changed).length, '/', report.length);
console.log('unfixed:', report.filter(r => !r.changed).map(r => r.file));

// Verify no page still references the dead label
const stillOld = files.filter((f) => fs.readFileSync(f, 'utf8').includes(OLD));
console.log('pages still using DEAD label:', stillOld.length, stillOld);

// Verify every page has all three keys
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  const ok = /window\.ZEVA_TRACK/.test(h) && h.includes('call:') && h.includes('whatsapp:') && h.includes('directions:');
  if (!ok) console.log('INCOMPLETE ZEVA_TRACK:', f);
}
console.log('ZEVA_TRACK key check done');
