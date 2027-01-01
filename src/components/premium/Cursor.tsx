"use client";

import { useEffect, useRef } from "react";

/**
 * A soft ring that trails the pointer. Over links and buttons it shrinks to a dot; over
 * anything with `data-cursor="Label"` it grows into a disc with the label inside.
 * The system cursor stays visible: this only adds, it never replaces.
 * Mouse only, and nothing at all under reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let raf = 0;

    const frame = () => {
      pos.x += (pos.tx - pos.x) * 0.18;
      pos.y += (pos.ty - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      raf = Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.1 ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      el.classList.add("on");
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, summary, label, input, select, textarea");
      el.classList.toggle("labelled", Boolean(labelled));
      el.classList.toggle("small", !labelled && Boolean(interactive));
      if (labelled && label.current) label.current.textContent = labelled.dataset.cursor ?? "";
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => el.classList.remove("on");
    const onDown = () => el.classList.add("press");
    const onUp = () => el.classList.remove("press");

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={ring} className="cursor" aria-hidden="true">
      <span ref={label} />
    </div>
  );
}
