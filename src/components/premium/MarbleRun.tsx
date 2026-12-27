"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/config/brand";
import camera from "./run-camera.json";

/**
 * Pre-rendered in Blender (scripts/marble-run), in public/run: d = wide screens, m = phones.
 * - NNN.webp: the scene without the marble ("plates")
 * - ball-K.bin: small cut-outs of the marble and its shadow, many more per second of scroll
 */
const SETS = { d: { plates: 191, balls: 381 }, m: { plates: 95, balls: 377 } } as const;
const PACK = 96; // cut-outs per ball-K.bin
const PHONE = "(max-width: 799px)";
type SetName = keyof typeof SETS;
type Cut = { blob: Blob; x: number; y: number };
const url = (set: SetName, file: string) => asset(`/run/${set}/${file}`);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Camera at progress t: where it looks on the wall (x, z) and from how far. */
function pose(set: SetName, t: number) {
  const { at } = camera[set];
  const f = t * (at.length / 3 - 1);
  const i = Math.min(Math.floor(f), at.length / 3 - 2);
  const mix = (k: number) => at[i * 3 + k] + (at[i * 3 + 3 + k] - at[i * 3 + k]) * (f - i);
  return { x: mix(0), z: mix(1), dist: mix(2) };
}

/** Decoded pictures around the current position only: all of them would not fit in a phone's memory. */
class Decoded {
  private map = new Map<number, ImageBitmap | null>(); // null = being decoded
  constructor(
    private source: (i: number) => Blob | undefined,
    private ready: () => void,
  ) {}
  /** Decode what is within `radius` of position f, or the nearest within `reach` while files are still loading. */
  keep(f: number, radius: number, reach: number) {
    const want = new Set<number>();
    for (const dir of [-1, 1])
      for (let d = 0, i = dir < 0 ? Math.floor(f) : Math.floor(f) + 1; d <= reach; d++, i += dir) {
        if (d > radius && [...want].some((w) => (w - f) * dir >= 0)) break;
        if (this.source(i)) want.add(i);
      }
    for (const [i, b] of this.map)
      if (b && Math.abs(i - f) > reach) {
        b.close();
        this.map.delete(i);
      }
    for (const i of want) {
      const blob = this.map.has(i) ? undefined : this.source(i);
      if (!blob) continue;
      this.map.set(i, null);
      createImageBitmap(blob).then(
        (b) => {
          this.map.set(i, b);
          this.ready();
        },
        () => {}, // stays null: the nearest picture is used instead
      );
    }
  }
  /** The decoded pictures just before and after position f. */
  around(f: number) {
    let a = -1;
    let b = Infinity;
    for (const [i, bmp] of this.map) if (bmp) {
      if (i <= f && i > a) a = i;
      if (i > f && i < b) b = i;
    }
    // Too far apart to blend: just the nearest.
    const pick = b - a <= 4 ? [a, b] : [f - a < b - f && a >= 0 ? a : b];
    return pick.filter((i) => this.map.get(i)).map((i) => ({ i, bmp: this.map.get(i) as ImageBitmap }));
  }
  clear() {
    for (const b of this.map.values()) b?.close();
    this.map.clear();
  }
}

/**
 * The home page opening: the red full stop of the "danton." wordmark rolls off its shelf and
 * through one station per service while the page scrolls. The stage is sticky; every child of
 * `.run-chapters` is one station, and the scroll position between two of them sets the progress.
 *
 * The Blender camera only slides and zooms, so each picture is moved to where the camera is right
 * now and cross-faded with the next: motion is continuous, not one step per picture. Plates load
 * coarse to fine. With reduced motion the picture jumps from station to station; without
 * JavaScript the first picture stays.
 */
