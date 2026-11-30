import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AssistantLauncher } from "@/components/assistant/AssistantLauncher";
import { MotionLayer, motionScript } from "@/components/motion/MotionLayer";
import { Cursor } from "@/components/premium/Cursor";
import { tools } from "@/content/tools";
import { ConsentManager, consentDefaultsScript } from "@/components/consent/ConsentManager";
import { JsonLd } from "@/components/JsonLd";
import { isLocale, locales, localeMeta } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { ui } from "@/content/ui";
import { buildCsp } from "@/lib/csp";

/** Static GitHub Pages export: no HTTP headers there, so the security policy travels in the page. */
const staticCsp = process.env.GITHUB_PAGES === "true" ? buildCsp({ meta: true }) : "";

/* One family, two widths: Archivo at normal width for text, expanded (font-stretch in globals.css)
   for headings, echoing the wide LEKAVOX wordmark. */
const archivo = Archivo({ subsets: ["latin", "latin-ext"], variable: "--font-archivo", display: "swap", axes: ["wdth"] });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#07090F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s | ${site.name}` },
    applicationName: site.name,
    authors: [{ name: site.founder }],
    creator: site.founder,
    publisher: site.name,
    formatDetection: { telephone: false },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
    },
    other: { "content-language": localeMeta[isLocale(locale) ? locale : "en"].hreflang },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui[locale];
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTM_ID);

  return (
    <html lang={localeMeta[locale].hreflang} className={archivo.variable}>
      <head>
        {staticCsp && <meta httpEquiv="Content-Security-Policy" content={staticCsp} />}
        {staticCsp && <meta name="referrer" content="strict-origin-when-cross-origin" />}
        {analytics && <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />}
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
        >
          {t.skipToContent}
        </a>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema(locale)} />
        <Header locale={locale} t={t} whatsappHref={whatsappLink(locale)} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <AssistantLauncher locale={locale} t={tools[locale].assistant} whatsappHref={whatsappLink(locale)} whatsappLabel={t.cta.whatsapp} menuLabel={locale === "it" ? "Contattaci" : "Contact us"} />
        <ConsentManager t={t.consent} locale={locale} />
        <MotionLayer />
        <Cursor />
      </body>
    </html>
  );
}
