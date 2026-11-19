// The Impeccable trial (2026-11-18, docs/design/impeccable-trial.md): Geist stays the sans (the owner's pick after seeing
// Figtree and Instrument Sans on the real page), the layer list
// tints instead of carrying a coloured stripe, no spring overshoots except the fast tap spring, and the showcase's own
// page styles stay out of the mock apps. Run: node --test tests/
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const tokens = read("src/tokens.css"), fonts = read("src/fonts.css"), landing = read("src/landing.css"), showcase = read("docs/showcase.html");

test("the sans is Geist, self-hosted, with its licence; mono is Geist Mono; no trial fonts left behind", () => {
  assert.match(tokens, /--oq-font: "Geist", system-ui, sans-serif;/);
  assert.match(tokens, /--oq-font-mono: "Geist Mono"/);
  const face = fonts.match(/@font-face \{ font-family: "Geist"; src: url\(\.\.\/fonts\/([a-z-]+\.woff2)\)/);
  assert.ok(face, "Geist @font-face missing");
  assert.ok(fs.statSync(path.join(__dirname, "../fonts", face[1])).size > 10000, "Geist font file missing or empty");
  assert.match(read("fonts/LICENSE-geist.txt"), /SIL OPEN FONT LICENSE/i);
  assert.doesNotMatch(fonts + tokens, /Figtree/);
});

test("the site chrome and the showcase use Geist, like the apps", () => {
  assert.match(read("docs/site.css"), /--sans: "Geist"/);
  assert.doesNotMatch(showcase, /Figtree/);
});

const curve = name => { const m = tokens.match(new RegExp(`--${name}: linear\\(([^)]*)\\)`)); assert.ok(m, name + " missing"); return m[1].split(",").map(Number); };
test("the standard and slow springs settle without overshooting", () => {
  for (const name of ["oq-spring", "oq-spring-slow", "oq-island-spring"]) {
    const v = curve(name);
    assert.ok(Math.max(...v) <= 1, `${name} overshoots to ${Math.max(...v)}`);
    assert.strictEqual(v.at(-1), 1, `${name} must end at 1`);
    for (let i = 1; i < v.length; i++) assert.ok(v[i] >= v[i - 1], `${name} goes backwards at step ${i}`);
  }
});

test("the layer list has no coloured stripe; the current layer is a flat tint", () => {
  assert.doesNotMatch(landing, /\.lp-layer::before/);
  const top = landing.match(/:where\(\.oq-root\) \.lp-layer\.top \{([^}]*)\}/);
  assert.ok(top, ".lp-layer.top missing");
  assert.doesNotMatch(top[1], /gradient/);
  assert.match(top[1], /background: color-mix\(in srgb, var\(--lp-c\) \d+%, var\(--oq-surface-1\)\)/);
});

test("the layer's small label is pulled toward ink, never the raw layer colour", () => {
  const label = landing.match(/:where\(\.oq-root\) \.lp-layer \.nm span \{([^}]*)\}/);
  assert.ok(label, ".lp-layer .nm span missing");
  assert.match(label[1], /color: color-mix\(in srgb, var\(--lp-c\) \d+%, var\(--oq-ink\)\)/);
});

test("the showcase's page paragraph style doesn't reach into the mock apps", () => {
  assert.doesNotMatch(showcase, /\.sc-row p \{/);
  assert.match(showcase, /\.sc-row > p \{/);
});

test("avatars take their colour from --c as a tint, with initials pulled toward ink", () => {
  const css = read("src/components.css");
  const r = css.match(/:where\(\.oq-root\) \.avatar \{([^}]*)\}/);
  assert.ok(r, ".avatar missing");
  assert.doesNotMatch(r[1], /color: #fff/);
  assert.match(r[1], /background: color-mix\(in srgb, var\(--c, var\(--oq-data-1\)\) 18%, var\(--oq-surface-1\)\)/);
  assert.match(r[1], /color: color-mix\(in srgb, var\(--c, var\(--oq-data-1\)\) var\(--oq-avatar-mix\), var\(--oq-ink\)\)/);
  assert.doesNotMatch(showcase, /class="avatar" style="background:/);
});
