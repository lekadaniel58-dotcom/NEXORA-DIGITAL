"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Shows a lightweight CSS orb immediately (no layout shift, zero JS cost),
 * then upgrades to the WebGL scene once the browser is idle.
 */
export function HeroVisual() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData || !webglAvailable()) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      if (cancelled) return;
      cancelled = true;
      cleanup();
      setEnabled(true);
    };
    // Phones / tablets / low-core CPUs: keep the main thread free during load.
    // The CSS orb is shown first; WebGL starts on first interaction or after a short delay.
    const lowPower =
      window.matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4;
    const interactions = ["pointerdown", "touchstart", "scroll", "keydown", "pointermove"] as const;
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("load", schedule);
      interactions.forEach((ev) => window.removeEventListener(ev, go));
    };
    function schedule() {
      const idle = () => {
        if ("requestIdleCallback" in window) {
          (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback(go, { timeout: 2000 });
        } else go();
      };
      timer = setTimeout(idle, lowPower ? 4500 : 300);
    }
    if (lowPower) interactions.forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* CSS fallback orb (also the poster while WebGL loads) */}
      <div
        className={`absolute left-1/2 top-[24%] h-[300px] w-[300px] -translate-x-1/2 transition-opacity duration-1000 md:left-auto md:right-[8%] md:top-1/2 md:h-[460px] md:w-[460px] md:translate-x-0 md:-translate-y-1/2 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <div className="hero-orb h-full w-full rounded-full" />
        <div className="absolute inset-[-14%] rounded-full border border-[#386bff]/25" />
        <div className="absolute inset-[-28%] rounded-full border border-[#8757ff]/15" />
      </div>
      {enabled && (
        <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene onReady={onReady} />
        </div>
      )}
    </div>
  );
}
