"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { ToolsDict } from "@/content/tools";
import { Chat, Close, WhatsApp } from "@/components/ui/Icons";

// The chat panel (and its knowledge base) is loaded only when the visitor opens it.
const AssistantPanel = dynamic(() => import("./AssistantPanel").then((m) => m.AssistantPanel), { ssr: false });

/** Event other components can dispatch to open the assistant (e.g. the homepage "free tools" card). */
export const OPEN_ASSISTANT_EVENT = "lv:open-assistant";

/**
 * Single floating contact button: opens a small menu with the virtual assistant and WhatsApp.
 * On phones it appears only after the first screen, so it never covers the hero buttons.
 */
export function AssistantLauncher({
  locale,
  t,
  whatsappHref,
  whatsappLabel,
  menuLabel,
}: {
  locale: Locale;
  t: ToolsDict["assistant"];
  whatsappHref: string;
  whatsappLabel: string;
  menuLabel: string;
}) {
  const [panel, setPanel] = useState(false);
  const [menu, setMenu] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setVisible(mq.matches || window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener("scroll", update, { passive: true });
    mq.addEventListener("change", update);
    const open = () => {
      setMenu(false);
      setPanel(true);
    };
    window.addEventListener(OPEN_ASSISTANT_EVENT, open);
    return () => {
      window.removeEventListener("scroll", update);
      mq.removeEventListener("change", update);
      window.removeEventListener(OPEN_ASSISTANT_EVENT, open);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const shown = visible || panel || menu;

  return (
    <>
      <div
        className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-7 sm:right-7 ${
          shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        {menu && (
          <div id="lv-contact-menu" className="flex flex-col items-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                setPanel(true);
              }}
              className="glass-strong flex items-center gap-3 rounded-full py-2 pl-4 pr-2 text-sm font-semibold text-white shadow-lg"
            >
              {t.title}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#386bff] to-[#8757ff]">
                <Chat className="h-5 w-5" />
              </span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenu(false)}
              className="glass-strong flex items-center gap-3 rounded-full py-2 pl-4 pr-2 text-sm font-semibold text-white shadow-lg"
            >
              {whatsappLabel}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-[#04120a]">
                <WhatsApp className="h-5 w-5" />
              </span>
            </a>
          </div>
        )}
        <button
          type="button"
          onClick={() => (panel ? setPanel(false) : setMenu((v) => !v))}
          aria-expanded={panel || menu}
          aria-controls={panel ? "lv-assistant" : "lv-contact-menu"}
          aria-label={panel ? t.close : menuLabel}
          tabIndex={shown ? 0 : -1}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#386bff] to-[#8757ff] text-white shadow-[0_12px_40px_-10px_rgba(135,87,255,0.8)] transition-transform duration-300 hover:scale-110"
        >
          {panel || menu ? <Close /> : <Chat className="h-6 w-6" />}
        </button>
      </div>
      {panel && <AssistantPanel locale={locale} t={t} whatsappHref={whatsappHref} onClose={() => setPanel(false)} />}
    </>
  );
}
