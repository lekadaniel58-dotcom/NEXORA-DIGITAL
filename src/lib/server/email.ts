import "server-only";
import type { LeadInput } from "@/lib/validation";
import { ui } from "@/content/ui";
import { site, whatsappLink } from "@/lib/site";
import { brand } from "@/config/brand";
import type { QuestionnaireInput } from "@/lib/questionnaire";
import { questionnaireRows, questionnaireSubject } from "@/lib/questionnaire-format";

/**
 * Transactional email through the Resend HTTP API (https://resend.com).
 * No SDK needed. Configure: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 */
const RESEND_ENDPOINT = process.env.EMAIL_API_URL || "https://api.resend.com/emails";

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

async function send(payload: Record<string, unknown>): Promise<void> {
  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Email provider responded ${res.status}: ${body.slice(0, 300)}`);
  }
}

function labelFor(lead: LeadInput) {
  const f = ui.en.form;
  return { service: f.services[lead.service], budget: f.budgets[lead.budget] };
}

export async function sendLeadNotification(lead: LeadInput, meta: { id?: string; ip: string; userAgent: string }) {
  const { service, budget } = labelFor(lead);
  const rows: [string, string][] = [
    ["Full name", lead.fullName],
    ["Company", lead.company || "—"],
    ["Email", lead.email],
    ["Country", lead.country || "—"],
    ["Phone", lead.phone || "—"],
    ["Service", service],
    ["Budget", budget],
    ...(lead.archService
      ? ([
          ["3D service", ui.en.form.archServices[lead.archService]],
          ["Timeline", lead.timeline ? ui.en.form.timelines[lead.timeline] : "—"],
          ["Source files", lead.fileFormat ? ui.en.form.fileFormats[lead.fileFormat] : "—"],
        ] as [string, string][])
      : []),
    ["Language", lead.locale.toUpperCase()],
  ];
  const html = `
  <div style="font-family:Arial,sans-serif;color:#0b0d14;max-width:640px">
    <h2 style="margin:0 0 12px">New project request — ${esc(site.name)}</h2>
    <table cellpadding="8" style="border-collapse:collapse;width:100%">
      ${rows.map(([k, v]) => `<tr><td style="background:#f2f4fa;width:160px"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join("")}
    </table>
    <h3 style="margin:20px 0 8px">Project description</h3>
    <p style="white-space:pre-wrap;line-height:1.5">${esc(lead.description)}</p>
    <hr style="border:none;border-top:1px solid #eee;margin:20px 0">
    <p style="font-size:12px;color:#666">Lead ID: ${esc(meta.id || "n/a")} · IP: ${esc(meta.ip)} · UA: ${esc(meta.userAgent.slice(0, 160))}</p>
  </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nProject description:\n${lead.description}`;
  await send({
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
    reply_to: lead.email,
    subject: `New request: ${service} — ${lead.fullName}${lead.company ? ` (${lead.company})` : ""}`,
    html,
    text,
  });
}

export async function sendLeadConfirmation(lead: LeadInput) {
  const it = lead.locale === "it";
  const { service } = labelFor(lead);
  const serviceLabel = ui[lead.locale].form.services[lead.service] || service;
  const subject = it ? `Abbiamo ricevuto la tua richiesta — ${site.name}` : `We received your request — ${site.name}`;
  const greeting = it ? `Ciao ${lead.fullName},` : `Hi ${lead.fullName},`;
  const body = it
    ? `grazie per aver contattato ${esc(site.name)}. Abbiamo ricevuto la tua richiesta relativa a <b>${esc(serviceLabel)}</b> e la stiamo esaminando. Ti risponderemo il prima possibile.`
    : `thank you for contacting ${esc(site.name)}. We have received your request about <b>${esc(serviceLabel)}</b> and we are reviewing it. We will get back to you as soon as possible.`;
  const wa = it ? "Per una risposta più rapida puoi scriverci anche su WhatsApp:" : "For a faster reply you can also message us on WhatsApp:";
  const html = `
  <div style="font-family:Arial,sans-serif;color:#0b0d14;max-width:600px;line-height:1.6">
    <p>${esc(greeting)}</p>
    <p>${body}</p>
    <p>${wa} <a href="${whatsappLink(lead.locale)}">${esc(site.whatsappDisplay)}</a></p>
    <p style="margin-top:24px">— ${esc(site.name)}<br><span style="color:#666;font-size:13px">${esc(brand.payoff)}</span></p>
  </div>`;
  await send({
    from: process.env.CONTACT_FROM_EMAIL,
    to: [lead.email],
    subject,
    html,
    text: `${greeting}\n\n${body.replace(/<[^>]+>/g, "")}\n\n${wa} ${whatsappLink(lead.locale)}\n\n— ${site.name}`,
  });
}

export async function sendAuditNotification(a: import("@/lib/validation").AuditInput, goalLabel: string) {
  const rows: [string, string][] = [
    ["Website", a.url],
    ["Name", a.name],
    ["Email", a.email],
    ["Main goal", goalLabel],
    ["Language", a.locale.toUpperCase()],
  ];
  await send({
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL!.split(",").map((x) => x.trim()),
    reply_to: a.email,
    subject: `SEO audit request: ${a.url} — ${a.name}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:640px"><h2>New SEO audit request — ${esc(site.name)}</h2><table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
      .map(([k, v]) => `<tr><td style="background:#f2f4fa;width:140px"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
      .join("")}</table><h3>Notes</h3><p style="white-space:pre-wrap">${esc(a.notes || "—")}</p></div>`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nNotes:\n${a.notes || "—"}`,
  });
}

export async function sendQuestionnaireNotification(a: QuestionnaireInput) {
  const groups = questionnaireRows(a);
  const html = `<div style="font-family:Arial,sans-serif;color:#0b0d14;max-width:680px">
    <h2 style="margin:0 0 12px">Nuovo questionario sito web — ${esc(site.name)}</h2>
    ${groups
      .map(
        (g) => `<h3 style="margin:22px 0 8px">${esc(g.title)}</h3><table cellpadding="8" style="border-collapse:collapse;width:100%">${g.rows
          .map(([k, v]) => `<tr><td style="background:#f2f4fa;width:240px;vertical-align:top"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
          .join("")}</table>`,
      )
      .join("")}
  </div>`;
  const text = groups.map((g) => `${g.title}\n` + g.rows.map(([k, v]) => `- ${k}: ${v}`).join("\n")).join("\n\n");
  await send({
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL!.split(",").map((x) => x.trim()),
    reply_to: a.email,
    subject: questionnaireSubject(a),
    html,
    text,
  });
}
