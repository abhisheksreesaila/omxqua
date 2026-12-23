// Editorial paper (src/paper.css) is the default for pages people read: its words stay readable on both papers and in the dark,
// it ships the fonts it names, nothing moves on scroll, and the guides agents load say it's the default. Run: node --test tests/
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const at = f => path.join(__dirname, "..", f), read = f => fs.readFileSync(at(f), "utf8");
const paper = read("src/paper.css"), dark = read("src/paper-dark.css");
const vars = css => Object.fromEntries([...css.match(/:root\{([^}]*)\}/)[1].matchAll(/--([\w-]+):(#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((s, c, i) => s + c * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

for (const [name, css] of [["light", paper], ["dark", dark]]) test(`${name}: words are 4.5:1 on both papers, and so are the button and the code block`, () => {
  const v = vars(css);
  for (const on of ["bg", "surface"]) for (const ink of ["fg", "muted", "accent"]) assert.ok(ratio(v[ink], v[on]) >= 4.5, `${ink} on ${on}: ${ratio(v[ink], v[on]).toFixed(2)}`);
  for (const [a, b] of [["bg", "fg"], ["bg", "accent"], ["on-night", "night"]]) assert.ok(ratio(v[a], v[b]) >= 4.5, `${a} on ${b}`);
});
test("every product accent is 4.5:1 on both papers", () => {
  const v = vars(paper), px = [...paper.matchAll(/\.px-(\w+)\{--accent:(#[0-9a-f]{6})\}/g)];
  assert.ok(px.length >= 4);
  for (const [, n, c] of px) for (const on of ["bg", "surface"]) assert.ok(ratio(c, v[on]) >= 4.5, `${n} on ${on}: ${ratio(c, v[on]).toFixed(2)}`);
});
test("it ships the fonts it names", () => {
  const urls = [...paper.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]);
  assert.ok(urls.length >= 4);
  for (const u of urls) assert.ok(fs.existsSync(path.join(at("src"), u)), u);
});
test("nothing moves on scroll, and reduced motion is respected", () => {
  assert.doesNotMatch(paper, /@keyframes|animation-timeline|scroll-timeline/);
  assert.match(paper, /prefers-reduced-motion:reduce/);
});
test("the guides name it as the default for pages people read", () => {
  assert.match(read("LANGUAGE.md"), /## Editorial paper \(the default for pages people read\)/);
  for (const f of ["AGENTS.md", "skills/omxqua/SKILL.md"]) assert.match(read(f), /src\/paper\.css/, f);
  for (const f of ["LANGUAGE.md", "AGENTS.md", "review/DESIGN.md"]) assert.doesNotMatch(read(f), /## (\d+\. )?Landing layer/, f);
});
test("paper-skin.css: words, accents and status colours are 4.5:1 on both papers, light and night, and its fonts exist", () => {
  const css = read("src/paper-skin.css");
  for (const u of [...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1])) assert.ok(fs.existsSync(path.join(at("src"), u)), u);
  for (const [theme, acc] of [["light", "paper-accent"], ["night", "paper-accent-dark"]]) {
    const v = Object.fromEntries([...css.match(new RegExp(`oq-paper\\.oq-${theme} \\{([^}]*)\\}`))[1].matchAll(/--oq-([\w-]+): (#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
    const accents = [...css.matchAll(new RegExp(`--${acc}: (#[0-9a-f]{6})`, "g"))].map(m => m[1]);
    assert.ok(accents.length >= 3);
    const words = [v.ink, v["ink-2"], ...accents, ...(theme === "light" ? [v.ok, v.warn, v.bad, v.info] : [])];
    for (const on of ["surface-0", "surface-1"]) for (const c of words) assert.ok(ratio(c, v[on]) >= 4.5, `${theme} ${c} on ${on}: ${ratio(c, v[on]).toFixed(2)}`);
  }
});
