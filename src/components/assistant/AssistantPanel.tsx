"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { buildKB, matchKB, type KBAction } from "@/lib/assistant-kb";
import type { Locale } from "@/lib/i18n";
import type { ToolsDict } from "@/content/tools";
import { LogoMark } from "@/components/ui/Logo";
import { Close } from "@/components/ui/Icons";

/** Optional server endpoint (e.g. the Vercel /api/assistant route). The API key stays on the server. */
const ENDPOINT = process.env.NEXT_PUBLIC_ASSISTANT_ENDPOINT || "";

interface Msg {
  role: "user" | "assistant";
  text: string;
  actions?: KBAction[];
}

export function AssistantPanel({ locale, t, whatsappHref, onClose }: { locale: Locale; t: ToolsDict["assistant"]; whatsappHref: string; onClose: () => void }) {
  const kb = useMemo(() => buildKB(locale), [locale]);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: t.welcome }]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  const fallback: Msg = {
    role: "assistant",
    text: t.fallback,
    actions: [{ label: t.toContact, href: "/contact" }, { label: t.toWhatsApp, href: "whatsapp" }],
  };

  const ask = async (q: string) => {
    const question = q.trim().slice(0, 500);
    if (!question || busy) return;
    const history = [...msgs, { role: "user" as const, text: question }];
    setMsgs(history);
    const hit = matchKB(question, kb);
    if (ENDPOINT) {
      setBusy(true);
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale, messages: history.slice(-10).map((m) => ({ role: m.role, content: m.text })) }),
          signal: AbortSignal.timeout(30_000),
        });
        const data = (await res.json()) as { reply?: string };
        if (!res.ok || !data.reply) throw new Error("bad response");
        setMsgs((m) => [...m, { role: "assistant", text: data.reply!, actions: hit?.actions }]);
      } catch {
        setMsgs((m) => [...m, hit ? { role: "assistant", text: hit.answer, actions: hit.actions } : fallback]);
      } finally {
        setBusy(false);
      }
      return;
    }
    setMsgs((m) => [...m, hit ? { role: "assistant", text: hit.answer, actions: hit.actions } : fallback]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = inputRef.current?.value || "";
    if (inputRef.current) inputRef.current.value = "";
    ask(v);
  };

  const Action = ({ a }: { a: KBAction }) => {
    const cls = "rounded-full border border-[#8757ff]/40 bg-[#8757ff]/10 px-3 py-1.5 text-xs font-medium text-[#ddd3ff] transition-colors hover:bg-[#8757ff]/25";
    if (a.href === "whatsapp") return <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={cls}>{a.label}</a>;
    if (/^https?:/.test(a.href)) return <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>{a.label}</a>;
    return <Link href={`/${locale}${a.href}`} onClick={onClose} className={cls}>{a.label}</Link>;
  };

  return (
    <div
      id="lv-assistant"
      role="dialog"
      aria-modal="false"
      aria-labelledby="lv-assistant-title"
      className="glass-strong fixed inset-x-3 bottom-[9.5rem] z-50 flex max-h-[min(70vh,560px)] flex-col overflow-hidden rounded-3xl shadow-2xl shadow-black/60 sm:inset-x-auto sm:bottom-[11rem] sm:right-7 sm:w-[380px]"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <LogoMark size={30} />
        <div className="min-w-0 flex-1">
          <p id="lv-assistant-title" className="text-sm font-semibold">{t.title}</p>
          <p className="truncate text-xs text-steel">{t.subtitle}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t.close} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 hover:border-white/40">
          <Close className="h-4 w-4" />
        </button>
      </div>
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
            <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "rounded-br-md bg-gradient-to-r from-[#386bff] to-[#6a5cff] text-white" : "rounded-bl-md border border-white/10 bg-white/[0.04] text-white/90"}`}>
              <p className="whitespace-pre-line">{m.text}</p>
              {m.actions && m.actions.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">{m.actions.map((a) => <Action key={a.label + a.href} a={a} />)}</div>
              )}
            </div>
          </div>
        ))}
        {busy && <p className="text-xs text-steel">…</p>}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {t.quick.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/85 hover:border-white/40">{q}</button>
            ))}
          </div>
        )}
      </div>
      <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 p-3">
        <label htmlFor="lv-assistant-input" className="sr-only">{t.placeholder}</label>
        <input id="lv-assistant-input" ref={inputRef} className="field !rounded-full !py-2.5 text-sm" placeholder={t.placeholder} maxLength={500} autoComplete="off" />
        <button type="submit" className="btn btn-primary !min-h-0 shrink-0 !px-4 !py-2.5 !text-sm">{t.send}</button>
      </form>
      <p className="px-4 pb-3 text-[11px] leading-snug text-steel">{t.disclaimer}</p>
    </div>
  );
}
