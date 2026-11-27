import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
/** GitHub Pages preview: static export under a sub-path (see scripts/build-pages.sh). */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const cspParts = (frameAncestors: string) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.web3forms.com https://formspree.io https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // 'self': the home page shows the concept demos live inside a frame.
  "frame-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
  "upgrade-insecure-requests",
].join("; ");
const csp = cspParts("'none'");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** The concept demos may be framed by this site only (live demo on the home page). */
const demoHeaders = [
  { key: "Content-Security-Policy", value: cspParts("'self'") },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

const pagesConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1920],
  },
  async headers() {
    return [
      { source: "/:path*", headers: isDev ? securityHeaders.filter((h) => h.key !== "Strict-Transport-Security") : securityHeaders },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Later rules override earlier ones for the same header key.
      { source: "/demos/:path*", headers: demoHeaders },
    ];
  },
  async redirects() {
    // Permanent (301) redirects for common legacy / alternative URLs.
    const map: [string, string][] = [
      ["/home", "/en"],
      ["/index.html", "/en"],
      ["/:locale(en|it)/services", "/:locale#services"],
      ["/:locale(en|it)/contact-us", "/:locale/contact"],
      ["/:locale(en|it)/contatti", "/:locale/contact"],
      ["/:locale(en|it)/about-us", "/:locale/about"],
      ["/:locale(en|it)/chi-siamo", "/:locale/about"],
      ["/:locale(en|it)/seo", "/:locale/digital-growth-seo"],
      ["/:locale(en|it)/digital-growth", "/:locale/digital-growth-seo"],
      ["/:locale(en|it)/ai", "/:locale/artificial-intelligence"],
      ["/:locale(en|it)/automation", "/:locale/business-automation"],
      ["/:locale(en|it)/privacy", "/:locale/privacy-policy"],
      ["/:locale(en|it)/cookies", "/:locale/cookie-policy"],
    ];
    return map.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default isPages ? pagesConfig : nextConfig;
