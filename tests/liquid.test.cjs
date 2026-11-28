// GitAway's Liquid Motion and Stage v2, the parts omxqua takes (owner, 2026-11-28): no literal durations in omxqua.js (every
// timing is a token, so a family or skin can retune it), every token the script reads exists, .oq-liquid opts a laptop into
// full motion (tested in patterns.test.cjs), and a 48 px touch floor on a phone whatever the family. Run: node --test tests/
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const js = read("src/omxqua.js"), tokens = read("src/tokens.css"), css = read("src/components.css");
const allCss = fs.readdirSync(path.join(__dirname, "../src")).filter(f => f.endsWith(".css")).map(f => read("src/" + f)).join("\n");

test("omxqua.js has no literal animation durations or easings; they come from tokens", () => {
  const dur = js.match(/duration:\s*\d+/g) || [];
  assert.deepStrictEqual(dur, [], "literal durations: " + dur.join(", "));
  const ease = js.match(/easing:\s*"[^"]+"/g) || [];
  assert.deepStrictEqual(ease, [], "literal easings: " + ease.join(", "));
});

test("every --oq- token omxqua.js reads is defined in src/*.css", () => {
  const used = [...new Set([...js.matchAll(/"(--oq-[a-z0-9-]+)"/g)].map(m => m[1]))];
  assert.ok(used.length > 5, "expected the script to read tokens");
  for (const t of used) assert.match(allCss, new RegExp(`${t}:`), `${t} is read by omxqua.js but not defined`);
});

test("a phone gets a 48 px touch floor whatever the family (Developer's 34 px is for a mouse)", () => {
  const phone = css.split(/@container \(max-width: 640px\)/).slice(1).join("");
  assert.match(phone, /:where\(\.oq-root\) > \* \{ --oq-target: 48px; \}/);
  for (const m of tokens.matchAll(/--oq-target: (\d+)px/g)) assert.ok(+m[1] <= 48, "a family above 48 px would shrink on a phone");
});

test("the rule is one bold action per screen; no doc still says per card", () => {
  const files = ["LANGUAGE.md", "AGENTS.md", "README.md", "src/tokens.css", "skills/omxqua/SKILL.md", "review/DESIGN.md", "docs/showcase.html", "docs/kit-v1.html"];
  for (const f of files) assert.doesNotMatch(read(f), /(button|\.fill|button in a card)[^.\n]{0,20}per card|one per card/i, f + " still says per card");
});
