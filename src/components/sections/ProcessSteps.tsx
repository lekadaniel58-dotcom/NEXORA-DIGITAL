import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-transparent via-[#386bff]/50 to-transparent lg:block" />
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink-2 font-display text-lg font-semibold text-gradient-static shadow-[0_0_30px_-8px_rgba(56,107,255,0.6)]">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
