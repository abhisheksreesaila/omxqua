# Impeccable trial: what we keep (2026-11-18)

We ran impeccable.style's checker (`npx impeccable detect`) on GitAway and on the omxqua cover, product page and showcase, then compared the disputed patterns side by side. We keep what makes the product better and filter out the rest.

| Pattern | Impeccable's reason | Verdict |
|---|---|---|
| Coloured stripe on list items (`.lp-layer::before`) | Makes an ordinary item look like an alert | **Drop.** Tint the current item instead. |
| Bounce / overshoot easing | Makes routine actions feel fussy | **Standard spring** (no overshoot) is the default. `--oq-spring-slow` (16% overshoot) is used by no component today; retire it or make it settle without overshooting. |
| Small label above every heading | The heading carries its own weight | **Keep for now.** |
| Geist as the main font | Too many AI-built UIs use it, so products look alike | **Keep Geist.** Figtree was committed, then compared with Geist and Instrument Sans on the real product page; Geist won: crispest, most geometric, and it carries feeling. Allow it in the checker (`ignores add-value overused-font Geist`). |
| Glassmorphism | Blur as decoration | Already agreed: glass only where it solves layering (v0.1.8). |

**Real bugs the checker found** (fix whatever we decide on taste):
- Showcase: white text on pastel colours, 1.4–2.4:1. Grey `#63636b` on the dark purple theme, 2.3–2.8:1.
- Product page: `#ff5d6c` on `#46292f`, 4.3:1 (needs 4.5).
- Showcase mock apps skip heading levels (h1 followed by h3).

**Filtered as noise:** 10.5px tab bar labels (the iOS standard), "nested cards" on showcase phone frames, and the GitAway "SAMPLE" stamp's contrast.

**The tool itself:** adopt only the checker, as a lint, with Geist allowed and the size floor tuned for tab labels. Skip its taste commands; the `designer` skill and the taste file cover those.
