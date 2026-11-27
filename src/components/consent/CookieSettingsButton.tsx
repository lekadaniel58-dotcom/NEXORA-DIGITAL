"use client";

import { OPEN_EVENT } from "./consent-store";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="-my-2.5 py-2.5 text-left text-steel transition-colors hover:text-white"
    >
      {label}
    </button>
  );
}
