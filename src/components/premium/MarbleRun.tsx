"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/config/brand";
import camera from "./run-camera.json";
import { createRenderer, ENVELOPES, FORWARD, type Renderer } from "./run-shader";

/**
 * Pre-rendered in Blender (scripts/marble-run), in public/run: d = wide screens, m = phones.
 * - NNN.webp: the scene without the marble ("plates")
 * - map-K.bin: distance and sunlight around the marble's path, one map per plate
 * - ball-K.bin: the marble and the envelopes alone, many more per second of scroll
 */
const SETS = { d: { plates: 191, balls: 381, size: [1440, 810] }, m: { plates: 189, balls: 377, size: [720, 960] } } as const;
/** Phones get every other plate, all of them only where objects stand out from the wall (spiral, building). */
const hasPlate = (set: SetName, i: number) => set === "d" || i % 2 === 0 || (i > 96 && i < 178);
const PACK = 96; // pictures per .bin
const PHONE = "(max-width: 799px)";
type SetName = keyof typeof SETS;
type Vec = number[];
type Cut = { blob: Blob; box: Vec }; // x, y, width, height in the whole picture
const url = (set: SetName, file: string) => asset(`/run/${set}/${file}`);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** The three numbers at progress t of a list of triplets. */
function along(list: number[], t: number): Vec {
  const f = t * (list.length / 3 - 1);
  const i = Math.min(Math.floor(f), list.length / 3 - 2);
  return [0, 1, 2].map((k) => list[i * 3 + k] + (list[i * 3 + 3 + k] - list[i * 3 + k]) * (f - i));
}

/** Camera at progress t: the spot it looks at, from how far, and where it stands. */
function pose(set: SetName, t: number) {
  const [x, z, dist] = along(camera[set].at, t);
  const look = [x, 0, z];
  return { look, dist, eye: look.map((v, i) => v - FORWARD[i] * dist) };
}

const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec) => a.map((v) => v / Math.hypot(...a));
const AHEAD = unit(FORWARD);
const RIGHT = unit([AHEAD[1], -AHEAD[0], 0]);
const UP = [RIGHT[1] * AHEAD[2], -RIGHT[0] * AHEAD[2], RIGHT[0] * AHEAD[1] - RIGHT[1] * AHEAD[0]];
const focal = (set: SetName) => (Math.max(...SETS[set].size) * 50) / 36;

/** Where a point of the room is in the picture taken from `eye`, in pixels, and how deep. */
function project(set: SetName, eye: Vec, p: Vec) {
  const v = p.map((c, i) => c - eye[i]);
  const depth = dot(v, AHEAD);
  const [W, H] = SETS[set].size;
  return { x: W / 2 + (focal(set) * dot(v, RIGHT)) / depth, y: H / 2 - (focal(set) * dot(v, UP)) / depth, depth };
}

/** Envelopes behind the marble on the belt, as placed by scene.py: centre and 1 = there, 0 = not. */
function envelopes(t: number, marbleX: number) {
  const T = t * 5;
  return Array.from({ length: ENVELOPES }, (_, i) => {
    const x = marbleX - 0.85 * (i + 1);
    const on = T > 1.62 && T < 2.75 && x > 13.7 && x < 20.3;
    return [T > 2.3 ? Math.min(x, 19.8 - 0.85 * i) : x, 0.05, -8.87, on ? 1 : 0];
  });
}

