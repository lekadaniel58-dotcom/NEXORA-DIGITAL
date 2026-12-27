"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/config/brand";

/** Pre-rendered frames in public/run: d = wide screens, m = phones (portrait). */
const FRAMES = { d: 96, m: 48 } as const;
const PHONE = "(max-width: 799px)";
const url = (set: "d" | "m", i: number) => asset(`/run/${set}/${String(i).padStart(3, "0")}.webp`);

/**
 * The home page opening: the red full stop of the "danton." wordmark rolls off its shelf and
 * through one station per service while the page scrolls. The stage is sticky; every child of
 * `.run-chapters` is one station, and the scroll position between two of them picks the frame.
 *
 * Frames load coarse to fine, so the run works while it is still loading. With reduced motion
 * the picture jumps from station to station; without JavaScript the first frame stays.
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
    let set: "d" | "m" = "d";
    let pics: HTMLImageElement[] = [];
    let stops: number[] = [];
    let shown: HTMLImageElement | undefined;
    let now = -1; // eased progress, 0…1
    let raf = 0;
    let run = 0; // bumps when the frame set changes, so a stale download loop stops

    const goal = () => {
      let i = 0;
      while (i < stops.length - 2 && scrollY > stops[i + 1]) i++;
      const t = i + (scrollY - stops[i]) / (stops[i + 1] - stops[i]);
      const last = stops.length - 1;
      return Math.min(1, Math.max(0, (calm ? Math.round(t) : t) / last));
    };
    const frame = () => {
      raf = 0;
      const to = goal();
      now = now < 0 || calm || Math.abs(to - now) < 0.0005 ? to : now + (to - now) * 0.16;
      const want = Math.round(now * (FRAMES[set] - 1));
      let pic: HTMLImageElement | undefined;
      for (let d = 0; d < FRAMES[set] && !pic; d++) pic = pics[want - d] ?? pics[want + d];
      if (pic && pic !== shown) {
        shown = pic;
        const k = Math.max(cv.width / pic.width, cv.height / pic.height);
        // Wide frames keep their subject right of centre: crop more from the left.
        const fx = set === "d" ? 0.68 : 0.5;
        const w = pic.width * k;
        const h = pic.height * k;
        // Phones crop from the bottom only: the headline needs the wall above the wordmark.
        g.drawImage(pic, (cv.width - w) * fx, set === "d" ? (cv.height - h) / 2 : 0, w, h);
      }
      if (now !== to) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const load = async () => {
      const id = ++run;
      const n = FRAMES[set];
      const all = (step: number) => Array.from({ length: Math.ceil(n / step) }, (_, i) => i * step);
      const queue = [...new Set([0, n - 1, ...[8, 4, 2, 1].flatMap(all)])];
      const here = pics;
      const work = async () => {
        for (let i = queue.shift(); i !== undefined && id === run; i = queue.shift()) {
          const im = new Image();
          im.src = url(set, i);
          // A frame that fails to load is skipped: the nearest one is shown instead.
          await im.decode().then(() => (here[i as number] = im), () => {});
          kick();
        }
      };
      await Promise.all(Array.from({ length: 5 }, work));
    };
    const layout = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      shown = undefined;
      stops = chapters.map((c) => {
        const r = c.getBoundingClientRect();
        return r.top + scrollY + r.height / 2 - innerHeight / 2;
      });
      const next = phone.matches ? "m" : "d";
      if (next !== set || !pics.length) {
        set = next;
        pics = [];
        void load();
      }
      kick();
    };

    const ro = new ResizeObserver(layout);
    ro.observe(el);
    ro.observe(cv);
    addEventListener("scroll", kick, { passive: true });
    return () => {
      run++;
      ro.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", kick);
    };
  }, []);

  return (
    <div ref={root} className="run">
      <div className="run-stage">
        <picture>
          <source media={PHONE} srcSet={url("m", 0)} />
          <img src={url("d", 0)} alt={alt} fetchPriority="high" />
        </picture>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="run-chapters">{children}</div>
    </div>
  );
}
