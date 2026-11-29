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

const logo = `${base}/brand/lekavox-logo-sm.webp`;
const css = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:32px 16px;background:radial-gradient(ellipse at 30% 20%,rgba(56,107,255,.18),transparent 55%),radial-gradient(ellipse at 75% 80%,rgba(135,87,255,.18),transparent 55%),#07090F;color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;text-align:center}
main{max-width:560px}img{width:min(320px,80vw);height:auto;mix-blend-mode:lighten;-webkit-mask-image:radial-gradient(closest-side,#000 70%,transparent);mask-image:radial-gradient(closest-side,#000 70%,transparent)}
h1{font-size:clamp(3.5rem,14vw,6rem);margin:8px 0 0;line-height:1;background:linear-gradient(90deg,#386BFF,#8757FF);-webkit-background-clip:text;background-clip:text;color:transparent}
p{color:#A5A9B5;line-height:1.6;margin:12px 0}.lang{display:grid;gap:18px;margin-top:28px;grid-template-columns:1fr 1fr}
.lang div{border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:18px;background:rgba(255,255,255,.03)}.lang b{display:block;margin-bottom:8px}
a{color:#c4d0ff;text-decoration:none;display:block;padding:4px 0}a:hover{color:#fff}
.btn{display:inline-block;margin-top:10px;padding:10px 18px;border-radius:999px;color:#fff;background:linear-gradient(110deg,#386bff,#6a5cff 55%,#8757ff);font-weight:600}
small{display:block;margin-top:28px;color:#6f7484;letter-spacing:.12em;text-transform:uppercase;font-size:11px}
@media(max-width:480px){.lang{grid-template-columns:1fr}}
body{position:relative;overflow-x:hidden;isolation:isolate}
body::before,body::after{content:"";position:fixed;z-index:-1;width:70vmax;height:70vmax;border-radius:50%;filter:blur(90px);opacity:.5;pointer-events:none}
body::before{left:-20vmax;top:-25vmax;background:radial-gradient(closest-side,rgba(56,107,255,.55),transparent);animation:aur1 18s ease-in-out infinite alternate}
body::after{right:-25vmax;bottom:-30vmax;background:radial-gradient(closest-side,rgba(135,87,255,.5),transparent);animation:aur2 22s ease-in-out infinite alternate}
@keyframes aur1{to{transform:translate(18vmax,12vmax) scale(1.15)}}@keyframes aur2{to{transform:translate(-16vmax,-10vmax) scale(1.2)}}
@media(prefers-reduced-motion:reduce){body::before,body::after{animation:none}}`;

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
