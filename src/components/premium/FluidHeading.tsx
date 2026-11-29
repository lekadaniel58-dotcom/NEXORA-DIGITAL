"use client";

import { useEffect, useRef } from "react";

/**
 * The hero headline as living type: Archivo is a variable font, so every letter can change
 * width and weight on its own. Letters near the pointer stretch wide and heavy, the rest relax.
 * On load the letters rise from behind a mask, one after another.
 *
 * Screen readers read one plain sentence; the letter-by-letter version is aria-hidden.
 * Touch screens and reduced motion get the same type, standing still.
 */
export function FluidHeading({ id, lines, accentLine, className = "" }: { id: string; lines: string[]; accentLine?: number; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = root.current;
    if (!h) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...h.querySelectorAll<HTMLElement>(".fl")];
    let centers: { x: number; y: number }[] = [];
    const measure = () => {
      centers = letters.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY };
      });
    };
    // Current and target "energy" per letter, eased so the type breathes instead of snapping.
    const now = letters.map(() => 0);
    const goal = letters.map(() => 0);
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;

    const frame = () => {
      raf = 0;
      let moving = false;
      for (let i = 0; i < letters.length; i++) {
        if (pointer) {
          const c = centers[i];
          const d = Math.hypot(c.x - pointer.x, c.y - scrollY - pointer.y);
          goal[i] = Math.max(0, 1 - d / 240);
        } else goal[i] = 0;
        const next = now[i] + (goal[i] - now[i]) * 0.14;
        if (Math.abs(next - now[i]) > 0.001) moving = true;
        now[i] = next;
        const e = next * next * (3 - 2 * next); // smoothstep
        letters[i].style.fontVariationSettings = `"wdth" ${(100 + e * 25).toFixed(1)}, "wght" ${(620 + e * 260).toFixed(0)}`;
      }
      if (moving || pointer) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    const section = h.closest("section") ?? h;
    // Measure after the entrance has settled and whenever the layout may change.
    const t = setTimeout(measure, 1600);
    measure();
    section.addEventListener("pointermove", onMove as EventListener);
    section.addEventListener("pointerleave", onLeave);
    addEventListener("resize", measure);
    document.fonts?.ready.then(measure);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove as EventListener);
      section.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", measure);
    };
  }, []);

  let n = 0;
  return (
    <h1 ref={root} id={id} className={`fluid ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className={`fluid-line${li === accentLine ? " fluid-accent" : ""}`}>
          {line.split(" ").map((word, wi, words) => (
            // The space sits between the word boxes: inside an inline-block it would collapse.
            <span key={wi}>
              <span className="fluid-word">
                {[...word].map((ch, ci) => (
                  <span key={ci} className="fl-mask">
                    <span className="fl" style={{ "--i": n++ } as React.CSSProperties}>
                      {ch}
                    </span>
                  </span>
                ))}
              </span>
              {wi < words.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
