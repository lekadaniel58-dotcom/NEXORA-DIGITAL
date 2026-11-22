import type { PortfolioItem } from "@/content/portfolio";

/** Stylised UI rendered in pure CSS — represents a concept layout, not a screenshot. */
export function ConceptScreen({ item, mobile = false }: { item: PortfolioItem; mobile?: boolean }) {
  const { from, to, accent, layout } = item.theme;
  const bg = { background: `linear-gradient(160deg, ${from}, ${to})` };
  const line = (w: string, o = 0.18, h = 6) => (
    <div className="rounded-full" style={{ width: w, height: h, background: `rgba(255,255,255,${o})` }} />
  );

  if (layout === "shop") {
    return (
      <div className="flex h-full w-full flex-col gap-2 p-3" style={bg}>
        <div className="flex items-center justify-between">{line("28%", 0.5)}<div className="h-3 w-3 rounded-full" style={{ background: accent }} /></div>
        <div className="rounded-lg p-3" style={{ background: `linear-gradient(120deg, ${accent}55, transparent)` }}>
          {line("55%", 0.7, 8)}<div className="mt-1.5">{line("35%", 0.3)}</div>
          <div className="mt-2 h-4 w-14 rounded-full" style={{ background: accent }} />
        </div>
        <div className={`grid flex-1 gap-2 ${mobile ? "grid-cols-2" : "grid-cols-4"}`}>
          {Array.from({ length: mobile ? 4 : 8 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1 rounded-md bg-white/[0.06] p-1.5">
              <div className="flex-1 rounded" style={{ background: `linear-gradient(${i * 45}deg, ${accent}66, rgba(255,255,255,0.08))` }} />
              {line("70%", 0.3, 4)}
              {line("40%", 0.5, 4)}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (layout === "dashboard") {
    return (
      <div className={`flex h-full w-full gap-2 p-3 ${mobile ? "flex-col" : ""}`} style={bg}>
        {!mobile && (
          <div className="flex w-1/5 flex-col gap-2 rounded-lg bg-white/[0.05] p-2">
            {line("80%", 0.5)}{line("60%")}{line("70%")}{line("50%")}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg bg-white/[0.06] p-2">{line("50%", 0.3, 4)}<div className="mt-1.5">{line("70%", 0.7, 8)}</div></div>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-lg bg-white/[0.05] p-2">
            <div className="flex h-full items-center gap-1.5">
              {["Form", "CRM", "Quote", "Send"].map((s, i) => (
                <div key={s} className="flex flex-1 items-center gap-1.5">
                  <div className="flex-1 rounded-md border px-1 py-2 text-center text-[8px] text-white/80" style={{ borderColor: `${accent}88`, background: `${accent}${i === 2 ? "44" : "18"}` }}>{s}</div>
                  {i < 3 && <div className="h-px w-2" style={{ background: accent }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (layout === "chat") {
    return (
      <div className="flex h-full w-full flex-col gap-2 p-3" style={bg}>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-full" style={{ background: `linear-gradient(135deg, ${accent}, #386BFF)` }} />
          {line("30%", 0.6)}
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2">
          <div className="max-w-[70%] self-end rounded-xl rounded-br-sm px-2.5 py-2" style={{ background: "#386BFF" }}>{line("90%", 0.8, 4)}<div className="mt-1">{line("50%", 0.8, 4)}</div></div>
          <div className="max-w-[78%] rounded-xl rounded-bl-sm bg-white/[0.08] px-2.5 py-2">{line("95%", 0.5, 4)}<div className="mt-1">{line("80%", 0.5, 4)}</div><div className="mt-1">{line("40%", 0.5, 4)}</div>
            <div className="mt-1.5 inline-block rounded-full px-1.5 py-0.5 text-[7px]" style={{ background: `${accent}44`, color: "#fff" }}>source · FAQ</div>
          </div>
          <div className="max-w-[60%] self-end rounded-xl rounded-br-sm px-2.5 py-2" style={{ background: "#386BFF" }}>{line("80%", 0.8, 4)}</div>
          <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60" style={{ animationDelay: `${i * 0.2}s` }} />)}</div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/[0.08] p-1.5 pl-3">{line("60%", 0.25, 4)}<div className="ml-auto h-4 w-4 rounded-full" style={{ background: accent }} /></div>
      </div>
    );
  }
  // corporate
  return (
    <div className="flex h-full w-full flex-col gap-2 p-3" style={bg}>
      <div className="flex items-center justify-between">{line("22%", 0.6)}{!mobile && <div className="flex gap-2">{line("28px", 0.3, 4)}{line("28px", 0.3, 4)}{line("28px", 0.3, 4)}</div>}</div>
      <div className={`flex flex-1 items-center gap-3 ${mobile ? "flex-col justify-center" : ""}`}>
        <div className={mobile ? "w-full" : "w-1/2"}>
          {line("90%", 0.85, 10)}<div className="mt-1.5">{line("70%", 0.85, 10)}</div>
          <div className="mt-2">{line("80%", 0.3, 4)}</div><div className="mt-1">{line("60%", 0.3, 4)}</div>
          <div className="mt-3 h-4 w-16 rounded-full" style={{ background: accent }} />
        </div>
        <div className={`relative ${mobile ? "h-20 w-20" : "h-28 w-28"}`}>
          <div className="absolute inset-0 rotate-45 rounded-lg border" style={{ borderColor: `${accent}aa` }} />
          <div className="absolute inset-3 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff8, ${accent} 45%, transparent 72%)` }} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-8 rounded-md bg-white/[0.07]" />)}</div>
    </div>
  );
}
