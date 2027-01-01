import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { HeroMarble } from "@/components/premium/HeroMarble";
import { asset } from "@/config/brand";
import { onStage, pageStage, stages } from "@/config/stages";
import type { Locale } from "@/lib/i18n";

/** Opening of an inner page, in that page's own colour (config/stages.ts). Main pages get the marble, mirroring the matching work. */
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
  const { stage, mirror } = pageStage[crumbs[crumbs.length - 1]?.path ?? ""] ?? { stage: stages.black };
  return (
    <section className={`hero page-hero stage ${mirror ? "has-marble" : ""}`} style={onStage(stage)}>
      <style>{`:root{--top-bg:${stage.bg};--top-fg:${stage.fg}}`}</style>
      <div className="relative z-[1] mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={crumbs} locale={locale} />
        <FluidHeading id="page-title" lines={[title]} className="page-h1 mt-6" />
        <div className={mirror ? "mt-6 max-w-md lg:mt-auto lg:max-w-[28rem] lg:pt-10" : "mt-6 max-w-2xl lg:mt-9"}>
          {lead && <p className="rise text-[1.05rem] leading-relaxed lg:text-xl lg:leading-relaxed">{lead}</p>}
          {children && <div className="fade-up fade-up-3 mt-7">{children}</div>}
        </div>
      </div>
      {mirror && (
        <>
          <div className="hero-spot"><img src={asset("/images/home/marble.webp")} width={900} height={900} alt="" /></div>
          <HeroMarble images={[mirror]} day={stage !== stages.black} />
        </>
      )}
    </section>
  );
}
