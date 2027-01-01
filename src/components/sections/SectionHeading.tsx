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
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-5xl"}>
      <h2 id={id} className="split big">
        <Words text={title} />
      </h2>
      {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel lg:text-xl lg:leading-relaxed">{text}</p>}
    </Reveal>
  );
}
