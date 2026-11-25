"use client";

import { OPEN_ASSISTANT_EVENT } from "./AssistantLauncher";

export function OpenAssistantButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}>
      {children}
    </button>
  );
}
