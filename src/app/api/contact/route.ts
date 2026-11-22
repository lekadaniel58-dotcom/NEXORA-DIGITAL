import { NextResponse, type NextRequest } from "next/server";
import { normalizeLead, validateLead, looksLikeSpam, MIN_FILL_TIME_MS } from "@/lib/validation";
import { rateLimit } from "@/lib/server/rate-limit";
import { emailConfigured, sendLeadNotification, sendLeadConfirmation } from "@/lib/server/email";
import { storageConfigured, storeLead } from "@/lib/server/storage";
import { turnstileConfigured, verifyTurnstile } from "@/lib/server/turnstile";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 16 * 1024;

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; other protections still apply
  try {
    const o = new URL(origin);
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return o.host === host || o.origin === new URL(site.url).origin;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json(403, { ok: false, error: "forbidden" });

  const ct = req.headers.get("content-type") || "";
  if (!ct.includes("application/json")) return json(415, { ok: false, error: "unsupported_media_type" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: "too_large" });

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("bad");
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  const ip = clientIp(req);
  if (!rateLimit(`contact:${ip}`)) return json(429, { ok: false, error: "rate_limited" });

  // Honeypot: real users never fill the hidden "website" field. Pretend success to bots.
  if (typeof data.website === "string" && data.website.trim() !== "") return json(200, { ok: true, confirmation: false });

  // Timing trap: forms submitted faster than a human can type are rejected.
  const startedAt = Number(data.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return json(400, { ok: false, error: "too_fast" });
  }

  const lead = normalizeLead(data);
  const errors = validateLead(lead);
  if (Object.keys(errors).length) return json(422, { ok: false, error: "validation", fields: errors });
  if (looksLikeSpam(lead)) return json(200, { ok: true, confirmation: false });

  if (turnstileConfigured()) {
    const ok = await verifyTurnstile(String(data.turnstileToken || ""), ip).catch(() => false);
    if (!ok) return json(400, { ok: false, error: "captcha" });
  }

  const canEmail = emailConfigured();
  const canStore = storageConfigured();
  if (!canEmail && !canStore) {
    console.error("[contact] No delivery channel configured (set RESEND_API_KEY/CONTACT_* or SUPABASE_*).");
    return json(503, { ok: false, error: "not_configured" });
  }

  const userAgent = req.headers.get("user-agent") || "";
  let leadId: string | undefined;
  let stored = false;
  let notified = false;

  if (canStore) {
    try {
      leadId = await storeLead(lead, { ip, userAgent });
      stored = true;
    } catch (err) {
      console.error("[contact] storage failed:", err);
    }
  }

  if (canEmail) {
    try {
      await sendLeadNotification(lead, { id: leadId, ip, userAgent });
      notified = true;
    } catch (err) {
      console.error("[contact] notification email failed:", err);
    }
  }

  if (!stored && !notified) return json(502, { ok: false, error: "delivery_failed" });

  let confirmation = false;
  if (canEmail && notified) {
    try {
      await sendLeadConfirmation(lead);
      confirmation = true;
    } catch (err) {
      console.error("[contact] confirmation email failed:", err);
    }
  }

  return json(200, { ok: true, confirmation });
}

export function GET() {
  return json(405, { ok: false, error: "method_not_allowed" });
}
