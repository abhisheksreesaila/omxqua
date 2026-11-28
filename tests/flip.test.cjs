// Flip compare (owner, 2026-11-18: "they look so fluid … so smooth"): the hinge's CSS keeps to transform and opacity on the flip
// tokens, the one overshooting spring stays on landing pages, reduced motion makes it instant, and Omxqua.flip flips once on view,
// never after a touch. Run against a tiny fake DOM (no dependencies). Run: node --test tests/
const test = require("node:test"), assert = require("node:assert"), vm = require("node:vm");
const read = f => require("fs").readFileSync(require("path").join(__dirname, "..", f), "utf8");
const tokens = read("src/tokens.css"), landing = read("src/landing.css");
const rule = sel => { const i = landing.indexOf(sel + " {"); assert.ok(i >= 0, sel + " missing"); return landing.slice(i, landing.indexOf("}", i)); };

test("the flip tokens: one overshooting spring, an 800 ms hinge, a 450 ms fade, a 90 ms stagger", () => {
  assert.match(tokens, /--oq-spring-flip: cubic-bezier\(\.34, 1\.4, \.64, 1\);/);
  assert.match(tokens, /--oq-flip-dur: 800ms;/); assert.match(tokens, /--oq-flip-fade: 450ms;/); assert.match(tokens, /--oq-flip-stagger: 90ms;/);
  assert.doesNotMatch(read("src/components.css"), /--oq-spring-flip/, "the overshooting spring never reaches app UI");
});

test("faces animate only transform and opacity, on the flip tokens, staggered by --i", () => {
  const faceRules = [...landing.matchAll(/[^\n}]*\.lp-face[^{]*\{[^}]*\}/g)].map(m => m[0]);
  assert.ok(faceRules.length > 4, "face rules missing");
  for (const r of faceRules) for (const t of r.matchAll(/transition(?:-property)?:\s*([^;]+);/g)) {
    if (/^none/.test(t[1])) continue;
    const props = t[1].split(",").map(p => p.trim().split(/\s+/)[0]);
    assert.deepStrictEqual(props.filter(p => p !== "transform" && p !== "opacity"), [], "face transitions: " + t[1]);
  }
  const face = rule(":where(.oq-root) .lp-face");
  assert.match(face, /transition: transform var\(--oq-flip-dur\) var\(--oq-spring-flip\), opacity var\(--oq-flip-fade\) ease;/);
  assert.match(face, /transition-delay: calc\(var\(--i, 0\) \* var\(--oq-flip-stagger\)\);/);
  assert.match(face, /backface-visibility: hidden/);
});

test("a hinge, not a fade: out tips on its bottom edge, in swings down from its top edge, in perspective", () => {
  assert.match(rule(":where(.oq-root) .lp-flip-cell"), /perspective: 1400px/);
  assert.match(rule(":where(.oq-root) .lp-face.after"), /transform: rotateX\(-90deg\) translateY\(30px\); opacity: 0; transform-origin: 50% 0;/);
  assert.match(rule(':where(.oq-root) .lp-flip[data-side="after"] .lp-face.before'), /transform: rotateX\(90deg\) translateY\(-30px\); opacity: 0; transform-origin: 50% 100%;/);
  assert.match(rule(':where(.oq-root) .lp-flip[data-side="after"] .lp-face.after'), /transform: rotateX\(0\) translateY\(0\); opacity: 1;/);
  assert.match(rule(":where(.oq-root) .lp-flip-thumb"), /transform var\(--oq-spring-dur\) var\(--oq-spring-flip\)/, "the thumb slides on the same spring");
});

