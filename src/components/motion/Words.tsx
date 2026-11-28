/**
 * Renders text as one span per word, so CSS can animate the words one after another
 * (see `.split` and `.ink` in globals.css). Server-rendered: no DOM surgery after hydration.
 */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w" style={{ "--i": i } as React.CSSProperties}>
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export const wordCount = (text: string) => text.split(" ").length;
