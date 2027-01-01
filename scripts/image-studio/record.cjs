// Records the demos frame by frame on a fake clock, so slow machines still give smooth films.
// Serve public/ on :8090, then: node record.cjs <demo> <output folder>   (frames go to ffmpeg)
const { chromium } = require('playwright'), { spawn } = require('child_process');
const FPS = 25, [, , name, out] = process.argv;
const ease = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const top = (y) => `scrollTo({ top: ${y} * innerHeight, behavior: 'instant' })`;
// length in seconds, actions at a time, and a script for every frame
const FILMS = {
  corporate: [9.5, {}, (t) => top(ease(t, 1.2, 3.4) * 1.55 + ease(t, 4.2, 6) * 2.5) + `;var r=document.querySelector('.ba input');r.value=${50 + 42 * Math.sin(Math.max(0, t - 6.3) * 2)};r.oninput()`],
  ecommerce: [9.5, { 1.6: 'choose(1)', 3.2: 'choose(2)', 4.8: 'choose(4)', 6.6: "$('ha').click()" }],
  dashboard: [9.5, { 2: 'range(7)', 3.8: 'range(12)', 5.8: "location.hash='crm'", 7: "document.querySelector('[data-n=\"1\"]').click()", 8.1: "document.querySelector('[data-n=\"4\"]').click()" }],
  landing: [10, { 7: 'finish(1)', 8.4: 'finish(2)' }, (t) => top(ease(t, 1.2, 2.7) * 1.2 + ease(t, 3.2, 4.6) * 1.08 + ease(t, 5.2, 6.6) * 1.52) + `;if(${t}>2.4&&${t}<3.4){vol=Math.round(40+${ease(t, 2.4, 3.3)}*45);$('v').textContent=$('vr').value=vol}`],
  automation: [11, { 7.5: "document.querySelector('[data-a=ok]').click()" }],
  chatbot: [9.5, { 1: 'ask(Q[1])', 5.4: 'ask(Q[3])' }],
};
(async () => {
  const [secs, acts, every] = FILMS[name];
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 750 } });
  await p.clock.install({ time: new Date('2027-01-01T10:00:00') });
  await p.goto(`http://localhost:8090/demos/${name}/?lang=it`); await p.addStyleTag({ content: '.lv-bar{display:none!important}.hero,.app{}:root{--bar:0px}' });
  await p.evaluate('document.fonts.ready'); await p.clock.pauseAt(new Date('2027-01-01T10:00:05'));
  if (name === 'automation') await p.evaluate('void start()');
  const x = ['-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'], y = ['-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1', '-cpu-used', '2', '-pix_fmt', 'yuv420p'];
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-i', '-', '-vf', 'scale=960:600', ...x, `${out}/${name}.mp4`, '-vf', 'scale=960:600', ...y, `${out}/${name}.webm`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const end = new Promise((r) => ff.on('close', r)), left = Object.entries(acts).map(([t, a]) => [+t, a]).sort((a, c) => a[0] - c[0]);
  for (let i = 0; i < secs * FPS; i++) {
    const t = i / FPS;
    while (left.length && left[0][0] <= t) await p.evaluate(left.shift()[1]);
    if (every) await p.evaluate(every(t));
    await p.clock.runFor(1000 / FPS);
    // CSS animations do not follow the fake clock: step them by hand
    await p.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); const e = a.effect.getComputedTiming().endTime, n = (a.currentTime || 0) + ms; if (n >= e) a.finish(); else a.currentTime = n; }), 1000 / FPS);
    if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 95 }))) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await end; await b.close(); console.log(name, 'ok');
})();
