import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div aria-hidden="true" data-fx="draw" className="fx-draw absolute left-0 right-0 top-[27px] hidden h-[2px] bg-gradient-to-r from-electric via-[#6a5cff] to-violet lg:block" />
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink-2 font-display text-lg font-semibold text-gradient-static">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
