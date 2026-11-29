"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, OPEN_EVENT, readConsent, writeConsent, type ConsentState } from "./consent-store";
import type { UIDict } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const analyticsEnabled = Boolean(GA_ID || GTM_ID);

// gtag must push the `arguments` object (not an array) for Google tags to read it.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

let loaded = false;
function loadTags() {
  if (loaded) return;
  loaded = true;
  if (GTM_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(s);
  } else if (GA_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
  }
}

function applyConsent(state: ConsentState) {
  gtag("consent", "update", {
    analytics_storage: state.analytics ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // Basic Consent Mode: Google tags are only loaded after explicit consent.
  if (state.analytics) loadTags();
}

/** Google Consent Mode v2 defaults — rendered as an inline script in <head>. */
export const consentDefaultsScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);`;

export function ConsentManager({ t, locale }: { t: UIDict["consent"]; locale: Locale }) {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    // Without analytics the site uses only technical cookies: the banner just informs,
    // once, and can be reopened from the footer.
    if (!analyticsEnabled) {
      if (!readConsent()) setVisible(true);
      const reopen = () => setVisible(true);
      window.addEventListener(OPEN_EVENT, reopen);
      return () => window.removeEventListener(OPEN_EVENT, reopen);
    }
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      applyConsent(existing);
    } else setVisible(true);
    const onOpen = () => {
      const s = readConsent();
      setAnalytics(s?.analytics ?? false);
      setCustom(true);
      setVisible(true);
    };
    const onChange = (e: Event) => applyConsent((e as CustomEvent<ConsentState>).detail);
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  if (!visible) return null;

  if (!analyticsEnabled) {
    return (
      <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="consent-in fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl sm:bottom-6 sm:left-6 sm:right-auto">
        <div className="consent-card glass-strong rounded-2xl p-5 shadow-2xl shadow-black/60 sm:p-6">
          <h2 id="consent-title" className="font-display text-lg font-semibold">{t.infoTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-steel">
            {t.infoText}{" "}
            <Link href={`/${locale}/cookie-policy`} className="text-link-soft underline underline-offset-2">
              {t.policy}
            </Link>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                writeConsent(false);
                setVisible(false);
              }}
              className="btn btn-primary !min-h-0 !px-5 !py-2.5 !text-sm"
            >
              {t.ok}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const decide = (value: boolean) => {
    const wasGranted = readConsent()?.analytics;
    writeConsent(value);
    setVisible(false);
    setCustom(false);
    // Revoking consent: reload so already-loaded tags stop running.
    if (wasGranted && !value) window.location.reload();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="consent-in fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <div className="consent-card glass-strong rounded-2xl p-5 shadow-2xl shadow-black/60 sm:p-6">
        <h2 id="consent-title" className="font-display text-lg font-semibold">{t.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-steel">
          {t.text}{" "}
          <Link href={`/${locale}/cookie-policy`} className="text-link-soft underline underline-offset-2">
            {t.policy}
          </Link>
        </p>
        {custom && (
          <div className="mt-4 space-y-3">
            <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 p-3">
              <div>
                <p className="text-sm font-semibold">{t.necessary}</p>
                <p className="text-xs text-steel">{t.necessaryDesc}</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-link-soft">{t.alwaysOn}</span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-white/10 p-3">
              <span>
                <span className="block text-sm font-semibold">{t.analytics}</span>
                <span className="block text-xs text-steel">{t.analyticsDesc}</span>
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-electric"
              />
            </label>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {custom ? (
            <button type="button" onClick={() => decide(analytics)} className="btn btn-primary !min-h-0 !px-5 !py-2.5 !text-sm">
              {t.save}
            </button>
          ) : (
            <>
              <button type="button" onClick={() => decide(true)} className="btn btn-primary !min-h-0 !px-5 !py-2.5 !text-sm">
                {t.acceptAll}
              </button>
              <button type="button" onClick={() => decide(false)} className="btn btn-ghost !min-h-0 !px-5 !py-2.5 !text-sm">
                {t.rejectAll}
              </button>
              <button type="button" onClick={() => setCustom(true)} className="px-3 py-2.5 text-sm text-steel underline-offset-2 hover:text-white hover:underline">
                {t.customize}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
