// Adds what a server would normally handle on GitHub Pages: root language redirect and a 404 page.
// The brand name is read from src/config/brand.ts so it never drifts from the rest of the site.
import { writeFileSync, existsSync, readFileSync } from "node:fs";
const base = process.argv[2] || "";
const out = "out";
if (!existsSync(out)) throw new Error("out/ not found — run next build with GITHUB_PAGES=true first");

const brandSrc = readFileSync("src/config/brand.ts", "utf8");
const NAME = (brandSrc.match(/^\s*name:\s*"([^"]+)"/m) || [])[1];
const PAYOFF = (brandSrc.match(/^\s*payoff:\s*"([^"]+)"/m) || [])[1] || "";
if (!NAME) throw new Error("Could not read brand.name from src/config/brand.ts");

const logo = `${base}/brand/danton-logo-sm.png`;
const css = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:32px 16px;background:#B1DEF1;color:#060200;font-family:Inter,system-ui,-apple-system,sans-serif;text-align:center}
main{max-width:560px}img{width:min(320px,80vw);height:auto}
h1{font-size:clamp(3.5rem,14vw,6rem);margin:8px 0 0;line-height:1;color:#DF0A21}
p{color:#2B4250;line-height:1.6;margin:12px 0}.lang{display:grid;gap:18px;margin-top:28px;grid-template-columns:1fr 1fr}
.lang div{border-radius:20px;padding:18px;background:#E0F2FA}.lang b{display:block;margin-bottom:8px}
a{color:#060200;text-decoration:none;display:block;padding:4px 0}a:hover{text-decoration:underline}
.btn{display:inline-block;margin-top:10px;padding:10px 18px;border-radius:999px;color:#fff;background:#DF0A21;font-weight:600}
small{display:block;margin-top:28px;color:#2B4250;letter-spacing:.12em;text-transform:uppercase;font-size:11px}
@media(max-width:480px){.lang{grid-template-columns:1fr}}`;

const page = (title, body, script = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title><link rel="icon" href="${base}/icon1.png"><style>${css}</style>
${script ? `<script>${script}</script>` : ""}</head><body>${body}</body></html>`;

// Root: send the visitor to the site in their browser language.
const pick = `var l=(navigator.languages&&navigator.languages[0]||navigator.language||'en').toLowerCase().slice(0,2);location.replace('${base}/'+(l==='it'?'it':'en')+'/');`;
writeFileSync(
  `${out}/index.html`,
  page(
    NAME,
    `<main><img src="${logo}" alt="${NAME}"><p><a href="${base}/it/">Italiano</a><a href="${base}/en/">English</a></p></main>`,
    pick,
  ),
);

// 404: branded, bilingual, with the most useful destinations.
const col = (lang, title, home, services, contact, svcLabel, contactLabel) =>
  `<div><b>${title}</b><a href="${base}/${lang}/">${home}</a><a href="${base}/${lang}/web-development/">${svcLabel}</a><a href="${base}/${lang}/portfolio/">Portfolio</a><a class="btn" href="${base}/${lang}/contact/">${contactLabel}</a></div>`;
writeFileSync(
  `${out}/404.html`,
  page(
    `404 — ${NAME}`,
    `<main><img src="${logo}" alt="${NAME}"><h1>404</h1>
<p>La pagina che cerchi non esiste o è stata spostata.<br>The page you are looking for doesn't exist or has moved.</p>
<div class="lang">${col("it", "Italiano", "Home", "", "", "Servizi", "Contattaci")}${col("en", "English", "Home", "", "", "Services", "Contact us")}</div>
<small>${PAYOFF}</small></main>`,
  ),
);
writeFileSync(`${out}/.nojekyll`, "");
console.log(`GitHub Pages extras written (index.html, 404.html, .nojekyll) for ${NAME}`);
