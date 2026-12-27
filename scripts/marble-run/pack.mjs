// Turns the Blender output into public/run (see README.md): node pack.mjs <folder with the PNGs>
// Missing pictures are skipped and reported, so a partial render can be previewed.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SETS = { d: { plates: 191, balls: 381, size: [1440, 810] }, m: { plates: 95, balls: 377, size: [720, 960] } };
const PACK = 96;
const REACH = 6;
const src = process.argv[2];
const here = path.dirname(fileURLToPath(import.meta.url));
const camera = JSON.parse(fs.readFileSync(path.join(here, "../../src/components/premium/run-camera.json"), "utf8"));
const out = path.join(here, "../../public/run");
const n3 = (i) => String(i).padStart(3, "0");
const webp = { quality: 82, effort: 6 };

/** Camera position at progress t, as in MarbleRun.tsx. */
function pose(at, t) {
  const f = t * (at.length / 3 - 1);
  const i = Math.min(Math.floor(f), at.length / 3 - 2);
  return [0, 1, 2].map((k) => at[i * 3 + k] + (at[i * 3 + 3 + k] - at[i * 3 + k]) * (f - i));
}

/** Lowest or highest value within REACH pixels, so a slightly shifted edge does not count as a difference. */
function spread(src, w, h, pick) {
  const pass = (from, step, len, lines, lineStep) => {
    const to = new Float32Array(from.length);
    for (let l = 0; l < lines; l++)
      for (let i = 0; i < len; i++) {
        let v = from[l * lineStep + i * step];
        for (let j = Math.max(0, i - REACH); j <= Math.min(len - 1, i + REACH); j++) v = pick(v, from[l * lineStep + j * step]);
        to[l * lineStep + i * step] = v;
      }
    return to;
  };
  return pass(pass(src, 1, w, h, w), w, h, w, 1);
}

/** Cuts out marble, shadow and envelopes: whatever differs from the plate, plus the marble's disc. */
async function cutOut(file, [x0, y0], [W, H], { data: plate }, { at, m, ball }, t, plateT, i) {
  const { data, info: { width: w, height: h } } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const c = pose(at, t);
  const p = pose(at, plateT);
  const s = p[2] / c[2];
  const ox = W * (0.5 - 0.5 * s + (m[0] * (p[0] - c[0]) + m[3] * (p[1] - c[1])) / c[2]);
  const oy = H * (0.5 - 0.5 * s + (m[1] * (p[1] - c[1]) + m[2] * (p[0] - c[0])) / c[2]);
  const diff = new Float32Array(w * h);
  for (let ch = 0; ch < 3; ch++) {
    const bg = new Float32Array(w * h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const px = Math.min(W - 1, Math.max(0, Math.round((x + x0 - ox) / s)));
        const py = Math.min(H - 1, Math.max(0, Math.round((y + y0 - oy) / s)));
        bg[y * w + x] = plate[(py * W + px) * 3 + ch];
      }
    const lo = spread(bg, w, h, Math.min);
    const hi = spread(bg, w, h, Math.max);
    for (let k = 0; k < w * h; k++) diff[k] = Math.max(diff[k], lo[k] - data[k * 4 + ch], data[k * 4 + ch] - hi[k]);
  }
  const r = (0.24 * m[0] * W) / c[2]; // marble radius in pixels
  const [bx, by] = [ball[i * 2] - x0, ball[i * 2 + 1] - y0];
  const mask = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const k = y * w + x;
      const disc = Math.min(1, Math.max(0, r + 2.5 - Math.hypot(x - bx, y - by)));
      mask[k] = 255 * Math.max(disc, Math.min(1, Math.max(0, (diff[k] - 6) / 16)));
    }
  const soft = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).median(3).blur(1.2).extractChannel(0).raw().toBuffer();
  for (let k = 0; k < w * h; k++) data[k * 4 + 3] = soft[k];
  return sharp(data, { raw: { width: w, height: h, channels: 4 } });
}

let bytes = 0;
const missing = [];
for (const [s, { plates, balls, size }] of Object.entries(SETS)) {
  fs.rmSync(path.join(out, s), { recursive: true, force: true });
  fs.mkdirSync(path.join(out, s), { recursive: true });
  const save = async (img, name) => {
    const { size: n } = await img.webp(webp).toFile(path.join(out, s, name));
    bytes += n;
  };
  await save(sharp(`${src}/${s}start.png`), "start.webp");
  await Promise.all(
    Array.from({ length: plates }, async (_, i) => {
      const f = `${src}/${s}p${n3(i)}.png`;
      if (fs.existsSync(f)) await save(sharp(f), `${n3(i)}.webp`);
      else missing.push(`${s}p${i}`);
    }),
  );
  const have = Array.from({ length: plates }, (_, i) => i).filter((i) => fs.existsSync(`${src}/${s}p${n3(i)}.png`));
  const raw = new Map();
  const plateAt = (t) => {
    const i = have.reduce((a, b) => (Math.abs(b - t * (plates - 1)) < Math.abs(a - t * (plates - 1)) ? b : a));
    if (!raw.has(i)) raw.set(i, sharp(`${src}/${s}p${n3(i)}.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true }));
    return [raw.get(i), i / (plates - 1)];
  };
  for (let p = 0; p * PACK < balls; p++) {
    raw.clear();
    const cuts = await Promise.all(
      Array.from({ length: Math.min(PACK, balls - p * PACK) }, async (_, k) => {
        const f = `${src}/${s}b${n3(p * PACK + k)}`;
        if (!fs.existsSync(`${f}.json`)) return missing.push(f), null;
        const box = JSON.parse(fs.readFileSync(`${f}.json`, "utf8"));
        if (!box) return null;
        const t = (p * PACK + k) / (balls - 1);
        const [plate, plateT] = plateAt(t);
        const img = await cutOut(`${f}.png`, box, size, await plate, camera[s], t, plateT, p * PACK + k);
        return { box, file: await img.webp({ ...webp, alphaQuality: 90 }).toBuffer() };
      }),
    );
    const head = Buffer.from(JSON.stringify(cuts.map((c) => (c ? [c.box[0], c.box[1], c.file.length] : [0, 0, 0]))));
    const len = Buffer.alloc(4);
    len.writeUInt32LE(head.length);
    const buf = Buffer.concat([len, head, ...cuts.filter(Boolean).map((c) => c.file)]);
    fs.writeFileSync(path.join(out, s, `ball-${p}.bin`), buf);
    bytes += buf.length;
  }
}
console.log((bytes / 1e6).toFixed(1), "MB,", missing.length, "missing");
