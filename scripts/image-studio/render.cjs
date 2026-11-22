const { chromium } = require('playwright');
const scenes = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  for (const s of scenes) {
    const [name, w='1600', h='1000'] = s.split(':');
    const p = await b.newPage({ viewport: { width: +w, height: +h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
    await p.goto(`http://localhost:8091/render.html?s=${name}&w=${w}&h=${h}`);
    await p.waitForFunction('window.done === true', null, { timeout: 120000 }).catch(e => errs.push('timeout'));
    await p.screenshot({ path: `/tmp/claude-0/renders/${name}.png` });
    console.log(name, errs.length ? errs : 'ok');
    await p.close();
  }
  await b.close();
})();
