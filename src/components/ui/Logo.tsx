import { brand } from "@/config/brand";

/** LEKAVOX DIGITAL symbol: a diamond frame with an "LV" monogram (readable down to 16px). */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lv-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#386BFF" />
          <stop offset="1" stopColor="#8757FF" />
        </linearGradient>
      </defs>
      <path d="M32 4 60 32 32 60 4 32Z" fill="rgba(56,107,255,0.1)" stroke="url(#lv-g)" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M21 21v21h9" fill="none" stroke="#fff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 21l7 21 7-21" fill="none" stroke="url(#lv-g)" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={34} />
      <span className="font-display text-[1.02rem] font-semibold leading-none tracking-[0.18em]">
        {brand.wordmark.primary} <span className="font-normal text-steel">{brand.wordmark.secondary}</span>
      </span>
    </span>
  );
}
