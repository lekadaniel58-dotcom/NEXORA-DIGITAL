/** Steps on a line. The marble rolls along it with the scroll and fills each stop as it passes (globals.css, .steps). */
export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <div data-fx="roll" className="steps" style={{ "--n": steps.length } as React.CSSProperties}>
      <div aria-hidden="true" className="steps-line"><i /><b /></div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} className="step" style={{ "--i": i } as React.CSSProperties}>
            <h3 className="font-display text-2xl font-extrabold leading-tight xl:text-[1.75rem]">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-steel">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
