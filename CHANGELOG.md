# Changelog

All notable changes to omxqua. Versions follow [semver](https://semver.org); each release is a git tag.

## v0.2.0 · 2026-12-23
- **Editorial paper is the default for pages people read** (owner, 2026-12-23): `src/paper.css`, and `src/paper-dark.css` for a dark page. Warm paper, light Newsreader headlines, Geist body at 18 to 20 px, one accent, essay layout, no motion on scroll. App screens don't change.
- **New: `src/paper-skin.css`**, paper for a page already built on the tokens and components (docs with tables, charts and demos): `oq-paper oq-light` on the root. Warm paper dark when the page offers `oq-night`.
- **The loud landing layer is retired:** `docs/landing.html` stays for reference. The opt-in parts in `src/landing.css` still work, so flip compare and existing pages are unaffected.
- **Changed:** `oq-read` now sets its body in Geist at 18 px (it was Inter at 16 px), to match paper. Inter still ships in `fonts/`.
- The cover, the details and the research pages are on paper.
- Tests: `tests/paper.test.cjs` (contrast on both papers and in the dark, the fonts it names, no motion on scroll, and that the guides name it as the default).

## v0.1.9 · 2026-11-28
- **Flip compare** (opt in, owner 2026-11-18, from GitAway's "Why another travel site?": "they look so fluid … so smooth … I want this in my design language"): a landing page's before and after as a staggered spring hinge. `src/landing.css` (`.lp-flip`, `.lp-flip-switch` + `.lp-flip-thumb`, `.lp-flip-grid`, `.lp-flip-cell(.wide)`, `.lp-face.before` / `.lp-face.after`, `.lp-ic`, `.lp-spin`): each cell's two faces share one grid area; the outgoing face tips away on its bottom edge, the incoming swings down from its top edge, in 1400 px perspective, 90 ms apart per cell; opacity 450 ms, transform 800 ms, nothing else animates. Phone: one column, a full-width switch with 48 px targets. Reduced motion: instant, the spinner still. Rules in LANGUAGE.md (Pattern: Flip compare), markup in AGENTS §6, live in `docs/flip.html` (Night and Light).
- **Tokens:** `--oq-spring-flip` (`cubic-bezier(.34, 1.4, .64, 1)`), `--oq-flip-dur` 800 ms, `--oq-flip-fade` 450 ms, `--oq-flip-stagger` 90 ms. The flip spring is the one overshooting spring besides the tap spring: about 10%, landing pages only, never in app UI (LANGUAGE.md, Motion). These are GitAway's own flip settings, kept as they are (owner, 2026-11-28).
- `omxqua.js`: `Omxqua.flip(section, { auto = true, delay = 1400 })` wires the switch (`data-side`, `aria-pressed`, turned-away faces `aria-hidden`), sets each cell's `--i`, and flips to after once, 1.4 s after the grid is 35% in view (or fills 35% of the screen, for a grid taller than a phone's screen), never after the person has touched the switch.
- Tests: `tests/flip.test.cjs` (faces animate only transform and opacity on the flip tokens, the hinge, the reduced-motion rule, phone targets, the before face's words 4.5:1 in every family and skin, and the switch and auto flip in a fake DOM).
- **Geist stays the sans** (owner, 2026-11-18): the Impeccable trial (`docs/design/impeccable-trial.md`) flags Geist as overused; Figtree and Instrument Sans were tried on the real product page and Geist kept as the crispest and most geometric.
- **No overshoot outside taps:** `--oq-spring-slow` is now critically damped (it overshot by 16%). Only `--oq-spring-fast` overshoots, by 2%.
- **The layer list loses its coloured stripe:** `.lp-layer.top` is a flat 10% tint of its colour with a tinted outline, and the small label is the layer colour pulled toward ink (it was 4.3:1 on the dark tint).
- **Avatars are tonal:** set the colour with `--c` (`style="--c:var(--oq-data-1)"`). An 18% tint with initials pulled toward ink by `--oq-avatar-mix` (55%; 45% in Playground Light). White initials on light data colours fell to 1.4:1.
- Showcase: its page paragraph style (`.sc-row > p`) no longer reaches into the mock apps (a dialog and glass prose read 2.3 to 2.8:1).
- **From GitAway's Liquid Motion and Stage v2** (owner, 2026-11-28; Geist and omxqua's accents stay):
  - Every timing in `omxqua.js` is a token: new `--oq-ease`, `--oq-press-down` 110 ms + `--oq-press-ease`, `--oq-settle` 280 ms, `--oq-squish` 420 ms + `--oq-squish-ease` (both keep their old `ease-out`), `--oq-write` 900 ms, `--oq-write-icon` 700 ms; settle, gentle, toast, press and logo read them instead of literal numbers.
  - `oq-liquid` on the root opts a laptop into the phone's full motion: `Omxqua.grow` (the avatar menu) grows out of its trigger instead of fading.
  - A 48 px touch floor on a phone for every family (Developer's 34 px and Travel's and Money's 40 px were for a mouse; the family and `oq-compact` classes go on the root, as AGENTS.md says).
  - Rules: one bold action per screen (was per card); never truncate words that carry meaning.
  - Tests: `tests/liquid.test.cjs` (no literal durations or easings, every token the script reads exists, the phone floor); `tests/patterns.test.cjs` checks `oq-liquid` and that `settle()` follows a retuned `--oq-settle`; no doc still says "one per card".
- Tests: `tests/taste.test.cjs` (Geist stays, springs, stripe, the showcase leak, the avatar API); `tests/contrast.test.cjs` checks avatar initials 4.5:1 in every family, skin and theme.

## v0.1.8 · 2026-11-15
- **Restrained glass** (owner, 2026-11-15, from GitAway's v2: "I like the restrained glass effect on the cards"): `.oq-sky` draws a soft sky gradient (`--oq-sky-1..3`, Light and Night) and `.oq-glass` frosts a card over it (`surface-1` at `--oq-glass-card-mix` 62% / 80%, `--oq-glass-card-blur` 22 px with saturate, a hairline light border `--oq-glass-line`, `shadow-2`). Off a sky it is an ordinary opaque card; a glass card inside glass or the pill is solid; `.oq-glass.prose` (`--oq-glass-prose-mix` 90% / 92%) holds reading text; solid under `prefers-reduced-transparency` or without blur. Frosted rules are root-level, so a skin's card rule (Crayon, Azulejo Light) can't turn them opaque. Rules in LANGUAGE.md (Texture), markup in AGENTS §3.
- **Sections pill and avatar menu** (Pattern: Sections, for apps with 2 to 4 places): `.oq-sections` (frosted like the nav islands, `aria-current` in the accent, centred at the top on a laptop, floating at the foot of a phone with 48 px items and the safe area) and `.oq-account` (the avatar, 44 / 48 px, top right; the Beacon steps left of it). The account menu stays under the avatar on a phone instead of becoming the bottom action sheet.
- `omxqua.js`: every `[data-oq-menu]` button opens its `role="menu"` (click, Enter, ArrowDown or ArrowUp), with arrows that wrap, Home/End, Escape that returns focus, and Tab or a tap outside to close; `Omxqua.openMenu`, `Omxqua.closeMenu`, and `Omxqua.grow(el, trigger, out)`: grows out of the trigger on a phone (`--oq-spring`, no overshoot), a calm fade on a laptop, nothing under reduced motion. Section links get the press.
- Sticker Light gets a paler sky (`--oq-sky-1`, `--oq-sky-2`): its `ink-2` fell to 4.07:1 at the top of the shared sky.
- Tests: `tests/contrast.test.cjs` checks ink and ink-2 on the sky, a glass card and the pill along the whole gradient in every family and skin; `tests/patterns.test.cjs` checks the glass rules (only over a sky, never glass on glass, reduced transparency, no blur), the phone targets and safe area, and the account menu's keys and motion in a small fake DOM.
- Showcase: a **Patterns · Sky, glass and sections** screen (web and phone, every theme, the avatar menu live) and two rows in the Components table. Screenshots in `docs/readme/glass-sections-*.png`.
- Size: the four core files are about 24.8 KB gzipped, up from 22.3 KB (the README's "16 KB" had been out of date; it now says about 25 KB).
- **Reading mode** (`oq-read`, owner 2026-11-13): long reading gets Newsreader (serif display, optical sizes) and Inter (body, 16 px, 1.6), Geist Mono unchanged; apps stay on Geist. Fonts self-hosted in `fonts/` (SIL OFL 1.1, Latin). Rules in LANGUAGE.md (Type), use in AGENTS §2. First used on the omxcore robotics story page.

## v0.1.7 · 2026-11-12
- **Product page pattern** (opt in), from omxlabs.tech: `src/landing.css` (`lp-` classes coloured by `--lp-c`): a hero tint and line wave, feature rows with "What it means / The difference", line drawings that blend into the page (travelling dots, chips, pills, bars), a number bento with a source line, a quote card, Now / Next / Beyond columns, and an under-the-hood stack that links out to each part's own site. Rules in LANGUAGE.md (Pattern: Product page), markup in AGENTS §6, live in `docs/product-page.html`.
- `omxqua.js`: `Omxqua.playOnView()` (drawings move only while on screen, never under reduced motion) and `Omxqua.lineWave(canvas)` (drifts only while visible; drawn once, still, under reduced motion).
- The quote is set in italics and the page carries one testimonial, quietly (owner, 2026-11-12).
- Landing pages may use a soft radial tint of the product colour behind content (owner, 2026-11-11); gradients on text, buttons and nav stay banned.

## v0.1.6 · 2026-11-05
- Fix: the skill and README pinned `@v0.1.5`, a tag that was never pushed, so the jsDelivr links 404'd. Everything now pins v0.1.6, and `tests/release.test.cjs` keeps the pins, the plugin version and this changelog in step.
- The skill knows the Money family, the picked skins, the focus ring, `gentleIn(menu, trigger)`, the nav-glass exception and the details page.
- `docs/craft.html`, **The details**: all seventeen parts live, each with an Apple-style headline, the exact numbers behind it (squash, timings, sizes) and why (research or taste). A theme switch restyles every part, and **Slow motion ×5** slows every animation on the page so you can watch the springs. Linked from the cover.
- Focus ring: every button, link, `[tabindex]`, slider and `summary` gets a 2 px accent outline 2 px clear of it on keyboard focus (`:focus-visible`), inset on menu and table rows, the Beacon's accent on the Beacon. The docs promised focus states; only fields had one.
- Type: headings balance their lines, prose avoids a lone last word, and stats, deltas, badges, the Beacon's numbers and `kbd` use tabular figures.
- `color-scheme` on Night and Light (native scrollbars and form controls match); menus, sheets and the scrim contain their own scroll.
- The radio dot grows from half size and fades in, never from `scale(0)`.
- `Omxqua.gentleIn(el, trigger)` grows the pop-up from its trigger; toasts are announced (`role="status"`, `aria-live="polite"`); the press springs back over `--oq-spring-fast-dur`.
- `docs/design/next.html` + `next.md`: November research (Geist Serif, Vercel's guidelines, Apple and Material 3 Expressive springs, concentric corners) and six proposals shown today vs proposed, live in every theme. Geist Serif and Geist Pixel sit in `docs/design/fonts/` until one is picked.
- New cover (`docs/index.html`): dark, product-launch style. It leads with the belief (the best of Apple and Google, and the taste to choose), shows Contoso live on a phone and the web, then eight live micro-interactions, each tagged **research** (with its source) or **taste**, then the four themes as personalities (Tech, Kids, Travel, Money). `docs/research.html` is now one short card per rule in the same look; the full source list folds away. Both share `docs/site.css`.
- The showcase opens on Playground · Night.
- Chips have no outline: off is a light state tint with `ink-2` text, on is a 16% accent tint with ink text.
- Coloured icons: `.ic-tile` (an icon on a 15% tint of its data colour, `.lg` = 36 px), `.ico-c`, and `--c` on `.topnav` / `.tabbar` items. New token `--oq-icon-mix` darkens the glyph toward ink in Light (88%, Kids 60%); `tests/contrast.test.cjs` checks every glyph at 3:1 on its tile, the card and the nav, in every family and skin.
- `docs/showcase.html` is now **Contoso**: one made-up trip planner in every theme, every screen stacked to scroll through with web and phone side by side (the list on the left follows along and jumps on click), a component | web | phone table (every part in AGENTS §3–4 except the admin-only side island and sidebar), and seven agent concepts on the Beacon. `?bare=1&size=phone&screen=…&theme=…&mode=…` renders one screen for iframes. The earlier three-app kit is `docs/kit-v1.html` (the landing page still frames it).

## v0.1.5 · 2026-10-20
- New family: **Money · Ledger** (`oq-family-money`) for accounts, spending and budgets (finxplorer). Near-black or cool paper, one violet accent, 40 px targets, cards 16, every amount in mono. Its data colours are finxplorer's colour-blind-checked category cycle without the violet, so the accent never doubles as a category.
- `tests/contrast.test.cjs`: every family's text, accent and state colours clear 4.5:1 on every surface, read from `src/tokens.css` (`node --test tests/`).
- Fix: Travel · Coast night `bad` #f2555a was 4.26:1 on surface-3; now #f56065 (4.62:1). Found by the contrast test once it checked states on every surface.
- Works under a strict CSP (`default-src 'self'`): `omxqua.js` no longer injects a `<style>` tag; the logo rules live in `components.css`.
- `.oq-flat`: buttons inside a panel, blade, sheet or command bar are flat (no shadow, no hover lift; tonal gets a state tint).
- `Omxqua.settle` rises 12 px, as LANGUAGE.md says (it was 6 px).
- `omxqua.js` now relies on `components.css` for the logo's look; a page that loads only the script styles `.mark svg` itself (as `docs/landing.html` does).
- `tests/csp.test.cjs`: no injected styles in `omxqua.js`, and the `.oq-flat` rules exist.
- README, the skill and the prompt pin `v0.1.5`.
- `fonts.css`: `font-display: swap`, so text never waits for a font.

## v0.1.4 · 2026-10-20
- Borrow it with an agent: `skills/omxqua/SKILL.md`, installable as a Claude Code plugin (`/plugin install omxqua --marketplace abhisheksreesaila/omxqua`) or copied into any agent's skills folder.
- Fix: Kids quest tiles: the "+1 ★" chip sat on top of the subtitle; it now shares a row with it and the subtitle ends in "…".
- README rewritten for skimmers: the live site and a screenshot first, why, the three families, "hand it to your agent", the rest folded away.
- README: "Use it" covers the plugin, the skill, a copy-paste prompt for any agent, jsDelivr links for trying it, and vendoring for shipping.

## v0.1.3 · 2026-10-20
- Source lines are a Developer-family rule; Travel and Kids leave them out (or use a `↳` note). The cover's terminal card says so.
- Cover: the phones are 20% bigger with an "open full size" link each; "a few of our own" shows all three (top islands, the growing pill, a big logo that writes itself when it scrolls in or you tap it).
- Cover: the header Beacon shows a live status (the section you're in and how far down the page) and says what it is when tapped; the old press counter is gone.
- Fix: the terminal demo's `$` prompts picked up the playground tile style.

## v0.1.2 · 2026-10-20
- Cover: "three apps, one feel": the developer, travel and kids apps live on three iPhones you can tap.
- Showcase bare mode drops its own phone bezel when embedded.
- Root index.html forwards to docs/ for GitHub Pages.

## v0.1.1 · 2026-10-20
- docs/index.html is now the cover page: "every touch, a tiny joy." A live playground (press, toggles, segmented, floating label, Beacon), a squish pad, borrowed-honestly cards, size and contrast toys, light/night.
- Reduced motion again covers ::before/::after and forces a calm ease-out (the v0.1.0 merge had weakened it).

## v0.1.0 · 2026-10-20

First packaged release, renamed from Universal Language. No visual change: `docs/showcase.html` and `docs/landing.html` render the same computed styles as the originals (kept in `docs/_before/`, not committed).

### Renamed
- Prefix `ul-` → `oq-` everywhere: classes (`oq-root`, `oq-night`, `oq-light`, `oq-family-*`, `oq-skin-*`, `oq-top`, `oq-dock`, `oq-islands`, `oq-app-*`, `oq-logo`, …), custom properties (`--ul-*` → `--oq-*`), `data-ul-*` → `data-oq-*`, the press animation id (`ul-press` → `oq-press`).
- `ul.js` → `src/omxqua.js`; `window.UL` → `window.Omxqua`.
- "Universal Language" → "omxqua" in titles, comments and docs.

### Packaged
- `src/tokens.css`: the old tokens.css merged with the token rules that lived inline in the showcase (families, skins, theme shadows, `--oq-font-display`, `--oq-island-spring`, `--oq-beacon-accent` per family and skin, `--oq-text`, `--oq-title`).
- `src/components.css`: every reusable part from the showcase, scoped with `:where(.oq-root)` so specificity is unchanged.
- `src/fonts.css`: the four `@font-face` rules, pointing at `fonts/`.
- `src/omxqua.js`: new helpers on `window.Omxqua`, moved from the showcase without changing behaviour: `placeThumb`, `settle`, `gentleIn`, `gentleOut`, `toast`, `sizeBeacon`, `layoutTopnav`, `openTopnav`, `foldTopnavLater`, `holdTopnav` (plus the existing `writeLogo`). Top nav and toast timers are now kept per element instead of one page-wide timer.
- `AGENTS.md`, `README.md`, `bin/omxqua-sync`, MIT `LICENSE` for the code.

### Where the showcase and the old tokens.css disagreed (the showcase won)
- `--oq-font`: dropped the `"Inter"` fallback (`"Geist", system-ui, sans-serif`).
- `--oq-font-mono`: dropped the `"JetBrains Mono"` fallback (`"Geist Mono", ui-monospace, monospace`).
- `--oq-radius-card` base: 16px → 14px (families still set 12 / 16 / 22).
- `--oq-target` base: 44px → 36px (families still set 34 / 40 / 48).
- `--oq-spring-fast-dur` on touch screens: 430ms → 300ms (laptops were already 300ms; `--oq-spring-dur` and `--oq-spring-slow-dur` keep their phone and laptop values).
- Light theme `--oq-shadow-1..3`: tinted `rgba(20,16,10,…)` instead of `rgba(16,16,20,…)`; shadow-1's ring alpha .04 → .045. (`--oq-shadow-4` keeps the old value; the showcase had none.)
- Reduced motion: the rule is the showcase's, `.oq-root * { transition-duration: 150ms; animation-duration: 150ms }` (both `!important`); it no longer forces `transition-timing-function: ease-out` or covers `::before`/`::after`.
- `.oq-root` now also sets `font-size: var(--oq-text)` and `-webkit-font-smoothing: antialiased`.
