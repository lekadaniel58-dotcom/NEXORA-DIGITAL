import { questionnaire, type QuestionnaireDict } from "@/content/questionnaire";
import { CONTACT_FIELDS, Q_SECTIONS, type QuestionnaireInput } from "@/lib/questionnaire";

export interface QRowGroup {
  title: string;
  rows: [string, string][];
}

/**
 * Turns a questionnaire into labelled rows for the notification (email or form provider).
 * Labels are in Italian by default: the notification is read by the studio, whatever language the client used.
 * Only answered items are listed, so the email stays short.
 */
export function questionnaireRows(a: QuestionnaireInput, d: QuestionnaireDict = questionnaire.it): QRowGroup[] {
  const groups: QRowGroup[] = [
    {
      title: d.contactTitle,
      rows: [
        ...CONTACT_FIELDS.map((k): [string, string] => [d.contact[k], a[k] || "—"]),
        [d === questionnaire.it ? "Lingua del modulo" : "Form language", a.locale.toUpperCase()],
      ],
    },
  ];
  for (const s of Q_SECTIONS) {
    const rows: [string, string][] = [];
    for (const item of s.items) {
      if (item.kind === "q") {
        const v = a.answers[item.id];
        if (v) rows.push([d.questions[item.id].label, v]);
      } else {
        const picked = a.choices[item.id];
        const options = d.choices[item.id].options as Record<string, string>;
        if (picked?.length) rows.push([d.choices[item.id].label, picked.map((o) => options[o] ?? o).join(", ")]);
      }
    }
    if (rows.length) groups.push({ title: d.sections[s.id].title, rows });
  }
  return groups;
}

/** Flat, ordered key/value map for hosted form providers (Web3Forms / Formspree). */
export function questionnaireFields(a: QuestionnaireInput): Record<string, string> {
  const out: Record<string, string> = { Tipo: "Questionario nuovo sito web" };
  for (const g of questionnaireRows(a)) {
    const prefix = g.title.match(/^\d+/)?.[0];
    g.rows.forEach(([k, v], i) => {
      out[prefix ? `${prefix}.${i + 1} ${k}` : k] = v;
    });
  }
  out["Consenso privacy"] = "Sì";
  return out;
}

export function questionnaireSubject(a: QuestionnaireInput): string {
  return `Questionario sito web: ${a.name}${a.company ? ` (${a.company})` : ""}`;
}
