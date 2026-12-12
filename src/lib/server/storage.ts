import "server-only";
import type { LeadInput } from "@/lib/validation";

/**
 * Optional lead storage in Supabase (PostgreSQL) via its REST API.
 * Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (server-only!) and
 * create the table with docs/supabase-leads.sql.
 */
export function storageConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function storeLead(lead: LeadInput, meta: { ip: string; userAgent: string }): Promise<string | undefined> {
  const url = `${process.env.SUPABASE_URL!.replace(/\/$/, "")}/rest/v1/${process.env.SUPABASE_LEADS_TABLE || "leads"}`;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      full_name: lead.fullName,
      company: lead.company || null,
      email: lead.email,
      country: lead.country,
      phone: lead.phone || null,
      service: lead.service,
      budget: lead.budget,
      description: lead.description,
      // Only sent for 3D requests, so other leads keep working on a table without these columns.
      ...(lead.service === "archviz" && { arch_service: lead.archService, timeline: lead.timeline || null, file_format: lead.fileFormat || null }),
      locale: lead.locale,
      consent: lead.consent,
      ip_hash: await hashIp(meta.ip),
      user_agent: meta.userAgent.slice(0, 300),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Storage responded ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  const rows = (await res.json().catch(() => [])) as { id?: string }[];
  return rows[0]?.id;
}

/** Stores only a salted hash of the IP (data minimisation, GDPR). */
async function hashIp(ip: string): Promise<string> {
  const salt = process.env.IP_HASH_SALT || "danton";
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
