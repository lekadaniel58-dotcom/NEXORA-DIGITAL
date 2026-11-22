import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

/** Renders a tiny inline syntax: **bold** and [label](href). Internal hrefs get the locale prefix. */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else {
      const href = m[3];
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={`/${locale}${href}`}>{m[2]}</Link>
        ) : (
          <a key={k++} href={href} target="_blank" rel="noopener noreferrer">{m[2]}</a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
