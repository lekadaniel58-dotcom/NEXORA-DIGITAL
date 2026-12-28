import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative mt-10 grid sm:mt-14 sm:gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div aria-hidden="true" data-fx="draw" className="fx-draw absolute left-0 right-0 top-[27px] hidden h-[2px] bg-electric lg:block" />
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.08} className="step relative max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-4 max-sm:pb-7">
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl border max-sm:row-span-2 sm:h-14 sm:w-14 border-white/10 bg-ink-2 font-display text-lg font-semibold text-gradient-static">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="text-lg max-sm:pt-2 sm:mt-5 font-semibold">{s.title}</h3>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-steel">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
