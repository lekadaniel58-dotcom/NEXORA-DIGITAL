import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { onStage, pageStage } from "@/config/stages";
import type { HomeProposalDict } from "@/content/home-proposal";

export type StackItem = { path: string; href: string; name: string; text: string; note?: string };

/** One full screen per service, each in its own colour; the next one slides over the one before (globals.css, .stack). */
export function ServiceStack({ items, more, copy }: { items: StackItem[]; more: string; copy: HomeProposalDict["stack"] }) {
  const visuals = [
    <div key="web" className="sv-web">
      {["aurora", "orbit", "vela"].map((n) => <Picture key={n} src={`/images/portfolio/${n}-desktop`} alt="" sizes="(min-width: 1024px) 50vw, 90vw" />)}
    </div>,
    <ol key="automation" className="sv-auto">{copy.steps.map((s) => <li key={s}><Check className="h-[0.9em] w-[0.9em] shrink-0" />{s}</li>)}</ol>,
    <div key="ai" className="sv-chat"><p>{copy.question}</p><p>{copy.answer}</p><small>{copy.source}</small></div>,
    <div key="architecture" className="sv-arch"><Picture src="/images/archviz/exterior-villa" alt="" sizes="(min-width: 1024px) 60vw, 100vw" /></div>,
    <div key="growth" className="sv-growth"><Picture src="/images/portfolio/pulse-desktop" alt="" sizes="(min-width: 1024px) 55vw, 100vw" /></div>,
  ];
  return (
    <div className="stack">
      {items.map((s, i) => (
        <section key={s.path} data-fx="tour" className="stack-panel stage" style={onStage(pageStage[s.path].stage)} aria-labelledby={`service-${i}`}>
          <h3 id={`service-${i}`} className="font-display">{s.name}</h3>
          <div className="stack-text">
            {s.note && <p className="mb-2 font-semibold">{s.note}</p>}
            <p className="leading-relaxed lg:text-xl lg:leading-relaxed">{s.text}</p>
            <Link href={s.href} className="btn btn-primary mt-6">{more}<span className="sr-only">: {s.name}</span> <ArrowRight className="arrow" /></Link>
          </div>
          <div className="stack-visual" aria-hidden="true">{visuals[i]}</div>
        </section>
      ))}
    </div>
  );
}
