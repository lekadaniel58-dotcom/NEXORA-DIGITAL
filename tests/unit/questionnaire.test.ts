import { test } from "node:test";
import assert from "node:assert/strict";
import { ANSWER_MAX, normalizeQuestionnaire, questionnaireLooksLikeSpam, validateQuestionnaire } from "../../src/lib/questionnaire.ts";

const valid = {
  name: "Mario  Rossi",
  company: "Rossi Srl",
  email: "Mario@Rossi.IT",
  phone: "+39 333 123 4567",
  answers: { activity: "Vendita e assistenza caldaie", budget: "3.000 €", unknownQuestion: "ignored" },
  choices: { pages: ["contacts", "home", "home", "nope"], mood: "elegant", features: [] },
  consent: true,
  locale: "it",
};

test("valid questionnaire passes and is normalized", () => {
  const a = normalizeQuestionnaire(valid);
  assert.equal(a.name, "Mario Rossi");
  assert.equal(a.email, "mario@rossi.it");
  assert.deepEqual(a.answers, { activity: "Vendita e assistenza caldaie", budget: "3.000 €" });
  // Canonical order, no duplicates, unknown options and non-arrays dropped, empty lists omitted.
  assert.deepEqual(a.choices, { pages: ["home", "contacts"] });
  assert.deepEqual(validateQuestionnaire(a), {});
  assert.equal(questionnaireLooksLikeSpam(a), false);
});

test("only name, email and consent are required", () => {
  const e = validateQuestionnaire(normalizeQuestionnaire({}));
  assert.deepEqual(Object.keys(e).sort(), ["consent", "email", "name"]);
});

test("invalid formats and over-long answers are rejected", () => {
  const e = validateQuestionnaire(
    normalizeQuestionnaire({ ...valid, email: "not-an-email", phone: "abc", answers: { notes: "x".repeat(ANSWER_MAX + 1) } }),
  );
  assert.equal(e.email, "email");
  assert.equal(e.phone, "phone");
  assert.equal(e.notes, "tooLong");
});

test("link-stuffed answers look like spam", () => {
  const a = normalizeQuestionnaire({ ...valid, answers: { notes: '<a href="https://spam.example">x</a>' } });
  assert.equal(questionnaireLooksLikeSpam(a), true);
});
