import { ImageResponse } from "next/og";
import { locales } from "@/lib/i18n";

export const alt = "NEXORA DIGITAL — Digital Experiences. Intelligent Automation. Limitless Growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const sub =
    locale === "it"
      ? "Sviluppo web · Automazione aziendale · Intelligenza artificiale"
      : "Web Development · Business Automation · Artificial Intelligence";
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
          background: "radial-gradient(circle at 78% 40%, #3b2a8f 0%, #141a3a 30%, #07090F 62%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <path d="M32 5 55.4 18.5v27L32 59 8.6 45.5v-27z" fill="none" stroke="#6a5cff" strokeWidth="3" />
            <path d="M22 43V21l20 22V21" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: 8, fontWeight: 700 }}>
            NEXORA<span style={{ color: "#A5A9B5", marginLeft: 14, fontWeight: 400 }}>DIGITAL</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, textTransform: "uppercase" }}>
            We build the
          </div>
          <div
            style={{
              fontSize: 78,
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
          <div style={{ marginTop: 28, fontSize: 30, color: "#A5A9B5" }}>{sub}</div>
        </div>
        <div style={{ display: "flex", height: 6, width: 260, borderRadius: 6, backgroundImage: "linear-gradient(90deg, #386BFF, #8757FF)" }} />
      </div>
    ),
    size,
  );
}
