import { protections } from "../app/laws.ts";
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

import {
  availableRoles,
  plans,
  protocol,
  references,
} from "../app/protocols.ts";
test("each situation, stage and role has distinct instructions and localised content", () => {
  const seen = new Set();
  const catalogs =
    "as bn brx doi gu hi kn ks kok mai ml mni mr ne or pa sa sat sd ta te ur"
      .split(" ")
      .map((code) =>
        JSON.parse(
          readFileSync(
            new URL("../public/languages/" + code + ".json", import.meta.url),
            "utf8",
          ),
        ),
      );
  for (const t of topics)
    t.issues.forEach((issue, i) => {
      assert.equal(plans[issue].length, 8, issue);
      assert.equal(new URL(references(t, i)[0][1]).protocol, "https:");
      for (const phase of [0, 1, 2])
        for (const role of availableRoles(t.key, i)) {
          const { steps, proof, caution } = protocol(t, i, phase, role);
          const laws = protections(issue, phase, role);
          assert.ok(
            new Set(steps).size >= 5 && new Set(caution).size >= 4,
            issue,
          );
          assert.ok(laws.length >= 3);
          assert.notEqual(
            laws[0].id,
            protections(issue, (phase + 1) % 3, role)[0].id,
          );
          if (role > 1) assert.notDeepEqual(laws, protections(issue, phase, 1));
          for (const law of laws) {
            assert.equal(new URL(law.url).protocol, "https:");
            assert.ok(
              catalogs.every((d) => d[law.summary]),
              law.summary,
            );
          }
          const key = JSON.stringify(steps);
          assert.ok(!seen.has(key), issue + " duplicate " + key);
          seen.add(key);
          for (const item of [...steps, ...proof, ...caution]) {
            assert.ok(item, issue + " " + phase + " " + role);
            assert.ok(
              catalogs.every((d) => d[item]),
              item,
            );
          }
        }
    });
  assert.equal(seen.size, 342);
});

import { sentences, patterns, excerpts } from "../app/review.ts";
test("review separates bullets and preserves money and dates", () => {
  const lines = sentences(
    "Deadline: 16 January 2027 • Submit a copy. Fee: Rs. 1,499.50. Version 3.5 may change. Submit a copy.",
  );
  const [dates, money, actions] = patterns((x) => x);
  assert.deepEqual(excerpts(lines, dates), ["Deadline: 16 January 2027"]);
  assert.deepEqual(excerpts(lines, money), ["Fee: Rs. 1,499.50"]);
  assert.deepEqual(excerpts(lines, actions), ["Submit a copy"]);
  assert.ok(
    excerpts(["text ".repeat(85) + "deadline " + "word ".repeat(90)], dates)[0]
      .length <= 212,
  );
});
test("review uses selected language and native digits", () => {
  const [dates, money, actions] = patterns((x) =>
    x === "Submit" ? "സമർപ്പിക്കുക" : x,
  );
  assert.ok(dates.test("१२/०५/२०२७"));
  assert.ok(money.test("₹५००"));
  assert.ok(actions.test("രേഖ സമർപ്പിക്കുക"));
});

import { preservesNumbers } from "../app/review.ts";
test("translated excerpts cannot silently replace amounts", () => {
  assert.equal(preservesNumbers("Pay ₹1,499", "₹1,499 का भुगतान करें"), true);
  assert.equal(preservesNumbers("Pay ₹1,499", "₹149 का भुगतान करें"), false);
});

test("all language catalogs include settings, draft uploads and review controls", () => {
  for (const code of "as bn brx doi gu hi kn ks kok mai ml mni mr ne or pa sa sat sd ta te ur".split(
    " ",
  )) {
    const data = JSON.parse(
      readFileSync(
        new URL("../public/languages/" + code + ".json", import.meta.url),
        "utf8",
      ),
    );
    for (const key of [
      "Account",
      "Settings",
      "My profile",
      "Profile menu",
      "Change password",
      "Change photo",
      "My cases",
      "Notifications",
      "Schedules",
      "Security",
      "Appearance and language",
      "Saved guides",
      "Email",
      "Document reader",
      "Draft a response",
      "Log out",
      "Translate highlights",
      "Attachments",
      "Attach files or photos",
      "Use in draft",
      "Remove attachment",
      "Dark mode",
      "Pocket guides",
      "Review highlights",
      "Original wording",
    ])
      assert.ok(data[key], code + " " + key);
  }
});

import { isPublic, loginRoute, destination } from "../app/access.ts";
import { documentParts } from "../app/review.ts";
test("workspace paths require login and resume only internal destinations", () => {
  for (const path of [
    "/ask",
    "/dashboard",
    "/explore/car/1",
    "/tools",
    "/vault",
    "/settings",
    "/documents",
    "/cases",
    "/help/shop/0",
  ]) {
    assert.equal(isPublic(path), false);
    assert.equal(
      destination(new URL(loginRoute(path), "https://example.org").search),
      path,
    );
  }
  assert.equal(isPublic("/emergency"), true);
  assert.equal(destination("?next=//example.org"), "/dashboard");
});
test("translation batches preserve the source and line breaks", () => {
  const text =
    "Hello.  Submit proof by 16 January.\r\n• Pay ₹1,499.00 for this item. " +
    "long text ".repeat(124);
  const parts = documentParts(text);
  assert.equal(parts.join(""), text);
  assert.ok(parts.every((s) => s.length <= 240));
});
