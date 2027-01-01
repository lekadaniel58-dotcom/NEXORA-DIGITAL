/**
 * The six demos do what the portfolio says they do. Serves public/ itself.
 * Usage: node tests/e2e/demos.mjs
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = createServer(async (q, r) => {
  const p = new URL(q.url, "http://x").pathname.replace(/\/$/, "/index.html");
  try { const b = await readFile("public" + p); r.writeHead(200, { "content-type": TYPES[extname(p)] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/demos/`;
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let failed = 0;
const ok = (name, pass, got = "") => { if (!pass) failed++; console.log(`${pass ? "✓" : "✗"} ${name}${pass ? "" : " → " + got}`); };
async function open(path, view = { width: 1280, height: 800 }) {
  const page = await browser.newPage({ viewport: view, reducedMotion: "reduce" });
  page.on("pageerror", (e) => ok(path + " script", false, e.message));
  page.on("response", (r) => r.status() > 399 && ok(path + " file", false, r.url()));
  await page.goto(base + path);
  return page;
}
const text = (p, s) => p.locator(s).innerText();

await Promise.all([
  (async () => {
    const p = await open("corporate/?lang=it");
    await p.click('[data-f="int"]'); ok("Aurora filters", (await p.locator(".pr").count()) === 2);
    await p.click(".pr >> nth=0"); ok("Aurora opens a project", await p.locator("#d").evaluate((d) => d.open));
    await p.keyboard.press("Escape"); ok("Aurora closes with Esc", !(await p.locator("#d").evaluate((d) => d.open)));
  })(),
  (async () => {
    const p = await open("ecommerce/?lang=it");
    await p.click('[data-f="chiffon"]'); ok("Vela filters", (await p.locator(".p").count()) === 3);
    await p.click(".add >> nth=0"); ok("Vela charges shipping under 120", /102,90/.test(await text(p, "#tot")), await text(p, "#tot"));
    await p.click('[data-q="1"]'); ok("Vela ships free over 120", /190\s*€/.test(await text(p, "#tot")), await text(p, "#tot"));
    await p.click('[data-q="-1"]'); await p.click('[data-q="-1"]'); ok("Vela empties the bag", await p.locator("#pay").isDisabled());
  })(),
  (async () => {
    const p = await open("dashboard/?lang=it");
    for (const r of [7, 30, 12]) {
      await p.click(`[data-r="${r}"]`);
      const n = (s) => +s.replace(/\D/g, ""), total = n(await text(p, "#total")), sum = await p.locator("#tab td.r").evaluateAll((t) => t.reduce((a, x) => a + +x.textContent.replace(/\D/g, ""), 0));
      ok(`Pulse total of ${r} equals its table`, total === sum && total > 0, `${total} / ${sum}`);
    }
    await p.goto(base + "dashboard/?lang=it#insights"); await p.click("#ins button >> nth=0"); await p.click('nav a[href="#overview"]');
    ok("Pulse turns a suggestion into a task", (await p.locator("#todo li").count()) === 4);
    await p.click('nav a[href="#crm"]'); await p.click('[data-n="0"]'); ok("Pulse moves a deal", (await text(p, '.col[data-c="1"] .sum')).includes("5.950"));
  })(),
  (async () => {
    const p = await open("landing/?lang=en");
    await p.click('#fin [data-i="2"]'); ok("Orbit changes colour", (await p.locator('#fin [data-i="2"]').getAttribute("aria-pressed")) === "true");
    await p.click("#pay button >> nth=1"); ok("Orbit monthly price", /€29/.test(await text(p, "#pr")));
  })(),
  (async () => {
    const p = await open("automation/?lang=it");
    await p.click('[data-a="fix"]', { timeout: 15000 }); await p.waitForTimeout(600); ok("FlowDesk recalculates", (await text(p, "#paper")).includes("1.740"), await text(p, "#paper"));
    await p.click('[data-a="ok"]'); await p.waitForFunction(() => document.querySelector("#msg").textContent.includes("inviato"), null, { timeout: 15000 }); ok("FlowDesk sends after approval", (await text(p, "#msg")).includes("1.740"));
  })(),
  (async () => {
    const p = await open("chatbot/?lang=it"), ask = async (q) => { await p.fill("#i", q); await p.keyboard.press("Enter"); await p.waitForTimeout(150); return text(p, ".m.bot >> nth=-1"); };
    ok("Atlas quotes its source", /Cura della seta/.test(await ask("Posso lavarlo in lavatrice?")));
    ok("Atlas does not guess", /non invento/.test(await ask("Che tempo fa a Roma?")));
    ok("Atlas never runs typed HTML", (await ask("<img src=x onerror=alert(1)>")) && (await p.locator(".m.me img").count()) === 0);
  })(),
  ...["corporate", "ecommerce", "dashboard", "landing", "automation", "chatbot", "landing/ui-kit.html"].map(async (d) => {
    const path = d.includes(".") ? d : d + "/", p = await open(path + "?lang=en", { width: 360, height: 740 });
    ok(d + " fits a phone", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    ok(d + " says it is a demo", (await text(p, ".lv-bar")).includes("Demo by danton digital"));
    ok(d + " is in English", (await p.evaluate(() => document.documentElement.lang)) === "en" && !/\b(della|sono|nella|per il)\b/.test(await p.evaluate(() => document.body.innerText)));
  }),
]);
await browser.close(); server.close();
console.log(failed ? `${failed} FAILED` : "ALL PASSED"); process.exit(failed ? 1 : 0);
