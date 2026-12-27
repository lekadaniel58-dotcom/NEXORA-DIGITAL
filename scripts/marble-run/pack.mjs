// Turns the Blender output into public/run (see README.md): node pack.mjs <folder with the PNGs>
// Missing pictures are skipped and reported, so a partial render can be previewed.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SETS = { d: { plates: 191, balls: 381 }, m: { plates: 189, balls: 377 } };
const PACK = 96;
const hasPlate = (s, i) => s === "d" || i % 2 === 0 || (i > 96 && i < 178); // as in MarbleRun.tsx
const src = process.argv[2];
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../public/run");
const n3 = (i) => String(i).padStart(3, "0");
const webp = { quality: 82, effort: 6 };

/** Distance in red, sunlight in green. Lossless: a blurred distance would invent surfaces at every edge. */
async function map(file) {
  const grey = async (k, soften) => sharp(`${src}/${file(k)}.png`).blur(soften).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  const [{ data: y, info }, { data: g }] = await Promise.all([grey("y", false), grey("g", 1.1)]);
  const rgb = Buffer.alloc(y.length * 3);
  for (let i = 0; i < y.length; i++) {
    rgb[i * 3] = y[i];
    rgb[i * 3 + 1] = Math.min(255, Math.round(g[i] / 12) * 12); // softened like the edges in the plates
  }
  return sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ lossless: true, effort: 6 }).toBuffer();
}

let bytes = 0;
const missing = [];
for (const [s, { plates, balls }] of Object.entries(SETS)) {
  fs.rmSync(path.join(out, s), { recursive: true, force: true });
  fs.mkdirSync(path.join(out, s), { recursive: true });
  const save = async (img, name) => {
    const { size: n } = await img.webp(webp).toFile(path.join(out, s, name));
    bytes += n;
  };
  await save(sharp(`${src}/${s}start.png`), "start.webp");
  await Promise.all(
    Array.from({ length: plates }, async (_, i) => {
      if (!hasPlate(s, i)) return;
      const f = `${src}/${s}p${n3(i)}.png`;
      if (fs.existsSync(f)) await save(sharp(f), `${n3(i)}.webp`);
      else missing.push(`${s}p${i}`);
    }),
  );
  const pack = async (kind, count, box, make) => {
    for (let p = 0; p * PACK < count; p++) {
      const files = await Promise.all(
        Array.from({ length: Math.min(PACK, count - p * PACK) }, async (_, k) => {
          if (kind === "map" && !hasPlate(s, p * PACK + k)) return null;
          const i = n3(p * PACK + k);
          if (!fs.existsSync(`${src}/${s}${box}${i}.json`)) return missing.push(`${s}${box}${i}`), null;
          const b = JSON.parse(fs.readFileSync(`${src}/${s}${box}${i}.json`, "utf8")); // null: out of the picture
          return b && { box: [b[0], b[1], b[2] - b[0], b[3] - b[1]], data: await make(i) };
        }),
      );
      const head = Buffer.from(JSON.stringify(files.map((f) => (f ? [...f.box, f.data.length] : [0, 0, 0, 0, 0]))));
      const len = Buffer.alloc(4);
      len.writeUInt32LE(head.length);
      const buf = Buffer.concat([len, head, ...files.filter(Boolean).map((f) => f.data)]);
      fs.writeFileSync(path.join(out, s, `${kind}-${p}.bin`), buf);
      bytes += buf.length;
      console.log(s, kind, p, (buf.length / 1e6).toFixed(2), "MB");
    }
  };
  await pack("ball", balls, "s", (i) => sharp(`${src}/${s}s${i}.png`).webp({ ...webp, alphaQuality: 95 }).toBuffer());
  await pack("map", plates, "y", (i) => map((k) => `${s}${k}${i}`));
}
console.log((bytes / 1e6).toFixed(1), "MB,", missing.length, "missing");
