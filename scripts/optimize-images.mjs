/**
 * Converts source PNGs into optimised AVIF + WebP (full width and half width "-sm")
 * and writes src/content/image-manifest.json with intrinsic sizes (prevents CLS).
 * Usage: node scripts/optimize-images.mjs <mapping.json>
 *   mapping.json: { "public/images/<dest-without-ext>": "/abs/path/source.png", ... }
 * Re-running merges into the existing manifest.
 */
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

const map = JSON.parse(readFileSync(process.argv[2], "utf8"));
const manifestPath = "src/content/image-manifest.json";
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
const MAX = 1600;

for (const [dest, src] of Object.entries(map)) {
  mkdirSync(dirname(dest), { recursive: true });
  const meta = await sharp(src).metadata();
  const w = Math.min(MAX, meta.width);
  const h = Math.round((meta.height * w) / meta.width);
  const sw = Math.round(w / 2);
  for (const [suffix, width] of [["", w], ["-sm", sw]]) {
    const base = sharp(src).resize({ width });
    await base.clone().avif({ quality: 50, effort: 5 }).toFile(`${dest}${suffix}.avif`);
    await base.clone().webp({ quality: 78, effort: 5 }).toFile(`${dest}${suffix}.webp`);
  }
  manifest[dest.replace(/^public/, "")] = [w, h];
  console.log(dest, w, h);
}
writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + "\n");
