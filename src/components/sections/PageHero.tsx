import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { Picture } from "@/components/ui/Picture";
import type { Locale } from "@/lib/i18n";

/** The station of the marble run behind each page title (legal pages stay plain). */
const SCENE_BY_PATH: Record<string, string> = {
  "/web-development": "web",
  "/business-automation": "automation",
  "/artificial-intelligence": "ai",
  "/digital-growth-seo": "clients",
  "/architecture-3d": "architecture",
  "/seo-audit": "clients",
  "/portfolio": "web",
  "/about": "wordmark",
  "/contact": "clients",
  "/quote-calculator": "automation",
  "/project-questionnaire": "web",
  "/blog": "ai",
};

export function PageHero({
  title,
  lead,
  locale,
  crumbs,
  children,
}: {
  /** Kept for callers; no longer rendered (kicker labels retired). */
  eyebrow?: string;
  title: string;
  lead?: string;
  locale: Locale;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  const path = crumbs[crumbs.length - 1]?.path ?? "";
  const scene = SCENE_BY_PATH[path];
  return (
    <section className={`page-hero ${scene ? "has-scene" : ""} relative isolate overflow-hidden pb-12 pt-[6.5rem] sm:pb-20 sm:pt-36`}>
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:max-w-[52%]">
          <Breadcrumbs items={crumbs} locale={locale} />
          <FluidHeading id="page-title" lines={[title]} className="mt-5 text-[2.1rem] sm:mt-6 sm:text-5xl lg:text-[3.4rem]" />
          {lead && <p className="rise mt-5 max-w-lg text-[1.05rem] sm:mt-6 sm:text-lg leading-relaxed text-white">{lead}</p>}
          {children && <div className="fade-up fade-up-3 mt-7 sm:mt-9">{children}</div>}
        </div>
      </div>
      {scene && (
        <div className="hero-scene">
          <Picture src={`/images/run/${scene}`} alt="" priority sizes="100vw" />
        </div>
      )}
    </section>
  );
}
