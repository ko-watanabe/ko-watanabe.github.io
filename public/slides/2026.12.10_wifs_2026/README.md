# Face-Quality Evidence for Black-Box Deepfake Detector Failures · WIFS 2026 · 2026.12.10

IEEE WIFS 2026 (Thursday morning session, Sakura Hall, Tohoku University Katahira Campus, Sendai).
Standalone HTML/CSS/JS deck served from `/slides/2026.12.10_wifs_2026/index.html`; copied into `out/` by the static export. No build step.

- 19 slides, **English ⇄ 日本語** (button `日本語 / English` in the toolbar, the **L** key, or `?lang=ja` / `?lang=en` in the URL; the choice is remembered in this browser). Slot: 20 min = **~15 min talk + 5 min Q&A**. Planned speaking time **14:45** (per-slide minutes in `slides.js`).
- Content follows the camera-ready paper (Naga, Guzhov, Watanabe, Dengel, Echizen, Yamagishi, Wirth). Every number comes from the paper; each slide's `sources` names the section/table.
- Design: white canvas, coral accent `#e2574c`, Outfit + DM Mono — modelled on a clean conference title slide (badge + meta line, short red rule, red keyword in the title, author superscripts, affiliation list, logo row).
- Charts (per-generator recall, Fig. 1 heatmap, MNW dot matrix) are drawn natively in `slides.js` from the paper's numbers. Only the ROC curve (`assets/fig-roc.jpg`) is a crop of paper Fig. 2 (left).
- Fills the whole window: the 1600 × 900 design grows on its long axis to match the window ratio (no letterbox). The toolbar is hidden in full screen (F or the browser's own full screen).
- Animations (all original, schematic drawings — no dataset frames): slide 2 data packet through the black-box detector and the decision flipping to “fake admitted”; slide 4 OFIQ face scan (landmarks, inter-eye distance, mouth, yaw, read-out bars); slide 5 lip-sync / face-swap / avatar mini-animations; slide 6 data flowing through the pipeline; slide 7–9 bars growing on click and count-up numbers; slide 8 heatmap cascade + head-yaw schematic (real jitter vs. too-regular avatar); slide 10 MNW dots popping in, false alarms pulsing; slide 11 hold-out diagram (LOGO vs. LGFO).
- `?motion=off` or reduced motion shows final states; print shows every build.
- Footer: event name, section progress (Motivation / Method / Results / Discussion), page number. Hidden on the cover.

## Author photos (last slide)

Photos live in `assets/authors/` (all seven provided). A missing photo falls back to initials automatically.

| Author | File | Status |
|---|---|---|
| Tenzin Tridhe Naga | `tenzin.jpg` | provided by Ko (2026-12-06) |
| Andrey Guzhov | `guzhov.jpg` | provided by Ko (2026-12-06) |
| Ko Watanabe | `watanabe.jpg` | from `/ko-watanabe.jpg` |
| Andreas Dengel | `dengel.jpg` | provided by Ko (2026-12-06) |
| Isao Echizen | `echizen.jpg` | from the Hakodate deck |
| Junichi Yamagishi | `yamagishi.jpg` | from the Hakodate deck |
| Christoph Tobias Wirth | `wirth.jpg` | provided by Ko (2026-12-06) |

The speaker is marked with `presenter: true` in `authors` (`slides.js`) — currently Ko Watanabe (underlined on the cover, red ring + “Speaker” tag on the last slide).

## Structure (v3 — storytelling adapted from Tenzin's thesis-defense deck)

The talk is organized around three research questions with short **bridge slides** (answer → next question):
1 cover · 2 real cases (why explainability matters) · 3 black box ("but why?") · 4 gap + RQ1–RQ3 · 5 OFIQ · 6 DeepSpeak v2 · 7 pipeline (same frames, four splits) · 8 two ways to read the evidence (LightGBM profile vs. GRU sequence) ·
9 family-aware audit ("strong on lip-sync, blind on avatars") · 10 bridge → RQ1 · 11 RQ1 fingerprints · 12 bridge → RQ2 · 13 RQ2 "the missed fakes come back" · 14 Xception / MNW ·
15 bridge → RQ3 · 16 RQ3 "transfers within a family, reverses on an unseen family" · 17 discussion · 18 conclusion + what still needs to be done · 19 authors.

Only content from the WIFS paper is used, **except slide 2** (added on request): four real cases, checked against news reports — Arup video call (Hong Kong, 2024), the fake-Brad-Pitt scam (France, 2025), KnowBe4's North Korean fake IT hire (USA, Jul 2024; plus FBI IC3 warning, Jun 2022), and contested video: the fake Zelensky surrender video (Mar 2022) and Mendones v. Cushman & Wakefield (Cal. Super. Ct., 9 Sep 2025; deepfake video testimony, case dismissed). Earlier details —
Arup, Hong Kong (Jan 2024 call; HK$200M ≈ US$25.6M in 15 transfers to five accounts; reported by Hong Kong Police Feb 2024, confirmed by Arup May 2024; SCMP, CNN) and
the fake-Brad-Pitt romance scam, France (€830,000 over ~18 months with AI-generated photos/video; TF1 “Sept à Huit”, Jan 2025; Euronews, Fortune). Sources are listed in the slide's notes.
Illustrations there are original drawings (no photos of real people).
Also added on request, slide 5: OFIQ provenance — led by BSI (Germany, since 2020), designed for enrolling passport / ID-document reference images (ISO/IEC 29794-5 use case 1),
maintained with eu-LISA since 2024 and aligned with the EU Entry/Exit System requirements (sources: bsi.bund.de/dok/OFIQ-e, eulisa.europa.eu …/ofiq, eu-LISA OFIQ FAQ).
BSI does not state that OFIQ is deployed in German passport offices or in the EES, so the slide says “designed for” / “follows the requirements”, not “used in”. Still **not** taken from the defense deck: who built / deploys SV, its different numbers
(e.g. +39%, ~1/3 blurrier, −62%, recall 0.678 / specificity 0.827), confusion-matrix counts, the HelloMeme example, the evidence bank / precedent retrieval / SHAP part (RQ4),
OFIQ-only ablation and licence details. Metric definitions on slides 8 and 12 (AUC, recall, specificity, Youden's J = TPR − FPR) are explanations of terms the paper uses.

## Japanese version

- Every visible string in `slides.js` is written as `L('English', '日本語')`; each slide's `html` is a function that deck.js re-runs when the language changes, so layout, animations and click builds are identical in both languages. The current slide and click state are kept when switching.
- Slide titles (outline) are `title: ['English', '日本語']`; speaker notes are `notes: { en: [...], ja: [...] }` — in Japanese mode the notes show the Japanese translation with the English script underneath.
- Toolbar, outline, notes and footer labels are in `UI` at the top of `deck.js`.
- Family names in Japanese: リップシンク / フェイススワップ / アバター. Japanese author names: 渡邉 洸, 越前 功, 山岸 順一 (others stay in Latin script).
- Font: Noto Sans JP (with Outfit for Latin), `word-break: auto-phrase` for natural Japanese line breaks.

## Controls

- → / Space / Enter / PageDown: next **click** (build step) or next slide. ← / PageUp: back one click. ↓ / ↑: jump to next / previous slide, skipping builds. Home / End: first / last.
- Build steps (`data-step="n"` in `slides.js`): slide 3 (2 clicks), 9 (1), 11 (1), 13 (1), 16 (2). In the speaker notes, paragraphs starting with `[click]` mark where to click; the notes header shows `click n / m`.
- L: switch English ⇄ 日本語. F: full screen. O: outline (with planned start times). R: replay entrance animation. P: print / Save as PDF (one 16:9 page per slide).
- N: speaker notes (English script + likely Q&A on the last slide), T: rehearsal timer — **localhost only** (or add `?presenter=1`).
- `?motion=off` or the OS reduced-motion setting disables animation. URL hash (`#7`) links to a slide.

## Files

- `slides.js` — content, timing, speaker notes, chart helpers, authors
- `deck.css` — appearance
- `deck.js` — navigation, notes, timer, print, author-photo fallback
- `assets/` — `fig-roc.jpg` (paper Fig. 2 left), `dfki-logo-full.png`, `rptu-logo.png`, `nii-logo.png` (provided by Ko; `dfki-logo.svg` is no longer used), `qr-slides.svg` (QR to this deck), `authors/`