/** Pictures on the graphics card around the current position only: all of them would not fit in a phone's memory. */
class Decoded {
  private map = new Map<number, WebGLTexture | null>(); // null = being decoded
  private closed = false;
  constructor(
    private gl: WebGL2RenderingContext,
    private renderer: Renderer,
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
        this.gl.deleteTexture(b);
        this.map.delete(i);
      }
    for (const i of want) {
      const blob = this.map.has(i) ? undefined : this.source(i);
      if (!blob) continue;
      this.map.set(i, null);
      // Maps hold numbers, not colours: the browser must not touch them.
      createImageBitmap(blob, { premultiplyAlpha: "premultiply", colorSpaceConversion: "none" }).then(
        (b) => {
          if (!this.closed) this.map.set(i, this.renderer.texture(b));
          b.close();
          this.ready();
        },
        () => {}, // stays null: the nearest picture is used instead
      );
    }
  }
  get(i: number) {
    return this.map.get(i) ?? null;
  }
  /** The pictures just before and after position f. */
  around(f: number) {
    let a = -1;
    let b = Infinity;
    for (const [i, texture] of this.map) if (texture) {
      if (i <= f && i > a) a = i;
      if (i > f && i < b) b = i;
    }
    // Too far apart to blend: just the nearest.
    const pick = b - a <= 4 ? [a, b] : [f - a < b - f && a >= 0 ? a : b];
    return pick.filter((i) => this.map.get(i));
  }
  clear() {
    this.closed = true;
    for (const b of this.map.values()) this.gl.deleteTexture(b);
    this.map.clear();
  }
}

/**
 * The services on the home page: the red full stop of the "danton." wordmark rolls off its shelf and
 * through one station per service while the page scrolls. The stage is sticky; every child of
 * `.run-chapters` is one station, and the scroll position between two of them sets the progress.
 *
 * The Blender camera only slides and zooms, so each picture is moved to where the camera is right
 * now and cross-faded with the next: motion is continuous, not one step per picture. The marble's
 * shadow is worked out per pixel (run-shader.ts). Plates load coarse to fine. With reduced motion
 * the picture jumps from station to station; without JavaScript or WebGL 2 the first picture stays.
 */
