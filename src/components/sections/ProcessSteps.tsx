/** Steps as a staircase the marble climbs with the scroll; on phones a plain numbered list (globals.css, .steps). */
export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <div data-fx="roll" className="steps" style={{ "--n": steps.length } as React.CSSProperties}>
      <b aria-hidden="true" />
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} className="step" style={{ "--i": i } as React.CSSProperties}>
            <span aria-hidden="true" className="step-n font-display">{i + 1}</span>
            <h3 className="font-display text-2xl font-extrabold leading-tight">{s.title}</h3>
            <p className="mt-2 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
