"use client";

import { useEffect, useRef } from "react";

const KEY = "lv_preloader_seen";

/**
 * Opening moment, once per visit: the wordmark and a counter from 00 to 100, then the
 * panel lifts away and the hero enters. About 1.3 seconds; a click or a key skips it.
 *
 * The decision is made by a tiny inline script before the first paint (adds `html.pl`),
 * so the panel never flashes when it should not appear: reduced motion, already seen,
 * or no JavaScript at all.
 */
export const preloaderScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&sessionStorage.getItem("${KEY}")!=="1")document.documentElement.classList.add("pl")}catch(e){}`;

export function Preloader({ word }: { word: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("pl")) {
      root.classList.add("pl-done");
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: it will simply play again */
    }

    let raf = 0;
    let finished = false;
    const start = performance.now();
    const duration = 1100;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      if (count.current) count.current.textContent = "100";
      root.classList.add("pl-out");
      root.classList.add("pl-done");
      setTimeout(() => root.classList.remove("pl", "pl-out"), 900);
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      if (count.current) count.current.textContent = String(Math.round(eased * 100)).padStart(2, "0");
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 160);
    };
    raf = requestAnimationFrame(tick);

    const skip = () => finish();
    addEventListener("keydown", skip, { once: true });
    panel.current?.addEventListener("click", skip, { once: true });
    const safety = setTimeout(finish, 3000);
    return () => {
      clearTimeout(safety);
      cancelAnimationFrame(raf);
      removeEventListener("keydown", skip);
    };
  }, []);

  return (
    <div ref={panel} className="preloader" aria-hidden="true">
      <span className="pre-word">{word}</span>
      <span className="pre-line"><i /></span>
      <span className="pre-count">
        <span ref={count}>00</span>
      </span>
    </div>
  );
}
