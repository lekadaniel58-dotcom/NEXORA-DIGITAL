import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/motion/Words";

export function SectionHeading({
  title,
  text,
  center = false,
  id,
}: {
  /** Kept for callers; no longer rendered (kicker labels retired). */
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} className="split font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
        <Words text={title} />
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-steel">{text}</p>}
    </Reveal>
  );
}
