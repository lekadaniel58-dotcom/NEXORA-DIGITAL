"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FluidHeading } from "./FluidHeading";
import { HeroMarble } from "./HeroMarble";
import { asset } from "@/config/brand";
import { onStage, stages, type Stage } from "@/config/stages";

export type Scene = { name: string; note: string; image: string; stage: Stage };

const SHOW = 3400; // ms on each project

/** The opening of the home page: the marble mirrors one project at a time and the whole screen takes its colours. */
export function Opening({ lines, text, alt, choose, scenes, talk, work, contactHref }: { lines: string[]; text: string; alt: string; choose: string; scenes: Scene[]; talk: string; work: string; contactHref: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const { stage, note } = scenes[active];

  // One round through the projects, then it rests on the first. Choosing a name or scrolling away stops it.
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (scrollY > innerHeight * 0.3) return setAuto(false);
      setActive((active + 1) % scenes.length);
      if (active === scenes.length - 1) setAuto(false);
    }, active ? SHOW : SHOW + 1700);
    return () => clearTimeout(t);
  }, [active, auto, scenes.length]);

  return (
    <section className="hero home-hero stage" style={onStage(stage)} aria-labelledby="hero-title">
      <style>{`:root{--top-bg:${stage.bg};--top-fg:${stage.fg}}`}</style>
      <div className="hero-copy relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <FluidHeading id="hero-title" lines={lines} className="home-h1" />
        <p className="fade-up fade-up-3 mt-5 max-w-[22rem] leading-relaxed lg:mt-8 lg:text-xl">{text}</p>
        <div className="fade-up fade-up-3 mt-8 flex gap-3 max-md:hidden">
          <Link href={contactHref} className="btn btn-primary">{talk}</Link>
          <Link href="#work" className="btn btn-ghost">{work}</Link>
        </div>
      </div>
      <div className="hero-spot">
        <img src={asset("/images/home/marble.webp")} width={900} height={900} alt={alt} />
      </div>
      <HeroMarble images={scenes.map((s) => s.image)} active={active} day={stage.bg !== stages.black.bg} />
      <div className="hero-names">
        <ul aria-label={choose}>
          {scenes.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ul>
        <p>{note}</p>
      </div>
    </section>
  );
}
