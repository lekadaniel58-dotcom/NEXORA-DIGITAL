// Adds what a server would normally handle: root language redirect and a 404 page.
import { writeFileSync, existsSync } from "node:fs";
const base = process.argv[2] || "";
const out = "out";
if (!existsSync(out)) throw new Error("out/ not found — run next build with GITHUB_PAGES=true first");

const page = (title, body, script) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07090F;color:#fff;font-family:system-ui,sans-serif;text-align:center}a{color:#9db3ff}h1{font-size:4rem;margin:0;background:linear-gradient(90deg,#386BFF,#8757FF);-webkit-background-clip:text;color:transparent}</style>
<script>${script}</script></head><body>${body}</body></html>`;

const pick = `var l=(navigator.languages&&navigator.languages[0]||navigator.language||'en').toLowerCase().slice(0,2);location.replace('${base}/'+(l==='it'?'it':'en')+'/');`;
writeFileSync(`${out}/index.html`, page("NEXORA DIGITAL", `<p><a href="${base}/en/">English</a> · <a href="${base}/it/">Italiano</a></p>`, pick));
writeFileSync(
  `${out}/404.html`,
  page(
    "404 — NEXORA DIGITAL",
    `<div><h1>404</h1><p>Page not found · Pagina non trovata</p><p><a href="${base}/en/">Home (EN)</a> · <a href="${base}/it/">Home (IT)</a></p></div>`,
    "",
  ),
);
writeFileSync(`${out}/.nojekyll`, "");
console.log("GitHub Pages extras written (index.html, 404.html, .nojekyll)");
