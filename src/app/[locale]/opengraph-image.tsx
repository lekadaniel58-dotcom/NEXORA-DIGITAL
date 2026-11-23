import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";
import { locales } from "@/lib/i18n";
import { brand } from "@/config/brand";

export const alt = `${brand.name} — ${brand.payoff}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Social preview: the official LEKAVOX DIGITAL logo on its own background, with the payoff. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const logo = readFileSync(path.join(process.cwd(), "public", brand.logo.jpg));
  const src = `data:image/jpeg;base64,${logo.toString("base64")}`;
  const sub =
    locale === "it"
      ? "Sviluppo web · Automazione · Intelligenza artificiale · SEO"
      : "Web Development · Automation · Artificial Intelligence · SEO";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: "#05070e", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={960} height={536} alt="" style={{ marginTop: -14 }} />
        <div style={{ display: "flex", marginTop: -36, fontSize: 30, letterSpacing: 4, color: "#c9d3ff", textTransform: "uppercase" }}>{brand.payoff}</div>
        <div style={{ display: "flex", marginTop: 14, fontSize: 22, color: "#A5A9B5" }}>{sub}</div>
      </div>
    ),
    size,
  );
}
