/**
 * Content-Security-Policy, defined once and used in two places:
 * - next.config.ts sends it as an HTTP header when the site runs on a server;
 * - the [locale] layout writes it into a <meta> tag on the static GitHub Pages export,
 *   where HTTP headers cannot be set (frame-ancestors is ignored inside <meta>, so it is
 *   omitted there).
 * Only the services that are actually configured are allowed.
 */
export function buildCsp({ frameAncestors, dev = false, meta = false }: { frameAncestors?: string; dev?: boolean; meta?: boolean }) {
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTM_ID);
  const turnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) || !meta;
  const assistant = process.env.NEXT_PUBLIC_ASSISTANT_ENDPOINT ? new URL(process.env.NEXT_PUBLIC_ASSISTANT_ENDPOINT).origin : "";
  const google = analytics || !meta ? ["https://www.googletagmanager.com"] : [];
  const gaHosts = analytics || !meta ? ["https://*.google-analytics.com", "https://*.analytics.google.com"] : [];
  const forms = meta
    ? process.env.NEXT_PUBLIC_FORM_PROVIDER === "formspree"
      ? ["https://formspree.io"]
      : process.env.NEXT_PUBLIC_FORM_PROVIDER === "web3forms"
        ? ["https://api.web3forms.com"]
        : []
    : ["https://api.web3forms.com", "https://formspree.io"];
  const cf = turnstile ? ["https://challenges.cloudflare.com"] : [];
  const join = (...parts: (string | string[])[]) => parts.flat().filter(Boolean).join(" ");

  return [
    "default-src 'self'",
    // 'unsafe-inline': Next.js static export ships inline bootstrap scripts.
    `script-src ${join("'self'", "'unsafe-inline'", dev ? "'unsafe-eval'" : "", google, cf)}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${join("'self'", "data:", "blob:", google, gaHosts)}`,
    "font-src 'self' data:",
    "media-src 'self'",
    `connect-src ${join("'self'", forms, assistant, gaHosts, google)}`,
    // 'self': the home page shows the concept demos live inside a frame.
    `frame-src ${join("'self'", cf, google)}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(meta || !frameAncestors ? [] : [`frame-ancestors ${frameAncestors}`]),
    "upgrade-insecure-requests",
  ].join("; ");
}
