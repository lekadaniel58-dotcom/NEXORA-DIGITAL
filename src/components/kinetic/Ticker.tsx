"use client";

import { useEffect, useRef } from "react";

/**
 * Two bands of big words sliding in opposite directions. Scrolling speeds them up
 * and leans them a little, then they settle. Decorative (aria-hidden); still with reduced motion.
 */
export function Ticker({ words }: { words: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = wrap.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = [...box.querySelectorAll<HTMLElement>(".tk-row")];
    const state = rows.map((row) => ({ row, x: 0, dir: Number(row.dataset.dir) || 1 }));
    let last = scrollY;
    let velocity = 0;
    let visible = true;
    let raf = 0;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);

    const frame = () => {
      const delta = scrollY - last;
      last = scrollY;
      velocity += (delta - velocity) * 0.12;
      if (visible) {
        for (const s of state) {
          const half = s.row.scrollWidth / 2;
          s.x -= (0.55 + Math.abs(velocity) * 0.35) * s.dir;
          if (s.x <= -half) s.x += half;
          if (s.x > 0) s.x -= half;
          const skew = Math.max(-10, Math.min(10, velocity * -0.25));
          s.row.style.transform = `translate3d(${s.x.toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Each row holds the list twice, so the loop has no seam.
  const row = (list: string[], outlineOdd: boolean) =>
    [...list, ...list].map((w, i) => (
      <span key={i} className="tk-item">
        <span className={(i % 2 === 1) === outlineOdd ? "tk-outline" : ""}>{w}</span>
        <i>✦</i>
      </span>
    ));

  return (
    <div ref={wrap} className="tk" aria-hidden="true">
      <div className="tk-band">
        <div className="tk-row" data-dir="1">{row(words, true)}</div>
        <div className="tk-row tk-small" data-dir="-1">{row([...words].reverse(), false)}</div>
      </div>
    </div>
  );
}
