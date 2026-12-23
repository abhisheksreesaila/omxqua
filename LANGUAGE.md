# omxqua

The person's one design language for every app, phone and web (chosen 2026-10-20): **Material texture with Liquid motion**. Opaque tonal surfaces, state layers and one soft shadow scale, moving on real springs. Use the tokens in `src/tokens.css` and the parts in `src/components.css`; don't invent values. Agents: start with `AGENTS.md`.

<!-- Source: the Design System artifact (published under the language's earlier name) (https://claude.ai/artifact/DgbFfFoixUQJXqbLuUjfM6, not
     shared with Claude yet) and the reviewed doc https://claude.ai/code/artifact/5a5f6999-e903-414e-8091-cf9c96041e69.
     Since v0.1.0 this repo's src/ is the source of truth; keep the --oq-* names. -->

## Three layers
An app only adds to the layer above it, never overrides it.

1. **Core** (every app): texture, shape, type, colour, motion, shells, everyday parts, states. Everything below.
2. **Patterns** (opt in): Explore, Console, Product page and Sections, at the end. New patterns are added there, not to the core.
3. **App layer**: one line in the project's `CLAUDE.md`:
   `Design: omxqua · accent ink · density compact · shell sidebar · patterns console`

## Texture
- Depth is tone plus one shadow scale: page `surface-0`; cards `surface-1` + `shadow-1`; menus and popovers `surface-2` + `shadow-2`; the nav islands frosted glass (below); dialogs and the palette `surface-3` + `shadow-3` over a scrim.
- **Glass on the nav islands** (decided 2026-10-21): the top nav pill, the tab bar and the sections pill are `surface-2` at 58% with a 20 px backdrop blur, so the page shows through as it scrolls under. Menus, sheets, dialogs and the Beacon stay opaque. Solid again under `prefers-reduced-transparency` or where the browser can't blur.
- **Restrained glass: one frosted card, only over a sky** (owner, 2026-11-15, from GitAway: "I like the restrained glass effect on the cards"; Apple "does it too much"). A deliberate, narrow exception to opaque surfaces. A page (or one band of it) may draw a sky, `.oq-sky`: a soft vertical gradient (`--oq-sky-1..3`: sky blue, lilac, a warm horizon by day; navy to plum at night), the one gradient allowed behind app content. Over it, a card may be frosted, `.oq-glass`: `surface-1` at 62% (Light) or 80% (Night) with a 22 px blur and saturate, a hairline light border and one soft shadow (`shadow-2`). The rules:
    - **Only over a sky.** Off a sky, `.oq-glass` is an ordinary opaque card (the CSS does this), so glass never lands over busy content.
    - **Never glass on glass.** A glass card inside a glass card or the pill is solid `surface-2` (the CSS does this too).
    - **Never behind long reading text.** Glass holds short words: a label and a number, a pill, a title. A card holding paragraphs is near-opaque, `.oq-glass.prose` (90% / 92%).
    - **Text stays 4.5:1** on the sky itself (page titles sit on it), on a glass card and on the pill, all along the gradient, in every family and skin (`tests/contrast.test.cjs`). Sticker Light gets a paler sky because its `ink-2` is the lightest.
    - **`prefers-reduced-transparency`** (and a browser that can't blur): every glass card and the pill turn solid.
    - Menus stay opaque even over a sky: they open over cards, and that would be glass on glass.
- **Every part has a phone counterpart** (decided 2026-10-21), from the same markup: menus and selects open as an action sheet along the bottom, tooltips give way to `aria-label`, dialog actions stack full width, toasts sit above the tab bar, fields use 16 px text, every target is 48 px whatever the family (owner, 2026-11-28, from GitAway's Stage v2: Developer's 34 px is for a mouse), and touch screens get no hover effects. The islands stick (`position: fixed`); the bare logo frosts once content scrolls under it. The showcase's Components view shows each pair.
- **Phone tab bar: labels at rest, icons only while scrolling down** (decided 2026-10-21, revised the same day: icons alone get guessed wrong, see `docs/research.html`). At rest each tab is a 22 px icon over a 10.5 px label (68 × 52 px); scrolling down past 60 px shrinks it to icons only (54 × 44 px, never below the family target), scrolling up or reaching the top brings the labels back (our take on iOS 26's opt-in collapsing tab bar). The label stays the accessible name. Its thumb is liquid: it stretches along the way when it moves and settles with a small wobble, and the bar can be dragged (thumb lifts and follows the finger, release picks the tab).
- **No gradients on chrome**, on any platform.
- Hover, press and selected are Material state layers: ink at 8% / 12% / 16% over the surface (`rgb(var(--oq-state) / .08)`), never a new colour.

## Shape
- **Pill = tappable** (buttons, chips, segmented, tabs). **Status = a `radius-xs` mono badge** (`running`, `401`, `p50 exact`).
- Cards 16 (12 compact), inputs 10, menus 14 with items 8. Concentric corners: inner radius = outer − padding.
- Shape carries state: a pressed control squashes to 0.96 and springs back.

## Type
One sans for words, one mono for numbers, ids, paths, commands and every source line; both ship with the app. Tabular, right-aligned numbers in tables. The default pair is **Geist + Geist Mono**. Owner, 2026-11-18: kept after seeing Figtree and Instrument Sans on the real product page, knowing Geist is common in AI-built UIs: it is the crispest and most geometric, and "it makes me feel something that others don't". Distinctiveness comes from the rest of the language, not from swapping the face. An app may pick another pair.

**Which style, where** (owner, 2026-12-23): a page people **read** (product page, article, report, profile, docs) uses **Editorial paper**, below. A screen people **work in** (tables, toolbars, chips, settings) stays on Geist and the app rules, because dense screens read faster in it.

**Reading mode** (`oq-read`): long reading inside an app (an article, a report, a help page) follows paper: headings and big numbers in **Newsreader**, body in Geist at 18 px, line-height 1.6, about 68 characters a line. The app keeps its own surfaces and accent. One huge serif number may open a story page (`.oq-big`).

## Colour
- **One accent per app**, set by its family (below) or `oq-app-ink | teal | amber | violet | sage | rose`. `ink` is near-black in Light, near-white in Night. The accent fills the one loud button per screen and the focus ring, nothing else.
- **Data palette** (`--oq-data-1..6`), separate from the accent: chart series, model signals, kinds. A thing keeps its data colour everywhere.
- **States** ok, warn, bad, info: always with the word, never colour alone.
- **Contrast**: text 4.5:1 on its surface in Light and Night; `ink-faint` is never text.

## Families (an app class picks one)
Each family sets surfaces, accent, data palette and character for Night and Light. Root: `oq-root oq-night|oq-light oq-family-<dev|travel|kids|money|counter>`. All pairs below pass 4.5:1. Live: `docs/showcase.html` (Contoso, one app in every theme, web and phone side by side).

| Family | For | Night | Light | Accent | Character |
|---|---|---|---|---|---|
| **Developer · Graphite** (`dev`) | libraries, PyPI packages, consoles (mxconsole, omxcore) | near-black #0b0b0d | cool grey #eeeef1 | ink (white / black) | compact (34 px), cards 12, mono-forward, numbers and source lines everywhere |
| **Travel · Coast** (`travel`) | trips, places, days (Contoso) | deep sea #0b1214 | warm sand #f4f0e9 | sea teal #5fd4c8 / #0b6e69 | 40 px targets, cards 16, kinds carry colour (flight, stay, food, see), days never do |
| **Kids · Playground** (`kids`) | children's apps (questly) | plum #171221 | cream #fff6ea | tangerine #ffad66 / #c2410c | roomy (48 px), cards 22, type 15.5 px, big icon tiles, one hero card, a big "I did it!" button |
| **Notes · Paper** (`notes`) | notebooks, canvases, writing (Personal Note) | ink-blue night #0d1015, panels #171c24 | warm paper desk #ece7dd, panels #fffdf8 | ink (Paper #1f1b16) · mint #7ee7c8 (Night) · blue #2f6fe0 (Crayon) | the work is the hero: Canvas shell, islands over a dotted desk; display font per skin (Bricolage Grotesque; Night: Instrument Serif italic); content may carry colour (emoji note icons in tinted tiles), chrome stays monochrome |
| **Money · Ledger** (`money`) | accounts, spending, budgets (finxplorer) | near-black #0d0c12 | cool paper #f1f0f5 | violet #b8aaff / #5b4bd6 | 40 px targets, cards 16, every amount mono and tabular, categories carry the data colours, in / out are ok / bad with the word |
| **Counter · Stage** (`counter`) | a kitchen counter or a tablet read from across the room (omxcode's Stage, omx) | room #121316, stage black #000, cards #1c1c1e | room #e3e5ea, stage Apple grey #f5f5f7, cards white | ink (#1d1d1f / #f5f5f7) | roomy (48 px), cards 22, type 15 px, a 54–88 px clock; three columns: passive, the stage, live |

Rules:
- The accent never doubles as a data colour (Travel's "see" is sage, not the teal accent).
- A data colour used as a **fill behind text** must give 4.5:1 with its text (white in Light, dark ink in Night); a fill behind an **icon only** needs 3:1, else use a dark icon (Kids' yellow tile).
- **Skins (picked 2026-10-21: Travel uses Azulejo, Kids uses the base Playground; the rest stay as alternates):** a family can offer alternative skins: same components, different surfaces, colour, type and texture. Root adds `oq-skin-<name>`. Travel: Coast (base), **Azulejo** (paper + tile blue, Fraunces serif display, crisper corners), **Golden hour** (peach / espresso, amber accent, rounder). Kids: Playground (base), **Sticker** (Nunito, chunky ledge shadows that press down 4px, sky-blue accent), **Crayon** (Nunito, pastel tiles tinted with their own colour, berry accent, pastel hero). Fonts ship in `fonts/` (Fraunces, Nunito: SIL OFL).
- Money · Ledger added 2026-10-20 (owner approved on the finxplorer mockup); its data colours are finxplorer's colour-blind-checked category cycle without the violet.
- New families (notes, health) are added here with the same table row and a contrast check.

## Counter family (decided 2026-11-18)
For a screen that lives in a room: a kitchen counter, a tablet on a stand, a TV corner. Touch first, read from across the room, glanced at more than used. The owner's gitaway "Stage" look in omxqua's terms (`.oq-family-counter`, contrast-tested like every family).

- **Tones**: `surface-0` is the room (#e3e5ea · night #121316); the stage is `--oq-counter-ground` (#f5f5f7 · #000); cards are white (#1c1c1e at night). Ink #1d1d1f / #f5f5f7; ink-2 #5c5c61 / #a1a1a6 (gitaway's #6e6e73 two steps darker for 4.5:1 on the room). Ink is the accent: the one loud thing is the mic.
- **Shadows**: one soft family, `--oq-counter-sh1..3` (gitaway's): sh1 for the stage and side cards, sh2 for tiles and the chat bar, sh3 for the tile that matters most. Night swaps them for a faint top highlight and one deep drop. No glass, no blur, no shimmer.
- **Type for distance**: body 15 px; card titles 16.5 / 650; labels 11.5 / 650 capitals, .07em; live values in mono; the clock `--oq-counter-clock` (54–88 px, weight 250, line-height .9, −.05em).
- **The Stage pattern** (three columns): **left, passive** (the clock, a quiet Today list, Pinned); **centre, what matters now** (a raised stage, radius 30, padding 14, holding live tiles on an exact grid, the most urgent first and largest); **right, live** (one-line rows that keep ticking: timers, scores). A top bar across the width holds the people (round avatars) and two pills. Columns 1 : 2.75 : 1 (sides at least 200), 18 apart; below 1000 px the right column goes; a phone stacks top, left, centre, right.
- **The sides recede**: `--oq-counter-shade` lies over the room behind each side column (a band from the window's edge to half a gap short of the stage, its inner top corner 28); the centre reads as in front. Off on a phone.
- **The chat bar becomes a TV**: under the stage, a white pill 64 high (the orb, a text box "Ask …", a dark round mic). When the assistant explains, the pill grows over the whole stage on the soft spring while the tiles fade out, and shrinks back when she's done.
- **Motion**: omxqua's press on everything (tiles by size: 0.9 / 0.955 / 0.975); a tile changes size like water (its surface glides to the new place, the words drawn at the final size and faded in, never stretched).
- In omxcode: `themes/omxqua.mojo` `omxqua_counter(dark)` and `mojoui/stage.mojo`.

## Motion (Liquid)
Springs (`--oq-spring-fast` mostly) are for small things under your finger: press squash, segmented thumbs, toggles, drag release. Panels and pop-ups never bounce (owner, 2026-10-20: the detail view must have "very little motion, subtle"). Only `--oq-spring-fast` overshoots, by 2%: you feel it more than see it. `--oq-spring` and `--oq-spring-slow` settle without overshooting (owner, 2026-11-18). **One exception, landing pages only:** `--oq-spring-flip` overshoots about 10% in one visible swing, for Flip compare's hinge and its switch (owner, 2026-11-18: "they look so fluid … so smooth"). Never in app UI.

**Motion budget: the more often something happens, the less it moves.** Most pop-ups get no liquid motion.

| Tier | Motion | Gets it |
|---|---|---|
| Settle | subtle: fade + 12px slide in over 280 ms, decelerating (`--oq-ease-in`), no scaling, no bounce; out in 160 ms. Switching what an open panel shows is a 180 ms content fade, never a close-and-reopen | blades, side panels, bottom sheets (sheet: 40px rise, 320 ms) |
| Gentle | eases in over `--oq-gentle-in` (220 ms: fade, 4px drop, 3% scale, decelerating, no overshoot); fades out in 150 ms | menus, dropdowns, popovers, slot pickers, tooltips, toasts, confirm dialogs |
| None | instant | anything repeated many times a minute, keyboard-driven (⌘K, arrows), live data |

When in doubt, drop a tier. Also:
- Press: 0.96 squash on `--oq-spring-fast`. Hover (laptop): one tone + one shadow step.
- Reorder and filter keep identity: items slide to new places (FLIP), they don't jump.
- **Every timing is a token** (owner, 2026-11-28, from GitAway): `omxqua.js` and your own code read durations and easings from `--oq-*` tokens, never literal numbers, so a family or skin retunes motion in one place. `tests/liquid.test.cjs` holds `omxqua.js` to it.
- **Liquid on a laptop is opt in:** a laptop gets the calm tiers above. Put `oq-liquid` on the root (GitAway's `data-liquid`) and menus grow out of their trigger on a laptop too, as on a phone: for canvases, maps and matrices, never for forms and settings.
- An expanding card grows where it sits; the others make way.
- Drag follows the finger 1:1, keeps momentum on release, rubber-bands at edges (the designer skill's `touch.md`).
- Live numbers and traces update in place, never bounce.
- The tap answers within 100 ms; the spring is the answer, never a wait before it.
- `prefers-reduced-motion`: every spring becomes a 150 ms fade; overlays still open in the right place.

## Shells (an app picks one)
| Shell | Desktop | Phone | Fits |
|---|---|---|---|
| Sidebar | left menu 232, collapses to an icon rail with tooltips | floating tab bar (3–5) + a More sheet | consoles, dashboards |
| Canvas | floating islands over the work; one round button opens nav | the same islands, tools in a bottom strip | editors, maps |
| Docked | toolbar + content + docked inspector (reference 1180×760) | the same parts restacked; inspector becomes a bottom sheet | Explore apps |

Never a hamburger for main nav on phone. Top bar: mark, name, trust and speed badges, search or ⌘K. The nav islands are frosted glass; the brand has no pill: mark and name sit straight on the page.

## Everyday parts
Each with hover, press, focus, disabled and error states:
- **One bold action per screen** (owner, 2026-11-28, from GitAway's Stage v2): a screen has one filled accent button; other cards use tonal or text buttons.
- **Never truncate words that carry meaning** (a name, a price, a status, an error): wrap them. An ellipsis is only for things the person can open in full (a file path, a long title in a list row with its own page).
- Buttons: one filled accent button per screen, with a specific verb ("Serve qwen2.5-0.5b", not "Submit"); the rest tonal or text. Inside a panel, blade or command bar (`.oq-flat`) buttons are flat: no shadow, no hover lift (owner, 2026-10-20: "the button can be flat… no elevation in the detail view").
    - The detail (owner-approved 2026-10-20): pill shape; filled = accent + `shadow-1`, hover lifts 1px to `shadow-2`; tonal = `surface-2` + `shadow-1`; text = no fill; every button gets a state-layer tint on hover and a 0.96 squash on press (`--oq-spring-fast`).
- Fields: label above, help line below, the error as a sentence under the field.
- Chips: no outline; off is a light state tint, on is a tint of the accent with ink text (decided 2026-10-24).
- Coloured icons (decided 2026-10-24): a card title or list row may carry its icon in a data colour on a 15% tint of it (`.ic-tile`); nav items may colour their icons until picked. The colour says what a thing is, never its state; every glyph clears 3:1 (`--oq-icon-mix` darkens it toward ink in Light).
- Dropdowns, menus, popovers: themed (never the browser's list), gentle tier.
- Tables: hairline rows, mono right-aligned numbers, sticky header; a long list scrolls inside its card, which never grows past the screen.
- Toast with Undo, tooltip with shortcut, command palette, dialog with scrim, bottom sheet (grabber, peek / half / full).
- States: loading = skeleton rows (never zeros); empty = one line + the action that fills it; error = what happened + what to do; offline = a badge in the top bar.
- **Show your work** (Developer family): every card ends in a mono source line (the query, the command, the file); say what was left out. Travel and Kids skip it; a card there may end in a plain `↳` note when something was left out.

**Density**: roomy (phone and consumer apps, 44 px targets) or compact (desktop tools, 32–36 px controls, tighter rows, smaller corners).

## Signature components (ours)
- **Beacon**: a near-black pill centred at the top (both themes) that shows one live activity: a build, a flight, a timer, a model loading. Compact: icon or progress ring + label + one mono value, updated in place. Tap: it morphs (width, height, radius on a no-overshoot spring, 460 ms) into a card with the details and up to 3 actions; × or a tap outside folds it back. One Beacon per app; nothing in it bounces; it carries the family's beacon accent. Phone: same pill under the status bar. Hidden when nothing is live.
- **Symmetric shells (preferred over any sidebar, owner 2026-10-20: the sidebar "feels asymmetric")**: content sits in a centred column (max 1120 px); navigation is one centred pill with a sliding accent thumb. **Top islands**: brand island left · nav pill centre · Beacon right, all floating 14 px from the top. **Dock**: nav pill floating at the bottom centre (identical to the phone tab bar, so one pattern on every screen) · Beacon top centre · brand island top left. Content scrolls under the floating islands.
- **Nav island**: the sidebar as a floating vertical pill (60 px, `surface-2`, `shadow-3`, radius 26) inset from the left edge. Icons only at rest (active item = accent pill); hover widens it to 224 px with labels on the same spring; a chevron pins it open. Phone: the floating tab bar. The plain sidebar stays available for dense admin tools.

## Originality and licences
Patterns (sidebars, tab bars, segmented controls, sheets, a status pill) are conventions, not property; their exact assets and names are. So:
- Never use: SF Symbols, SF Pro or New York fonts (Apple licence limits them to Apple platforms), Segoe UI or Fluent icons, Apple or Microsoft screenshots, sounds or wallpapers.
- Never name ours after theirs: no "Dynamic Island", "Liquid Glass", "Live Activities", "Mica", "Acrylic". Ours are **Beacon**, **Nav island**, **Settle**.
- Don't copy a signature shape pixel for pixel (Apple's notch-hugging island geometry); the Beacon floats below the top edge with its own size, radius and content rules.
- Everything we ship is open: Geist and Geist Mono, Fraunces, Nunito, Newsreader, Inter (SIL OFL 1.1); icons drawn in Lucide's style (Lucide is ISC; vendor the real Lucide SVGs with its licence when building); Material's guidelines are free to use. Keep each licence file next to its font (`fonts/`).

## Micro-interactions (decided 2026-10-20)
- **One press for everything (`src/omxqua.js`):** every tappable thing (buttons, chips, tabs, day chips, rows, tiles, nav items, the logo) squashes on pointer-down and springs back on release; the amount follows size (≤ 48 px 0.90 · ≤ 260 px 0.96 · larger 0.985). Never write per-component `:active` scale rules. A skin may set `--oq-press: ledge` to sink 4 px instead (Sticker). Opt out with `data-nopress`.
- **Logo writes itself:** the `.mark` letters (or icon strokes) draw as a stroke and then fill, once when the page loads and again on every press (~0.9 s, no bounce).
- **Press-in, everywhere small:** checkbox, radio, chips and icon buttons squash to 0.9 on `--oq-spring-fast` and spring back. It's the "pressing into something" feel; every toggle shares it.
- **Switch (Apple-style):** on press the knob stretches toward where it will go (18 → 24 px), then slides and settles. No halo.
- **No ripples, no Material halos.** Feedback is squash + a state-layer tint.
- **Field = ours + a floating label** (borrowed from Material's outlined field): the label sits inside like a placeholder and floats up into a gap in the border on focus or when filled (200 ms, decelerating). Error: border and label turn `bad`, the sentence stays below. A leading icon (search) moves the label with it. No filled/underlined fields.
- **Close button:** one component, `.xbtn`: a 32 px circle, `x` icon 16 px dead centre, tinted state layer. Top-right, centred on the title line (in a 20 px-padded dialog: 14 px from top and right). Never a text "✕" glyph.

## Editorial paper (the default for pages people read)
Picked by the owner on 2026-12-22 for omxlabs.tech ("it is not readable, it has to be more editorial in nature"), and made the default on 2026-12-23. It replaces the loud landing layer (hero type to 168 px, black pages, words that rise on scroll). Files: `src/paper.css`, and `src/paper-dark.css` for a dark page. Live: the omxqua cover (`docs/index.html`) and omxlabs.tech.
- **Colour:** warm paper `#faf9f4`, a second paper `#f0efe8` for every other section, ink `#20251f`, muted `#545b54`, hairlines `#cfcec4`. **One accent per page** (`--accent`), dark enough for 4.5:1 on both papers. It colours the small label, the italic words, links and one or two numbers.
- **Type:** headlines in Newsreader 425, never bold: hero 44 to 74 px, sections 36 to 62 px. The turn of the headline is in italic, in the accent. Body is Geist, 18 to 20 px at 1.6 to 1.66, no wider than 35 em. Nothing a person has to read is smaller than 14.5 px; the mono label (12.5 px) only names a section.
- **Layout:** a header with the name, two or three links and one button; a hero with words on the left and the real thing on the right; then essay sections, heading on the left and one column of prose on the right. Sections are divided by a change of paper, not by cards.
- **Words:** headlines are real questions or plain claims. Write as a person ("I"), in short words, and say what doesn't work yet. Every page names its author.
- **Show the real thing,** live or as a real screenshot, and let the reader step through it. Label sample data.
- **Motion:** only what the reader causes. Nothing rises, counts or unfolds on scroll, and everything is there without JavaScript.
- **Dark:** a choice for one page, warm brown (`#171310`), never plain black. Same type and layout.
- **Not here:** cards around everything, rows of big numbers, gradients, glass, uppercase labels, carousels, self-praise.

The earlier loud layouts stay in `docs/landing.html` for reference. Don't start a new page from them.

## Pattern: Explore (opt in)
For asking questions of data (omxplorer, finxplorer).
1. The sentence is the interface: one editable plain-English sentence per view; voice, typing and taps all edit it. Max 6 slots a line; the rest folds into one "where…" slot. Slot pickers are gentle-tier popovers.
2. Offer the next move: 3–6 chips phrased as edits, plus a `Changed:` line.
3. The toolbar inserts; the inspector configures and shows only controls that apply.
4. Don'ts: sentence and view disagree ("top 5" with 3 shown); inspector controls that don't apply; a tile that restates a filter; area or bar axes not starting at zero.

## Pattern: Console (opt in)
For watching and running things (mxconsole, abode).
1. Every view is a command (consoles and dev tools only, e.g. mxconsole): each card's source line is its CLI twin, copyable.
2. Live status: one lane per running thing (dot, name, trace, two numbers); state as dot + word.
3. No editable sentence on action forms (owner, 2026-10-20: it read as "very weird" on Serve a model). An action form is a normal form: a pick-list of options with fit badges, segmented controls for settings, a labelled meter for the cost (memory, quota), and a footer with a one-line plain summary + the one filled button with a specific verb. The CLI twin is the source line under it.
4. One signature moment per page; the rest stays quiet.

## Pattern: Product page parts (opt in)
Drawings, roadmap and flip compare for a page that needs one of them; the page itself is Editorial paper. omxlabs.tech used the whole pattern from 2026-11-11 to 2026-12-22. Parts in `src/landing.css` (`lp-` classes, coloured by `--lp-c`), motion in `omxqua.js`. Borrowed principles from nuitee.com, kept our own look.
1. **The order:** say what it is once, in plain words (explain a technical word once, then stop repeating it) → three primary features under one theme → secondary features as numbers → what someone known said → Now / Next / Beyond → under the hood.
2. **Hero:** a tint of the product colour behind the words (`.lp-hero`) and a faint line wave in a masked band at the bottom, never crossing the text (`.lp-wave` + `Omxqua.lineWave`).
3. **Features as line drawings that blend into the page** (`.lp-feat` rows alternating sides, `.lp-gfx` with no box): thin lines, chips, travelling dots, one caption line. **The drawing shows only what the feature does,** never today's problem path, and **each feature gets its own shape** (a chip, a fan of tools, a real sheet), so three drawings never look alike. Real screenshots cropped into the drawing beat invented ones. They move only while on screen (`Omxqua.playOnView`); under reduced motion they're still.
4. **Each feature says what it means, then how it's different:** a `dl` with "What it means" and a tinted "The difference".
5. **Numbers in a bento** (`.lp-bento`, the biggest first and tinted), every number with its source on a mono line under it (`.lp-src`).
6. **One quote, as said** (`.lp-quote`, set in italics): verbatim, then the person, why they matter, and where they said it, linked. One testimonial on the page, quiet: it shows the work has been seen, it isn't the pitch. Don't repeat the name elsewhere on the page, and never stretch what it was about.
7. **Roadmap in three columns** (`.lp-road`): Now (live), Next (building, in order), Beyond (tinted, labelled "not built").
8. **Under the hood** (`.lp-stack`): the product on top, the parts it's made of below, each its own product in its own colour linking to its site; the platform dashed at the base; a sister product beside it (`.lp-also`). Cross-sells by showing what the product is made of.

## Pattern: Flip compare (opt in)
For a landing page's "why us" moment, before and after: the familiar way against ours (owner, 2026-11-18, from GitAway's "Why another travel site?": "they look so fluid … so smooth … I want this in my design language"). Parts in `src/landing.css` (`.lp-flip`, coloured by `--lp-c`), wiring in `Omxqua.flip(section)`. Live: `docs/flip.html`.
1. **One per page,** and it is the page's showpiece: nothing else on the page uses the overshooting spring.
2. **The before face is the problem people know:** honest, recognisable, a little dull (a tonal surface, `ink-2` words, the headline struck through in `warn`). Never name or picture a competitor; describe the experience, not the company.
3. **The after face is the real thing:** a `surface-1` card with one shadow step and a coloured icon tile (`.lp-ic`, `--lp-c` per cell). Only what the product does today; mark anything coming as such.
4. **At most about six cells.** The two that matter most are wide (`.lp-flip-cell.wide`, half the row) and go first; the rest are a third of the row, in threes so no row is left half empty (two wide + three is the usual). Phone: one column.
5. **The switch always lets people flip back:** two buttons with `aria-pressed`, a thumb that slides on the same spring, 48 px targets on a phone. The faces turned away are hidden from screen readers.
6. **It opens on before and flips to after once,** about 1.4 s after the grid is 35% in view, unless the person already touched the switch.
7. **The motion recipe** (keep it exactly; it is why it feels fluid):
   - Spring: `--oq-spring-flip` (`cubic-bezier(.34, 1.4, .64, 1)`), one visible overshoot; the hinge takes `--oq-flip-dur` (800 ms).
   - A hinge, not a fade: each cell holds two stacked faces in `perspective: 1400px`, backfaces hidden. The outgoing face tips away on its bottom edge (`rotateX(90deg) translateY(-30px)`, origin `50% 100%`); the incoming swings down from its top edge (`rotateX(-90deg) translateY(30px)` → 0, origin `50% 0`).
   - A wave: each cell waits `--i × --oq-flip-stagger` (90 ms).
   - Two speeds: opacity over `--oq-flip-fade` (450 ms, ease), transform over 800 ms on the spring, so the old face is gone before the new one lands.
   - Only transform and opacity animate (the compositor does it all).
   - Reduced motion: the flip is instant (no hinge, fade or wave) and the familiar way's spinner (`.lp-spin`) holds still.

## Pattern: Sections (opt in)
For an app with **2 to 4 main places** (GitAway: Plan, Book, Family), 2026-11-15. Five or more places, or places that change, use the Top nav pill or the tab bar instead.
1. **One frosted pill of sections** (`.oq-sections`, links or buttons): the current place is `aria-current="page"` in the accent fill with `on-accent` text. Words, no icons: two to four words read faster than icons.
2. **Where it sits:** centred in the top bar on a laptop (the brand left, the avatar right); floating at the foot of a phone, above the home indicator (`env(safe-area-inset-bottom)`), with 48 px items. Content gets bottom room so the pill never covers the last line. It is the phone's tab bar for these apps; never a hamburger.
3. **The avatar** (`.oq-account`, top right, a 44 px target on a laptop, 48 px on a phone) opens the account menu: who is signed in, a few places (your family, settings) and Sign out. It is a `role="menu"` with `role="menuitem"` rows (48 px on a phone): Enter, Space or ArrowDown opens it on the first row (ArrowUp on the last), the arrows move and wrap, Home and End jump, Escape closes and puts focus back on the avatar, Tab or a tap outside closes. `omxqua.js` does all of this for any `[data-oq-menu]` button.
4. **Motion:** on a phone the menu grows out of the avatar (clipped to the avatar and let out on `--oq-spring`, no overshoot) and folds back into it; on a laptop it is a calm fade (`--oq-gentle-in`, no drop, no scale). Unlike other phone menus it is not a bottom action sheet: it belongs to the avatar, so it stays under it. Reduced motion: it just appears.
5. **Press:** the section links and the avatar squash like every other control (`omxqua.js`).

## Reference
mxconsole concept (desktop + phone, Night + Light, motion budget applied): `~/Projects/mxstudio/docs/design/universal/mxconsole-concept.html`.

## What it isn't
- Not Liquid Glass: only the nav islands are glass, plus one restrained frosted card over a sky; every control, other card and pop-up is opaque.
- Not flat Material: springs, morphs and shape-on-press are half the language.
- Not motion everywhere: the budget decides, and most things don't morph.

## Reviews
- 2026-10-24 · Crisp vs Soft vs Clear (`docs/design/clarity.html`): the owner kept Crisp and borrowed Soft's chips and coloured icons. Noted, not adopted: the field outline (`--oq-line`) is 1.3:1 against the card, below WCAG's 3:1 for a control's edge.
- 2026-10-20 · Google Stitch: `review/FINDINGS.md` (agreed fixes applied the same day; borrowed day-chip neighbourhoods, budget split by kind, reward chips on quest tiles).
