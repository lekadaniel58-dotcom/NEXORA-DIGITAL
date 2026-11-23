"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { ToolsDict } from "@/content/tools";
import { Chat, Close } from "@/components/ui/Icons";

// The chat panel (and its knowledge base) is loaded only when the visitor opens it.
const AssistantPanel = dynamic(() => import("./AssistantPanel").then((m) => m.AssistantPanel), { ssr: false });

export function AssistantLauncher({ locale, t, whatsappHref }: { locale: Locale; t: ToolsDict["assistant"]; whatsappHref: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="lv-assistant"
        aria-label={open ? t.close : t.open}
        className="fixed bottom-[5.5rem] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#386bff] to-[#8757ff] text-white shadow-[0_12px_40px_-10px_rgba(135,87,255,0.8)] transition-transform duration-300 hover:scale-110 sm:bottom-[6.5rem] sm:right-7"
      >
        {open ? <Close /> : <Chat className="h-6 w-6" />}
      </button>
      {open && <AssistantPanel locale={locale} t={t} whatsappHref={whatsappHref} onClose={() => setOpen(false)} />}
    </>
  );
}
