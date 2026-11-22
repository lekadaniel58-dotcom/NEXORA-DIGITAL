"use client";

import { OPEN_EVENT } from "./consent-store";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="text-steel transition-colors hover:text-white"
    >
      {label}
    </button>
  );
}