export function MarbleRun({ alt, children }: { alt: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const [restarts, restart] = useState(0); // the browser may take the graphics card away and give it back

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const stage = cv?.parentElement;
    const gl = cv?.getContext("webgl2", { antialias: false, depth: false });
    const renderer = gl && createRenderer(gl);
    if (!el || !cv || !stage || !gl || !renderer) return;
    const chapters = [...el.querySelectorAll<HTMLElement>(".run-ch")];
    const cards = chapters.map((c) => c.querySelector<HTMLElement>(".run-card"));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia(PHONE);
    let set: SetName | undefined;
    let stops: number[] = [];
    let now = -1; // eased progress, 0…1
    let last = 0;
    let raf = 0;
    let drawn = false;
    let slow = 0; // frames in a row over 25 ms, more or less
    let detail = 1; // canvas resolution, lowered where there is no graphics card to speak of
    let near = false; // it sits below the fold: nothing is loaded or drawn until it is one screen away
    let abort = new AbortController();
    let cuts: Cut[] = [];
    let mapCuts: Cut[] = [];
    let plates: Decoded | undefined;
    let maps: Decoded | undefined;
    let balls: Decoded | undefined;

    const goal = () => {
      let i = 0;
      while (i < stops.length - 2 && scrollY > stops[i + 1]) i++;
      const t = i + (scrollY - stops[i]) / (stops[i + 1] - stops[i]);
      return clamp((calm ? Math.round(t) : t) / (stops.length - 1));
    };

    const draw = (t: number) => {
      if (!set || !plates || !maps || !balls) return;
      const which = set;
      const n = SETS[which];
      const pf = t * (n.plates - 1);
      const bf = t * (n.balls - 1);
      plates.keep(pf, 3, 8);
      maps.keep(pf, 3, 8);
      balls.keep(bf, 8, 16);
      const pp = plates.around(pf);
      const bb = balls.around(bf);
      if (!pp.length || (!drawn && !(bb.length && maps.get(pp[0])))) return; // keep the previous picture
      drawn = true;

      const [W, H] = n.size;
      const now = pose(which, t);
      // A little overscan, easing in from the exact first picture, hides the edges of moved plates.
      const k = Math.max(cv.width / W, cv.height / H) * (1 + 0.04 * clamp(t * 30));
      // Wide frames keep their subject right of centre: crop more from the left. Phones crop from
      // the bottom only: the headline needs the wall above the wordmark.
      const left = (cv.width - W * k) * (which === "d" ? 0.68 : 0.5);
      const top = which === "d" ? (cv.height - H * k) / 2 : 0;
      const mix = (f: number, p: number[]) => (p.length < 2 ? 0 : (f - p[0]) / (p[1] - p[0]));
      const two = <T,>(p: T[]) => [p[0], p[p.length - 1]];

      const marble = along(camera[which].ball, t);
      const shots = two(pp).map((i) => {
        const p = pose(which, i / (n.plates - 1));
        const s = p.dist / now.dist;
        const mid = project(which, now.eye, p.look); // the middle of that picture, seen from here
        return { eye: p.eye, place: [left + k * (mid.x - (W / 2) * s), top + k * (mid.y - (H / 2) * s), k * s] };
      });
      const at = project(which, now.eye, marble);
      const letters = envelopes(t, marble[0]);
      const letter = project(which, now.eye, letters[0].slice(0, 3));
      const cutouts = two(bb).map((i) => {
        if (i === undefined) return { box: [0, 0, 0, 0], shift: [0, 0], there: [] };
        const own = along(camera[which].ball, i / (n.balls - 1));
        const { eye } = pose(which, i / (n.balls - 1));
        const was = project(which, eye, own);
        const there = envelopes(i / (n.balls - 1), own[0]);
        const wasLetter = project(which, eye, there[0].slice(0, 3));
        const s = (k * was.depth) / at.depth;
        const [x, y, w, h] = cuts[i].box;
        // Both cut-outs meet on the marble of right now: one marble, not two.
        return {
          box: [left + k * at.x + (x - was.x) * s, top + k * at.y + (y - was.y) * s, w * s, h * s],
          shift: [k * (letter.x - at.x) - (wasLetter.x - was.x) * s, k * (letter.y - at.y) - (wasLetter.y - was.y) * s],
          there: there.map((e) => e[3]),
        };
      });
      const mixCuts = mix(bf, bb);
      // An envelope's shadow comes and goes together with its picture.
      const [a, b] = cutouts.map((c) => c.there);
      letters.forEach((e, i) => (e[3] = bb.length ? a[i] + (b[i] - a[i]) * mixCuts : 0));
      const [i0, i1] = two(pp);
      const mapAt = (i: number) => (maps?.get(i) ? mapCuts[i].box : [0, 0, 0, 0]);
      renderer.draw(
        [plates.get(i0), plates.get(i1), maps.get(i0), maps.get(i1), ...two(bb).map((i) => balls?.get(i) ?? null)],
        {
          place: shots.flatMap((p) => p.place),
          eye: shots.flatMap((p) => p.eye),
          mapBox: [...mapAt(i0), ...mapAt(i1)],
          cutBox: cutouts.flatMap((c) => c.box),
          letterShift: cutouts.flatMap((c) => c.shift),
          split: left + (k * (at.x + letter.x)) / 2,
          envelopes: letters.flat(),
          size: [W, H],
          marble,
          focal: focal(which),
          height: cv.height,
          mixPlates: clamp((mix(pf, pp) - 0.2) / 0.6),
          mixCuts,
        },
      );
    };

    const frame = (time: number) => {
      raf = 0;
      const to = goal();
      const dt = last ? Math.min(time - last, 50) : 16;
      slow = Math.max(0, slow + (dt > 25 ? 1 : -1));
      if (slow > 12 && detail > 0.5) {
        slow = 0;
        detail -= 0.25;
        layout();
      }
      now = now < 0 || calm || Math.abs(to - now) < 0.00005 ? to : now + (to - now) * (1 - Math.exp(-dt / 110));
      last = now === to ? 0 : time;
      draw(now);
      // Phones show one caption at a time (globals.css).
      chapters.forEach((c, i) => {
        const away = now * (stops.length - 1) - i;
        c.style.setProperty("--away", away.toFixed(3));
        cards[i]?.classList.toggle("on", Math.abs(away) < 0.35);
      });
      if (now !== to) kick();
    };
    const kick = () => {
      if (!raf && near) raf = requestAnimationFrame(frame);
    };

    const load = async (which: SetName) => {
      abort.abort();
      abort = new AbortController();
      const { signal } = abort;
      const files: Blob[] = [];
      const cutouts: Cut[] = (cuts = []);
      const mapFiles: Cut[] = (mapCuts = []);
      for (const d of [plates, maps, balls]) d?.clear();
      drawn = false;
      plates = new Decoded(gl, renderer, (i) => files[i], kick);
      maps = new Decoded(gl, renderer, (i) => mapFiles[i]?.blob, kick);
      balls = new Decoded(gl, renderer, (i) => cutouts[i]?.blob, kick);
      const n = SETS[which];

      const plate = async (i: number) => {
        files[i] = await (await fetchOk(url(which, `${String(i).padStart(3, "0")}.webp`), signal)).blob();
      };
      const pack = async (kind: "ball" | "map", p: number) => {
        // Uint32 header size, JSON [[x, y, width, height, bytes], …], then the WebP files one after the other.
        const buf = await (await fetchOk(url(which, `${kind}-${p}.bin`), signal)).arrayBuffer();
        const head = new DataView(buf).getUint32(0, true);
        let from = 4 + head;
        (JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, head))) as number[][]).forEach(([x, y, w, h, size], i) => {
          const blob = new Blob([new Uint8Array(buf, from, size)], { type: "image/webp" });
          if (size) (kind === "ball" ? cutouts : mapFiles)[p * PACK + i] = { blob, box: [x, y, w, h] };
          from += size;
        });
      };
      const every = (step: number) => Array.from({ length: Math.ceil(n.plates / step) }, (_, i) => i * step);
      const packs = (["ball", "map"] as const)
        .flatMap((kind) => Array.from({ length: Math.ceil(n[`${kind === "ball" ? "ball" : "plate"}s`] / PACK) }, (_, p) => ({ kind, p })))
        .sort((a, b) => a.p - b.p)
        .map(({ kind, p }) => () => pack(kind, p));
      const seen = new Set<number>();
      const pass = (step: number) =>
        every(step).filter((i) => hasPlate(which, i) && !seen.has(i) && seen.add(i)).map((i) => () => plate(i));
      const queue = [() => plate(0), ...packs.slice(0, 2), ...pass(16).slice(1), ...packs.slice(2), ...pass(4), ...pass(2), ...pass(1)];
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
      const scale = Math.min(devicePixelRatio, 2, (next === "d" ? 1800 : 1080) / Math.max(cv.clientWidth, 1)) * detail;
      const w = Math.round(cv.clientWidth * scale);
      const h = Math.round(cv.clientHeight * scale);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      cards.forEach((c) => c?.style.setProperty("--h", `${c.offsetHeight}px`));
      stops = chapters.map((c) => {
        const r = c.getBoundingClientRect();
        return r.top + scrollY + r.height / 2 - stage.clientHeight / 2; // not innerHeight: it changes with the browser bars
      });
      if (near && next !== set) {
        set = next;
        void load(next);
      }
      kick();
    };

    el.classList.add("run-live");
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    ro.observe(cv);
    ro.observe(document.body); // content above it changes height: the stations move
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near) layout();
    }, { rootMargin: "100% 0px" });
    io.observe(el);
    addEventListener("scroll", kick, { passive: true });
    const lost = (e: Event) => e.preventDefault(); // asks for it back
    const back = () => restart((n) => n + 1);
    cv.addEventListener("webglcontextlost", lost);
    cv.addEventListener("webglcontextrestored", back);
    return () => {
      abort.abort();
      el.classList.remove("run-live");
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", kick);
      cv.removeEventListener("webglcontextlost", lost);
      cv.removeEventListener("webglcontextrestored", back);
      for (const d of [plates, maps, balls]) d?.clear();
    };
  }, [restarts]);

  return (
    <div ref={root} className="run">
      <div className="run-stage">
        <picture>
          <source media={PHONE} srcSet={url("m", "start.webp")} />
          <img src={url("d", "start.webp")} alt={alt} loading="lazy" />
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
