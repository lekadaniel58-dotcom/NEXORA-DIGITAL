const { chromium } = require('playwright');
const D = 'http://localhost:8090/demos/', OUT = '/tmp/claude-0/studio/raw/';
const desk = [
 ['web-development/corporate-desktop','corporate/?shot=1'],['web-development/ecommerce-desktop','ecommerce/?shot=1'],['web-development/landing-desktop','landing/?shot=1'],
 ['web-development/dashboard-desktop','dashboard/?shot=1#overview'],['web-development/uiux','landing/ui-kit.html?shot=1'],
 ['automation/workflow','automation/?shot=1&done=1'],['automation/crm','dashboard/?shot=1#crm'],['automation/email','automation/?shot=1#email'],['automation/integrations','automation/?shot=1#integrations'],
 ['artificial-intelligence/chatbot','chatbot/?shot=1'],['artificial-intelligence/insights','dashboard/?shot=1#insights'],
 ['seo/analytics','dashboard/?shot=1#analytics'],['seo/rankings','dashboard/?shot=1#analytics','table'],['seo/performance','dashboard/?shot=1#performance'],
 ['portfolio/aurora-desktop','corporate/?shot=1'],['portfolio/vela-desktop','ecommerce/?shot=1&cart=1'],['portfolio/pulse-desktop','dashboard/?shot=1#overview'],
 ['portfolio/orbit-desktop','landing/?shot=1'],['portfolio/flowdesk-desktop','automation/?shot=1&done=1'],['portfolio/atlas-desktop','chatbot/?shot=1'],
];
const mob = [['portfolio/aurora-mobile','corporate/?shot=1'],['portfolio/vela-mobile','ecommerce/?shot=1'],['portfolio/pulse-mobile','dashboard/?shot=1#analytics'],['portfolio/orbit-mobile','landing/?shot=1'],['portfolio/flowdesk-mobile','automation/?shot=1&done=1'],['portfolio/atlas-mobile','chatbot/?shot=1']];
(async () => {
  const b = await chromium.launch();
  const fs = require('fs');
  for (const d of ['web-development','automation','artificial-intelligence','seo','portfolio']) fs.mkdirSync(OUT+d,{recursive:true});
  const dp = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 });
  for (const [n,u,el] of desk) { await dp.goto('about:blank'); await dp.goto(D+u, { waitUntil: 'networkidle' }); await dp.waitForTimeout(400);
    if (el) await dp.evaluate(s => { const e=[...document.querySelectorAll('.view.on '+s)].pop(); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 120); }, el);
    await dp.screenshot({ path: OUT+n+'.png' }); }
  const mp = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  for (const [n,u] of mob) { await mp.goto('about:blank'); await mp.goto(D+u, { waitUntil: 'networkidle' }); await mp.waitForTimeout(400); await mp.screenshot({ path: OUT+n+'.png' }); }
  const tp = await b.newPage({ viewport: { width: 820, height: 1180 } });
  await tp.goto(D+'corporate/?shot=1', { waitUntil: 'networkidle' }); await tp.screenshot({ path: OUT+'web-development/corporate-tablet.png' });
  // composites
  const cp = await b.newPage({ viewport: { width: 1600, height: 1000 } });
  const S = 'http://localhost:8091/raw/';
  for (const s of ['aurora','vela','pulse','orbit','flowdesk','atlas']) {
    await cp.goto(`http://localhost:8091/mockup.html?d=${S}portfolio/${s}-desktop.png&m=${S}portfolio/${s}-mobile.png`); await cp.waitForFunction('window.done'); await cp.screenshot({ path: OUT+`portfolio/${s}-cover.png` }); }
  await cp.goto(`http://localhost:8091/mockup.html?d=${S}web-development/corporate-desktop.png&m=${S}portfolio/aurora-mobile.png&t=${S}web-development/corporate-tablet.png`); await cp.waitForFunction('window.done'); await cp.screenshot({ path: OUT+'web-development/responsive.png' });
  await b.close(); console.log('done');
})();
