import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AuroraCanvas, type AuroraTone } from "@/components/premium/AuroraCanvas";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { ParticleScene, type ParticleShape } from "@/components/premium/ParticleScene";
import type { Locale } from "@/lib/i18n";

/** Each section gets its own shade of the aurora, chosen from the page path. */
const TONE_BY_PATH: Record<string, AuroraTone> = {
  "/web-development": "web",
  "/business-automation": "automation",
  "/artificial-intelligence": "ai",
  "/digital-growth-seo": "seo",
  "/architecture-3d": "about",
  "/seo-audit": "seo",
  "/portfolio": "portfolio",
  "/about": "about",
  "/contact": "contact",
  "/quote-calculator": "calculator",
  "/project-questionnaire": "web",
  "/blog": "blog",
  "/privacy-policy": "legal",
  "/cookie-policy": "legal",
};

/** Pages without their own visual get a live 3D object (legal pages stay text only). */
const SCENE_BY_PATH: Record<string, ParticleShape> = {
  "/portfolio": "knot",
  "/about": "orb",
  "/contact": "galaxy",
  "/quote-calculator": "knot",
  "/blog": "galaxy",
  "/seo-audit": "wave",
  "/project-questionnaire": "layers",
};

export function PageHero({
  title,
  lead,
  locale,
  crumbs,
  children,
  visual,
  tone,
}: {
  /** Kept for callers; no longer rendered (kicker labels retired). */
  eyebrow?: string;
  title: string;
  lead?: string;
  locale: Locale;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
  visual?: ReactNode;
  /** Aurora shade; by default it follows the page path. */
  tone?: AuroraTone;
}) {
  const path = crumbs[crumbs.length - 1]?.path ?? "";
  const shade = tone ?? TONE_BY_PATH[path] ?? "brand";
  const scene = visual ?? (SCENE_BY_PATH[path] ? <ParticleScene shape={SCENE_BY_PATH[path]} tone={shade} className="scene-box mx-auto max-w-[460px]" /> : null);
  return (
    <section className={`hero-premium page-hero tone-${shade} relative isolate overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40`}>
      <AuroraCanvas tone={shade} />
      <div aria-hidden="true" className="hero-fade" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Breadcrumbs items={crumbs} locale={locale} />
          <FluidHeading id="page-title" lines={[title]} className="mt-8 max-w-3xl text-4xl sm:text-5xl lg:text-6xl" />
          {lead && <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-steel">{lead}</p>}
          {children && <div className="fade-up fade-up-3 mt-9">{children}</div>}
        </div>
        {scene && <div className="relative">{scene}</div>}
      </div>
    </section>
  );
}
