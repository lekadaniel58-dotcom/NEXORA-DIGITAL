import type { CSSProperties } from "react";

/** One colour per service and page: the surface and the text on it. Every pair is above 4.5:1. */
export type Stage = { bg: string; fg: string };

export const stages = {
  black: { bg: "#060200", fg: "#ffffff" },
  red: { bg: "#df0a21", fg: "#ffffff" },
  cobalt: { bg: "#1741ff", fg: "#ffffff" },
  yellow: { bg: "#ffc400", fg: "#17130a" },
  peach: { bg: "#f7b9a1", fg: "#3b1410" },
  concrete: { bg: "#cfd2d1", fg: "#1a1c1b" },
  green: { bg: "#0e3b2c", fg: "#f3efe2" },
  powder: { bg: "#b1def1", fg: "#060200" },
  orange: { bg: "#ff5c35", fg: "#2a0a2e" },
} satisfies Record<string, Stage>;

/** Colour of each page's opening, and the picture its marble mirrors (no picture: a shorter opening without the marble). */
export const pageStage: Record<string, { stage: Stage; mirror?: string }> = {
  "/web-development": { stage: stages.cobalt, mirror: "/images/portfolio/vela-desktop" },
  "/business-automation": { stage: stages.yellow, mirror: "/images/portfolio/flowdesk-desktop" },
  "/artificial-intelligence": { stage: stages.peach, mirror: "/images/portfolio/atlas-desktop" },
  "/digital-growth-seo": { stage: stages.green, mirror: "/images/portfolio/pulse-desktop" },
  "/architecture-3d": { stage: stages.concrete, mirror: "/images/archviz/exterior-villa" },
  "/portfolio": { stage: stages.black, mirror: "/images/portfolio/orbit-desktop" },
  "/about": { stage: stages.powder, mirror: "/images/portfolio/digihouse-desktop" },
  "/contact": { stage: stages.red },
  "/quote-calculator": { stage: stages.cobalt },
  "/project-questionnaire": { stage: stages.cobalt },
  "/seo-audit": { stage: stages.green },
  "/blog": { stage: stages.orange },
};

/** Puts a stage under everything inside: "ink" is the surface, "white" the text on it. Use with the class "stage". */
export const onStage = ({ bg, fg }: Stage) => ({ "--color-ink": bg, "--color-white": fg }) as CSSProperties;
