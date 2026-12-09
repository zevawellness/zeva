const { run } = require('./_cdp3.js');

async function main() {
  // Click "View all conversion actions"
  const r = await run(null, `(() => {
    const el = [...document.querySelectorAll('button, material-button, [role=button], a')]
      .find(e => (e.innerText||'').includes('View all conversion actions'));
    if (!el) return 'NOT FOUND';
    el.click();
    return 'CLICKED';
  })()`, 4000);
  console.log(r);

  const txt = await run(null, 'new Promise(r=>setTimeout(r,3500)).then(()=>document.body.innerText.slice(0,7000))');
  console.log(txt);
}
main().catch(e => console.log('FATAL', e.message));
