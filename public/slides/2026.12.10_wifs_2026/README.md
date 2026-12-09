# Face-Quality Evidence for Black-Box Deepfake Detector Failures · WIFS 2026 · 2026.12.10

IEEE WIFS 2026 (Thursday morning session, Sakura Hall, Tohoku University Katahira Campus, Sendai).
Standalone HTML/CSS/JS deck served from `/slides/2026.12.10_wifs_2026/index.html`; copied into `out/` by the static export. No build step.

- 22 slides, **English ⇄ 日本語** (button `日本語 / English` in the toolbar, the **L** key, or `?lang=ja` / `?lang=en` in the URL; the choice is remembered in this browser). Slot: 20 min = **~15 min talk + 5 min Q&A**. Planned speaking time **13:30** (appendix not counted) (per-slide minutes in `slides.js`).
- Content follows the camera-ready paper (Naga, Guzhov, Watanabe, Dengel, Echizen, Yamagishi, Wirth). Every number comes from the paper; each slide's `sources` names the section/table.
- Design: white canvas, coral accent `#e2574c`, Outfit + DM Mono — modelled on a clean conference title slide (badge + meta line, short red rule, red keyword in the title, author superscripts, affiliation list, logo row).
- Charts (per-generator recall, Fig. 1 heatmap, MNW dot matrix) are drawn natively in `slides.js` from the paper's numbers. Only the ROC curve (`assets/fig-roc.jpg`) is a crop of paper Fig. 2 (left).
- Fills the whole window: the 1600 × 900 design grows on its long axis to match the window ratio (no letterbox). The toolbar is hidden in full screen (F or the browser's own full screen).
- Aspect ratio: the “Ratio” button (or key **A**) cycles Fit window → 16:9 → 16:10 → 4:3. Fit fills the window; a fixed ratio keeps that shape and letterboxes in light grey. The choice is remembered and can be set in the URL (`?ratio=16-9`, `16-10`, `4-3`); print / PDF uses the same page shape.
- Footer on every slide except the cover: event name, section progress, DFKI / RPTU / NII logos, page number (also in print/PDF).
- Animations (original drawings; slide 4 also uses the two provided clips): slide 2 opens on the Brad Pitt case alone, then on click shows all four cases; slide 5 three schematic cards (Grad-CAM-style heatmap blocked by a locked detector; real and fake getting the same single FIQA score — values illustrative; a whole 28-measure OFIQ profile next to the score); slide 3 SYNTHETIQ VISION flow (upload → scan → per-frame scores); slide 4 a face-swap enrollment video travelling into the black-box detector, which returns only a confident fake score (0.98, illustrative) — “but why?”; slide 6 OFIQ face scan; slide 8 lip-sync / face-swap / avatar mini-animations; slide 9 data flowing through the pipeline; slides 10–14 bars growing on click and count-up numbers; slide 12 heatmap cascade with plain-language column groups + three schematic faces (real / caught / missed avatar: natural jitter vs. blurrier vs. crisp and too regular, with head-yaw traces — illustration, not data); slide 21 (appendix) MNW breakdown; slide 16 hold-out diagram (LOGO vs. LGFO).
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
1 cover · 2 real cases (one case, then all four) · 3 a practical answer from NII: SYNTHETIQ VISION · 4 black box (fake enrollment video → confident score → "but why?") · 5 research gap (saliency / FIQA / our idea) · 6 OFIQ · 7 research questions RQ1–RQ3 · 8 dataset comparison (lip-sync / avatar / face-swap) · 9 pipeline (same frames, four splits) ·
10 SynthetiQ Vision v2 audit ("strong on lip-sync, blind on avatars") · 11 bridge → RQ1 · 12 RQ1 fingerprints · 13 bridge → RQ2 · 14 RQ2 "the missed fakes come back" ·
15 bridge → RQ3 · 16 RQ3 "transfers within a family, reverses on an unseen family" · 17 discussion · 18 conclusion (three findings, one per RQ) · 19 thank you + authors · **appendix** (0 min, for Q&A): 20 two ways to read the evidence (LightGBM profile vs. GRU sequence) · 21 open detector (Xception) and in-the-wild (MNW) checks · 22 what still needs to be done.

Only content from the WIFS paper is used, **except slide 2** (added on request): four real cases, checked against news reports — Arup video call (Hong Kong, 2024), the fake-Brad-Pitt scam (France, 2025), deepfake job candidates in remote hiring (CNBC, 8 Apr 2025: Pindrop's “Ivan X”, Gartner's forecast of 1 in 4 candidates fake by 2028; background: KnowBe4's North Korean fake IT hire, Jul 2024, and the FBI IC3 warning, Jun 2022), and contested video: the fake Zelensky surrender video (Mar 2022) and Mendones v. Cushman & Wakefield (Cal. Super. Ct., 9 Sep 2025; deepfake video testimony, case dismissed). Earlier details —
Arup, Hong Kong (Jan 2024 call; HK$200M ≈ US$25.6M in 15 transfers to five accounts; reported by Hong Kong Police Feb 2024, confirmed by Arup May 2024; SCMP, CNN) and
the fake-Brad-Pitt romance scam, France (€830,000 over ~18 months with AI-generated photos/video; TF1 “Sept à Huit”, Jan 2025; Euronews, Fortune). Sources are listed in the slide's notes.
Illustrations there are original drawings (no photos of real people).
Also added on request, slide 3: SYNTHETIQ VISION background — AI-based fake-face-video detection proposed by the NII team (2018; JST interview), SYNTHETIQ released by NII's Global Research Center for Synthetic Media (NII press release, 22 Sep 2021), adopted by CyberAgent for celebrity deepfake detection, Japan's first practical deployment, and licensed to several Japanese companies (NII press release, 13 Jan 2023; JST A-STEP), Web API, fully automatic, robust to compression / down-conversion (MIC White Paper 2023), training data and algorithm not public. Only “v2 returns per-frame fake scores and frame indices” comes from the paper (§III-A); no v2-specific features are claimed. The right half of that slide shows the user-guide example image (real face in a green box, fake in a red box).
Slide 4 uses two short clips provided by Ko (`assets/video/real.mp4`, `assets/video/fake-faceswap.mp4` — a real video and a SimSwap face-swap; cropped to 360×360, no audio); the scores shown there are illustrative, not detector outputs on those clips.
Also added on request, slide 6: OFIQ provenance — led by BSI (Germany, since 2020), designed for enrolling passport / ID-document reference images (ISO/IEC 29794-5 use case 1),
maintained with eu-LISA since 2024 and aligned with the EU Entry/Exit System requirements (sources: bsi.bund.de/dok/OFIQ-e, eulisa.europa.eu …/ofiq, eu-LISA OFIQ FAQ).
BSI does not state that OFIQ is deployed in German passport offices or in the EES, so the slide says “designed for” / “follows the requirements”, not “used in”. Still **not** taken from the defense deck: its different numbers
(e.g. +39%, ~1/3 blurrier, −62%, recall 0.678 / specificity 0.827), confusion-matrix counts, the HelloMeme example, the evidence bank / precedent retrieval / SHAP part (RQ4),
OFIQ-only ablation and licence details. Metric definitions on slides 10 and 13 (AUC, recall, specificity, Youden's J = TPR − FPR) are explanations of terms the paper uses.

## Japanese version

- Every visible string in `slides.js` is written as `L('English', '日本語')`; each slide's `html` is a function that deck.js re-runs when the language changes, so layout, animations and click builds are identical in both languages. The current slide and click state are kept when switching.
- Slide titles (outline) are `title: ['English', '日本語']`; speaker notes are `notes: { en: [...], ja: [...] }` — in Japanese mode the notes show the Japanese translation with the English script underneath.
- Toolbar, outline, notes and footer labels are in `UI` at the top of `deck.js`.
- Family names in Japanese: リップシンク / フェイススワップ / アバター. Japanese author names: 渡邉 洸, 越前 功, 山岸 順一 (others stay in Latin script).
- Font: Noto Sans JP (with Outfit for Latin), `word-break: auto-phrase` for natural Japanese line breaks.

## Controls

- → / Space / Enter / PageDown: next **click** (build step) or next slide. ← / PageUp: back one click. ↓ / ↑: jump to next / previous slide, skipping builds. Home / End: first / last.
- Build steps (`data-step="n"` in `slides.js`): slide 2 (1), 10 (1), 12 (1), 14 (1), 16 (2). In the speaker notes, paragraphs starting with `[click]` mark where to click; the notes header shows `click n / m`.
- L: switch English ⇄ 日本語. F: full screen. O: outline (with planned start times). R: replay entrance animation. P: print / Save as PDF (one 16:9 page per slide).
- N: speaker notes (English script + likely Q&A on the last slide), T: rehearsal timer — **localhost only** (or add `?presenter=1`).
- `?motion=off` or the OS reduced-motion setting disables animation. URL hash (`#7`) links to a slide.

## Files

- `slides.js` — content, timing, speaker notes, chart helpers, authors
- `deck.css` — appearance
- `deck.js` — navigation, notes, timer, print, author-photo fallback
- `assets/` — `fig-roc.jpg` (paper Fig. 2 left), `dfki-logo-full.png`, `rptu-logo.png`, `nii-logo.png` (provided by Ko; `dfki-logo.svg` is no longer used), `case-mint-pitt.jpg` (Mint graphic of the AI-generated “Brad Pitt” hospital photos — provided by Ko, slide 2 opening view), `case-cnn-arup.jpg` (screenshot of CNN, 4 Feb 2024, edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk — provided by Ko, cited on slide 2), `case-bbc-pitt.jpg` (screenshot of BBC News, 15 Jan 2025, bbc.com/news/articles/ckgnz8rw1xgo — provided by Ko, cited on slide 2), `case-nbc-court.jpg` (screenshot of NBC News, 2025, nbcnews.com/…/rcna235976 — provided by Ko, cited on slide 2), `cyberagent-logo.png` (provided by Ko, slide 3 timeline), `sv-guide-example.jpg` (real / fake example from the SYNTHETIQ VISION API User Guide, provided by Ko, slide 3), `qr-slides.svg` (QR to this deck), `video/` (slide 4 clips + posters), `authors/`
