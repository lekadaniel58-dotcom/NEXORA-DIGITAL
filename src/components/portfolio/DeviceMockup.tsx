import Image from "next/image";
import type { PortfolioItem } from "@/content/portfolio";
import { ConceptScreen } from "./ConceptScreen";

export function DeviceMockup({ item, title }: { item: PortfolioItem; title: string }) {
  return (
    <div className="relative aspect-[16/11] w-full">
      {/* Desktop */}
      <div className="absolute left-0 top-0 w-[86%] overflow-hidden rounded-xl border border-white/15 bg-[#0c1019] shadow-2xl shadow-black/60 transition-transform duration-700 group-hover:-translate-y-1">
        <div className="flex h-5 items-center gap-1 border-b border-white/10 bg-white/[0.04] px-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative aspect-[16/10]">
          {item.image ? (
            <Image src={item.image} alt={title} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          ) : (
            <ConceptScreen item={item} />
          )}
        </div>
      </div>
      {/* Mobile */}
      <div className="absolute bottom-0 right-0 w-[26%] overflow-hidden rounded-[14px] border-2 border-white/20 bg-[#0c1019] shadow-2xl shadow-black/70 transition-transform duration-700 group-hover:translate-y-[-10px]">
        <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-white/20" />
        <div className="relative mt-1 aspect-[9/17]">
          <ConceptScreen item={item} mobile />
        </div>
      </div>
    </div>
  );
}
