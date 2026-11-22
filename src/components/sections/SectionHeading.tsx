import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <h2 id={id} className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-steel">{text}</p>}
    </Reveal>
  );
}
