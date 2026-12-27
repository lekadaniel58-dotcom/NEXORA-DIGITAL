/**
 * DANTON DIGITAL logo — wordmark "danton." with the brand-coloured full stop.
 * Drawn as live text (the site's display font), so it stays crisp at every size,
 * needs no image download and is read correctly by screen readers.
 */

/** The full stop that signs the wordmark: a red ball, the marble of the home page run. */
function Dot() {
  return (
    <>
      <span className="sr-only">.</span>
      <span aria-hidden="true" className="ml-[0.05em] inline-block h-[0.21em] w-[0.21em] rounded-full bg-electric" />
    </>
  );
}

/** Square monogram "d." for small placements (assistant panel, About card). */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[28%] bg-white text-ink font-display font-bold lowercase leading-none tracking-tight ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.58) }}
    >
      d<Dot />
    </span>
  );
}

/** Header/navigation lockup: "danton." + "digital". */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-display text-[1.45rem] font-bold lowercase leading-none tracking-tight">
        danton<Dot />
      </span>
      <span className="text-[0.7rem] font-semibold uppercase leading-none tracking-[0.32em] text-steel">digital</span>
    </span>
  );
}

/** Large stacked wordmark for bigger placements (footer, hero end frames). */
export function BrandLogo({ className = "", alt = "" }: { className?: string; alt?: string; sizes?: string; priority?: boolean; edges?: string }) {
  return (
    <span role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={`inline-flex flex-col items-start gap-2 ${className}`}>
      <span className="font-display text-5xl font-bold lowercase leading-none tracking-tight">
        danton<Dot />
      </span>
      <span className="pl-1 text-xs font-semibold uppercase tracking-[0.42em] text-steel">digital</span>
    </span>
  );
}
