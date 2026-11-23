import { brand, asset } from "@/config/brand";
import { Picture } from "@/components/ui/Picture";

/**
 * Official LEKAVOX DIGITAL symbol (LV), from the supplied logo file.
 * The artwork sits on its own dark background: `mix-blend-mode: lighten`
 * lets that background merge with the site's dark surfaces without editing the image.
 */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  const h = size;
  const w = Math.round((size * 1020) / 714);
  const m = asset(brand.logo.mark);
  return (
    <picture className={`inline-block shrink-0 ${className}`} aria-hidden="true">
      <source type="image/avif" srcSet={`${m}-64.avif 1x, ${m}-128.avif 2x`} />
      <img src={`${m}-64.webp`} srcSet={`${m}-64.webp 1x, ${m}-128.webp 2x`} width={w} height={h} alt="" decoding="async" className="soft-edges block mix-blend-lighten [--fx:5%] [--fy:6%]" style={{ width: w, height: h }} />
    </picture>
  );
}

/** Header/navigation lockup: official symbol + brand name as live text (accessible, crisp at small sizes). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={38} />
      <span className="font-display text-[1.02rem] font-semibold leading-none tracking-[0.18em]">
        {brand.wordmark.primary} <span className="font-normal text-steel">{brand.wordmark.secondary}</span>
      </span>
    </span>
  );
}

/** Full official logo (symbol + wordmark) for larger placements (footer, About, hero end frame). */
export function BrandLogo({
  className = "",
  sizes = "320px",
  priority = false,
  alt = `${brand.name} logo`,
  edges = "[--fx:7%] [--fy:6%]",
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
  /** Tailwind custom properties controlling the soft-edge fade. */
  edges?: string;
}) {
  return (
    <Picture
      src={brand.logo.full}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className={`block ${className}`}
      imgClassName={`soft-edges block h-auto w-full mix-blend-lighten ${edges}`}
    />
  );
}
