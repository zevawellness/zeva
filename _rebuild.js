const fs = require('fs');

function minifyJs(js) {
  return js
    .replace(/^\s*\/\*[\s\S]*?\*\/\s*/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .filter((l) => l.trim() !== '')
    .join('\n');
}

const src = fs.readFileSync('assets/js/main.js', 'utf8');
const min = minifyJs(src);
fs.writeFileSync('assets/js/main.min.js', min, 'utf8');

// parse check
new Function(src);
new Function(min);
console.log('main.js', src.length, '-> main.min.js', min.length, '(parses OK)');

// sanity: no dead label, no duplicate call conversion
const bad = [];
if (min.includes('4lHpCKfrvLMdEInrj')) bad.push('dead label still present');
if (/."call"|call:/.test(min) && /action !== "call"/.test(min)) bad.push('old call-skip guard still present');
if (!min.includes('7-pDCNiL2cgdEInrj_VD')) bad.push('new label missing');
console.log('sanity:', bad.length ? bad : 'all good');

// Verify measured config: how many conversion events can a page fire
const convFires = (min.match(/"conversion"/g) || []).length;
console.log('conversion event call sites in min:', convFires);
