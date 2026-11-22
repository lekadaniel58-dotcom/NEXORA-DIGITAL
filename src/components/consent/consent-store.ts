"use client";

export type ConsentState = { analytics: boolean; ts: number; v: 1 };
const KEY = "nx_consent";
export const CONSENT_EVENT = "nx:consent-change";
export const OPEN_EVENT = "nx:consent-open";

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    // re-ask after 12 months
    if (parsed.v !== 1 || Date.now() - parsed.ts > 365 * 24 * 3600 * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean) {
  const state: ConsentState = { analytics, ts: Date.now(), v: 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: choice applies to this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
}
