import { NextResponse, type NextRequest } from "next/server";
import { normalizeAudit, validateAudit, MIN_FILL_TIME_MS } from "@/lib/validation";
import { rateLimit } from "@/lib/server/rate-limit";
import { emailConfigured, sendAuditNotification } from "@/lib/server/email";
import { tools } from "@/content/tools";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** SEO audit request (server mode, e.g. Vercel). On GitHub Pages the form uses the hosted provider instead. */
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && new URL(origin).host !== host) return json(403, { ok: false, error: "forbidden" });
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json(415, { ok: false, error: "unsupported_media_type" });
  const raw = await req.text();
  if (raw.length > 8 * 1024) return json(413, { ok: false, error: "too_large" });
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`audit:${ip}`, 3)) return json(429, { ok: false, error: "rate_limited" });
  if (typeof data.website === "string" && data.website.trim()) return json(200, { ok: true });
  if (!Number.isFinite(Number(data.startedAt)) || Date.now() - Number(data.startedAt) < MIN_FILL_TIME_MS) return json(400, { ok: false, error: "too_fast" });
  const a = normalizeAudit(data);
  const errors = validateAudit(a);
  if (Object.keys(errors).length) return json(422, { ok: false, error: "validation", fields: errors });
  if (!emailConfigured()) return json(503, { ok: false, error: "not_configured" });
  try {
    await sendAuditNotification(a, tools.en.audit.form.goals[a.goal]);
    return json(200, { ok: true });
  } catch (err) {
    console.error("[seo-audit] email failed:", err);
    return json(502, { ok: false, error: "delivery_failed" });
  }
}
