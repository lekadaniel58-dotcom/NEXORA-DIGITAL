/**
 * End-to-end checks. Usage:
 *   npm run build
 *   node tests/e2e/run.mjs
 * Starts two production servers (with and without email config) and a mock email API.
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { startMockEmailServer } from "./mock-email-server.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const A = "http://localhost:3100"; // configured (mock email)
const B = "http://localhost:3101"; // NOT configured
let failures = 0;
const ok = (cond, msg) => {
  if (cond) console.log("  ✓", msg);
  else {
    failures++;
    console.log("  ✗", msg);
  }
};

function startServer(port, env) {
  const p = spawn("npx", ["next", "start", "-p", String(port)], { env: { ...process.env, ...env }, stdio: "pipe", detached: true });
  return new Promise((resolve) => {
    p.stdout.on("data", (d) => String(d).includes("Ready") && resolve(p));
    setTimeout(() => resolve(p), 8000);
  });
}

const mock = await startMockEmailServer(4010);
const common = { NEXT_PUBLIC_SITE_URL: A };
const srvA = await startServer(3100, {
  ...common,
  RESEND_API_KEY: "re_test_key",
  CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_FROM_EMAIL: "DANTON DIGITAL <noreply@example.com>",
  EMAIL_API_URL: "http://localhost:4010/emails",
});
const srvB = await startServer(3101, common);

try {
  /* ---------------- Routing ---------------- */
  console.log("\nRouting & status codes");
  const st = async (url, opts = {}) => (await fetch(url, { redirect: "manual", ...opts }));
  let r = await st(`${A}/`, { headers: { "accept-language": "it-IT,it;q=0.9" } });
  ok(r.status === 307 && r.headers.get("location").endsWith("/it"), "/ → /it for Italian browsers (307)");
  r = await st(`${A}/`, { headers: { "accept-language": "de-DE" } });
  ok(r.status === 307 && r.headers.get("location").endsWith("/en"), "/ → /en default (307)");
  r = await st(`${A}/web-development`);
  ok(r.status === 301 && r.headers.get("location").endsWith("/en/web-development"), "unprefixed path → 301 /en/…");
  r = await st(`${A}/en/contact-us`);
  ok(r.status === 301 && r.headers.get("location").endsWith("/en/contact"), "legacy URL 301 redirect");
  r = await st(`${A}/en/does-not-exist`);
  ok(r.status === 404, "unknown page returns 404");
  ok((await r.text()).includes('name="robots" content="noindex"'), "404 page is noindex");

  /* ---------------- Sitemap & robots ---------------- */
  console.log("\nSitemap & robots");
  const sm = await (await fetch(`${A}/sitemap.xml`)).text();
  const urls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  ok(urls.length === 36, `sitemap lists ${urls.length} URLs (expected 36)`);
  ok(sm.includes('hreflang="it"') && sm.includes('hreflang="x-default"'), "sitemap contains hreflang alternates");
  const robots = await (await fetch(`${A}/robots.txt`)).text();
  ok(robots.includes("Sitemap:") && robots.includes("Disallow: /api/"), "robots.txt allows site, blocks /api, links sitemap");
  for (const u of urls) {
    const res = await fetch(u);
    if (res.status !== 200) ok(false, `sitemap URL ${u} → ${res.status}`);
  }
  ok(true, "all sitemap URLs return 200");

  /* ---------------- Per-page SEO & runtime ---------------- */
  console.log("\nPer-page SEO, links and console");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(`${page.url()}: ${m.text()}`));
  page.on("pageerror", (e) => consoleErrors.push(`${page.url()}: ${e.message}`));
  const titles = new Set();
  const descs = new Set();
  const internalLinks = new Set();
  for (const u of urls) {
    await page.goto(u, { waitUntil: "domcontentloaded" });
    const d = await page.evaluate(() => ({
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || "",
      canonical: document.querySelector('link[rel="canonical"]')?.href || "",
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang),
      lang: document.documentElement.lang,
      og: !!document.querySelector('meta[property="og:image"]'),
      tw: document.querySelector('meta[name="twitter:card"]')?.content,
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try { return JSON.parse(s.textContent)["@type"]; } catch { return "INVALID"; }
      }),
      imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
      links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
    }));
    const path = new URL(u).pathname;
    const problems = [];
    if (d.h1 !== 1) problems.push(`h1=${d.h1}`);
    if (d.canonical !== u) problems.push(`canonical=${d.canonical}`);
    if (!["en", "it", "x-default"].every((h) => d.hreflang.includes(h))) problems.push("hreflang");
    if (d.lang !== path.split("/")[1]) problems.push(`lang=${d.lang}`);
    if (!d.og || d.tw !== "summary_large_image") problems.push("og/twitter");
    if (d.jsonld.includes("INVALID") || !d.jsonld.includes("Organization")) problems.push("json-ld");
    if (path.split("/").length > 2 && path.split("/")[2] && !d.jsonld.includes("BreadcrumbList")) problems.push("breadcrumb");
    if (d.desc.length < 70 || d.desc.length > 160) problems.push(`desc length ${d.desc.length}`);
    if (d.title.length > 70) problems.push(`title length ${d.title.length}`);
    if (d.imgsNoAlt) problems.push("img without alt");
    if (titles.has(d.title)) problems.push("duplicate title");
    if (descs.has(d.desc)) problems.push("duplicate description");
    titles.add(d.title);
    descs.add(d.desc);
    d.links.forEach((l) => internalLinks.add(l.split("#")[0]));
    ok(problems.length === 0, `${path} ${problems.length ? "→ " + problems.join(", ") : ""}`);
  }
  console.log("\nInternal links");
  let broken = 0;
  for (const l of internalLinks) {
    const res = await fetch(A + l, { redirect: "manual" });
    if (res.status !== 200) {
      broken++;
      console.log("   broken:", l, res.status);
    }
  }
  ok(broken === 0, `${internalLinks.size} unique internal links, ${broken} broken`);

  /* ---------------- Contact API ---------------- */
  console.log("\nContact API");
  const valid = {
    fullName: "Jane Tester",
    company: "Acme Ltd",
    email: "jane@example.com",
    country: "United Kingdom",
    phone: "+44 20 7946 0958",
    service: "ai",
    budget: "5000-10000",
    description: "We would like an AI assistant for our customer support in English and Italian.",
    consent: true,
    locale: "en",
    website: "",
    startedAt: Date.now() - 10_000,
  };
  const post = (base, body, headers = {}) =>
    fetch(`${base}/api/contact`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": headers.ip || "10.0.0.1", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
  r = await post(B, valid, { ip: "10.0.0.2" });
  ok(r.status === 503 && (await r.json()).error === "not_configured", "unconfigured server → 503 not_configured (no fake success)");
  r = await post(A, { ...valid, email: "bad", description: "short" }, { ip: "10.0.0.3" });
  const vj = await r.json();
  ok(r.status === 422 && vj.fields.email === "email" && vj.fields.description === "tooShort", "server-side validation → 422 with field errors");
  r = await post(A, { ...valid, startedAt: Date.now() }, { ip: "10.0.0.4" });
  ok(r.status === 400, "timing trap rejects instant submissions");
  const before = mock.received.length;
  r = await post(A, { ...valid, website: "http://spam.example" }, { ip: "10.0.0.5" });
  ok(r.status === 200 && mock.received.length === before, "honeypot: silent 200, nothing sent");
  r = await fetch(`${A}/api/contact`, { method: "POST", headers: { "content-type": "text/plain" }, body: "x" });
  ok(r.status === 415, "non-JSON body → 415");
  r = await post(A, valid, { ip: "10.0.0.6", origin: "https://evil.example" });
  ok(r.status === 403, "cross-origin POST → 403");
  let last;
  for (let i = 0; i < 6; i++) last = await post(A, { ...valid, email: "x" }, { ip: "10.0.0.7" });
  ok(last.status === 429, "rate limit → 429 after 5 requests / 10 min");
  r = await post(A, valid, { ip: "10.0.0.8" });
  const sj = await r.json();
  const sent = mock.received.slice(before);
  ok(r.status === 200 && sj.ok && sj.confirmation, "valid lead → 200 ok + confirmation");
  ok(sent.length === 2, `2 emails sent (notification + auto-reply): ${sent.length}`);
  ok(sent[0]?.body.to?.[0] === "owner@example.com" && sent[0]?.body.reply_to === "jane@example.com", "notification goes to owner with reply-to = lead");
  ok(sent[1]?.body.to?.[0] === "jane@example.com", "confirmation goes to the lead");
  ok(sent[0]?.auth === "Bearer re_test_key", "API key sent only server-side");

  /* ---------------- SEO audit & assistant APIs ---------------- */
  console.log("\nSEO audit & assistant APIs");
  const audit = { url: "example.com", name: "Ann Tester", email: "ann@example.com", goal: "leads", consent: true, locale: "en", website: "", startedAt: Date.now() - 10_000 };
  const postTo = (base, path, body, ip) => fetch(`${base}${path}`, { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) });
  r = await postTo(A, "/api/seo-audit", { ...audit, url: "nope", goal: "x" }, "10.1.0.1");
  ok(r.status === 422, "audit API: invalid URL/goal → 422");
  const beforeAudit = mock.received.length;
  r = await postTo(A, "/api/seo-audit", audit, "10.1.0.2");
  ok(r.status === 200 && mock.received.length === beforeAudit + 1 && mock.received.at(-1).body.subject.includes("https://example.com"), "audit API: valid request → email sent");
  r = await postTo(B, "/api/seo-audit", audit, "10.1.0.3");
  ok(r.status === 503, "audit API without email config → 503 (no fake success)");
  r = await postTo(A, "/api/assistant", { locale: "en", messages: [{ role: "user", content: "hi" }] }, "10.1.0.4");
  ok(r.status === 503, "assistant API without ANTHROPIC_API_KEY → 503");
  r = await fetch(`${A}/api/assistant`, { method: "POST", headers: { "content-type": "application/json", origin: "https://evil.example" }, body: "{}" });
  ok(r.status === 403, "assistant API rejects foreign origins → 403");

  /* ---------------- Calculator → contact prefill ---------------- */
  console.log("\nQuote calculator & assistant UI");
  const cp = await browser.newPage();
  await cp.goto(`${A}/en/quote-calculator`, { waitUntil: "networkidle" });
  const estBefore = await cp.locator("aside p.font-display").first().textContent();
  await cp.click('label:has(input[name="type"][value="ecommerce"])');
  await cp.click('label:has-text("Online payments")');
  await cp.click('label:has(input[name="level"][value="advanced"])');
  const after = await cp.locator("aside p.font-display").first().textContent();
  ok(estBefore !== after && /€/.test(after), `estimate updates (${estBefore.trim()} → ${after.trim()})`);
  await cp.click('aside a.btn-primary');
  await cp.waitForURL(/\/contact/);
  await cp.waitForTimeout(500);
  const pre = await cp.evaluate(() => ({ s: document.querySelector("#f-service").value, b: document.querySelector("#f-budget").value, d: document.querySelector("#f-description").value }));
  ok(pre.s === "ecommerce" && pre.b !== "" && pre.d.includes("E-commerce"), `contact form pre-filled from calculator (${pre.s}, ${pre.b})`);
  // assistant (local knowledge base)
  await cp.goto(`${A}/it/`, { waitUntil: "networkidle" });
  await cp.click('button[aria-controls="lv-contact-menu"]');
  await cp.click("#lv-contact-menu button");
  await cp.waitForSelector("#lv-assistant");
  await cp.fill("#lv-assistant-input", "quanto costa un e-commerce?");
  await cp.press("#lv-assistant-input", "Enter");
  await cp.waitForTimeout(400);
  const reply = await cp.locator("#lv-assistant .rounded-bl-md").last().textContent();
  ok(/calcolatore/i.test(reply), "assistant answers pricing question in Italian with the calculator link");
  await cp.fill("#lv-assistant-input", "what is the weather in Tokyo?");
  await cp.press("#lv-assistant-input", "Enter");
  await cp.waitForTimeout(400);
  const fb = await cp.locator("#lv-assistant .rounded-bl-md").last().textContent();
  ok(/non trovo|won't guess|preferisco non/i.test(fb), "assistant admits when it has no answer (no invented reply)");

  // the disc that follows the mouse: its words must be spaced out and fit inside (the title styles once leaked into it)
  await cp.goto(`${A}/it`, { waitUntil: "load" });
  await cp.locator(".case-screen").first().scrollIntoViewIfNeeded();
  await cp.locator(".case-screen").first().hover();
  await cp.mouse.move(700, 400);
  await cp.locator(".case-screen").first().hover();
  const disc = await cp.evaluate(() => { const s = document.querySelector(".cursor span"); return { text: s.textContent, spacing: getComputedStyle(s).letterSpacing, width: s.offsetWidth }; });
  ok(disc.text === "Visita il sito" && disc.spacing === "normal" && disc.width > 60 && disc.width < 94, `cursor label readable (${JSON.stringify(disc)})`);

  /* ---------------- Contact form UI ---------------- */
  console.log("\nContact form UI");
  const fp = await browser.newPage();
  await fp.goto(`${A}/en/contact`, { waitUntil: "networkidle" });
  await fp.click('button[type="submit"]');
  ok((await fp.locator('[aria-invalid="true"]').count()) >= 5, "empty submit shows inline errors");
  await fp.fill("#f-fullName", "Mario Rossi");
  await fp.fill("#f-company", "Rossi Srl");
  await fp.fill("#f-email", "mario@example.com");
  await fp.fill("#f-country", "Italy");
  await fp.selectOption("#f-service", "website");
  await fp.selectOption("#f-budget", "unsure");
  await fp.fill("#f-description", "We need a new multilingual corporate website with a quote form.");
  await fp.check("#f-consent");
  await fp.waitForTimeout(3200);
  await fp.click('button[type="submit"]');
  await fp.waitForSelector("text=Your request has been delivered", { timeout: 10000 });
  ok(true, "valid submission shows confirmation message");
  ok(mock.received.at(-2)?.body.subject.includes("Mario Rossi"), "submitted lead reached the email API");

  /* ---------------- Rebrand & images ---------------- */
  const leftovers = [];
  const brokenImgs = [];
  for (const u of urls) {
    await page.goto(u, { waitUntil: "load" });
    const r = await page.evaluate(async () => {
      for (const img of document.images) img.loading = "eager";
      await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((res) => { i.onload = i.onerror = res; }))));
      return {
        nexora: /nexora/i.test(document.body.innerText + document.title),
        broken: [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      };
    });
    if (r.nexora) leftovers.push(u);
    brokenImgs.push(...r.broken);
  }
  ok(leftovers.length === 0, `no visible "NEXORA" text left ${leftovers.slice(0, 3).join(" ")}`);
  ok(brokenImgs.length === 0, `all images load ${brokenImgs.slice(0, 3).join(" ")}`);

  /* ---------------- WhatsApp ---------------- */
  await page.goto(`${A}/en`); // the prefilled message follows the page language
  const wa = await page.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => a.href));
  ok(wa.length >= 3 && wa.every((h) => h.startsWith("https://wa.me/393883231455?text=Hello%20DANTON")), `WhatsApp links (${wa.length}) use +393883231455 with prefilled message`);

  console.log("\nConsole errors");
  ok(consoleErrors.length === 0, `no console errors across ${urls.length} pages ${consoleErrors.slice(0, 3).join(" | ")}`);
  await browser.close();
} finally {
  // kill the whole process group (npx + next-server)
  for (const s of [srvA, srvB]) try { process.kill(-s.pid, "SIGTERM"); } catch {}
  mock.server.close();
}
console.log(failures ? `\n${failures} check(s) FAILED` : "\nALL CHECKS PASSED");
process.exit(failures ? 1 : 0);
