import { preload } from "react-dom";
import manifest from "@/content/image-manifest.json";
import { asset } from "@/config/brand";

const sizesMap = manifest as unknown as Record<string, [number, number]>;

/**
 * Responsive, format-negotiated image (AVIF → WebP) for files produced by
 * scripts/optimize-images.mjs. `src` is the path without extension, e.g. "/images/services/seo".
 * A missing image fails the build instead of shipping a broken <img>.
 */
export function Picture({
  src,
  alt,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const dims = sizesMap[src];
  if (!dims) throw new Error(`Picture: image "${src}" not found in image-manifest.json`);
  const [w, h] = dims;
  const sw = Math.round(w / 2);
  const base = asset(src);
  // Above-the-fold image: let the browser fetch it as early as possible (helps LCP).
  if (priority) {
    preload(`${base}.avif`, { as: "image", type: "image/avif", imageSrcSet: `${base}-sm.avif ${sw}w, ${base}.avif ${w}w`, imageSizes: sizes, fetchPriority: "high" });
  }
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={`${base}-sm.avif ${sw}w, ${base}.avif ${w}w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${base}-sm.webp ${sw}w, ${base}.webp ${w}w`} sizes={sizes} />
      <img
        src={`${base}.webp`}
        width={w}
        height={h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={imgClassName}
      />
    </picture>
  );
}

/** Browser-window frame for desktop screenshots. */
export function BrowserFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/12 bg-[#0c1019] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}
