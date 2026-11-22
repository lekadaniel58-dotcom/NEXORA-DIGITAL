import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, negotiateLocale } from "@/lib/i18n";

/**
 * Locale routing:
 *  - "/"            → 307 to /en or /it based on the visitor's saved choice / Accept-Language
 *  - "/any/path"    → 301 to /en/any/path (permanent, keeps old or unprefixed links working)
 *  - "/en/…", "/it/…" pass through
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  if (pathname === "/") {
    const saved = request.cookies.get("NEXT_LOCALE")?.value;
    const locale = isLocale(saved) ? saved : negotiateLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 301);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (sitemap.xml, robots.txt, icons, images…)
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
