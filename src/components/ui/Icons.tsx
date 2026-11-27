import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Play = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M8 5.5v13l10.5-6.5L8 5.5z" /></svg>
);
export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const Plus = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const Chevron = (p: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>
);
export const Menu = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>
);
export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Globe = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>
);
export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm.01 18.15h-.01a8.23 8.23 0 01-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 012.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
  </svg>
);
export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></svg>
);
export const Spark = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></svg>
);
export const Shield = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
);
export const Bolt = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>
);
export const Layers = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>
);
export const Target = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></svg>
);
export const Chat = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 10h8M8 13h5" /></svg>
);
export const Clock = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const Code = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
);
export const Briefcase = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" /></svg>
);
export const Cart = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M3 4h2l2.4 11h11L21 8H6" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></svg>
);
export const Factory = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M3 21V10l6 3V10l6 3V6l6 3v12H3z" /><path d="M7 17h2M12 17h2M17 17h1" /></svg>
);
export const Building = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M4 21V9l8-6 8 6v12H4z" /><path d="M9 21v-6h6v6" /></svg>
);
export const Rocket = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M12 3c4 2 6 6 6 10l-3 3H9l-3-3c0-4 2-8 6-10z" /><circle cx="12" cy="10" r="2" /><path d="M9 19l-1 3M15 19l1 3" /></svg>
);
export const Store = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16" /><path d="M10 20v-5h4v5" /></svg>
);
