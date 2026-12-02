# AIで人を理解する、研究で世界を広げる · 2026.12.04

公立はこだて未来大学 招待講義（大講義室, 10:40–12:10）. Standalone HTML/CSS/JS deck served from
`/slides/2026.12.04_future_hakodate_university_invited_lecture/index.html`; copied into `out/` by the static export. No build step.

- 19 slides, Japanese. Planned speaking time **68 min** (rest of the 90-minute slot for Q&A). Per-slide minutes live in `slides.js`.
- Design tokens: `SLIDE-md/SLIDE-md-anthropic` (warm canvas `#faf9f5`, terracotta `#cc785c`, teal / amber accents), Noto Sans JP + DM Mono.
- **Footer (always visible):** e-mail `ko.watanabe@dfki.de`, X `@ko_watanabe_jp`, and the journey map.
  The walking figure always walks in place and strolls along the road to the current stop when the slide changes
  (stops already passed are tinted; the current one is dark). The 起業 / ビザ・子育て stops sit on a branch road — the “寄り道”.
  Stops are defined in `stops` in `slides.js`; each slide points to one with `stop:`. Geometry is in `deck.js` (`geometry`).

## Controls

- ← / → / Space / Enter / PageUp / PageDown: navigate. Home / End: first / last.
- F: full screen. O: contents. R: replay entrance animation. P: print / Save as PDF (one 16:9 page per slide, static footer).
- N: speaker notes, T: rehearsal timer — **localhost only** (or add `?presenter=1`). Notes marked 【要確認】 are draft details to confirm.
- `?motion=off` or the OS reduced-motion setting disables animation (the walker jumps between stops).
- Toolbar (top-right) appears when the mouse moves. Touch: swipe. URL hash (`#7`) links to a slide.

## Files

- `slides.js` — content, timing, speaker notes, sources, journey stops
- `deck.css` — appearance
- `deck.js` — navigation, journey/walker animation, notes, print
- `assets/` — photos reused from the Tsukuba career-talk deck (`note/…`), figures and conceptual illustrations reused
  from the Korea University deck (`ill-*.webp` — see `illustrations-README.md`), logos, and `qr-slides.svg` (QR to this deck).

Research deep-dives (slides 6, 9–11) use figures from: the Interaction 2019 HyperMind Builder paper (`r-hm-*`),
the dissertation (KLUEDO, `r-engauge-ui`, `r-meta-*`), arXiv 2407.11204 (`r-eyedentify-flow`, `r-pupil-preprocess`)
and arXiv 2503.07463 (`r-genai-fig1`).
