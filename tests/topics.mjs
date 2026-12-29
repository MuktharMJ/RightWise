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

import { readFileSync } from "node:fs";
import { guides } from "../app/extra.ts";
test("language catalogs cover every topic and preserve emergency numbers", () => {
  const codes =
    "as bn brx doi gu hi kn ks kok mai ml mni mr ne or pa sa sat sd ta te ur".split(
      " ",
    );
  let keys;
  for (const code of codes) {
    const dict = JSON.parse(
      readFileSync(
        new URL("../public/languages/" + code + ".json", import.meta.url),
        "utf8",
      ),
    );
    keys ??= Object.keys(dict).sort();
    assert.deepEqual(Object.keys(dict).sort(), keys, code);
    for (const [key, val] of Object.entries(dict)) {
      assert.ok(val.trim() && !/[<>]/.test(val), code + " " + key);
      for (const number of key.match(/112|15100|1930|181/g) || [])
        assert.ok(val.includes(number), code + " " + key);
    }
    for (const t of topics) {
      for (const phrase of [
        t.title,
        t.name,
        t.hint,
        t.goal,
        ...t.proof,
        ...t.issues,
        ...t.questions,
        ...guides[t.key],
        ...tips[t.key],
      ])
        assert.ok(dict[phrase], code + " " + phrase);
    }
  }
});
test("draft localization leaves the user's original account intact", () => {
  const c = fresh(topics[0]);
  c.facts = "Order 1024 • मेरे शब्द";
  c.reply = "Email on May 15";
  const draft = letter(c, (s) => "[" + s + "]");
  assert.ok(
    draft.includes("[Subject:]") &&
      draft.includes(c.facts) &&
      draft.includes(c.reply),
  );
});
