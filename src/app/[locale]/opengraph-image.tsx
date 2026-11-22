import { ImageResponse } from "next/og";
import { locales } from "@/lib/i18n";
import { brand } from "@/config/brand";

export const alt = `${brand.name} — ${brand.payoff}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const sub =
    locale === "it"
      ? "Sviluppo web · Automazione aziendale · Intelligenza artificiale · SEO"
      : "Web Development · Business Automation · Artificial Intelligence · SEO";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 80% 38%, #3b2a8f 0%, #141a3a 30%, #07090F 62%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="76" height="76" viewBox="0 0 64 64">
            <path d="M32 4 60 32 32 60 4 32Z" fill="rgba(56,107,255,0.12)" stroke="#6a5cff" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M21 21v21h9" fill="none" stroke="#fff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 21l7 21 7-21" fill="none" stroke="#8f7bff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: 8, fontWeight: 700 }}>
            {brand.wordmark.primary}
            <span style={{ color: "#A5A9B5", marginLeft: 14, fontWeight: 400 }}>{brand.wordmark.secondary}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, textTransform: "uppercase" }}>We build the</div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -2,
              textTransform: "uppercase",
              backgroundImage: "linear-gradient(90deg, #9db3ff, #8757FF)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            future of digital.
          </div>
          <div style={{ marginTop: 26, fontSize: 28, color: "#A5A9B5" }}>{sub}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", height: 6, width: 260, borderRadius: 6, backgroundImage: "linear-gradient(90deg, #386BFF, #8757FF)" }} />
          <div style={{ display: "flex", fontSize: 26, color: "#c9d3ff", letterSpacing: 1 }}>{brand.payoff}</div>
        </div>
      </div>
    ),
    size,
  );
}