test("reduced motion: the flip and thumb are instant and the spinner holds still, outranking tokens.css's 150 ms fade", () => {
  const rm = landing.slice(landing.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
  assert.match(rm, /\.oq-root \.lp-face, \.oq-root \.lp-flip-thumb[^{]*\{ transition: none !important; \}/);
  assert.match(rm, /\.oq-root \.lp-spin \{ animation: none !important; \}/);
});

test("phone: one column and a full-width switch with 48 px targets", () => {
  const phone = landing.slice(landing.indexOf("@container (max-width: 700px)"));
  assert.match(phone, /\.lp-flip-switch button \{ min-height: 48px;/);
  assert.match(phone, /\.lp-flip-grid \{ grid-template-columns: minmax\(0, 1fr\);/);
});

test("the before face's words clear 4.5:1 on its tint in every family, skin and theme", () => {
  const k = +rule(":where(.oq-root) .lp-face.before").match(/var\(--oq-ink\) (\d+)%, var\(--oq-surface-0\)/)[1] / 100;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = c => { c = c.map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  let n = 0;
  for (const m of tokens.matchAll(/^(\.oq-[a-z0-9.-]+)\s*\{([^}]*)\}/gm)) {
    const t = Object.fromEntries([...m[2].matchAll(/--oq-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)].map(x => [x[1], x[2]]));
    if (!t["surface-0"] || !t.ink || !t["ink-2"]) continue;
    const bg = hex(t["surface-0"]).map((v, i) => Math.round(v * (1 - k) + hex(t.ink)[i] * k));
    assert.ok(ratio(hex(t["ink-2"]), bg) >= 4.5, `${m[1]}: ${ratio(hex(t["ink-2"]), bg).toFixed(2)}`); n++;
  }
  assert.ok(n >= 10, "themes not found");
});

/* ---- a fake DOM just big enough for Omxqua.flip: elements, descendant selectors, clicks, an observer, timers ---- */
function dom({ side = "before", presetI } = {}) {
  const timers = [], observers = [];
  const one = (el, s) => { for (const m of s.matchAll(/\[([\w-]+)\]|\.([\w-]+)|^([a-z]+)/g)) {
    if (m[1] && el.attrs[m[1]] === undefined) return false;
    if (m[2] && !el.classList.contains(m[2])) return false;
    if (m[3] && el.tag !== m[3]) return false; } return true; };
  const match = (el, s) => { const parts = s.trim().split(/\s+/); if (!one(el, parts.pop())) return false;
    for (let e = el.parent; e && parts.length; e = e.parent) if (one(e, parts.at(-1))) parts.pop(); return !parts.length; };
  class El {
    constructor(tag, attrs = {}, cls = "") {
      this.tag = tag; this.attrs = { ...attrs }; this.kids = []; this.parent = null; this.on = {};
      const c = new Set(cls.split(" ").filter(Boolean)); this.classList = { contains: x => c.has(x) };
      const st = {}; this.style = { getPropertyValue: n => st[n] || "", setProperty: (n, v) => { st[n] = v; } };
      const self = this; this.dataset = new Proxy({}, { get: (_, k) => self.attrs["data-" + String(k)], set: (_, k, v) => { self.attrs["data-" + String(k)] = String(v); return true; } });
    }
    add(...k) { k.forEach(c => { c.parent = this; this.kids.push(c); }); return this; }
    all() { return this.kids.flatMap(k => [k, ...k.all()]); }
    querySelectorAll(s) { return this.all().filter(e => s.split(",").some(x => match(e, x))); }
    querySelector(s) { return this.querySelectorAll(s)[0] || null; }
    getAttribute(a) { return this.attrs[a] ?? null; } setAttribute(a, v) { this.attrs[a] = String(v); }
    addEventListener(t, f) { (this.on[t] = this.on[t] || []).push(f); }
    click() { (this.on.click || []).forEach(f => f({ target: this })); }
  }
  const b1 = new El("button", { "data-to": "before", "aria-pressed": "true" }), b2 = new El("button", { "data-to": "after", "aria-pressed": "false" });
  const sw = new El("div", { role: "group" }, "lp-flip-switch").add(new El("span", {}, "lp-flip-thumb"), b1, b2);
  const cell = (wide, i) => { const c = new El("div", {}, "lp-flip-cell" + (wide ? " wide" : "")).add(new El("div", {}, "lp-face before"), new El("div", {}, "lp-face after")); if (i !== undefined) c.style.setProperty("--i", i); return c; };
  const grid = new El("div", {}, "lp-flip-grid").add(cell(true, presetI), cell(true), cell(false), cell(false));
  const sec = new El("section", { "data-side": side }, "lp-flip").add(sw, grid);
  const root = new El("html", {}, "oq-root").add(sec);
  const ctx = { document: { documentElement: root, querySelectorAll: s => root.querySelectorAll(s) }, innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1, performance,
    setTimeout: (f, ms) => { timers.push({ f, ms }); return timers.length; }, clearTimeout() {}, requestAnimationFrame: () => 0,
    matchMedia: () => ({ matches: false }), MutationObserver: class { observe() {} },
    IntersectionObserver: class { constructor(cb, opts) { this.cb = cb; this.opts = opts; this.targets = []; this.off = false; observers.push(this); } observe(t) { this.targets.push(t); } disconnect() { this.off = true; } },
    getComputedStyle: () => ({ getPropertyValue: () => "" }), addEventListener() {}, removeEventListener() {} };
  ctx.window = ctx; vm.runInNewContext(read("src/omxqua.js"), ctx);
  const view = (ratio = .35, height = 400) => { const io = observers.at(-1); io.cb([{ isIntersecting: true, intersectionRatio: ratio, intersectionRect: { height }, target: io.targets[0] }], io); return io; };
  const run = () => timers.splice(0).forEach(t => t.f());
  const faces = s => sec.querySelectorAll(".lp-face").filter(f => f.classList.contains(s));
  return { sec, grid, b1, b2, timers, observers, view, run, faces, Omxqua: ctx.Omxqua };
}

test("Omxqua.flip is exported and starts on the before side, the turned-away faces hidden from screen readers", () => {
  const d = dom(); d.Omxqua.flip(d.sec);
  assert.strictEqual(d.sec.getAttribute("data-side"), "before");
  assert.strictEqual(d.b1.getAttribute("aria-pressed"), "true"); assert.strictEqual(d.b2.getAttribute("aria-pressed"), "false");
  assert.ok(d.faces("after").every(f => f.getAttribute("aria-hidden") === "true")); assert.ok(d.faces("before").every(f => f.getAttribute("aria-hidden") === "false"));
});

test("each cell gets its --i for the wave, unless the page set one", () => {
  const d = dom({ presetI: "7" }); d.Omxqua.flip(d.sec);
  assert.deepStrictEqual(d.grid.querySelectorAll(".lp-flip-cell").map(c => c.style.getPropertyValue("--i")), ["7", "1", "2", "3"]);
});

test("auto: flips to after once, 1.4 s after the grid is 35% in view, then stops watching", () => {
  const d = dom(); d.Omxqua.flip(d.sec);
  const io = d.observers.at(-1);
  assert.ok(io.opts.threshold.includes(.35)); assert.strictEqual(io.targets[0], d.grid, "it watches the grid");
  assert.strictEqual(d.timers.length, 0, "nothing before it is seen");
  d.view(.1, 120); assert.ok(!io.off && d.timers.length === 0, "a sliver of the grid is not enough");
  d.view();
  assert.ok(io.off, "disconnects after the first sighting");
  assert.strictEqual(d.timers.length, 1); assert.strictEqual(d.timers[0].ms, 1400);
  assert.strictEqual(d.sec.getAttribute("data-side"), "before", "waits for the delay");
  d.run();
  assert.strictEqual(d.sec.getAttribute("data-side"), "after");
  assert.strictEqual(d.b1.getAttribute("aria-pressed"), "false"); assert.strictEqual(d.b2.getAttribute("aria-pressed"), "true");
  assert.ok(d.faces("before").every(f => f.getAttribute("aria-hidden") === "true")); assert.ok(d.faces("after").every(f => f.getAttribute("aria-hidden") === "false"));
});

test("a grid taller than the screen (a phone) counts once it fills 35% of the screen", () => {
  const d = dom(); d.Omxqua.flip(d.sec);
  const io = d.view(.2, 280); assert.ok(io.off); d.run();
  assert.strictEqual(d.sec.getAttribute("data-side"), "after");
});

test("a custom delay is honoured", () => {
  const d = dom(); d.Omxqua.flip(d.sec, { delay: 600 }); d.view();
  assert.strictEqual(d.timers[0].ms, 600);
});

test("never flips by itself after a touch: the person's choice wins, and they can always flip back", () => {
  const d = dom(); d.Omxqua.flip(d.sec);
  d.view(); d.b2.click(); d.b1.click();
  assert.strictEqual(d.sec.getAttribute("data-side"), "before");
  d.run();
  assert.strictEqual(d.sec.getAttribute("data-side"), "before", "the auto flip is skipped after a touch");
  assert.strictEqual(d.b1.getAttribute("aria-pressed"), "true"); assert.strictEqual(d.b2.getAttribute("aria-pressed"), "false");
  d.b2.click(); assert.strictEqual(d.sec.getAttribute("data-side"), "after"); assert.strictEqual(d.b2.getAttribute("aria-pressed"), "true");
});

test("auto: false never watches; the switch still works", () => {
  const d = dom(); d.Omxqua.flip(d.sec, { auto: false });
  assert.strictEqual(d.observers.length, 0);
  d.b2.click(); assert.strictEqual(d.sec.getAttribute("data-side"), "after");
});