export function MarbleRun({ alt, children }: { alt: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const g = cv?.getContext("2d");
    if (!el || !cv || !g) return;
    const chapters = [...el.querySelectorAll<HTMLElement>(".run-ch")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia(PHONE);
    let set: SetName | undefined;
    let stops: number[] = [];
    let now = -1; // eased progress, 0…1
    let last = 0;
    let raf = 0;
    let drawn = false;
    let abort = new AbortController();
    let cuts: Cut[] = [];
    let plates: Decoded | undefined;
    let balls: Decoded | undefined;

    const goal = () => {
      let i = 0;
      while (i < stops.length - 2 && scrollY > stops[i + 1]) i++;
      const t = i + (scrollY - stops[i]) / (stops[i + 1] - stops[i]);
      return clamp((calm ? Math.round(t) : t) / (stops.length - 1));
    };

    const draw = (t: number) => {
      if (!set || !plates || !balls) return;
      const n = SETS[set];
      const pf = t * (n.plates - 1);
      const bf = t * (n.balls - 1);
      plates.keep(pf, 2, 8);
      balls.keep(bf, 8, 16);
      const pp = plates.around(pf);
      const bb = balls.around(bf);
      if (!pp.length || (!drawn && !bb.length)) return; // keep the previous picture
      drawn = true;

      const [W, H] = set === "d" ? [1440, 810] : [720, 960];
      const m = camera[set].m;
      const c = pose(set, t);
      // A little overscan, easing in from the exact first picture, hides the edges of moved plates.
      const k = Math.max(cv.width / W, cv.height / H) * (1 + 0.04 * clamp(t * 30));
      // Wide frames keep their subject right of centre: crop more from the left. Phones crop from
      // the bottom only: the headline needs the wall above the wordmark.
      const left = (cv.width - W * k) * (set === "d" ? 0.68 : 0.5);
      const top = set === "d" ? (cv.height - H * k) / 2 : 0;
      /** Scale and shift that bring a picture taken at progress `at` to the camera of right now. */
      const place = (at: number) => {
        const p = pose(set as SetName, at);
        const s = p.dist / c.dist;
        const dx = (m[0] * (p.x - c.x) + m[3] * (p.z - c.z)) / c.dist;
        const dy = (m[1] * (p.z - c.z) + m[2] * (p.x - c.x)) / c.dist;
        return { s: k * s, x: left + k * W * (0.5 - 0.5 * s + dx), y: top + k * H * (0.5 - 0.5 * s + dy) };
      };
      const put = (bmp: ImageBitmap, to: { s: number; x: number; y: number }, x: number, y: number, alpha: number) => {
        g.globalAlpha = alpha;
        g.setTransform(to.s, 0, 0, to.s, to.x, to.y);
        g.drawImage(bmp, x, y);
      };
      const mix = (f: number, p: { i: number }[]) => (p.length < 2 ? 1 : (f - p[0].i) / (p[1].i - p[0].i));
      const pm = clamp((mix(pf, pp) - 0.2) / 0.6);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      pp.forEach(({ i, bmp }, j) => {
        const to = place(i / (n.plates - 1));
        if (j) {
          // Where the first plate has already moved out of the picture, the second one fills in.
          g.globalCompositeOperation = "destination-over";
          put(bmp, to, 0, 0, 1);
          g.globalCompositeOperation = "source-over";
        }
        put(bmp, to, 0, 0, j ? pm : 1);
      });
      const bm = mix(bf, bb);
      // Both cut-outs are also shifted so that their marbles meet at the point in between: one marble, not two.
      const spots = bb.map(({ i }) => {
        const to = place(i / (n.balls - 1));
        const [x, y] = camera[set as SetName].ball.slice(i * 2, i * 2 + 2);
        return { to, x: to.x + x * to.s, y: to.y + y * to.s };
      });
      const [a, b = a] = spots;
      bb.forEach(({ i, bmp }, j) => {
        const { to, x, y } = spots[j];
        const at = { s: to.s, x: to.x + a.x + (b.x - a.x) * bm - x, y: to.y + a.y + (b.y - a.y) * bm - y };
        put(bmp, bb.length > 1 ? at : to, cuts[i].x, cuts[i].y, j ? bm : 1);
      });
    };

    const frame = (time: number) => {
      raf = 0;
      const to = goal();
      const dt = last ? Math.min(time - last, 50) : 16;
      now = now < 0 || calm || Math.abs(to - now) < 0.00005 ? to : now + (to - now) * (1 - Math.exp(-dt / 110));
      last = now === to ? 0 : time;
      draw(now);
      if (now !== to) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const load = async (which: SetName) => {
      abort.abort();
      abort = new AbortController();
      const { signal } = abort;
      const files: Blob[] = [];
      const cutouts: Cut[] = (cuts = []);
      plates?.clear();
      balls?.clear();
      plates = new Decoded((i) => files[i], kick);
      balls = new Decoded((i) => cutouts[i]?.blob, kick);
      const n = SETS[which];

      const plate = async (i: number) => {
        files[i] = await (await fetchOk(url(which, `${String(i).padStart(3, "0")}.webp`), signal)).blob();
      };
      const pack = async (p: number) => {
        // Uint32 header size, JSON [[x, y, bytes], …], then the WebP files one after the other.
        const buf = await (await fetchOk(url(which, `ball-${p}.bin`), signal)).arrayBuffer();
        const head = new DataView(buf).getUint32(0, true);
        let from = 4 + head;
        (JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, head))) as number[][]).forEach(([x, y, size], i) => {
          if (size) cutouts[p * PACK + i] = { blob: new Blob([new Uint8Array(buf, from, size)], { type: "image/webp" }), x, y };
          from += size;
        });
      };
      const every = (step: number) => Array.from({ length: Math.ceil(n.plates / step) }, (_, i) => i * step);
      const packs = Array.from({ length: Math.ceil(n.balls / PACK) }, (_, p) => () => pack(p));
      const seen = new Set<number>();
      const pass = (step: number) =>
        every(step).filter((i) => !seen.has(i) && seen.add(i)).map((i) => () => plate(i));
      const queue = [() => plate(0), packs[0], ...pass(16).slice(1), ...packs.slice(1), ...pass(4), ...pass(2), ...pass(1)];
      const work = async () => {
        for (let job = queue.shift(); job && !signal.aborted; job = queue.shift()) {
          await job().then(kick, () => {}); // a file that fails is skipped: its neighbours cover for it
        }
      };
      await Promise.all(Array.from({ length: 6 }, work));
    };

    const layout = () => {
      const next = phone.matches ? "m" : "d";
      // The pictures are 1440 or 720 wide: a finer canvas would only cost time.
      const scale = Math.min(devicePixelRatio, 2, (next === "d" ? 1800 : 1080) / Math.max(cv.clientWidth, 1));
      const w = Math.round(cv.clientWidth * scale);
      const h = Math.round(cv.clientHeight * scale);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      stops = chapters.map((c) => {
        const r = c.getBoundingClientRect();
        return r.top + scrollY + r.height / 2 - innerHeight / 2;
      });
      if (next !== set) {
        set = next;
        void load(next);
      }
      kick();
    };

    const ro = new ResizeObserver(layout);
    ro.observe(el);
    ro.observe(cv);
    addEventListener("scroll", kick, { passive: true });
    return () => {
      abort.abort();
      ro.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", kick);
      plates?.clear();
      balls?.clear();
    };
  }, []);

  return (
    <div ref={root} className="run">
      <div className="run-stage">
        <picture>
          <source media={PHONE} srcSet={url("m", "start.webp")} />
          <img src={url("d", "start.webp")} alt={alt} fetchPriority="high" />
        </picture>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="run-chapters">{children}</div>
    </div>
  );
}

async function fetchOk(href: string, signal: AbortSignal) {
  const r = await fetch(href, { signal });
  if (!r.ok) throw new Error(String(r.status));
  return r;
}
