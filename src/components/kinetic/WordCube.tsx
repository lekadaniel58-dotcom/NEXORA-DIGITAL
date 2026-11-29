"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Words that turn on a 3D cube, one after another.
 * Decorative: the heading carries a screen-reader sentence of its own, so this is aria-hidden.
 * With reduced motion it simply shows the first word.
 */
export function WordCube({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  // The box takes the width of the visible word, so the line never jumps.
  useEffect(() => {
    const measure = () => setWidth(refs.current[current]?.scrollWidth);
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [current]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setCurrent((c) => {
        setPrevious(c);
        return (c + 1) % words.length;
      });
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="cube" style={{ width }} aria-hidden="true">
      {words.map((word, i) => (
        <span
          key={word}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`cube-face${i === current ? " on" : ""}${i === previous ? " off" : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
