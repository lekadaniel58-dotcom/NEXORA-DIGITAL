"use client";

import { useRef, useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { Close } from "@/components/ui/Icons";
import { archviz, archvizGallery, type ArchvizCategory } from "@/content/archviz";
import type { Locale } from "@/lib/i18n";

/** Filterable render grid; a native <dialog> is the lightbox (focus trap and Esc come free). */
export function ArchvizGallery({ locale }: { locale: Locale }) {
  const t = archviz[locale];
  const [filter, setFilter] = useState<ArchvizCategory | "all">("all");
  const [open, setOpen] = useState<(typeof archvizGallery)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = filter === "all" ? archvizGallery : archvizGallery.filter((g) => g.category === filter);
  const show = (item: (typeof archvizGallery)[number]) => {
    setOpen(item);
    dialog.current?.showModal();
  };

  return (
    <>
      <div role="group" aria-label={t.galleryTitle} className="chips mt-7 flex flex-wrap gap-2 sm:mt-10">
        {(["all", "interior", "exterior", "concept"] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === c ? "border-transparent bg-white text-ink" : "border-white/15 text-white/80 hover:border-white/40"
            }`}
          >
            {t.filters[c]}
          </button>
        ))}
      </div>
      <ul key={filter} className="swipe mt-6 grid sm:mt-8 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <li key={g.src}>
            <button
              type="button"
              onClick={() => show(g)}
              aria-label={`${t.open}: ${g.alt[locale]}`}
              className="group glass block w-full overflow-hidden rounded-3xl p-2 text-left transition-colors hover:border-electric/50"
            >
              <span className="block overflow-hidden rounded-2xl">
                <Picture src={g.src} alt="" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="block px-2 pb-1 pt-3 text-xs font-semibold text-link-soft">{t.filters[g.category]}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={open?.alt[locale]}
        onClose={() => setOpen(null)}
        // A click on the backdrop lands on the <dialog> itself.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92vh] w-[min(1200px,94vw)] overflow-visible bg-transparent p-0 text-white backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        {open && (
          <figure className="relative">
            <Picture src={open.src} alt={open.alt[locale]} sizes="94vw" className="block" imgClassName="mx-auto h-auto max-h-[82vh] w-auto max-w-full rounded-2xl border border-white/10" />
            <figcaption className="mt-3 text-sm text-steel">{open.alt[locale]}</figcaption>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t.close}
              autoFocus
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink/80 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <Close />
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
