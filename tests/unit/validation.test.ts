import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeLead, validateLead, looksLikeSpam } from "../../src/lib/validation.ts";

const valid = {
  fullName: "Jane Doe",
  company: "Acme Ltd",
  email: "Jane@Acme.com",
  country: "United Kingdom",
  phone: "+44 20 7946 0958",
  service: "website",
  budget: "5000-10000",
  description: "We need a new multilingual website with a quote request flow.",
  consent: true,
  locale: "en",
};

test("valid lead passes and is normalized", () => {
  const lead = normalizeLead(valid);
  assert.equal(lead.email, "jane@acme.com");
  assert.deepEqual(validateLead(lead), {});
  assert.equal(looksLikeSpam(lead), false);
});

test("missing required fields are reported", () => {
  const errors = validateLead(normalizeLead({}));
  assert.equal(errors.fullName, "required");
  assert.equal(errors.email, "required");
  assert.equal(errors.service, "required");
  assert.equal(errors.description, "required");
  assert.equal(errors.consent, "consent");
  assert.equal(errors.company, undefined);
  assert.equal(errors.phone, undefined);
  // Country and budget are optional; an empty budget is normalised to "unsure".
  assert.equal(errors.country, undefined);
  assert.equal(errors.budget, undefined);
  assert.equal(normalizeLead({}).budget, "unsure");
});

test("invalid formats and enum values are rejected", () => {
  const errors = validateLead(
    normalizeLead({ ...valid, email: "not-an-email", phone: "abc", service: "hacking", budget: "1M", description: "short" }),
  );
  assert.equal(errors.email, "email");
  assert.equal(errors.phone, "phone");
  assert.equal(errors.service, "invalid");
  assert.equal(errors.budget, "invalid");
  assert.equal(errors.description, "tooShort");
});

test("archviz: 3D service is required, extras are enum-checked and dropped for other services", () => {
  assert.equal(validateLead(normalizeLead({ ...valid, service: "archviz" })).archService, "required");
  const ok = normalizeLead({ ...valid, service: "archviz", archService: "render", timeline: "2-weeks", fileFormat: "revit" });
  assert.deepEqual(validateLead(ok), {});
  const bad = validateLead(normalizeLead({ ...valid, service: "archviz", archService: "x", timeline: "y", fileFormat: "z" }));
  assert.deepEqual([bad.archService, bad.timeline, bad.fileFormat], ["invalid", "invalid", "invalid"]);
  const web = normalizeLead({ ...valid, archService: "render", fileFormat: "dwg" });
  assert.equal(web.archService, "");
  assert.equal(web.fileFormat, "");
});

test("control characters are stripped and locale defaults to en", () => {
  const lead = normalizeLead({ ...valid, fullName: "Jane\u0000\u0007 Doe", locale: "xx" });
  assert.equal(lead.fullName, "Jane Doe");
  assert.equal(lead.locale, "en");
});

test("link-stuffed messages are flagged as spam", () => {
  const lead = normalizeLead({
    ...valid,
    description: "buy http://a.com http://b.com http://c.com http://d.com now now now",
  });
  assert.equal(looksLikeSpam(lead), true);
});

import { normalizeAudit, validateAudit } from "../../src/lib/validation.ts";

test("SEO audit: valid request passes, bare domain gets https://", () => {
  const a = normalizeAudit({ url: "example.com", name: "Ann", email: "ann@example.com", goal: "leads", consent: true });
  assert.equal(a.url, "https://example.com");
  assert.deepEqual(validateAudit(a), {});
});

test("SEO audit: invalid URL, goal and missing consent are rejected", () => {
  const e = validateAudit(normalizeAudit({ url: "not a url", name: "A", email: "x", goal: "hack" }));
  assert.equal(e.url, "url");
  assert.equal(e.name, "required");
  assert.equal(e.email, "email");
  assert.equal(e.goal, "invalid");
  assert.equal(e.consent, "consent");
});
