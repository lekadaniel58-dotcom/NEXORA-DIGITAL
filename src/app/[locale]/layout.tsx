import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { AssistantLauncher } from "@/components/assistant/AssistantLauncher";
import { tools } from "@/content/tools";
import { ConsentManager, consentDefaultsScript } from "@/components/consent/ConsentManager";
import { JsonLd } from "@/components/JsonLd";
import { isLocale, locales, localeMeta } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { ui } from "@/content/ui";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap", weight: ["500", "600", "700"] });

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
    <html lang={localeMeta[locale].hreflang} className={`${inter.variable} ${grotesk.variable}`}>
      <head>
        {analytics && <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />}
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
        <Header locale={locale} t={t} whatsappHref={whatsappLink()} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <WhatsAppFloat label={t.cta.whatsapp} />
        <AssistantLauncher locale={locale} t={tools[locale].assistant} whatsappHref={whatsappLink()} />
        <ConsentManager t={t.consent} locale={locale} />
      </body>
    </html>
  );
}
