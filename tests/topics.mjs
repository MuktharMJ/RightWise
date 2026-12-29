import test from "node:test";
import assert from "node:assert/strict";
import { fresh, topics, tips, letter } from "../app/topics.ts";
test("every situation has a preparation tip and a source", () => {
  assert.equal(new Set(topics.map((t) => t.key)).size, 10);
  for (const t of topics) {
    assert.equal(t.issues.length, tips[t.key].length);
    assert.equal(new URL(t.url).protocol, "https:");
    assert.equal(fresh(t).proof.length, 0);
  }
});
test("refund draft only includes selected records and supplied facts", () => {
  const c = fresh(topics[0]);
  c.facts = "I paid ₹1,499 and cancelled the order.";
  c.proof = [topics[0].proof[0]];
  const output = letter(c);
  assert.ok(output.includes(c.facts));
  assert.ok(output.includes(c.proof[0]));
  assert.ok(!output.includes(topics[0].proof[1]));
  assert.ok(!output.includes("undefined"));
});
test("missing optional fields stay out of the draft", () => {
  const draft = letter(fresh(topics[1]));
  assert.ok(!draft.includes("Available records"));
});
