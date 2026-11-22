export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#386BFF" />
          <stop offset="1" stopColor="#8757FF" />
        </linearGradient>
      </defs>
      <path d="M32 5 55.4 18.5v27L32 59 8.6 45.5v-27z" fill="rgba(56,107,255,0.08)" stroke="url(#nx-g)" strokeWidth="3" />
      <path d="M22 43V21l20 22V21" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="2.8" fill="#8757FF" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={34} />
      <span className="font-display text-[1.02rem] font-semibold leading-none tracking-[0.18em]">
        NEXORA<span className="ml-1.5 font-normal text-steel">DIGITAL</span>
      </span>
    </span>
  );
}
