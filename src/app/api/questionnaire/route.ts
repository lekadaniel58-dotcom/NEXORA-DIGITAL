import { NextResponse, type NextRequest } from "next/server";
import { MIN_FILL_TIME_MS } from "@/lib/validation";
import { normalizeQuestionnaire, questionnaireLooksLikeSpam, validateQuestionnaire } from "@/lib/questionnaire";
import { rateLimit } from "@/lib/server/rate-limit";
import { emailConfigured, sendQuestionnaireNotification } from "@/lib/server/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Project questionnaire (server mode, e.g. Vercel). On GitHub Pages the form uses the hosted provider instead. */
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && new URL(origin).host !== host) return json(403, { ok: false, error: "forbidden" });
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json(415, { ok: false, error: "unsupported_media_type" });
  const raw = await req.text();
  // 35 answers × 1500 chars, with room for JSON and multi-byte characters.
  if (raw.length > 96 * 1024) return json(413, { ok: false, error: "too_large" });
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`questionnaire:${ip}`, 3)) return json(429, { ok: false, error: "rate_limited" });
  if (typeof data.website === "string" && data.website.trim()) return json(200, { ok: true });
  if (!Number.isFinite(Number(data.startedAt)) || Date.now() - Number(data.startedAt) < MIN_FILL_TIME_MS) return json(400, { ok: false, error: "too_fast" });
  const a = normalizeQuestionnaire(data);
  const errors = validateQuestionnaire(a);
  if (Object.keys(errors).length) return json(422, { ok: false, error: "validation", fields: errors });
  if (questionnaireLooksLikeSpam(a)) return json(200, { ok: true });
  if (!emailConfigured()) return json(503, { ok: false, error: "not_configured" });
  try {
    await sendQuestionnaireNotification(a);
    return json(200, { ok: true });
  } catch (err) {
    console.error("[questionnaire] email failed:", err);
    return json(502, { ok: false, error: "delivery_failed" });
  }
}
