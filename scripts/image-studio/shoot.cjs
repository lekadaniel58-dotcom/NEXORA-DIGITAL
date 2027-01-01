// Stills of the demos. Serve public/ on :8090 and a folder with mockup.html and raw/ on :8091, then run with OUT=<that folder>/raw/
const { chromium } = require('playwright');
const D = 'http://localhost:8090/demos/', OUT = process.env.OUT;
const desk = [
 ['web-development/corporate-desktop','corporate/?lang=it&shot=1'],['web-development/ecommerce-desktop','ecommerce/?lang=it&shot=1'],['web-development/landing-desktop','landing/?lang=it&shot=1'],
 ['web-development/dashboard-desktop','dashboard/?lang=it&shot=1#overview'],['web-development/uiux','landing/ui-kit.html?lang=it&shot=1'],
 ['automation/workflow','automation/?lang=it&shot=1&done=1'],['automation/crm','dashboard/?lang=it&shot=1#crm'],['automation/email','automation/?lang=it&shot=1#email'],['automation/integrations','automation/?lang=it&shot=1#integrations'],
 ['artificial-intelligence/chatbot','chatbot/?lang=it&shot=1'],['artificial-intelligence/insights','dashboard/?lang=it&shot=1#insights'],
 ['seo/analytics','dashboard/?lang=it&shot=1#analytics'],['seo/rankings','dashboard/?lang=it&shot=1#analytics','#kw'],['seo/performance','dashboard/?lang=it&shot=1#performance'],
 ['portfolio/aurora-desktop','corporate/?lang=it&shot=1'],['portfolio/vela-desktop','ecommerce/?lang=it&shot=1'],['portfolio/pulse-desktop','dashboard/?lang=it&shot=1#overview'],
 ['portfolio/orbit-desktop','landing/?lang=it&shot=1'],['portfolio/flowdesk-desktop','automation/?lang=it&shot=1&done=1'],['portfolio/atlas-desktop','chatbot/?lang=it&shot=1'],
];
const mob = [['portfolio/aurora-mobile','corporate/?lang=it&shot=1'],['portfolio/vela-mobile','ecommerce/?lang=it&shot=1'],['portfolio/pulse-mobile','dashboard/?lang=it&shot=1#analytics'],['portfolio/orbit-mobile','landing/?lang=it&shot=1'],['portfolio/flowdesk-mobile','automation/?lang=it&shot=1&done=1'],['portfolio/atlas-mobile','chatbot/?lang=it&shot=1']];
const BG = { aurora: 'bcc1c0', vela: 'ff5c35', pulse: '1741ff', orbit: '0e3b2c', flowdesk: 'ffc400', atlas: 'f7b9a1' };
// the speaker and the silk are drawn live: give them time to come to rest
const settle = async (p, u) => { if (u.startsWith('chatbot')) await p.evaluate('ask(Q[1])'); await p.waitForTimeout(u.startsWith('landing/?') ? 7000 : 2200); };
const only = new RegExp(process.argv[2] || '.'); // node shoot.cjs aurora: just those
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const fs = require('fs');
  for (const d of ['web-development','automation','artificial-intelligence','seo','portfolio']) fs.mkdirSync(OUT+d,{recursive:true});
  const dp = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 });
  for (const [n,u,el] of desk) { if (!only.test(n)) continue; await dp.goto('about:blank'); await dp.goto(D+u, { waitUntil: 'load' }); await settle(dp, u);
    if (el) await dp.evaluate(s => { const e=[...document.querySelectorAll('.view.on '+s)].pop(); window.scrollTo({ behavior: 'instant', top: e.getBoundingClientRect().top + scrollY - 260 }); }, el);
    await dp.screenshot({ path: OUT+n+'.png' }); }
  const mp = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  for (const [n,u] of mob) { if (!only.test(n)) continue; await mp.goto('about:blank'); await mp.goto(D+u, { waitUntil: 'load' }); await settle(mp, u); await mp.screenshot({ path: OUT+n+'.png' }); }
  const tp = await b.newPage({ viewport: { width: 820, height: 1180 } });
  await tp.goto(D+'corporate/?lang=it&shot=1', { waitUntil: 'networkidle' }); await tp.screenshot({ path: OUT+'web-development/corporate-tablet.png' });
  // composites
  const cp = await b.newPage({ viewport: { width: 1600, height: 1000 } });
  const S = 'http://localhost:8091/raw/';
  for (const s of ['aurora','vela','pulse','orbit','flowdesk','atlas']) {
    await cp.goto(`http://localhost:8091/mockup.html?bg=${BG[s]}&d=${S}portfolio/${s}-desktop.png&m=${S}portfolio/${s}-mobile.png`); await cp.waitForFunction('window.done'); await cp.screenshot({ path: OUT+`portfolio/${s}-cover.png` }); }
  await cp.goto(`http://localhost:8091/mockup.html?bg=bcc1c0&d=${S}web-development/corporate-desktop.png&m=${S}portfolio/aurora-mobile.png&t=${S}web-development/corporate-tablet.png`); await cp.waitForFunction('window.done'); await cp.screenshot({ path: OUT+'web-development/responsive.png' });
  await b.close(); console.log('done');
})();
