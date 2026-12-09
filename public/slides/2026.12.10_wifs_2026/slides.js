// IEEE WIFS 2026 · Thursday morning session · 2026.12.10 · Sakura Hall, Tohoku University (Sendai)
// "Face-Quality Evidence for Diagnosing and Recovering Black-Box Deepfake Detector Failures"
// Content, timing (15 min talk / 5 min Q&A) and speaker notes. Edit here; no build step needed.
// Every number on the slides is taken from the camera-ready paper (section noted in each slide's `sources`).
//
// Bilingual: every visible string is written as L('English', '日本語').
// `html` is a function, re-run by deck.js whenever the language is switched (button / L key / ?lang=ja).

let lang = 'en';
export const setLang = (value) => { lang = value === 'ja' ? 'ja' : 'en'; };
export const getLang = () => lang;
const L = (en, ja) => (lang === 'ja' ? ja : en);

const asset = (name) => `assets/${name}`;
const paper = (en, ja) => ({ en, ja });

/* ── Small building blocks ──────────────────────────────────────────── */
const head = (eyebrow, title, lede = '') => `
  <header class="slide-head reveal">
    <p class="eyebrow">${eyebrow}</p>
    <span class="rule" aria-hidden="true"></span>
    <h2>${title}</h2>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
  </header>`;

const takeaway = (text) => `<p class="takeaway reveal"><span aria-hidden="true">→</span><span>${text}</span></p>`;
// Same, but appears on a click (build step n).
const takeawayAt = (n, text) => `<p class="takeaway" data-step="${n}"><span aria-hidden="true">→</span><span>${text}</span></p>`;
// Number that counts up when it becomes visible (final value is the static text for print / no-JS).
const count = (to, { dec = 0, suffix = '', from = 0, delay = 300, sep = false } = {}) =>
  `<span class="count" data-to="${to}" data-from="${from}" data-dec="${dec}" data-suffix="${suffix}" data-delay="${delay}"${sep ? ' data-sep="1"' : ''}>${sep ? Number(to).toLocaleString('en-US') : Number(to).toFixed(dec)}${suffix}</span>`;

const famNames = {
  'Lip-sync': ['lip', 'リップシンク'], 'Face-swap': ['swap', 'フェイススワップ'],
  Avatar: ['avatar', 'アバター'], Real: ['real', '本物']
};
const famLabel = (name) => L(name, famNames[name][1]);
const fam = (name) => `<span class="fam ${famNames[name][0]}">${famLabel(name)}</span>`;

/* ── Grouped bar chart (SVG) ─────────────────────────────────────────── */
// groups: [{ name, n }], series: [{ label, cls, values: [] }], bands: [{ label, from, to, cls }]
function barChart({ groups, series, bands = [], w = 900, h = 430, labelAll = true, stepAll = 0, stepFrom = 0 }) {
  const ml = 70, mr = 8, mt = 64, mb = 70;
  const iw = w - ml - mr, ih = h - mt - mb;
  const gw = iw / groups.length;
  const gap = series.length > 1 ? 8 : 6;
  const bw = Math.min(50, (gw - 26 - gap * (series.length - 1)) / series.length);
  const y = (v) => mt + ih * (1 - v);
  let out = `<svg class="chart bars" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">`;
  bands.forEach((b) => {
    const x0 = ml + b.from * gw, x1 = ml + (b.to + 1) * gw;
    out += `<rect class="band ${b.cls}" x="${x0 + 2}" y="${mt - 60}" width="${x1 - x0 - 4}" height="${ih + 60}" rx="8"/>`;
    out += `<text class="band-label" x="${(x0 + x1) / 2}" y="${mt - 36}" text-anchor="middle">${b.label}</text>`;
  });
  [0, 0.25, 0.5, 0.75, 1].forEach((t) => {
    out += `<line class="grid${t === 0 ? ' base' : ''}" x1="${ml}" x2="${w - mr}" y1="${y(t)}" y2="${y(t)}"/>`;
    out += `<text class="tick" x="${ml - 10}" y="${y(t) + 5}" text-anchor="end">${{ 0: '0', 0.25: '0.25', 0.5: '0.50', 0.75: '0.75', 1: '1.00' }[t]}</text>`;
  });
  groups.forEach((g, gi) => {
    const total = bw * series.length + gap * (series.length - 1);
    const x0 = ml + gi * gw + (gw - total) / 2;
    series.forEach((s, si) => {
      const v = s.values[gi];
      const x = x0 + si * (bw + gap);
      const st = stepAll ? ` data-step="${stepAll}"` : stepFrom && si >= 1 ? ` data-step="${stepFrom}"` : '';
      out += `<rect class="bar ${s.cls}"${st} style="--d:${(gi * series.length + si) * 45}ms" x="${x}" y="${y(v)}" width="${bw}" height="${ih * v}" rx="3"/>`;
      if (labelAll || si === series.length - 1) {
        out += `<text class="val ${s.cls}${series.length > 1 ? ' sm' : ''}"${st} style="--d:${(gi * series.length + si) * 45 + 300}ms" x="${x + bw / 2}" y="${y(v) - 8}" text-anchor="middle">${v.toFixed(2)}</text>`;
      }
    });
    out += `<text class="gname" x="${ml + gi * gw + gw / 2}" y="${mt + ih + 28}" text-anchor="middle">${g.name}</text>`;
    if (g.n) out += `<text class="gn" x="${ml + gi * gw + gw / 2}" y="${mt + ih + 52}" text-anchor="middle">n = ${g.n}</text>`;
  });
  out += `<text class="axis-title" transform="translate(14 ${mt + ih / 2}) rotate(-90)" text-anchor="middle">${L('Recall', '再現率')}</text>`;
  return `${out}</svg>`;
}

const generators = [
  { name: 'Diff2Lip', n: 186 }, { name: 'LatentSync', n: 268 }, { name: 'FaceFusion', n: 208 },
  { name: 'HelloMeme', n: 236 }, { name: 'LivePortrait', n: 243 }, { name: 'Memo', n: 234 }
];
const familyBands = () => [
  { label: famLabel('Lip-sync'), from: 0, to: 1, cls: 'lip' },
  { label: famLabel('Face-swap'), from: 2, to: 2, cls: 'swap' },
  { label: famLabel('Avatar'), from: 3, to: 5, cls: 'avatar' }
];
const recall = {
  sv: [0.99, 0.94, 0.78, 0.45, 0.40, 0.49],
  lgbm: [0.99, 0.94, 0.79, 0.83, 0.63, 0.72],
  gru: [0.99, 0.95, 0.79, 0.79, 0.57, 0.68]
};

/* ── Heatmap of family-level OFIQ shifts (Fig. 1) ───────────────────── */
const heatCols = () => L(
  ['Eye distance', 'Head yaw', 'Opening', 'Variation', 'Sharpness', 'Overall quality'],
  ['目の間隔', '首振り', '開き', '変動', '鮮鋭度', '統合品質']
);
const heatGroups = () => [
  { cls: 'motion', n: 2, t: L('Variation over time', '時間変動（揺れ）') },
  { cls: 'mouth', n: 2, t: L('Mouth', '口元') },
  { cls: 'image', n: 2, t: L('Image', '画質') }
];
const heatRows = [
  { name: 'Avatar', cls: 'avatar', v: [-50, -65, 16, -10, -31, -9] },
  { name: 'Lip-sync', cls: 'lip', v: [-54, -71, 27, -30, -36, -11] },
  { name: 'Face-swap', cls: 'swap', v: [-50, -72, 1, -1, 0, 64] }
];
function mix(a, b, t) {
  const pa = a.match(/\w\w/g).map((x) => parseInt(x, 16));
  const pb = b.match(/\w\w/g).map((x) => parseInt(x, 16));
  return `rgb(${pa.map((c, i) => Math.round(c + (pb[i] - c) * t)).join(',')})`;
}
function heatmap() {
  const cell = (v, i) => {
    const t = Math.min(1, Math.abs(v) / 72);
    const bg = v < 0 ? mix('ffffff', '3f6fb5', t) : mix('ffffff', 'e2574c', t);
    const dark = t > 0.55;
    return `<td style="background:${bg};--d:${i * 40}ms" class="${dark ? 'dark' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}</td>`;
  };
  let k = 0;
  return `<table class="heatmap reveal">
    <colgroup><col class="hm-c0">${'<col>'.repeat(6)}</colgroup>
    <thead><tr class="hm-groups"><th></th>${heatGroups().map((g) => `<th colspan="${g.n}" class="hg ${g.cls}"><span>${g.t}</span></th>`).join('')}</tr>
    <tr><th></th>${heatCols().map((c, i) => `<th class="${i < 2 ? 'temporal' : ''}">${c}</th>`).join('')}</tr></thead>
    <tbody>${heatRows.map((r) => `<tr class="row-${r.cls}"><th>${fam(r.name)}</th>${r.v.map((v) => cell(v, k++)).join('')}</tr>`).join('')}</tbody>
  </table>
  <div class="heat-legend reveal"><span class="neg">${L('− lower than real', '− 本物より低い')}</span><span class="bar-scale" aria-hidden="true"></span><span class="pos">${L('higher than real +', '本物より高い +')}</span><span class="unit">${L('% vs. real videos · test split', '本物との差（%）· テストデータ')}</span></div>`;
}

/* ── MNW dot matrix (Table V) ────────────────────────────────────────── */
const mnwCats = () => [
  { label: L('Likely manipulated', '改ざんの可能性が高い'), n: 11, cls: 'manip', flags: [8, 7, 6] },
  { label: L('Likely authentic', '本物の可能性が高い'), n: 3, cls: 'auth', flags: [3, 1, 0] },
  { label: L('Inconsistent', '判定が分かれる'), n: 4, cls: 'incons', flags: [3, 2, 2] }
];
function mnwMatrix() {
  const cats = mnwCats();
  const models = ['SV v2', 'OFIQ+SV LightGBM', 'OFIQ+SV GRU'];
  const header = `<div class="mnw-row mnw-head"><span></span>${cats.map((c) => `<span>${c.label}<em>n = ${c.n}</em></span>`).join('')}</div>`;
  const rows = models.map((m, mi) => `<div class="mnw-row"><span class="mnw-model">${m}</span>${cats.map((c) => {
    const dots = Array.from({ length: c.n }, (_, i) => `<i class="${i < c.flags[mi] ? 'on' : ''}" style="--j:${mi * 6 + i}"></i>`).join('');
    return `<span class="dots ${c.cls}">${dots}<b>${c.flags[mi]}/${c.n}</b></span>`;
  }).join('')}</div>`).join('');
  return `<div class="mnw reveal">${header}${rows}</div>`;
}

/* ── Animated illustrations (schematic, original drawings) ──────────── */
// A simple generic face. cls picks the animation in deck.css (lip / avatar / still).
const faceSVG = (cls) => `<svg class="face-svg ${cls}" viewBox="0 0 120 130" aria-hidden="true">
  <path class="f-shoulders" d="M14 130c4-20 22-30 46-30s42 10 46 30"/>
  <g class="head-g">
    <ellipse class="f-head" cx="60" cy="60" rx="34" ry="42"/>
    <path class="f-hair" d="M26 56c0-26 15-40 34-40s34 14 34 40c-7-12-19-17-34-17s-27 5-34 17z"/>
    <g class="f-feat">
      <g class="f-eyes"><ellipse cx="47" cy="60" rx="3.6" ry="3.8"/><ellipse cx="73" cy="60" rx="3.6" ry="3.8"/></g>
      <path class="f-brows" d="M40 51h13M67 51h13"/>
      <path class="f-nose" d="M60 63v11l-4 2"/>
      <ellipse class="f-mouth" cx="60" cy="86" rx="9" ry="2.4"/>
    </g>
  </g>
</svg>`;
// Face swap: same head, hair and lighting; the inner face (identity) alternates.
const swapSVG = `<svg class="face-svg swap" viewBox="0 0 120 130" aria-hidden="true">
  <path class="f-shoulders" d="M14 130c4-20 22-30 46-30s42 10 46 30"/>
  <ellipse class="f-head" cx="60" cy="60" rx="34" ry="42"/>
  <path class="f-hair" d="M26 56c0-26 15-40 34-40s34 14 34 40c-7-12-19-17-34-17s-27 5-34 17z"/>
  <g class="id-a">
    <ellipse class="f-inner" cx="60" cy="68" rx="25" ry="27"/>
    <g class="f-eyes"><ellipse cx="47" cy="60" rx="3.6" ry="3.8"/><ellipse cx="73" cy="60" rx="3.6" ry="3.8"/></g>
    <path class="f-brows" d="M40 51h13M67 51h13"/><path class="f-nose" d="M60 63v11l-4 2"/>
    <path class="f-smile" d="M51 84q9 6 18 0"/>
  </g>
  <g class="id-b">
    <ellipse class="f-inner b" cx="60" cy="68" rx="25" ry="27"/>
    <g class="f-glasses"><circle cx="47" cy="60" r="7"/><circle cx="73" cy="60" r="7"/><path d="M54 60h12"/></g>
    <g class="f-eyes"><ellipse cx="47" cy="60" rx="2.6" ry="2.6"/><ellipse cx="73" cy="60" rx="2.6" ry="2.6"/></g>
    <path class="f-brows thick" d="M39 49l14 2M67 51l14-2"/><path class="f-nose" d="M60 62v12h-5"/>
    <path class="f-smile" d="M52 87h16"/>
  </g>
</svg>`;
// A still portrait (the avatar's single source image).
const portraitSVG = `<svg class="portrait-svg" viewBox="0 0 60 70" aria-hidden="true">
  <rect x="2" y="2" width="56" height="66" rx="5"/>
  <ellipse class="f-head" cx="30" cy="31" rx="13" ry="16"/>
  <path class="f-hair" d="M17 29c0-10 6-15 13-15s13 5 13 15c-3-5-7-7-13-7s-10 2-13 7z"/>
  <path class="f-shoulders" d="M10 68c2-9 10-14 20-14s18 5 20 14"/>
</svg>`;

// OFIQ face scan: landmarks, inter-eye distance, mouth state, yaw, scan line.
const lmPts = [[114, 140], [138, 140], [162, 140], [186, 140], [150, 168], [134, 190], [166, 190], [150, 197], [96, 166], [204, 166], [150, 216], [150, 124]];
const scanSVG = () => `<svg class="scan-svg" viewBox="0 0 300 290" aria-hidden="true">
  <defs>
    <linearGradient id="scan-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2574c" stop-opacity="0"/><stop offset="1" stop-color="#e2574c" stop-opacity=".32"/></linearGradient>
    <clipPath id="scan-clip"><rect x="16" y="14" width="268" height="262" rx="18"/></clipPath>
  </defs>
  <rect class="scan-bg" x="16" y="14" width="268" height="262" rx="18"/>
  <g clip-path="url(#scan-clip)">
    <path class="sf-shoulders" d="M58 300c8-36 44-52 92-52s84 16 92 52"/>
    <ellipse class="sf-head" cx="150" cy="148" rx="64" ry="80"/>
    <path class="sf-hair" d="M86 138c0-46 27-70 64-70s64 24 64 70c-13-21-35-31-64-31s-51 10-64 31z"/>
    <g class="sf-feat">
      <ellipse class="sf-eye" cx="126" cy="140" rx="6" ry="6.4"/><ellipse class="sf-eye" cx="174" cy="140" rx="6" ry="6.4"/>
      <path class="sf-brow" d="M113 124h24M163 124h24"/>
      <path class="sf-nose" d="M150 146v22l-7 4"/>
      <ellipse class="sf-mouth" cx="150" cy="192" rx="17" ry="5"/>
      <g class="lm">${lmPts.map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="3.2" style="--j:${j}"/>`).join('')}</g>
      <g class="m-ied"><path class="draw" d="M126 108v10M174 108v10M126 113h48"/><text x="150" y="103">${L('inter-eye distance', '目の間隔')}</text></g>
      <g class="m-mouth"><path class="draw" d="M196 183v18M192 183h8M192 201h8"/><text x="204" y="196">${L('mouth', '口')}</text></g>
    </g>
    <rect class="scan-line" x="16" y="14" width="268" height="46" fill="url(#scan-grad)"/>
  </g>
  <path class="scan-corners" d="M16 50V30a16 16 0 0 1 16-16h20M248 14h20a16 16 0 0 1 16 16v20M284 240v20a16 16 0 0 1-16 16h-20M52 276H32a16 16 0 0 1-16-16v-20"/>
  <g class="m-yaw"><path d="M112 40q38-14 76 0"/><path d="M182 34l7 6-9 3"/><text x="150" y="30">${L('head yaw', '首振り（ヨー）')}</text></g>
</svg>`;

// Head yaw over time: natural jitter vs. the unnaturally regular motion of missed avatars (schematic).
/* RQ1: real vs. caught vs. missed avatar — schematic faces + head-yaw traces (illustration, not data) */
function avatarTrio() {
  let seed = 11;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  const trace = (noise, amp, per) => Array.from({ length: 34 }, (_, i) => [4 + i * 152 / 33, 22 + Math.sin(i / per) * amp + rnd() * noise])
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const cards = [
    { k: 'real', lab: L('Real video', '本物の動画'), n: '', d: trace(22, 5, 3), cap: L('natural jitter', '自然に揺れる') },
    { k: 'caught', lab: L('Caught avatar', '検出されたアバター'), n: 318, d: trace(9, 6, 3.4), cap: L('softer, still moves', 'ややぼやけ、揺れもある') },
    { k: 'missed', lab: L('Missed avatar', '見逃されたアバター'), n: 395, d: trace(0, 3, 4.5), cap: L('crisp, too regular', 'くっきり、揺れが規則的') }
  ];
  return `<div class="trio">${cards.map((c, i) => `
    <div class="tr-card ${c.k}">
      <p class="tr-lab">${c.lab}</p>
      <p class="tr-n">${c.n ? count(c.n, { delay: 200 + i * 150 }) : '<span class="ref">' + L('reference', '比較の基準') + '</span>'}</p>
      <svg class="tr-face" viewBox="0 0 120 104" aria-hidden="true">
        <defs><clipPath id="trc${i}"><rect x="2" y="2" width="116" height="100" rx="10"/></clipPath>
          <filter id="trb${i}"><feGaussianBlur stdDeviation="${c.k === 'caught' ? 1.6 : 0}"/></filter></defs>
        <rect class="tr-bg" x="2" y="2" width="116" height="100" rx="10"/>
        <g clip-path="url(#trc${i})"><g class="hd"${c.k === 'caught' ? ` filter="url(#trb${i})"` : ''}>${miniFace(60, 52, 2.3)}</g></g>
        ${c.k === 'missed' ? '<g class="spark"><path d="M98 18l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/><path d="M22 70l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>' : ''}
      </svg>
      <svg class="tr-trace" viewBox="0 0 160 44" aria-hidden="true"><path class="tr-ax" d="M4 40h152"/><path class="tr-line" d="${c.d}"/></svg>
      <p class="tr-cap">${c.cap}</p>
    </div>`).join('')}</div>`;
}
function yawSchematic() {
  const w = 520, h = 150, n = 60;
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  const real = Array.from({ length: n }, (_, i) => [20 + i * (w - 40) / (n - 1), 52 + Math.sin(i / 5) * 12 + rnd() * 26]);
  const fake = Array.from({ length: n }, (_, i) => [20 + i * (w - 40) / (n - 1), 112 + Math.sin(i / 6) * 4]);
  const d = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return `<svg class="yaw-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <line class="ax" x1="20" y1="${h - 8}" x2="${w - 10}" y2="${h - 8}"/>
    <text class="ax-t" x="${w - 10}" y="${h - 14}" text-anchor="end">${L('time →', '時間 →')}</text>
    <path class="yaw real" d="${d(real)}"/>
    <path class="yaw fake" d="${d(fake)}"/>
    <text class="lab real" x="24" y="22">${L('Real video — natural jitter', '本物 — 自然な揺れ')}</text>
    <text class="lab fake" x="24" y="92">${L('Missed avatar — too regular', '見逃されたアバター — 規則的すぎる')}</text>
  </svg>`;
}



/* ── Case illustrations (original schematic drawings, no real people) ── */
const miniFace = (x, y, s = 1, cls = '') => `<g class="mface ${cls}" transform="translate(${x} ${y}) scale(${s})">
  <path class="mf-sh" d="M-22 34c3-12 12-18 22-18s19 6 22 18"/><ellipse class="mf-head" cx="0" cy="0" rx="13" ry="16"/>
  <path class="mf-hair" d="M-13-2c0-10 6-15 13-15s13 5 13 15c-3-5-7-7-13-7s-10 2-13 7z"/>
  <circle class="mf-eye" cx="-5" cy="0" r="1.6"/><circle class="mf-eye" cx="5" cy="0" r="1.6"/><path class="mf-mouth" d="M-4 8h8"/></g>`;
// slide 5: why existing explanations fall short — three small schematic illustrations
const gapSaliency = () => `<svg class="gap-svg sal" viewBox="0 0 160 108" aria-hidden="true">
  <defs><radialGradient id="heatA"><stop offset="0" stop-color="#e2574c" stop-opacity=".95"/><stop offset=".45" stop-color="#f5a623" stop-opacity=".7"/><stop offset="1" stop-color="#f5d76e" stop-opacity="0"/></radialGradient>
    <clipPath id="clipSal"><rect x="2" y="4" width="82" height="100" rx="8"/></clipPath></defs>
  <rect class="g-tile" x="2" y="4" width="82" height="100" rx="8"/>
  <g clip-path="url(#clipSal)">${miniFace(43, 50, 1.9)}
  <g class="heat"><ellipse cx="43" cy="66" rx="22" ry="14" fill="url(#heatA)"/><ellipse cx="34" cy="49" rx="12" ry="10" fill="url(#heatA)" opacity=".75"/></g></g>
  <path class="g-dash" d="M120 54H92"/><path class="g-head" d="M96 49l-6 5 6 5"/>
  <g class="g-cross"><path d="M100 46l12 16M112 46l-12 16"/></g>
  <rect class="g-box" x="122" y="30" width="36" height="48" rx="7"/>
  <g class="g-lock"><rect x="131" y="52" width="18" height="14" rx="3"/><path d="M134 52v-5a6 6 0 0 1 12 0v5"/></g>
  <text class="g-lab" x="140" y="92">${L('internals', '内部')}</text>
</svg>`;
const gapFiqa = () => `<svg class="gap-svg fiqa" viewBox="0 0 160 108" aria-hidden="true">
  ${[[4, 'real', L('real', '本物'), 0.71], [84, 'fake', L('fake', '偽物'), 0.72]].map(([x, k, lab, v], i) => `
    <g class="fq ${k}" style="--k:${i}">
      <defs><clipPath id="clipFq${i}"><rect x="${x}" y="4" width="72" height="56" rx="8"/></clipPath></defs>
      <rect class="g-tile" x="${x}" y="4" width="72" height="56" rx="8"/>
      <g clip-path="url(#clipFq${i})">${miniFace(x + 36, 33, 1.25)}</g>
      <rect class="fq-tag" x="${x + 72 - 34}" y="8" width="30" height="14" rx="3"/><text class="fq-tl" x="${x + 72 - 19}" y="18.5">${lab}</text>
      <path class="fq-arrow" d="M${x + 36} 62v7"/>
      <g class="fq-num"><rect x="${x + 10}" y="70" width="52" height="22" rx="6"/><text x="${x + 36}" y="86">${v.toFixed(2)}</text></g>
    </g>`).join('')}
  <text class="fq-eq" x="80" y="87">≈</text>
  <text class="fq-one" x="80" y="106">${L('only ONE number each', '出力は1つの数値だけ')}</text>
</svg>`;
const gapOfiq = () => `<svg class="gap-svg ofq" viewBox="0 0 160 108" aria-hidden="true">
  <defs><clipPath id="clipOq"><rect x="2" y="4" width="62" height="74" rx="8"/></clipPath></defs>
  <rect class="g-tile" x="2" y="4" width="62" height="74" rx="8"/>
  <g clip-path="url(#clipOq)">${miniFace(33, 42, 1.45)}<rect class="oq-scan" x="2" y="6" width="62" height="3" rx="1.5"/></g>
  ${[0.82, 0.35, 0.66, 0.9, 0.28, 0.58, 0.74, 0.44].map((v, i) => `<rect class="oq-bar${i === 1 || i === 4 ? ' hi' : ''}" style="--k:${i}" x="${74 + i * 10.5}" y="${76 - 66 * v}" width="7" height="${66 * v}" rx="2"/>`).join('')}
  <path class="oq-base" d="M72 77h86"/>
  <text class="oq-lab" x="115" y="94">${L('28 OFIQ measures', 'OFIQ の28の計測値')}</text>
  <rect class="oq-chip" x="2" y="85" width="62" height="19" rx="5"/><text class="oq-ct" x="33" y="98.5">${L('score 0.07', 'スコア 0.07')}</text>
</svg>`;
const callSVG = () => `<svg class="call-svg" viewBox="0 0 220 150" aria-hidden="true">
  <rect class="call-frame" x="2" y="2" width="216" height="146" rx="10"/>
  ${[[10, 10, 'fake', 'CFO'], [114, 10, 'fake', ''], [10, 76, 'fake', ''], [114, 76, 'you', '']].map(([x, y, kind, lab], i) => `
    <g class="tile ${kind}" style="--t:${i}">
      <rect x="${x}" y="${y}" width="96" height="62" rx="6"/>
      ${miniFace(x + 48, y + 26, 0.95)}
      ${kind === 'fake' ? `<g class="fake-tag"><rect x="${x + 4}" y="${y + 4}" width="${lab ? 64 : 40}" height="14" rx="3"/><text x="${x + 8}" y="${y + 14.5}">${lab ? `${lab} · ` : ''}FAKE</text></g>` : `<text class="you-lab" x="${x + 6}" y="${y + 15}">${L('employee', '社員')}</text>`}
    </g>`).join('')}
</svg>`;
const chatSVG = () => `<svg class="chat-svg" viewBox="48 0 152 150" aria-hidden="true">
  <rect class="phone" x="62" y="2" width="96" height="146" rx="14"/>
  <rect class="bubble in" x="70" y="16" width="62" height="14" rx="7" style="--t:0"/>
  <g class="bubble-photo" style="--t:1">
    <rect class="photo" x="70" y="36" width="74" height="54" rx="8"/>
    <rect class="bed" x="78" y="66" width="58" height="12" rx="3"/><ellipse class="pillow" cx="88" cy="64" rx="8" ry="4"/>
    ${miniFace(92, 58, 0.42)}
    <rect class="ai-tag" x="114" y="40" width="26" height="12" rx="3"/><text class="ai-txt" x="118" y="49.5">AI</text>
  </g>
  <rect class="bubble in" x="70" y="96" width="70" height="14" rx="7" style="--t:2"/>
  <rect class="bubble out" x="96" y="116" width="54" height="14" rx="7" style="--t:3"/>
  <text class="euro" x="170" y="60" style="--t:4">€</text><text class="euro" x="182" y="88" style="--t:5">€</text><text class="euro" x="168" y="114" style="--t:6">€</text>
</svg>`;


const hireSVG = () => `<svg class="hire-svg" viewBox="0 0 220 150" aria-hidden="true">
  <rect class="cv" x="16" y="10" width="92" height="124" rx="8"/>
  <rect class="cv-photo" x="26" y="20" width="40" height="46" rx="5"/>
  ${miniFace(46, 40, 0.62)}
  <rect class="ai-tag" x="48" y="58" width="24" height="12" rx="3"/><text class="ai-txt" x="52" y="67.5">AI</text>
  <rect class="cv-line" x="26" y="78" width="70" height="6" rx="3"/><rect class="cv-line" x="26" y="92" width="56" height="6" rx="3"/><rect class="cv-line" x="26" y="106" width="64" height="6" rx="3"/>
  <g class="laptop"><rect class="lt-screen" x="124" y="46" width="78" height="54" rx="5"/><path class="lt-base" d="M116 104h94l-6 10h-82z"/>
    <path class="warn" d="M163 58l14 26h-28z"/><text class="warn-x" x="160.5" y="80">!</text></g>
  <g class="checks"><circle cx="134" cy="22" r="7"/><circle cx="152" cy="22" r="7"/><circle cx="170" cy="22" r="7"/><circle cx="188" cy="22" r="7"/>
    <path d="M130.5 22l2.5 2.5 4.5-5M148.5 22l2.5 2.5 4.5-5M166.5 22l2.5 2.5 4.5-5M184.5 22l2.5 2.5 4.5-5"/></g>
</svg>`;
const courtSVG = () => `<svg class="court-svg" viewBox="0 0 220 150" aria-hidden="true">
  <rect class="tv" x="14" y="14" width="128" height="88" rx="8"/>
  ${miniFace(78, 52, 1.05, 'jitter')}
  <g class="stamp"><rect x="30" y="76" width="96" height="18" rx="3"/><text x="78" y="89" text-anchor="middle">DEEPFAKE</text></g>
  <rect class="exh" x="14" y="108" width="62" height="16" rx="3"/><text class="exh-t" x="20" y="120">EXHIBIT</text>
  <rect class="g-base" x="150" y="126" width="60" height="10" rx="3"/>
  <g class="gavel"><g transform="translate(10 8) rotate(-40 182 104)"><rect class="g-handle" x="178" y="58" width="8" height="58" rx="4"/><rect class="g-head" x="160" y="42" width="44" height="22" rx="6"/><rect class="g-band" x="166" y="42" width="5" height="22"/><rect class="g-band" x="193" y="42" width="5" height="22"/></g></g>
</svg>`;

/* ── Research-question bridges (answer → next question) ─────────────── */
const rqList = () => [
  { k: 'RQ1', name: L('Diagnosis', '診断') },
  { k: 'RQ2', name: L('Mitigation', '改善') },
  { k: 'RQ3', name: L('Generalization', '汎化') }
];
const rqChips = (active) => `<div class="rq-chips reveal">${rqList().map((r, i) => `<span class="rq-chip ${i < active ? 'done' : i === active ? 'now' : ''}"><b>${r.k}</b>${r.name}${i < active ? ' ✓' : ''}</span>`).join('')}</div>`;
const bridge = (recap, active, question) => `
  <div class="bridge-body">
    <p class="bridge-k reveal">${rqList()[active].k} · ${rqList()[active].name}</p>
    <p class="bridge-q reveal">${question}</p>
    ${rqChips(active)}
  </div>`;

/* ── Two ways to read the quality evidence (LightGBM vs. GRU) ───────── */
// A small grid stands for "28 OFIQ measures × T frames" (schematic).
const evGrid = (cls, rows = 7, cols = 9) => `<div class="ev-grid ${cls}" style="--cols:${cols}">${Array.from({ length: rows * cols }, (_, i) => `<i style="--c:${i % cols};--r:${Math.floor(i / cols)}"></i>`).join('')}</div>`;
const modelViz = () => `
  <div class="mv-grid">
    <div class="mv-card static reveal">
      <p class="mv-k">${L('Non-temporal · LightGBM', '非時系列 · LightGBM')}</p>
      <h3>${L('One quality profile per video', '動画ごとに1つの品質プロファイル')}</h3>
      <div class="mv-diagram">
        <figure>${evGrid('static')}<figcaption>${L('28 measures × frames', '28 計測値 × フレーム')}</figcaption></figure>
        <span class="mv-arrow" aria-hidden="true"></span>
        <figure class="mv-profile"><div class="prof"><i class="m"></i><i class="sd"></i><i class="sv"></i></div><figcaption>${L('mean · std · SV = 57', '平均・標準偏差・SV = 57')}</figcaption></figure>
        <span class="mv-arrow" aria-hidden="true"></span>
        <figure class="mv-trees"><svg viewBox="0 0 90 60" aria-hidden="true"><g><circle cx="22" cy="10" r="6"/><circle cx="12" cy="32" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="6" cy="52" r="4"/><circle cx="18" cy="52" r="4"/><path d="M22 16 12 27M22 16l10 11M12 37 6 48M12 37l6 11"/></g><g transform="translate(46 0)"><circle cx="22" cy="10" r="6"/><circle cx="12" cy="32" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="26" cy="52" r="4"/><circle cx="38" cy="52" r="4"/><path d="M22 16 12 27M22 16l10 11M32 37l-6 11M32 37l6 11"/></g></svg><figcaption>${L('boosted trees', '勾配ブースティング木')}</figcaption></figure>
        <span class="mv-arrow" aria-hidden="true"></span>
        <span class="mv-out">p(fake)</span>
      </div>
      <ul>
        <li>${L('28 quality measurements per frame → <b>one summary per video</b>', 'フレームごとの 28 計測値 → <b>動画ごとに1つの要約</b>')}</li>
        <li>${L('average quality + how much it <b>fluctuates</b> + the detector\'s score = 57 features', '品質の平均 + どれだけ<b>揺れるか</b>（標準偏差）+ 検出器のスコア = 57 特徴')}</li>
        <li>${L('best held-out AUC among LightGBM, XGBoost, CatBoost and Random Forest', 'LightGBM・XGBoost・CatBoost・ランダムフォレストの中で検証 AUC が最良')}</li>
      </ul>
    </div>
    <div class="mv-card temporal reveal">
      <p class="mv-k">${L('Temporal · GRU', '時系列 · GRU')}</p>
      <h3>${L('Reading the video frame by frame', '動画をフレームごとに読む')}</h3>
      <div class="mv-diagram">
        <figure>${evGrid('temporal')}<figcaption>${L('kept in frame order', 'フレーム順のまま')}</figcaption></figure>
        <span class="mv-arrow" aria-hidden="true"></span>
        <div class="mv-rnn">${['h₁', 'h₂', 'h₃', '…', 'h_T'].map((h, i) => `<span style="--n:${i}">${h}</span>`).join('')}</div>
        <span class="mv-arrow" aria-hidden="true"></span>
        <span class="mv-out">p(fake)</span>
      </div>
      <ul>
        <li>${L('the 28 measures + the frame\'s score, <b>kept in order</b>', '28 計測値 + フレームのスコアを<b>順番どおり</b>に入力')}</li>
        <li>${L('reads <b>how quality changes</b> over time, not just how much', '量だけでなく、<b>品質がどう変化するか</b>を読む')}</li>
        <li>${L('2 layers, hidden 128; packed sequences, so padding cannot influence the hidden state', '2層・隠れ層 128。可変長のまま入力し、パディングが隠れ状態に影響しない')}</li>
      </ul>
    </div>
  </div>`;

/* ── Authors (cover + closing slide) ────────────────────────────────── */
// Photos go in assets/authors/. A missing photo falls back to initials (see deck.js).
export const authors = [
  { name: 'Tenzin Tridhe Naga', short: 'TN', aff: [2], org: 'RPTU', photo: 'authors/tenzin.jpg' },
  { name: 'Andrey Guzhov', short: 'AG', aff: [1], org: 'DFKI', photo: 'authors/guzhov.jpg' },
  { name: 'Ko Watanabe', nameJa: '渡邉 洸', short: 'KW', aff: [1], org: 'DFKI', photo: 'authors/watanabe.jpg', presenter: true },
  { name: 'Andreas Dengel', short: 'AD', aff: [1, 2], org: 'DFKI · RPTU', photo: 'authors/dengel.jpg' },
  { name: 'Isao Echizen', nameJa: '越前 功', short: 'IE', aff: [3], org: 'NII', photo: 'authors/echizen.jpg' },
  { name: 'Junichi Yamagishi', nameJa: '山岸 順一', short: 'JY', aff: [3], org: 'NII', photo: 'authors/yamagishi.jpg' },
  { name: 'Christoph Tobias Wirth', short: 'CTW', aff: [1], org: 'DFKI', photo: 'authors/wirth.jpg' }
];
const authorName = (a) => L(a.name, a.nameJa || a.name);
const affiliations = () => L(
  ['German Research Center for Artificial Intelligence (DFKI), Germany', 'RPTU Kaiserslautern-Landau, Germany', 'National Institute of Informatics (NII), Japan'],
  ['ドイツ人工知能研究センター（DFKI）, ドイツ', 'RPTU カイザースラウテルン＝ランダウ, ドイツ', '国立情報学研究所（NII）, 日本']
);

const titleEn = 'Face-Quality Evidence for Diagnosing and Recovering Black-Box Deepfake Detector Failures';
const titleJa = '顔画像品質エビデンスによるブラックボックス型ディープフェイク検出器の失敗の診断と回復';

const logos = () => `
  <img class="org-logo dfki" src="${asset('dfki-logo-full.png')}" alt="${L('DFKI — German Research Center for Artificial Intelligence', 'DFKI（ドイツ人工知能研究センター）')}" width="581" height="154">
  <img class="org-logo" src="${asset('rptu-logo.png')}" alt="RPTU Kaiserslautern-Landau" width="900" height="357">
  <img class="org-logo nii" src="${asset('nii-logo.png')}" alt="${L('National Institute of Informatics (NII)', '国立情報学研究所（NII）')}" width="405" height="84">`;

const badge = `<div class="badge" aria-label="WIFS 2026">
  <svg viewBox="0 0 48 48" width="58" height="58" aria-hidden="true">
    <path d="M6 16V8a2 2 0 0 1 2-2h8M32 6h8a2 2 0 0 1 2 2v8M42 32v8a2 2 0 0 1-2 2h-8M16 42H8a2 2 0 0 1-2-2v-8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="24" cy="21" r="7" fill="none" stroke="currentColor" stroke-width="3"/>
    <path d="M13 36c2.4-5 6.4-7.4 11-7.4s8.6 2.4 11 7.4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect class="badge-scan" x="8" y="9" width="32" height="3" rx="1.5" fill="#e2574c"/>
  </svg>
  <span class="badge-text"><b>WIFS</b><span>2026</span></span>
</div>`;

/* ── Section map for the footer progress bar ────────────────────────── */
export const sectionNames = () => L(['Motivation', 'Method', 'Results', 'Discussion'], ['背景', '手法', '結果', '考察']);

export const slides = [
  // 1 ─────────────────────────────────────────────
  {
    title: ['Title', '表紙'],
    section: null,
    minutes: 0.5,
    className: 'cover',
    html: () => `
      <a class="cover-qr reveal" href="https://ko-watanabe.github.io/slides/2026.12.10_wifs_2026/index.html" target="_blank" rel="noopener noreferrer">
        <img src="${asset('qr-slides.svg')}" alt="${L('QR code: open these slides', 'QR コード：このスライドを開く')}" width="200" height="200">
        <span class="qr-k">${L('Slides', 'スライド')}</span>
        <span class="qr-url">ko-watanabe.github.io/slides</span>
      </a>
      <div class="cover-head reveal">
        ${badge}
        <p>${L('IEEE International Workshop on Information Forensics and Security<br><span>December 10, 2026 · Sakura Hall, Tohoku University, Sendai, Japan</span>',
              'IEEE 情報フォレンジック・セキュリティ国際ワークショップ（WIFS 2026）<br><span>2026年12月10日 · 東北大学 片平キャンパス さくらホール（仙台）</span>')}</p>
      </div>
      <span class="rule wide reveal" aria-hidden="true"></span>
      <h1 class="reveal">${L(`<span class="accent">Face-Quality Evidence</span> for Diagnosing and Recovering Black-Box Deepfake Detector Failures`,
                              `<span class="accent">顔画像品質エビデンス</span>による<br>ブラックボックス型ディープフェイク<br>検出器の失敗の診断と回復`)}</h1>
      ${L('', `<p class="cover-orig reveal">${titleEn}</p>`)}
      <ul class="cover-people reveal">${authors.map((a, i) => `<li class="${a.presenter ? 'presenter' : ''}" style="--i:${i}"><img src="${asset(a.photo)}" alt="" width="140" height="140" loading="eager"><span class="cp-name">${authorName(a)}<sup>${a.aff.join(',')}</sup></span>${a.presenter ? `<span class="cp-tag">${L('presenter', '発表者')}</span>` : ''}</li>`).join('')}</ul>
      <ol class="cover-affils reveal">${affiliations().map((a, i) => `<li><sup>${i + 1}</sup> ${a}</li>`).join('')}</ol>
      <div class="cover-logos reveal">
        ${logos()}
        <span class="cover-tags"><span>${L('deepfake detection', 'ディープフェイク検出')}</span><span>ISO/IEC 29794-5</span><span>${L('failure diagnosis', '失敗の診断')}</span></span>
      </div>`,
    notes: {
      en: [
        'Good morning, everyone. My name is Ko Watanabe from DFKI.',
        'Today I present joint work with RPTU and the National Institute of Informatics: how standardized face-quality measurements can diagnose — and partly fix — failures of a black-box deepfake detector.'
      ],
      ja: [
        'おはようございます。DFKI の渡邉 洸です。',
        '本日は RPTU と国立情報学研究所との共同研究として、標準化された顔画像品質の計測値を使って、ブラックボックス型ディープフェイク検出器の失敗を診断し、その一部を回復する方法を紹介します。'
      ]
    },
    sources: [paper('Title & author list', 'タイトルと著者一覧')]
  },


  // 2 ─────────────────────────────────────────────
  {
    title: ['Real cases: why explainability matters', '実際の事件：なぜ説明性が重要か'],
    section: 0,
    minutes: 0.75,
    html: () => `
      ${head(L('Motivation', '背景'), L('Deepfakes cost real money — a bare score cannot say <span class="accent">why</span>', 'ディープフェイクの実害 — スコアだけでは<span class="accent">理由</span>が分からない'))}
      <div class="case-stage">
      <div class="case-hero">
        <figure class="hero-img"><img src="${asset('case-mint-pitt.jpg')}" alt="${L('AI-generated images of a fake “Brad Pitt” in a hospital bed, as reported by Mint', 'Mint が報じた、病院のベッドにいる偽の「ブラッド・ピット」の AI 生成画像')}"><figcaption>${L('Image: Mint (livemint.com)', '画像：Mint（livemint.com）')}</figcaption></figure>
        <div class="hero-text">
          <p class="case-when"><span class="case-tag">${L('Impersonation', 'なりすまし')}</span>${L('2025 · France', '2025年 · フランス')}</p>
          <h3><span class="case-amt">€830,000</span>${L(' lost to a fake “Brad Pitt”', 'を偽の「ブラッド・ピット」にだまし取られる')}</h3>
          <p class="case-cite">${L('Source', '出典')}: <a href="https://www.bbc.com/news/articles/ckgnz8rw1xgo" target="_blank" rel="noopener">BBC News, L. Gozzi, 15 Jan 2025</a></p>
        </div>
      </div>
      <div class="cases four brief" data-step="1">
        <article class="case shot reveal">
          <a class="case-art case-shot" href="https://edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk" target="_blank" rel="noopener"><img src="${asset('case-cnn-arup.jpg')}" alt="${L('CNN article: Finance worker pays out $25 million after video call with deepfake chief financial officer', 'CNN の記事：ディープフェイクの「CFO」とのビデオ会議の後、財務担当者が 2,500 万ドルを支払う')}"></a>
          <div class="case-text">
            <p class="case-when"><span class="case-tag">${L('Video meeting', 'ビデオ会議')}</span>${L('2024 · Hong Kong', '2024年 · 香港')}</p>
            <h3><span class="case-amt">${L('US$25.6M', '約 US$2,560万')}</span>${L(' wired — everyone on the call was fake', 'を送金 — 会議の相手は全員偽物')}</h3>
            <p class="case-cite">${L('Source', '出典')}: <a href="https://edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk" target="_blank" rel="noopener">CNN, H. Chen &amp; K. Magramo, 4 Feb 2024</a></p>
          </div>
        </article>
        <article class="case shot reveal">
          <a class="case-art case-shot" href="https://www.bbc.com/news/articles/ckgnz8rw1xgo" target="_blank" rel="noopener"><img src="${asset('case-bbc-pitt.jpg')}" alt="${L('BBC News article: AI Brad Pitt dupes French woman out of €830,000', 'BBC News の記事：AI のブラッド・ピットがフランス人女性から €830,000 をだまし取る')}"></a>
          <div class="case-text">
            <p class="case-when"><span class="case-tag">${L('Impersonation', 'なりすまし')}</span>${L('2025 · France', '2025年 · フランス')}</p>
            <h3><span class="case-amt">€830,000</span>${L(' lost to a fake “Brad Pitt”', 'を偽の「ブラッド・ピット」にだまし取られる')}</h3>
            <p class="case-cite">${L('Source', '出典')}: <a href="https://www.bbc.com/news/articles/ckgnz8rw1xgo" target="_blank" rel="noopener">BBC News, L. Gozzi, 15 Jan 2025</a></p>
          </div>
        </article>
        <article class="case reveal">
          <div class="case-art">${hireSVG()}</div>
          <div class="case-text">
            <p class="case-when"><span class="case-tag">${L('Remote hiring', 'リモート採用')}</span>${L('2025 · USA', '2025年 · 米国')}</p>
            <h3>${L('Deepfake candidates in video interviews — <span class="case-amt">1 in 4</span> applicants may be fake by 2028', 'ビデオ面接にディープフェイクの応募者 — 2028年には<span class="case-amt">4人に1人</span>が偽物に')}</h3>
            <p class="case-cite">${L('Source', '出典')}: <a href="https://www.cnbc.com/2025/04/08/fake-job-seekers-use-ai-to-interview-for-remote-jobs-tech-ceos-say.html" target="_blank" rel="noopener">CNBC, H. Son, 8 Apr 2025</a></p>
          </div>
        </article>
        <article class="case shot reveal">
          <a class="case-art case-shot" href="https://www.nbcnews.com/tech/tech-news/ai-generated-evidence-deepfake-use-law-judges-object-rcna235976" target="_blank" rel="noopener"><img src="${asset('case-nbc-court.jpg')}" alt="${L('NBC News article: AI-generated evidence is showing up in court. Judges say they’re not ready.', 'NBC News の記事：AI 生成の証拠が法廷に現れ、裁判官は備えができていないと語る')}"></a>
          <div class="case-text">
            <p class="case-when"><span class="case-tag">${L('Contested video', '争われる動画')}</span>${L('2022 · 2025', '2022年 · 2025年')}</p>
            <h3>${L('Fake videos in the news and <span class="case-amt">in court</span>', '偽動画がニュースにも<span class="case-amt">法廷</span>にも')}</h3>
            <p class="case-cite">${L('Source', '出典')}: <a href="https://www.nbcnews.com/tech/tech-news/ai-generated-evidence-deepfake-use-law-judges-object-rcna235976" target="_blank" rel="noopener">NBC News, 2025</a></p>
          </div>
        </article>
      </div>
      </div>`,
    notes: {
      en: [
        'Why does this matter? Start with one case. In France, scammers posing as Brad Pitt took 830,000 euros from a woman — convinced by AI-generated photos of the actor “in a hospital bed”, like these.',
        '[click] And it is not an isolated case. In Hong Kong, everyone on an Arup video call except one employee was a deepfake — 25.6 million US dollars were wired.',
        'In remote hiring, CNBC reports fake job seekers using deepfake faces and voices in video interviews — the security firm Pindrop caught one it calls “Ivan X” applying for an engineering role — and Gartner expects one in four job candidates to be fake by 2028.',
        'And video itself is contested: a fake Zelensky surrender video in 2022, and in 2025 a California judge threw out a case over deepfake video testimony — a face that twitched and repeated its expressions.',
        'In every case, people could not tell by looking. Deepfake threats have to be detected automatically, by machine.'
      ],
      ja: [
        'なぜこれが重要なのか。まず1つの事件から。フランスでは、ブラッド・ピットを装った詐欺グループが、このような「入院中」の俳優の AI 生成写真で女性を信じ込ませ、83万ユーロをだまし取りました。',
        '[click] これは特別な例ではありません。香港では、Arup のビデオ会議で社員1人以外の全員がディープフェイクで、2,560万米ドルが送金されました。',
        'リモート採用では、ディープフェイクの顔や声でビデオ面接を受ける偽の応募者が増えていると CNBC が報じています。セキュリティ企業 Pindrop は、技術職に応募した「Ivan X」と呼ぶ偽の候補者を見抜きました。Gartner は、2028年には応募者の4人に1人が偽物になると予測しています。',
        'そして動画そのものの真偽も争われます。2022年のゼレンスキー大統領の偽の投降動画、そして2025年にはカリフォルニアの裁判官が、証言動画をディープフェイクと認定して訴えを却下しました。その顔はぴくっと動いては同じ表情を繰り返していました。',
        'どの事件でも、人は見ただけでは見抜けませんでした。ディープフェイクの脅威は、機械で自動的に検出する必要があります。'
      ]
    },
    sources: [
      paper('CNN (H. Chen, K. Magramo, 4 Feb 2024): Finance worker pays out $25 million after video call with deepfake ‘chief financial officer’ — edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk; screenshot on the slide provided by Ko', 'CNN（H. Chen、K. Magramo、2024年2月4日）：Finance worker pays out $25 million after video call with deepfake ‘chief financial officer’ — edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk、スライドのスクリーンショットは渡邉より提供'),
      paper('SCMP (17 May 2024): Arup confirmed as victim of HK$200 million deepfake scam — scmp.com/news/hong-kong/law-and-crime/article/3263151', 'SCMP（2024年5月17日）：Arup が HK$2億のディープフェイク詐欺の被害を確認 — scmp.com/news/hong-kong/law-and-crime/article/3263151'),
      paper('Mint (livemint.com): “‘Brad Pitt’ scams French woman of ₹7.37 crore from ‘hospital bed’” — image of the AI-generated photos sent by the scammer, shown on the slide; provided by Ko', 'Mint（livemint.com）：「‘Brad Pitt’ scams French woman of ₹7.37 crore from ‘hospital bed’」— 詐欺犯が送った AI 生成写真の画像、スライドに掲載、渡邉より提供'),
      paper('BBC News (L. Gozzi, 15 Jan 2025): AI Brad Pitt dupes French woman out of €830,000 — bbc.com/news/articles/ckgnz8rw1xgo; screenshot on the slide provided by Ko', 'BBC News（L. Gozzi、2025年1月15日）：AI Brad Pitt dupes French woman out of €830,000 — bbc.com/news/articles/ckgnz8rw1xgo、スライドのスクリーンショットは渡邉より提供'),
      paper('Euronews (15 Jan 2025): French woman duped by AI Brad Pitt — euronews.com/2025/01/15/viral-scam-french-woman-duped-by-ai-brad-pitt-love-scheme-faces-cyberbullying', 'Euronews（2025年1月15日）：AI のブラッド・ピットにだまされたフランス人女性 — euronews.com/2025/01/15/viral-scam-french-woman-duped-by-ai-brad-pitt-love-scheme-faces-cyberbullying'),
      paper('CNBC (H. Son, 8 Apr 2025): Fake job seekers are flooding U.S. companies that are hiring for remote positions, tech CEOs say — cnbc.com/2025/04/08/fake-job-seekers-use-ai-to-interview-for-remote-jobs-tech-ceos-say.html (Pindrop “Ivan X”; Gartner: 1 in 4 candidates fake by 2028)', 'CNBC（H. Son、2025年4月8日）：Fake job seekers are flooding U.S. companies that are hiring for remote positions, tech CEOs say — cnbc.com/2025/04/08/fake-job-seekers-use-ai-to-interview-for-remote-jobs-tech-ceos-say.html（Pindrop の「Ivan X」、Gartner：2028年に応募者の4人に1人が偽物）'),
      paper('Background — KnowBe4 (23 Jul 2024): How a North Korean fake IT worker tried to infiltrate us — blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us; Axios (26 Jul 2024)', 'KnowBe4（2024年7月23日）：北朝鮮の偽 IT 技術者による侵入の試み — blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us、Axios（2024年7月26日）'),
      paper('FBI IC3 PSA (28 Jun 2022): Deepfakes and stolen PII used to apply for remote work positions — ic3.gov/psa/2022/psa220628', 'FBI IC3 注意喚起（2022年6月28日）：ディープフェイクと盗んだ個人情報によるリモート職への応募 — ic3.gov/psa/2022/psa220628'),
      paper('NPR (16 Mar 2022): Deepfake video of Zelenskyy — npr.org/2022/03/16/1087062648', 'NPR（2022年3月16日）：ゼレンスキー大統領のディープフェイク動画 — npr.org/2022/03/16/1087062648'),
      paper('NBC News (2025): AI-generated evidence is showing up in court. Judges say they’re not ready. — nbcnews.com/tech/tech-news/ai-generated-evidence-deepfake-use-law-judges-object-rcna235976; screenshot on the slide provided by Ko', 'NBC News（2025年）：AI-generated evidence is showing up in court. Judges say they’re not ready. — nbcnews.com/tech/tech-news/ai-generated-evidence-deepfake-use-law-judges-object-rcna235976、スライドのスクリーンショットは渡邉より提供'),
      paper('Mendones v. Cushman & Wakefield, Inc. (Cal. Super. Ct. Alameda County, 9 Sep 2025; reconsideration denied 6 Nov 2025) — reason.com/volokh/2025/09/25/…; NBC News', 'Mendones v. Cushman & Wakefield, Inc.（カリフォルニア州アラメダ郡上位裁判所、2025年9月9日。11月6日に再考請求を却下）— reason.com/volokh/2025/09/25/…、NBC News'),
      paper('Note: not from the WIFS paper — added as motivation. Illustrations are original; the CNN, BBC and NBC News screenshots (slide 2) were provided by Ko and are cited on the slide.', '注：WIFS 論文の内容ではなく、動機づけとして追加したもの。イラストはオリジナル。CNN・BBC・NBC News のスクリーンショット（スライド 2）は渡邉より提供で、スライド上に出典を明記。実在の人物の写真はこれ以外使っておらず、図はオリジナル。')
    ]
  },


  // 3 ─────────────────────────────────────────────
  {
    title: ['The answer from NII: SYNTHETIQ VISION', 'NII の解決策：SYNTHETIQ VISION'],
    section: 0,
    minutes: 0.75,
    html: () => `
      ${head(L('Motivation · A practical answer', '背景 · 実用的な解決策'), L('A practical answer from NII: <span class="accent">SYNTHETIQ VISION</span>', 'NII による実用的な解決策：<span class="accent">SYNTHETIQ VISION</span>'))}
      <div class="sv-grid">
        <ol class="sv-time">
          <li class="reveal"><span class="sv-y">2018</span><p>${L('The NII team proposes an <b>AI-based method</b> to detect fake face videos automatically', 'NII のチームが、AI でフェイク顔映像を自動判定する手法を提案')}</p></li>
          <li class="reveal"><div class="sv-yrow"><span class="sv-y">${L('Sep 2021', '2021年9月')}</span><img class="sv-logo nii" src="${asset('nii-logo.png')}" alt="NII"></div><p>${L('<b>SYNTHETIQ: Synthetic video detector</b> is released by NII’s Global Research Center for Synthetic Media (Echizen, Yamagishi)', 'NII シンセティックメディア国際研究センター（越前・山岸）が <b>SYNTHETIQ: Synthetic video detector</b> を発表')}</p></li>
          <li class="reveal"><div class="sv-yrow"><span class="sv-y">${L('Jan 2023', '2023年1月')}</span><img class="sv-logo ca" src="${asset('cyberagent-logo.png')}" alt="CyberAgent"></div><p>${L('Adopted by CyberAgent for celebrity deepfake detection — <b>Japan’s first practical deployment</b>; licensed to several Japanese companies', 'サイバーエージェントが著名人のディープフェイク検知に採用 — <b>国内初の実用例</b>。複数の国内企業に有償ライセンス')}</p></li>
        </ol>
        <div class="sv-how guide reveal">
          <p class="sv-k">${L('What it does', 'できること')}</p>
          <p class="sv-desc">${L('Decides whether <b>face videos, face images and general images</b> were generated by AI — per face region for faces, over the whole image otherwise', '<b>顔映像・顔画像・一般画像</b>が AI などで生成されたものかを判定 — 顔は顔領域ごとに、一般画像は画像全体で判定')}</p>
          <figure class="sv-shot">
            <img src="${asset('sv-guide-example.jpg')}" alt="${L('SYNTHETIQ VISION output: a real face in a green box and a fake face in a red box', 'SYNTHETIQ VISION の出力例：本物の顔は緑の枠、偽物の顔は赤の枠')}">
            <span class="sv-lab real">${L('real', '本物')}</span><span class="sv-lab fake">${L('fake', '偽物')}</span>
          </figure>
          <div class="sv-foot"><a class="sv-link" href="https://www.synthetiq.org/v4.0.0/" target="_blank" rel="noopener"><span aria-hidden="true">↗</span>synthetiq.org/v4.0.0</a><p class="sv-note">${L('Example from the API User Guide · the paper uses v2, which returns per-frame fake scores and frame indices', 'API ユーザーガイドの例 · 本研究で使う v2 はフレームごとの偽物スコアとフレーム番号を返す')}</p></div>
        </div>
      </div>`,
    notes: {
      en: [
        'There is already a practical answer, from our co-authors at NII: SYNTHETIQ VISION. The team proposed AI-based automatic detection of fake face videos in 2018, released SYNTHETIQ in 2021, and in 2023 CyberAgent adopted it for celebrity deepfake detection — the first practical deployment in Japan.',
        'Through a Web API it decides whether face videos, face images or general images were generated by AI — per face region for faces. Here is the example from its user guide: the real face gets a green box, the fake one a red box. It is fully automatic and robust to compression. Version 2, which we use, returns a fake score for every frame plus the frame indices.',
        'It is accurate and practical. But its internals are not disclosed — so to the operator, it returns a score, not a reason.'
      ],
      ja: [
        'すでに実用的な解決策があります。共著者である NII のチームの SYNTHETIQ VISION です。チームは2018年に AI によるフェイク顔映像の自動判定を提案し、2021年に SYNTHETIQ を発表、2023年にはサイバーエージェントが著名人のディープフェイク検知に採用しました。国内初の実用例です。',
        'Web API で、顔映像・顔画像・一般画像が AI で生成されたものかを判定します。顔は顔領域ごとに判定します。これはユーザーガイドの例で、本物の顔は緑の枠、偽物の顔は赤の枠で示されます。完全自動で、圧縮にも強い判定器です。本研究で使う v2 は、フレームごとの偽物スコアとフレーム番号を返します。',
        '高精度で実用的です。ただし中身は公開されていないので、運用者に返るのは理由ではなくスコアです。'
      ]
    },
    sources: [
      paper('NII news release (22 Sep 2021): SYNTHETIQ: Synthetic video detector — nii.ac.jp/news/upload/nii_newsrelease_20210922.pdf', 'NII プレスリリース（2021年9月22日）：SYNTHETIQ: Synthetic video detector を開発 — nii.ac.jp/news/upload/nii_newsrelease_20210922.pdf'),
      paper('NII news release (13 Jan 2023): SYNTHETIQ VISION adopted for celebrity deepfake detection — nii.ac.jp/news/upload/nii_newsrelease_20230113.pdf', 'NII プレスリリース（2023年1月13日）：SYNTHETIQ VISION をタレントの Deepfake 映像検知に採用 — nii.ac.jp/news/upload/nii_newsrelease_20230113.pdf'),
      paper('JST A-STEP results (licensing; first practical use) — jst.go.jp/a-step/seika/ind_JPMJTM20LQ.html; JST interview (2018 proposal) — jst.go.jp/kisoken/aip/jyonetsu/interview/r04/echizen.html', 'JST A-STEP 成果（有償ライセンス、国内初の実用例）— jst.go.jp/a-step/seika/ind_JPMJTM20LQ.html、JST インタビュー（2018年の提案）— jst.go.jp/kisoken/aip/jyonetsu/interview/r04/echizen.html'),
      paper('MIC White Paper 2023 (fully automatic; robust to compression / down-conversion) — soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd123510.html; Nazology (Sep 2023: training data and algorithm not public)', '総務省 令和5年版 情報通信白書（完全自動、圧縮・ダウンコンバートに強い）— soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd123510.html、ナゾロジー（2023年9月：学習データとアルゴリズムは非公開）'),
      paper('SYNTHETIQ VISION API User Guide — synthetiq.org/v4.0.0 (v4.0.0, released 30 Sep 2026): supported media and per-face-region detection; example image provided by Ko.', 'SYNTHETIQ VISION API ユーザーガイド — synthetiq.org/v4.0.0（v4.0.0、2026年9月30日公開）：対応メディアと顔領域ごとの判定、例の画像は渡邉より提供。'),
      paper('WIFS paper §III-A: SV v2 returns per-frame fake scores and frame indices. Other facts on this slide are not from the WIFS paper.', 'WIFS 論文 §III-A：SV v2 はフレームごとの偽物スコアとフレーム番号を返す。このスライドのそれ以外の事実は WIFS 論文の内容ではない。')
    ]
  },
  // 4 ─────────────────────────────────────────────
  {
    title: ['Black-box detectors in identity pipelines', '本人確認で使われるブラックボックス検出器'],
    section: 0,
    minutes: 1,
    html: () => `
      ${head(L('Motivation', '背景'), L('SYNTHETIQ VISION is a very nice solution but remains a <span class="accent">black box</span>',
                                         'SYNTHETIQ VISION は優れた解決策だが、<span class="accent">ブラックボックス</span>のまま'))}
      <div class="pipeline-mini anim reveal">
        <div class="pm-node pm-video">
          <div class="enroll only">
            <video class="ev fake" src="${asset('video/fake-faceswap.mp4')}" poster="${asset('video/fake-faceswap-poster.jpg')}" muted loop playsinline autoplay preload="auto" aria-label="${L('Face-swap deepfake enrollment video', 'フェイススワップの偽の登録用動画')}"></video>
            <span class="ev-tag fake">${L('FAKE · swap', '偽物 · スワップ')}</span>
          </div>
          <span class="pm-lab">${L('Enrollment video', '登録用の動画')}</span>
        </div>
        <span class="pm-arrow pkt fake" style="--k:0" aria-hidden="true"></span>
        <div class="pm-node box"><span class="q">?</span><span>${L('Proprietary detector<br><em>internals hidden</em>', '商用の検出器<br><em>内部は非公開</em>')}</span><span class="shimmer" aria-hidden="true"></span></div>
        <span class="pm-arrow" style="--k:1" aria-hidden="true"></span>
        <div class="pm-node score"><b class="sc">${count(0.98, { dec: 2, delay: 1200 })}</b><span>${L('fake-probability<br>score only <em>(τ = 0.13)</em>', '返るのは偽物確率の<br>スコアだけ <em>（τ = 0.13）</em>')}</span><span class="why">${L('“but why?” — no cues, no evidence', '「なぜ？」— 理由も根拠も返らない')}</span></div>
      </div>
      <p class="pm-cap reveal">${L('Example clip: a face-swap deepfake (SimSwap) · the score is illustrative, not the detector’s output on this clip', '映像の例：フェイススワップのディープフェイク（SimSwap）· スコアは説明用の値で、この映像に対する検出器の実際の出力ではない')}</p>`,
    notes: {
      en: [
        'SYNTHETIQ VISION works well — but look at what the operator actually gets.',
        'A face-swap deepfake goes in as an enrollment video. The detector is a third-party component, its internals hidden. What comes back is a single fake-probability score: 0.98, far above the threshold — the fake is caught with high confidence.',
        'But that is all. No facial cues, no evidence: the operator cannot say why the video is fake, and when a fake slips through, cannot say why it was missed. (The score here is illustrative.)',
        'Two properties make this hard. First, you cannot retrain the detector when new generators appear. Second, pooled metrics hide failures: the AUC can look fine while one whole generator family slips under the threshold.'
      ],
      ja: [
        'SYNTHETIQ VISION はよく機能します。ただ、運用者が実際に受け取るものを見てください。',
        'フェイススワップのディープフェイクを登録用動画として入力します。検出器は外部の製品で、内部は非公開です。返ってくるのは偽物確率のスコア 1 つだけで、0.98 と閾値を大きく上回り、偽物を高い確信度で検出できています。',
        'しかし、それだけです。顔のどこを見たのかも根拠も返ってこないので、運用者はなぜ偽物なのかを説明できず、見逃したときにもその理由が分かりません。（ここでのスコアは説明用の値です。）',
        '難しさは2つあります。1つは、新しい生成手法が出ても検出器を再学習できないこと。もう1つは、全体の指標が失敗を隠すことで、AUC が良く見えても、ある生成手法ファミリー全体が閾値をすり抜けていることがあります。'
      ]
    },
    sources: [paper('Paper §I Introduction', '論文 §I はじめに')]
  },

  // 5 ─────────────────────────────────────────────
  {
    title: ['Research gap', '研究の空白'],
    section: 0,
    minutes: 0.5,
    html: () => `
      ${head(L('Motivation', '背景'), L('What is missing: <span class="accent">detector-independent evidence</span> attached to a frozen decision',
                                         '足りないもの：固定された判定に添える<span class="accent">検出器に依存しない根拠</span>'))}
      <div class="gap-grid solo">
        <div class="gap-col">
          <div class="mini-card no reveal"><div class="gap-ill">${gapSaliency()}<span class="mark">✕</span></div><div><h3>${L('Saliency explanations', '顕著性マップによる説明')}</h3><p>${L('e.g. Grad-CAM heatmaps — computed from model internals, so impossible on a proprietary detector', 'Grad-CAM などのヒートマップ。モデル内部から計算するため、商用の検出器では作れない')}</p></div></div>
          <div class="mini-card no reveal"><div class="gap-ill">${gapFiqa()}<span class="mark">✕</span></div><div><h3>${L('Face image quality assessment', '顔画像品質評価（FIQA）')} <span class="h3-eg">${L('e.g. SER-FIQ', '例：SER-FIQ')}</span></h3><p>${L('Built for face recognition, not manipulation — outputs <em class="one">only one quality score</em>, which cannot tell fake from real', '顔認証用で、改ざん検出用ではない。出力は<em class="one">1つの品質スコアだけ</em>で、本物と偽物を分けられない')}</p></div></div>
          <div class="mini-card yes reveal"><div class="gap-ill">${gapOfiq()}<span class="mark">✓</span></div><div><h3>${L('Our idea', '本研究のアイデア')}</h3><p>${L('Keep all <b>28 standardized OFIQ measurements</b> as forensic evidence next to the detector score — no access to the detector needed', '標準化された <b>OFIQ の28の計測値</b>をすべて、検出器のスコアに添えるフォレンジックな根拠として使う。検出器の内部は不要')}</p></div></div>
        </div>
      </div>`,
    notes: {
      en: [
        'Saliency methods like Grad-CAM draw a heatmap of where the model looked — but they compute it from the model internals, so they do not work on a proprietary detector. Face image quality assessment — for example SER-FIQ — is detector-independent, but it predicts whether a face is usable for recognition — and it squeezes everything into one quality score. One number cannot separate fakes from reals.',
        'Our idea: keep all 28 standardized OFIQ measurements — a whole profile, not one number — and attach them to the frozen decision. They are computed from the video alone, so we never need to open the detector.'
      ],
      ja: [
        'Grad-CAM のような顕著性マップは、モデルがどこを見たかをヒートマップで示しますが、モデル内部から計算するので、商用の検出器には使えません。SER-FIQ などの顔画像品質評価は検出器に依存しませんが、目的は顔認証に使えるかの判定で、しかも出力はすべてをまとめた1つの品質スコアだけです。数値1つでは偽物と本物を分けられません。',
        '私たちのアイデアは、標準化された OFIQ の28の計測値をすべて残し、1つの数値ではなくプロファイルとして、固定された判定に添えることです。映像だけから計算できるので、検出器を開ける必要はありません。'
      ]
    },
    sources: [paper('Paper §II Related work, §IV-B', '論文 §II 関連研究、§IV-B')]
  },

  // 6 ─────────────────────────────────────────────
  {
    title: ['OFIQ — standardized face-quality evidence', 'OFIQ — 標準化された顔画像品質の根拠'],
    section: 0,
    minutes: 0.75,
    html: () => `
      ${head(L('Motivation · Evidence', '背景 · 根拠'), L('OFIQ: the ISO/IEC 29794-5 reference implementation', 'OFIQ：ISO/IEC 29794-5 の参照実装'))}
      <div class="ofiq">
        <div class="scan-card reveal">
          ${scanSVG()}
          <div class="readout">
            <p class="readout-k">${L('Example read-out · 0–100', '出力の例 · 0–100')}</p>
            ${[[L('Sharpness', '鮮鋭度'), 82], [L('Illumination', '照明'), 76], [L('Head pose', '頭部姿勢'), 91]].map(([k, v], i) => `<div class="ro-row" style="--v:${v};--k:${i}"><span>${k}</span><span class="ro-bar"><i></i></span><b>${count(v, { delay: 900 + i * 200 })}</b></div>`).join('')}
          </div>
        </div>
        <div class="ofiq-right">
          <p class="ofiq-count reveal"><b>${count(28, { delay: 200 })}</b><span>${L('standardized scalar measures on a common <b>0–100</b> scale<br><em>Open Source Face Image Quality · reference implementation of ISO/IEC 29794-5:2025</em>',
                                                                                  '種類の標準化された計測値（共通の <b>0–100</b> スケール）<br><em>Open Source Face Image Quality · ISO/IEC 29794-5:2025 の参照実装</em>')}</span></p>

          <div class="prov reveal">
            <div class="pv"><span class="pv-ic" aria-hidden="true"><svg viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#1b1b1b"/><rect y="6.7" width="30" height="6.6" fill="#d0021b"/><rect y="13.3" width="30" height="6.7" fill="#f2c200"/></svg></span><p><b>${L('German foundation', 'ドイツ発の基盤技術')}</b>${L('Led by BSI, the Federal Office for Information Security · since 2020', 'ドイツ連邦情報セキュリティ庁（BSI）が主導 · 2020年から')}</p></div>
            <div class="pv"><span class="pv-ic pass" aria-hidden="true"><svg viewBox="0 0 22 28"><rect x="1" y="1" width="20" height="26" rx="2.5"/><circle cx="11" cy="11" r="4.2"/><path d="M5 21h12"/></svg></span><p><b>${L('Passport & ID photos', 'パスポート・身分証の写真')}</b>${L('Designed for enrolling the reference image stored on ID documents', '身分証に載せる基準画像の撮影・登録向けに設計')}</p></div>
            <div class="pv"><span class="pv-ic eu" aria-hidden="true"><svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#1f4aa8"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(15 + 6 * Math.cos(i * Math.PI / 6)).toFixed(2)}" cy="${(10 + 6 * Math.sin(i * Math.PI / 6)).toFixed(2)}" r="0.9" fill="#ffd400"/>`).join('')}</svg></span><p><b>${L('EU border systems', 'EU の国境管理システム')}</b>${L('Maintained with eu-LISA since 2024; follows the Entry/Exit System requirements', '2024年から eu-LISA が保守に参加。出入国システム（EES）の要件に準拠')}</p></div>
          </div>
          <div class="ofiq-groups">
            <div class="og reveal"><h3>${L('Overall', '総合')}</h3><div class="chips"><span>${L('Unified quality score', '統合品質スコア')}</span></div></div>
            <div class="og reveal"><h3>${L('Capture-related', '撮影条件')}</h3><div class="chips">${L(['Sharpness', 'Illumination', 'Exposure', 'Dynamic range', 'Compression'], ['鮮鋭度', '照明', '露出', 'ダイナミックレンジ', '圧縮']).map((c) => `<span>${c}</span>`).join('')}</div></div>
            <div class="og reveal"><h3>${L('Subject-related', '被写体')}</h3><div class="chips">${L(
              [['Eye / mouth state', 1], ['Occlusion'], ['Inter-eye distance', 1], ['Head size'], ['Crop margins'], ['Head pose', 1], ['Expression']],
              [['目・口の状態', 1], ['遮蔽'], ['目の間隔', 1], ['頭部サイズ'], ['切り抜き余白'], ['頭部姿勢', 1], ['表情']]).map(([c, hl]) => `<span${hl ? ' class="hl"' : ''}>${c}</span>`).join('')}</div></div>
          </div>
          <div class="indep reveal">
            <span class="lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>
            <p>${L('<b>Independent of the detector.</b> OFIQ runs its own SSD face detector and ADNet landmarks on the <i>raw frame</i> — never on the detector\'s crop. Only the choice of frames follows the detector.',
                   '<b>検出器から独立。</b>OFIQ は独自の SSD 顔検出器と ADNet ランドマークを<i>元のフレーム</i>に適用し、検出器が切り抜いた画像は使わない。検出器に合わせるのは、どのフレームを使うかだけ。')}</p>
          </div>
        </div>
      </div>`,
    notes: {
      en: [
        'Our evidence source is OFIQ, the reference implementation of ISO/IEC 29794-5. On the left you see what it does: it finds the face and its landmarks, and measures things like inter-eye distance, mouth state and head pose.',
        'OFIQ is German foundational technology: it is led by BSI, the Federal Office for Information Security, designed for enrolling passport and ID-document photos, and maintained together with eu-LISA for EU border systems.',
        'In total it gives 28 scalar measures on a 0-to-100 scale: one unified quality score, capture-related measures like sharpness and compression, and subject-related ones. The highlighted ones will matter later.',
        'Importantly, OFIQ runs its own face detector and landmarks on the raw frame. So the measurements are independent of the detector; we only reuse the detector\'s frame indices.'
      ],
      ja: [
        '根拠として使うのは、ISO/IEC 29794-5 の参照実装である OFIQ です。左の図がその働きで、顔とランドマークを見つけ、目の間隔、口の状態、頭部姿勢などを計測します。',
        'OFIQ はドイツ発の基盤技術で、ドイツ連邦情報セキュリティ庁（BSI）が主導し、パスポートや身分証の写真登録向けに設計され、EU の国境管理システムに向けて eu-LISA とともに保守されています。',
        '全部で 28 種類の計測値を 0〜100 のスケールで出します。統合品質スコアが1つ、鮮鋭度や圧縮などの撮影条件に関するもの、そして被写体に関するものです。色付きの項目が後で重要になります。',
        '重要なのは、OFIQ が独自の顔検出器とランドマーク検出を元のフレームに適用することです。そのため計測値は検出器から独立しており、検出器から借りるのはフレーム番号だけです。'
      ]
    },
    sources: [
      paper('Paper §III-B Face-quality evidence', '論文 §III-B 顔画像品質の根拠'),
      paper('BSI: Open Source Face Image Quality (OFIQ) — bsi.bund.de/dok/OFIQ-e', 'BSI：Open Source Face Image Quality（OFIQ）— bsi.bund.de/dok/OFIQ-e'),
      paper('eu-LISA: OFIQ (maintenance since Aug 2024; EES requirements; sBMS) — eulisa.europa.eu/activities/research-and-innovation/ofiq', 'eu-LISA：OFIQ（2024年8月から保守、EES の要件、sBMS）— eulisa.europa.eu/activities/research-and-innovation/ofiq'),
      paper('eu-LISA OFIQ FAQ (use case 1: reference samples for ID documents) — eulisa.europa.eu/sites/default/files/documents/ofiq-faq.pdf', 'eu-LISA OFIQ FAQ（用途1：身分証の基準画像）— eulisa.europa.eu/sites/default/files/documents/ofiq-faq.pdf'),
      paper('Note: provenance facts are not from the WIFS paper. BSI does not state that OFIQ is deployed in German passport offices or in the EES — the slide only says “designed for” and “follows the requirements”.', '注：OFIQ の来歴は WIFS 論文の内容ではない。BSI は、ドイツの旅券窓口や EES で OFIQ が導入済みとは述べていないため、スライドでは「向けに設計」「要件に準拠」とだけ表現している。')
    ]
  },

  // 7 ─────────────────────────────────────────────
  {
    title: ['Research questions', '研究課題'],
    section: 0,
    minutes: 0.5,
    html: () => `
      ${head(L('Motivation · Research questions', '背景 · 研究課題'), L('Three questions about a <span class="accent">black-box detector</span>', '<span class="accent">ブラックボックスの検出器</span>に対する3つの問い'))}
      <div class="rq-page">
          <ol class="contrib rq">
            <li class="reveal"><span class="c">RQ1</span><div><p>${L('Can face-quality measurements explain <b>why</b> the detector catches — or misses — deepfakes?', '顔画像品質の計測値で、検出器がディープフェイクを捉える・見逃す<b>理由</b>を説明できるか？')}</p></div></li>
            <li class="reveal"><span class="c">RQ2</span><div><p>${L('Can this evidence <b>improve</b> a black-box detector without retraining it?', 'この根拠で、ブラックボックスの検出器を再学習なしで<b>改善</b>できるか？')}</p></div></li>
            <li class="reveal"><span class="c">RQ3</span><div><p>${L('Does the improvement <b>generalize</b> to unseen generators?', 'その改善は、未知の生成手法にも<b>汎化</b>するか？')}</p></div></li>
          </ol>
      </div>`,
    notes: {
      en: [
        'We ask three questions about the black-box detector. Can face quality explain why it catches or misses deepfakes? Can this evidence improve it without retraining? And does that improvement generalize to unseen generators?'
      ],
      ja: [
        'ブラックボックスの検出器について、3つの問いを立てます。顔画像品質で、ディープフェイクを捉える・見逃す理由を説明できるか。その根拠で、再学習なしに検出器を改善できるか。そしてその改善は、未知の生成手法にも汎化するか。'
      ]
    },
    sources: [paper('Paper §I Introduction (research questions, contributions C1–C3)', '論文 §I はじめに（研究課題、貢献 C1–C3）')]
  },

  // 8 ─────────────────────────────────────────────
  {
    title: ['DeepSpeak v2 dataset', 'DeepSpeak v2 データセット'],
    section: 1,
    minutes: 0.75,
    html: () => `
      ${head(L('Method · Data', '手法 · データ'), L('Dataset Comparison: Real, Lip-sync, Avatar, Face-swap', 'データセットの比較：本物・リップシンク・アバター・フェイススワップ'))}
      <div class="data-grid">
        <table class="data-table reveal">
          <thead><tr><th>${L('Family', 'ファミリー')}</th><th>${L('Generator', '生成手法')}</th><th class="r">${L('Videos', '動画数')}</th><th aria-label="Share"></th></tr></thead>
          <tbody>
            <tr><td>${fam('Real')}</td><td>${L('Real videos', '本物の動画')}</td><td class="r">9,376</td><td><span class="hbar real" style="--w:100%;--k:0"></span></td></tr>
            <tr><td>${fam('Lip-sync')}</td><td>Diff2Lip</td><td class="r">1,040</td><td><span class="hbar lip" style="--w:11.1%;--k:1"></span></td></tr>
            <tr><td>${fam('Lip-sync')}</td><td>LatentSync</td><td class="r">1,376</td><td><span class="hbar lip" style="--w:14.7%;--k:2"></span></td></tr>
            <tr class="hl"><td>${fam('Avatar')}</td><td>HelloMeme</td><td class="r">1,217</td><td><span class="hbar avatar" style="--w:13%;--k:3"></span></td></tr>
            <tr class="hl"><td>${fam('Avatar')}</td><td>LivePortrait</td><td class="r">1,254</td><td><span class="hbar avatar" style="--w:13.4%;--k:4"></span></td></tr>
            <tr class="hl"><td>${fam('Avatar')}</td><td>Memo</td><td class="r">1,245</td><td><span class="hbar avatar" style="--w:13.3%;--k:5"></span></td></tr>
            <tr><td>${fam('Face-swap')}</td><td>FaceFusion</td><td class="r">1,077</td><td><span class="hbar swap" style="--w:11.5%;--k:6"></span></td></tr>
          </tbody>
          <tfoot><tr><td colspan="2">${L('Total · <span class="tf-note">224 / 56 train / test identities, disjoint</span>', '合計 · <span class="tf-note">学習 / テストの人物 224 / 56（重複なし）</span>')}</td><td class="r">16,585</td><td></td></tr></tfoot>
        </table>
        <div class="fam-cards">
          <p class="fam-head reveal">${L('Fake videos by family', 'ファミリー別の偽物動画')}<span>${L('7,209 in total', '合計 7,209 本')}</span></p>
          <div class="famcard lip reveal">${faceSVG('lip')}<div><h3>${fam('Lip-sync')}</h3><p>${L('Only the <b>mouth</b> is re-synced to new audio', '<b>口元</b>だけを新しい音声に合わせて作り直す')}</p></div><p class="fam-n"><b>${count(2416, { sep: true, delay: 700 })}</b><span>${L('videos · 2 generators', '本 · 生成手法 2 種')}</span></p></div>
          <div class="famcard swap reveal">${swapSVG}<div><h3>${fam('Face-swap')}</h3><p>${L('The <b>identity</b> is replaced; head, hair and lighting stay', '<b>顔の人物</b>を入れ替える。頭・髪・照明はそのまま')}</p></div><p class="fam-n"><b>${count(1077, { sep: true, delay: 900 })}</b><span>${L('videos · 1 generator', '本 · 生成手法 1 種')}</span></p></div>
          <div class="famcard avatar reveal"><div class="av-pair">${portraitSVG}<span class="av-arrow" aria-hidden="true"></span>${faceSVG('avatar')}</div><div><h3>${fam('Avatar')}</h3><p>${L('One still <b>portrait</b> is animated by a driving video — head, eyes and lips', '1枚の<b>静止画</b>を、別の動画の動きで動かす（頭・目・口）')}</p></div><p class="fam-n"><b>${count(3716, { sep: true, delay: 1100 })}</b><span>${L('videos · 3 generators', '本 · 生成手法 3 種')}</span></p></div>
          <p class="fam-cap reveal">${L('Animated schematics, not dataset frames', 'アニメーションは模式図で、データセットの映像ではありません')}</p>
        </div>
      </div>`,
    notes: {
      en: [
        'We use DeepSpeak v2: about 16,600 talking-head videos — 9,400 real and 7,200 fake from six generators in three families.',
        'On the right, what each family changes: lip-sync only re-synthesizes the mouth; face-swap replaces the identity but keeps the head and lighting; avatar generators animate a single still portrait — the whole head moves.',
        'The split is identity-disjoint: 224 training and 56 test identities. Avatars are visually very clean, which will matter in a minute.'
      ],
      ja: [
        'データセットは DeepSpeak v2 です。約 16,600 本の話者動画で、本物が約 9,400 本、偽物が約 7,200 本。偽物は3つのファミリーの6つの生成手法で作られています。',
        '右は各ファミリーが何を変えるかです。リップシンクは口元だけを作り直し、フェイススワップは頭や照明を残したまま人物を入れ替え、アバターは1枚の静止画を動かすので頭全体が動きます。',
        '分割は人物単位で、学習 224 人・テスト 56 人です。アバターは見た目がとてもきれいで、これがすぐ後で重要になります。'
      ]
    },
    sources: [paper('Paper §III-A Dataset and pipeline, Table I, §II Related work', '論文 §III-A データセットとパイプライン、Table I、§II 関連研究')]
  },

  // 9 ─────────────────────────────────────────────
  {
    title: ['Pipeline and evaluation protocol', 'パイプラインと評価手順'],
    section: 1,
    minutes: 1.25,
    html: () => `
      ${head(L('Method · Pipeline', '手法 · パイプライン'), L('Quality evidence as an <span class="accent">additional indicator</span> — no retraining, no access to internals', '品質の根拠を<span class="accent">追加の指標</span>として使う — 再学習なし、内部へのアクセスなし'))}
      <div class="flow reveal">
        <div class="fl-node" style="--k:0"><p class="fl-k">${L('Input', '入力')}</p><h3>${L('Video', '動画')}</h3><p>${L('re-encoded to H.264 / 30 fps only if needed', '必要な場合のみ H.264 / 30 fps に再エンコード')}</p></div>
        <span class="fl-arrow" style="--k:1" aria-hidden="true"></span>
        <div class="fl-node dark" style="--k:2"><p class="fl-k">${L('Frozen · commercial', '固定 · 商用')}</p><h3>SynthetiQ Vision v2</h3><p>${L('per-frame fake scores + frame indices', 'フレームごとの偽物スコア + フレーム番号')}</p></div>
        <span class="fl-arrow" style="--k:3" aria-hidden="true"></span>
        <div class="fl-node" style="--k:4"><p class="fl-k">${L('Independent', '独立')}</p><h3>OFIQ</h3><p>${L('28 measures on the <b>same raw frames</b>', '<b>同じ元フレーム</b>で 28 種類を計測')}</p></div>
        <span class="fl-arrow" style="--k:5" aria-hidden="true"></span>
        <div class="fl-stack">
          <div class="fl-node accent" style="--k:6"><p class="fl-k">${L('Non-temporal', '非時系列')}</p><h3>LightGBM</h3><p>${L('one profile per video', '動画ごとのプロファイル')}</p></div>
          <div class="fl-node accent2" style="--k:7"><p class="fl-k">${L('Temporal', '時系列')}</p><h3>GRU</h3><p>${L('frame-by-frame sequence', 'フレームごとの系列')}</p></div>
        </div>
        <span class="fl-arrow" style="--k:8" aria-hidden="true"></span>
        <div class="fl-node" style="--k:9"><p class="fl-k">${L('Decision', '判定')}</p><h3>${L('Youden threshold', 'Youden 閾値')}</h3><p>${L('maximizes J = TPR − FPR on a held-out reference subset', '参照用サブセットで J = TPR − FPR を最大化')}</p></div>
      </div>
      <p class="flow-meta reveal">${L('SV v2 and OFIQ see the same frames — score and quality evidence are aligned per frame · 16,322 videos (98.4%) · mean 22.5 frames per video',
                                    'SV v2 と OFIQ は同じフレームを見る — スコアと品質の根拠をフレーム単位で対応づけ · 16,322 本（98.4%）· 1本あたり平均 22.5 フレーム')}</p>
      <div class="split reveal" aria-label="${L('Identity-disjoint split', '人物単位のデータ分割')}">
        <p class="split-title">${L('Four identity-disjoint splits — a threshold chosen on data already used for model selection would be optimistically biased', '人物単位で重ならない4分割 — モデル選択に使ったデータで閾値を決めると、楽観的に偏るため')}</p>
        <div class="split-row">
          <span class="split-lab">${L('Training identities', '学習用の人物')}</span>
          <span class="seg train" style="--k:0">${L('Train <em>fit</em>', '学習 <em>モデルの学習</em>')}</span>
          <span class="seg val" style="--k:1">${L('Validation <em>early stopping · hyperparameter search</em>', '検証 <em>早期終了 · ハイパーパラメータ探索</em>')}</span>
          <span class="seg ref" style="--k:2">${L('Reference <em>threshold only</em>', '参照 <em>閾値の決定のみ</em>')}</span>
          <span class="split-lab">${L('Test identities', 'テスト用の人物')}</span>
          <span class="seg test" style="--k:3">${L('Test <em>read once</em>', 'テスト <em>最後に1回だけ評価</em>')}</span>
        </div>
      </div>
      <p class="fineprint reveal">${L('No test metric inspected during the search · thresholds τ: SV 0.130, LightGBM 0.426, GRU 0.635',
                                     'ハイパーパラメータ探索中にテストの指標は一切見ていない · 閾値 τ：SV 0.130、LightGBM 0.426、GRU 0.635')}</p>`,
    notes: {
      en: [
        'Here is the pipeline — follow the moving dots. Each video goes to SynthetiQ Vision version 2. We get per-frame fake scores and the frames it used.',
        'The same raw frames go to OFIQ. So the detector and OFIQ see the same frames, and the score and the quality evidence are aligned frame by frame. Quality is an additional indicator: no retraining, no access to the detector\'s internals.',
        'The protocol uses four identity-disjoint splits: train, validation for model selection, a reference subset used only to set the Youden threshold — because a threshold chosen on data already used for selection would be optimistically biased — and a test split read once.'
      ],
      ja: [
        'パイプラインです。動く点を追ってください。各動画を SynthetiQ Vision v2 に入力し、フレームごとの偽物スコアと使われたフレームを受け取ります。',
        '同じ元フレームを OFIQ にかけます。つまり検出器と OFIQ は同じフレームを見ており、スコアと品質の根拠はフレーム単位で対応しています。品質は追加の指標で、再学習も、検出器の内部へのアクセスも不要です。',
        '評価には人物単位で重ならない4分割を使います。学習、モデル選択用の検証、Youden 閾値を決めるためだけの参照用 — モデル選択に使ったデータで閾値を決めると楽観的に偏るからです — そして最後に1回だけ評価するテストです。'
      ]
    },
    sources: [paper('Paper §III-A, §III-C Baseline and fusion models', '論文 §III-A、§III-C ベースラインと融合モデル')]
  },

  // 10 ────────────────────────────────────────────
  {
    title: ['SV v2 audit: the avatar blind spot', 'SV v2 の監査：アバターの死角'],
    section: 2,
    minutes: 1,
    html: () => `
      ${head(L('Results · Family-aware audit · detector alone', '結果 · ファミリー別の監査 · 検出器単体'), L('SynthetiQ Vision v2: strong on lip-sync, <span class="accent">blind on avatars</span>', 'SynthetiQ Vision v2：リップシンクには強く、<span class="accent">アバターは見逃す</span>'),
             L('The commercial detector on its own, before any fusion — and its pooled AUC hides the blind spot.', '融合なしの商用検出器そのものの結果 — 全体の AUC はこの死角を隠している。'))}
      <div class="c1-grid">
        <div class="c1-stats">
          <div class="kpi reveal"><p class="kpi-k">${L('Pooled ROC AUC', '全体の ROC AUC')}</p><p class="kpi-n">${count(0.829, { dec: 3, delay: 500 })}</p><p class="kpi-s">${L('SV v2 · how well the score ranks fakes above reals, threshold-free — looks fine', 'SV v2 · 閾値によらない順位づけの力 — 一見問題なし')}</p></div>
          <div class="kpi alert" data-step="1"><p class="kpi-k">${L('Avatar recall', 'アバターの再現率')}</p><p class="kpi-n">${count(44.7, { dec: 1, suffix: '%', delay: 100 })}</p><p class="kpi-s">${L('SV v2 · share of avatar fakes flagged as fake — more than half pass as real', 'SV v2 · 偽物と判定できた割合 — 半分以上が本物として通過')}</p></div>
          <p class="c1-note" data-step="1">${L('vs. lip-sync 0.99 / 0.94 and face-swap 0.78', 'リップシンクは 0.99 / 0.94、フェイススワップは 0.78')}</p>
        </div>
        <div class="chart-wrap audit reveal">
          ${barChart({ groups: generators, bands: familyBands(), w: 1060, h: 450, series: [{ label: 'SV v2', cls: 'sv', values: recall.sv }] })}
          <p class="chart-cap">${L('Per-generator recall of SV v2 at its calibrated threshold (τ = 0.130)', '生成手法ごとの SV v2 の再現率（決定済みの閾値 τ = 0.130）')}</p>
        </div>
      </div>
      ${takeawayAt(1, L('A pooled AUC averages away a blind spot that is not evenly distributed — report detectors per generator family.', '全体の AUC は、偏って存在する死角を平均で消してしまう — 検出器は生成手法ファミリーごとに評価・報告すべき。'))}`,
    notes: {
      en: [
        'First result. The commercial detector reaches a pooled ROC AUC of 0.83 — it looks reasonable. But broken down by generator: lip-sync is caught almost perfectly, face-swap at 0.78, and the three avatar generators only at 0.45, 0.40 and 0.49.',
        '[click] On average, avatar recall is 44.7 percent. More than half of avatar deepfakes pass as real, and you cannot see that from the pooled number.'
      ],
      ja: [
        '最初の結果です。商用検出器の全体の ROC AUC は 0.83 で、一見妥当に見えます。しかし生成手法ごとに分けると、リップシンクはほぼ完全に検出でき、フェイススワップは 0.78、そして3つのアバター生成手法は 0.45、0.40、0.49 しかありません。',
        '[click] アバターの再現率は平均 44.7% です。アバターのディープフェイクの半分以上が本物として通過しており、全体の数値からはそれが見えません。'
      ]
    },
    sources: [paper('Paper §IV-A, Fig. 2 (right)', '論文 §IV-A、Fig. 2（右）')]
  },

  // 11 ────────────────────────────────────────────
  {
    title: ['RQ1 · Can face quality explain why?', 'RQ1 · 顔画像品質で理由を説明できるか'],
    section: 2,
    minutes: 0.25,
    className: 'bridge',
    html: () => bridge(
      L('A pooled AUC of 0.829 hides an <b>avatar blind spot</b>: avatar recall is only 44.7%.', '全体の AUC 0.829 の陰に<b>アバターの死角</b>がある：アバターの再現率はわずか 44.7%。'),
      0,
      L('Can face-quality measurements explain <span class="accent">why</span> the detector catches — or misses — deepfakes?', '顔画像品質の計測値で、検出器がディープフェイクを捉える・見逃す<span class="accent">理由</span>を説明できるか？')),
    notes: {
      en: ['So, the first question: can face-quality measurements explain why the detector catches — or misses — deepfakes? Here: why it catches lip-sync but misses avatars.'],
      ja: ['そこで最初の問いです。顔画像品質の計測値で、検出器がディープフェイクを捉える・見逃す理由を説明できるでしょうか。ここでは、なぜリップシンクは捉えてアバターは見逃すのか、です。']
    },
    sources: [paper('Paper §I (C2), §IV-A', '論文 §I（C2）、§IV-A')]
  },

  // 12 ────────────────────────────────────────────
  {
    title: ['RQ1 · Each family leaves a quality fingerprint', 'RQ1 · ファミリーごとの品質の痕跡'],
    section: 2,
    minutes: 1.25,
    html: () => `
      ${head(L('Results · RQ1 Diagnosis', '結果 · RQ1 診断'), L('Missed avatars look <span class="accent">clean</span> and move <span class="accent">too regularly</span>', '見逃されたアバターは<span class="accent">きれいすぎ</span>、動きが<span class="accent">規則的すぎる</span>'))}
      <div class="c2-grid">
        <div class="c2-left">
          <h3 class="block-title reveal">${L('Quality change vs. real videos (%)', '本物の動画と比べた品質の変化（%）')}</h3>
          ${heatmap()}
        </div>
        <div class="c2-right" data-step="1">
          <h3 class="block-title">${L('Real vs. caught vs. missed avatars', '本物・検出・見逃しを比べると')}</h3>
          ${avatarTrio()}
          <div class="trio-sum"><span class="ts-k">${L('Missed vs. caught', '見逃し vs 検出')}</span><span><b class="arr up">▲</b>${L('sharper', '鮮鋭度が高い')}</span><span><b class="arr down">▼</b>${L('steadier eyes & head', '目と首の揺れが小さい')}</span></div>
          <p class="yaw-cap">${L('Faces and traces are schematic, not measured data · the trend is from the paper (§IV-A)', '顔と波形は模式図（実測データではない）· 傾向は論文 §IV-A による')}</p>
        </div>
      </div>`,
    notes: {
      en: [
        'The answer is yes. On the left: each cell is the percent change of an OFIQ summary relative to real videos.',
        'All fake families show much less variation in inter-eye distance and head yaw — so temporal stability alone does not tell them apart. They differ elsewhere: lip-sync raises mouth openness by 27 percent; face-swap keeps capture statistics close to real and even raises the unified quality score by 64 percent — OFIQ simply does not measure identity.',
        '[click] On the right, the same idea as three faces. A real head jitters naturally. At the threshold, 318 avatars are caught and 395 are missed. The missed ones are sharper and have even lower inter-eye-distance and yaw variation, with similar mouth openness — they look clean and move too regularly. The faces and traces are a sketch, not measured data.',
        'So the detector misses avatars that look clean and move in a very regular way — exactly what OFIQ variability features can measure.'
      ],
      ja: [
        '答えは「はい」です。左の各マスは、OFIQ の要約値が本物の動画と比べて何%変化したかを示します。',
        'どの偽物ファミリーも、目の間隔と首振りの変動がずっと小さく、時間的な安定性だけでは区別できません。違いは別のところにあり、リップシンクは口の開きが 27% 増え、フェイススワップは撮影条件の統計がほぼ本物のままで、統合品質スコアはむしろ 64% 上がります。OFIQ は人物の同一性を測らないからです。',
        '[click] 右は同じことを3つの顔で示したものです。本物の頭は自然に揺れます。閾値では、アバターのうち 318 本が検出され、395 本が見逃されました。見逃された方は鮮鋭度が高く、目の間隔と首振りの変動がさらに小さく、口の開きはほぼ同じです。つまり、見た目がきれいで、動きが規則的すぎます。顔と波形は模式図で、実測データではありません。',
        'つまり検出器は、見た目がきれいで動きが規則的なアバターを見逃しており、それはまさに OFIQ の変動特徴で測れるものです。'
      ]
    },
    sources: [paper('Paper §IV-A, Fig. 1', '論文 §IV-A、Fig. 1')]
  },

  // 13 ────────────────────────────────────────────
  {
    title: ['RQ2 · Can the evidence improve the detector?', 'RQ2 · 根拠で検出器を改善できるか'],
    section: 2,
    minutes: 0.25,
    className: 'bridge',
    html: () => bridge(
      L('Each family leaves its own quality fingerprint; missed avatars look <b>clean</b> and move <b>too regularly</b>.', 'ファミリーごとに固有の品質の痕跡があり、見逃されたアバターは<b>きれいすぎ</b>、動きが<b>規則的すぎる</b>。'),
      1,
      L('Can this evidence <span class="accent">improve</span> a black-box detector without retraining it?', 'この根拠で、ブラックボックスの検出器を再学習なしで<span class="accent">改善</span>できるか？')),
    notes: {
      en: ['Second question: can this evidence improve a black-box detector without retraining it? Concretely: fused with the detector\'s score, does it recover the missed fakes?'],
      ja: ['2つ目の問いです。この根拠で、ブラックボックスの検出器を再学習なしで改善できるでしょうか。具体的には、検出器のスコアと融合して見逃しを回復できるか、です。']
    },
    sources: [paper('Paper §I (C3), §IV-A', '論文 §I（C3）、§IV-A')]
  },

  // 14 ────────────────────────────────────────────
  {
    title: ['RQ2 · The missed fakes come back', 'RQ2 · 見逃しが戻ってくる'],
    section: 2,
    minutes: 1.25,
    html: () => `
      ${head(L('Results · RQ2 Mitigation', '結果 · RQ2 改善'), L('The missed fakes <span class="accent">come back</span> — without retraining the detector', '見逃しが<span class="accent">戻ってくる</span> — 検出器は再学習なし'))}
      <div class="kpi-row">
        <div class="kpi-d reveal"><p class="k">ROC AUC</p><p class="d"><span>0.829</span><i>→</i><b>${count(0.896, { dec: 3, from: 0.829, delay: 700 })}</b></p><p class="def">${L('ranking of fakes above reals, threshold-free', '閾値によらない、偽物と本物の識別力')}</p></div>
        <div class="kpi-d reveal"><p class="k">${L('Fake recall', '偽物の再現率')}</p><p class="d"><span>66.8%</span><i>→</i><b>${count(81.5, { dec: 1, suffix: '%', from: 66.8, delay: 800 })}</b></p><p class="def">${L('share of fakes flagged as fake', '偽物を偽物と判定できた割合')}</p></div>
        <div class="kpi-d hl reveal"><p class="k">${L('Avatar recall', 'アバターの再現率')}</p><p class="d"><span>44.7%</span><i>→</i><b>${count(72.9, { dec: 1, suffix: '%', from: 44.7, delay: 900 })}</b></p><p class="def">${L('share of avatar fakes flagged as fake', 'アバターの偽物を偽物と判定できた割合')}</p></div>
        <div class="kpi-d cost reveal"><p class="k">${L('Specificity (cost)', '特異度（代償）')}</p><p class="d"><span>84.1%</span><i>→</i><b>${count(81.8, { dec: 1, suffix: '%', from: 84.1, delay: 1000 })}</b></p><p class="def">${L('share of real videos passed as real', '本物を本物と判定できた割合')}</p></div>
      </div>
      <div class="c3-grid">
        <figure class="roc reveal"><img src="${asset('fig-roc.jpg')}" alt="${L('ROC curves of SV v2 (AUC 0.829), OFIQ+SV LightGBM (0.896) and OFIQ+SV GRU (0.863) with operating points', 'SV v2（AUC 0.829）、OFIQ+SV LightGBM（0.896）、OFIQ+SV GRU（0.863）の ROC 曲線と動作点')}" width="1017" height="866"><figcaption>${L('The whole curve lifts: better separation before any threshold is chosen. KPIs: SV v2 → LightGBM; GRU: AUC 0.863, avatar recall 68.1%, specificity 76.3% (paper Fig. 2, Table II)', '曲線全体が持ち上がる：閾値を決める前から分離が良い。上の数値は SV v2 → LightGBM。GRU：AUC 0.863、アバターの再現率 68.1%、特異度 76.3%（論文 Fig. 2、Table II）')}</figcaption></figure>
        <div class="chart-wrap reveal">
          <div class="legend"><span class="sw sv"></span>SV v2<span class="sw lgbm"></span>OFIQ+SV LightGBM<span class="sw gru"></span>OFIQ+SV GRU <em class="legend-hint">${L('click to add fusion →', 'クリックで融合モデルを追加 →')}</em></div>
          ${barChart({ groups: generators, bands: familyBands(), w: 960, h: 360, stepFrom: 1, series: [
            { label: 'SV v2', cls: 'sv', values: recall.sv },
            { label: 'LightGBM', cls: 'lgbm', values: recall.lgbm },
            { label: 'GRU', cls: 'gru', values: recall.gru }] })}
        </div>
      </div>
      ${takeawayAt(1, L('The diagnosis pointed at avatars — and that is where the gain appeared. Lip-sync and face-swap move by at most one point.', '診断が指したアバターに、改善が現れた。リップシンクとフェイススワップの変化は最大 1 ポイント。'))}`,
    notes: {
      en: [
        'The answer to the second question is yes. Adding OFIQ to the detector score, LightGBM raises ROC AUC from 0.83 to 0.90 — the whole ROC curve lifts — and fake recall from 67 to 82 percent.',
        '[click] Per generator: the red and green bars are the fusion models. The diagnosis pointed at avatars, and that is exactly where the gain appears: avatar recall from 45 to 73 percent, HelloMeme from 0.45 to 0.83. Lip-sync and face-swap move by at most one point.',
        'The cost: specificity drops from 84 to 82 percent. The GRU gives a similar but slightly weaker recovery.'
      ],
      ja: [
        '2つ目の問いへの答えは「はい」です。検出器のスコアに OFIQ を加えると、LightGBM で ROC AUC は 0.83 から 0.90 に上がり、ROC 曲線全体が持ち上がります。偽物の再現率は 67% から 82% です。',
        '[click] 生成手法ごとに見ると、赤と緑の棒が融合モデルです。診断が指したのはアバターで、改善が現れたのもまさにアバターでした。アバターの再現率は 45% から 73%、HelloMeme は 0.45 から 0.83 です。リップシンクとフェイススワップの変化は最大でも 1 ポイントです。',
        '代償として、特異度は 84% から 82% に下がります。GRU も同様ですが、回復はやや弱めです。'
      ]
    },
    sources: [paper('Paper §IV-A, Table II, Fig. 2', '論文 §IV-A、Table II、Fig. 2')]
  },

  // 15 ────────────────────────────────────────────
  {
    title: ['Open detector and in-the-wild checks', '公開検出器と実環境での確認'],
    section: 2,
    minutes: 0.5,
    html: () => `
      ${head(L('Results · Robustness checks', '結果 · 頑健性の確認'), L('The effect is <span class="accent">not tied to one proprietary detector</span>', '効果は<span class="accent">特定の商用検出器に限らない</span>'))}
      <div class="two-col rb">
        <div class="panel reveal">
          <p class="panel-k"><span class="rb-no">1</span>${L('Open detector · DeepfakeBench Xception', '公開検出器 · DeepfakeBench Xception')}</p>
          <h3 class="rb-claim">${L('Same recipe, an open detector <span class="accent">improves too</span>', '同じ手順で、公開の検出器も<span class="accent">改善する</span>')}</h3>
          <div class="rb-bars">
            <p class="rb-axis-k">ROC AUC</p>
            <div class="rb-bar base"><span class="rb-lab">${L('Xception alone', 'Xception 単体')}</span><span class="rb-track"><i style="--v:${(0.658 - 0.5) / 0.5}"></i></span><b>0.658</b></div>
            <div class="rb-bar best"><span class="rb-lab">${L('+ OFIQ evidence', '+ OFIQ の根拠')}</span><span class="rb-track"><i style="--v:${(0.839 - 0.5) / 0.5}"></i></span><b>${count(0.839, { dec: 3, from: 0.658, delay: 900 })}</b></div>
            <div class="rb-scale"><span>0.5</span><span>0.75</span><span>1.0</span></div>
          </div>
          <div class="rb-bars rec">
            <p class="rb-axis-k">${L('Fake recall', '偽物の再現率')}</p>
            <div class="rb-bar base"><span class="rb-lab">${L('Xception alone', 'Xception 単体')}</span><span class="rb-track"><i style="--v:0.436"></i></span><b>0.436</b></div>
            <div class="rb-bar best"><span class="rb-lab">${L('+ OFIQ evidence', '+ OFIQ の根拠')}</span><span class="rb-track"><i style="--v:0.708"></i></span><b>${count(0.708, { dec: 3, from: 0.436, delay: 1100 })}</b></div>
            <div class="rb-scale"><span>0</span><span>0.5</span><span>1.0</span></div>
          </div>
          <div class="rb-delta"><b>+0.18</b><span>${L('AUC gain · largest on avatars, as with SV v2', 'AUC の改善 · SV v2 と同じく最大はアバター')}</span></div>
          <p class="panel-foot">${L('LightGBM fusion · cost: specificity 0.832 → 0.786 · GRU: AUC 0.797', 'LightGBM で融合 · 代償：特異度 0.832 → 0.786 · GRU は AUC 0.797')}</p>
        </div>
        <div class="panel reveal">
          <p class="panel-k"><span class="rb-no">2</span>${L('In the wild · MNW benchmark', '実環境 · MNW ベンチマーク')}</p>
          <h3 class="rb-claim">${L('<span class="accent">Fewer false alarms</span> on authentic videos', '本物の動画への<span class="accent">誤警報が減る</span>')}</h3>
          <div class="rb-fa">
            <div class="mnw-waffle">
              <p class="rb-axis-k">${L('The 28 MNW videos (weak labels)', 'MNW の 28 本の内訳（ラベルは弱い）')}</p>
              <div class="wf-groups">
                ${[['abs', 10, L('abstained (no face / SV failure)', '保留（顔なし・処理失敗）')], ['man', 11, L('likely manipulated', '改ざんの可能性が高い')], ['auth', 3, L('likely authentic', '本物の可能性が高い')], ['inc', 4, L('inconsistent', '判定が分かれる')]].map(([k, n, t], g) => `
                <div class="wf-g ${k}"><span class="wf-sq">${'<i></i>'.repeat(n)}</span><span class="wf-t"><b>${n}</b> ${t}</span></div>`).join('')}
              </div>
            </div>
            <p class="rb-axis-k fa-k">${L('↓ Of the <b>3 likely-authentic</b> videos, how many were wrongly flagged as fake?', '↓ <b>本物の可能性が高い 3 本</b>のうち、偽物と誤判定した数')}</p>
            ${[['SV v2', 3], ['OFIQ+SV LightGBM', 1], ['OFIQ+SV GRU', 0]].map(([m, k], r) => `
            <div class="fa-row${k === 0 ? ' zero' : ''}"><span class="fa-m">${m}</span><span class="fa-ppl">${[0, 1, 2].map((j) => `<span class="fa-p ${j < k ? 'alarm' : 'ok'}" style="--j:${r * 3 + j}"><svg viewBox="-20 -20 40 40" aria-hidden="true">${miniFace(0, -3, 0.95)}</svg><em>${j < k ? '✕' : '✓'}</em></span>`).join('')}</span><b>${k}/3</b></div>`).join('')}
          </div>
          <p class="rb-keep">${L('Likely-manipulated videos still flagged: 8/11 → 7/11 (LightGBM) → 6/11 (GRU)', '改ざんの可能性が高い動画の検出は大部分を維持：8/11 → 7/11（LightGBM）→ 6/11（GRU）')}</p>
          <p class="panel-foot">${L('Frozen models: no retraining, no re-thresholding · weak labels → counts, not accuracy', '固定したモデル：再学習・閾値変更なし · ラベルが弱いため件数で示す')}</p>
        </div>
      </div>
      ${takeaway(L('Open detector: AUC <b>+0.18</b>. In the wild: false alarms on authentic videos <b>3/3 → 0/3</b>.', '公開検出器でも AUC <b>+0.18</b>。実環境では本物への誤警報が <b>3/3 → 0/3</b>。'))}`,
    notes: {
      en: [
        'Two checks. Because SV is proprietary, we repeated the protocol with the open DeepfakeBench Xception checkpoint. Fusion raised its AUC by 0.18, again mostly on avatars.',
        'Second, we applied the frozen model, without retraining or changing thresholds, to an in-the-wild subset of the Microsoft–Northwestern–WITNESS benchmark. Labels are weak, so we report counts. Of the 28 videos, 10 were abstained — no usable face or an SV processing failure. The other 18 split into 11 likely manipulated, 3 likely authentic and 4 inconsistent. So the false-alarm check rests on those 3 likely-authentic videos.',
        'The detector flagged all three likely-authentic videos. LightGBM flagged one, the GRU none — while keeping most manipulated detections. The pipeline also abstained when evidence was missing instead of guessing.'
      ],
      ja: [
        '確認を2つ行いました。SV は商用なので、公開されている DeepfakeBench の Xception モデルで同じ手順を繰り返しました。融合で AUC は 0.18 上がり、ここでも主にアバターで改善しました。',
        '次に、固定したモデルを再学習も閾値変更もせずに、Microsoft–Northwestern–WITNESS ベンチマークの実環境の動画に適用しました。ラベルが弱いので件数で示します。28 本のうち 10 本は、使える顔がない、または SV の処理失敗で判定を保留しました。残る 18 本の内訳は、改ざんの可能性が高いものが 11 本、本物の可能性が高いものが 3 本、判定が分かれるものが 4 本です。誤警報を確かめられるのは、この本物の可能性が高い 3 本です。',
        '検出器は本物の可能性が高い3本すべてを偽物と判定しましたが、LightGBM は1本、GRU は0本で、改ざんの検出の大部分は維持しました。また根拠が欠ける動画では、推測せずに判定を保留しました。'
      ]
    },
    sources: [paper('Paper §IV-C, §IV-D, Tables IV & V', '論文 §IV-C、§IV-D、Table IV・V')]
  },

  // 16 ────────────────────────────────────────────
  {
    title: ['RQ3 · Does it generalize?', 'RQ3 · 汎化するか'],
    section: 2,
    minutes: 0.25,
    className: 'bridge',
    html: () => bridge(
      L('Fusion recovers the blind spot: avatar recall 44.7% → 72.9%, AUC 0.829 → 0.896. But <b>every generator was seen in training</b>.', '融合で死角は回復した：アバターの再現率 44.7% → 72.9%、AUC 0.829 → 0.896。ただし<b>どの生成手法も学習で見ている</b>。'),
      2,
      L('Does the improvement <span class="accent">generalize</span> to unseen generators?', 'その改善は、未知の生成手法にも<span class="accent">汎化</span>するか？')),
    notes: {
      en: ['But every generator was seen during training. Third question: does the improvement generalize to generators the models have never seen?'],
      ja: ['ただし、どの生成手法も学習で見ています。3つ目の問いです。その改善は、モデルが見たことのない生成手法にも汎化するでしょうか。']
    },
    sources: [paper('Paper §IV-B', '論文 §IV-B')]
  },

  // 17 ────────────────────────────────────────────
  {
    title: ['RQ3 · Seen vs. unseen generators', 'RQ3 · 既知と未知の生成手法'],
    section: 2,
    minutes: 1.25,
    html: () => `
      ${head(L('Results · RQ3 Generalization', '結果 · RQ3 汎化'), L('The gain transfers within a family — <span class="accent">an unseen family reverses it</span>', '改善はファミリー内では残る — <span class="accent">未知のファミリーでは逆転</span>'),
             L('The identity split stops subject leakage, not generator leakage — so generators are held out on purpose.', '人物単位の分割は被写体の漏れは防ぐが、生成手法の漏れは防げない — そこで生成手法を意図的に除外する。'))}
      <div class="shift-grid">
        <div class="shift-col">
          <div class="holdout reveal" aria-hidden="true">
            <p class="ho-k">${L('Held out from training, validation and calibration (avatar fold shown)', '学習・検証・閾値決定から除外（アバターの例）')}</p>
            <div class="ho-row logo"><span class="ho-lab">LOGO</span>${generators.map((g, i) => `<span class="ho-chip ${['lip', 'lip', 'swap', 'avatar', 'avatar', 'avatar'][i]}${i === 4 ? ' out' : ''}">${g.name}</span>`).join('')}<span class="ho-what">${L('a new tool — the family is still known', '新しいツール — ファミリーは既知')}</span></div>
            <div class="ho-row lgfo" data-step="1"><span class="ho-lab">LGFO</span>${generators.map((g, i) => `<span class="ho-chip ${['lip', 'lip', 'swap', 'avatar', 'avatar', 'avatar'][i]}${i >= 3 ? ' out' : ''}">${g.name}</span>`).join('')}<span class="ho-what">${L('a new kind of attack — the family is never seen', '新しい種類の攻撃 — ファミリーを一度も見ていない')}</span></div>
          </div>
          <div class="mode reveal">
            <p class="mode-k">${L('LOGO · a new tool from a known family', 'LOGO · 既知のファミリーの新しいツール')}</p>
            <p>${L('Patterns transfer — but only within the family: macro AUC <b>0.833 → 0.841</b>, gains stay on avatars', 'パターンは引き継がれる — ただしファミリー内だけ：マクロ AUC <b>0.833 → 0.841</b>、改善はアバターに残る')}</p>
            <div class="chips small"><span>HelloMeme 0.735 → 0.772</span><span>LivePortrait 0.686 → 0.733</span><span>Memo 0.750 → 0.789</span></div>
          </div>
        </div>
        <div class="shift-right">
        <table class="lgfo" data-step="1">
          <caption>${L('LGFO ROC AUC by held-out family', '除外したファミリー別の LGFO ROC AUC')}</caption>
          <thead><tr><th>${L('Held-out family', '除外したファミリー')}</th><th>SV v2</th><th>+ LightGBM</th><th>+ GRU</th></tr></thead>
          <tbody>
            <tr><td>${fam('Lip-sync')}</td><td><b>0.981</b></td><td class="down">0.956</td><td class="down">0.929</td></tr>
            <tr><td>${fam('Avatar')}</td><td>0.723</td><td class="up"><b>0.729</b></td><td class="down">0.710</td></tr>
            <tr><td>${fam('Face-swap')}</td><td><b>0.862</b></td><td class="down">0.813</td><td class="down">0.761</td></tr>
          </tbody>
          <tfoot><tr><td>${L('Macro', 'マクロ平均')}</td><td><b>0.855</b></td><td class="down">0.833</td><td class="down">0.800</td></tr></tfoot>
        </table>
          <div class="mode strict" data-step="1">
            <p class="mode-k">${L('LGFO · an unseen family', 'LGFO · 未知のファミリー')}</p>
            <p>${L('The gain reverses: macro AUC <b>drops</b>. Avatar fold: AUC only 0.723 → 0.729, though fake recall still 0.269 → 0.422', '改善は逆転し、マクロ AUC は<b>下がる</b>。アバター除外時：AUC は 0.723 → 0.729 のみ、偽物の再現率は 0.269 → 0.422')}</p>
          </div>
        </div>
      </div>
      ${takeawayAt(2, L('Not a zero-shot solution: quality evidence helps where family evidence exists. Identity-disjoint testing alone can overstate robustness.',
                        'ゼロショットではない：効くのはファミリーの根拠がある場合だけ。人物単位のテストだけでは頑健性を過大評価しうる。'))}`,
    notes: {
      en: [
        'The identity split stops subject leakage, but not generator leakage — so we held generators out on purpose, in two ways.',
        'First, a new tool from a known family: leave one generator out, for example LivePortrait. The quality patterns transfer — but only within the family; the residual gain stays on avatars.',
        '[click] Second, a new kind of attack: leave a whole family out. Now the gain reverses — macro AUC goes from 0.855 without fusion to 0.833 and 0.800 with it. Even for avatars, AUC barely moves, although recall still rises.',
        '[click] So this is not a zero-shot solution: quality evidence helps where family evidence exists. And identity-disjoint testing alone can overstate robustness to unseen attacks.'
      ],
      ja: [
        '人物単位の分割は被写体の漏れは防ぎますが、生成手法の漏れは防げません。そこで2通りの方法で生成手法を意図的に除外しました。',
        '1つ目は、既知のファミリーの新しいツールです。生成手法を1つ、例えば LivePortrait を除外します。品質のパターンは引き継がれますが、ファミリー内だけで、残った改善はアバターに集中します。',
        '[click] 2つ目は、新しい種類の攻撃で、ファミリーごと除外します。すると改善は逆転し、マクロ AUC は融合なしの 0.855 から、融合ありでは 0.833 と 0.800 に下がります。アバターでも AUC はほとんど動きませんが、再現率は上がります。',
        '[click] つまりゼロショットの解決策ではなく、品質の根拠が効くのは、そのファミリーの根拠がある場合です。また、人物単位で分けたテストだけでは、未知の攻撃への頑健性を過大評価しかねません。'
      ]
    },
    sources: [paper('Paper §IV-B, Table III', '論文 §IV-B、Table III')]
  },

  // 18 ────────────────────────────────────────────
  {
    title: ['Discussion and limitations', '考察と限界'],
    section: 3,
    minutes: 0.5,
    html: () => `
      ${head(L('Discussion', '考察'), L('Use it as a <span class="accent">family-aware review aid</span> — not an automatic gate', '自動の関門ではなく、<span class="accent">ファミリーを意識した審査の補助</span>として使う'))}
      <div class="aid reveal">
        <div class="aid-node vid"><svg viewBox="0 0 40 30" aria-hidden="true"><rect x="1" y="3" width="30" height="24" rx="4"/><path d="M31 11l8-5v18l-8-5z"/></svg><span>${L('Video', '動画')}</span></div>
        <span class="aid-arr" aria-hidden="true"></span>
        <div class="aid-pair">
          <div class="aid-node det"><b>${L('Detector', '検出器')}</b><small>${L('fake score', '偽物スコア')}</small></div>
          <div class="aid-node fus"><b>${L('OFIQ + score', 'OFIQ + スコア')}</b><small>${L('fusion model', '融合モデル')}</small></div>
        </div>
        <span class="aid-arr" aria-hidden="true"></span>
        <div class="aid-q"><span>${L('Do they<br>agree?', '判定は<br>一致？')}</span></div>
        <div class="aid-out">
          <div class="aid-br agree"><span class="br-k">${L('agree', '一致')}</span><span class="aid-arr short" aria-hidden="true"></span><div class="aid-node auto"><b>${L('Decide as usual', 'そのまま判定')}</b></div></div>
          <div class="aid-br disagree"><span class="br-k">${L('disagree', '食い違い')}</span><span class="aid-arr short hot" aria-hidden="true"></span><div class="aid-node human"><svg viewBox="-20 -20 40 40" aria-hidden="true">${miniFace(0, -3, 0.95)}</svg><div><b>${L('Human review', '人が審査')}</b><small>${L('with the family-level OFIQ evidence', 'ファミリー別の OFIQ の根拠を見て判断')}</small></div></div></div>
        </div>
      </div>
      <div class="caveat-row">
        <div class="caveat reveal"><span class="cv-ic" aria-hidden="true">⇄</span><div><h3>${L('Recovery has a cost', '回復には代償がある')}</h3><p>${L('Recall ↑ but specificity 84.1% → 81.8% — pick a <b>cost-aware threshold</b> for deployment', '再現率 ↑ の一方、特異度は 84.1% → 81.8%。運用では<b>コストに応じて閾値</b>を選ぶ')}</p></div></div>
        <div class="caveat reveal"><span class="cv-ic" aria-hidden="true">≋</span><div><h3>${L('The cue may not last', '手がかりは今だけかもしれない')}</h3><p>${L('Too-regular motion is a weakness of <b>today\'s</b> generators; injected jitter could defeat it', '規則的すぎる動きは<b>今の</b>生成手法の弱点。揺れを加えれば回避されうる')}</p></div></div>
      </div>
      <p class="limit-line reveal"><b>${L('Limitations', '限界')}</b>${L(
        ['one dataset (talking-head)', 'small, weakly labeled in-the-wild set', 'demographic effects not assessed', 'no identity signals', 'still uses detector scores'],
        ['データセットは1つ（話者動画）', '実環境データは少数・弱ラベル', '属性別の影響は未評価', '同一性は対象外', '検出器のスコアに依存']).map((t) => `<span>${t}</span>`).join('')}</p>`,
    notes: {
      en: [
        'How should this be used? Not as an automatic gate. Run the detector and the fusion model side by side. When they agree, decide as usual; when they disagree, send the case to a human reviewer, who can look at the family-level OFIQ evidence.',
        'Two cautions. First, recovery has a cost: recall goes up, specificity drops from 84.1 to 81.8 percent. Our Youden thresholds weight both errors equally — fair for comparison, but deployment needs a cost-aware threshold.',
        'Second, the avatar cue — too-regular motion — is a weakness of today\'s generators, not a permanent property. Injected jitter could defeat it.',
        'Limitations: one dataset and domain, a small weakly labeled in-the-wild set, no demographic analysis of the specificity loss, and no identity signals.'
      ],
      ja: [
        'どう使うべきか。自動の関門としてではありません。検出器と融合モデルを並べて動かし、判定が一致すればそのまま判定し、食い違ったら人の審査に回します。審査する人は、ファミリー別の OFIQ の根拠を見て判断できます。',
        '注意点は2つです。1つ目に、回復には代償があり、再現率が上がる一方で特異度は 84.1% から 81.8% に下がります。Youden 閾値は2種類の誤りを同じ重みで扱うので、比較には公平ですが、運用ではコストに応じた閾値が必要です。',
        '2つ目に、アバターの手がかりである規則的すぎる動きは、今の生成手法の弱点であって永続的な性質ではありません。揺れを加えれば回避されえます。',
        '限界は、データセットとドメインが1つであること、実環境のデータが少なくラベルが弱いこと、特異度低下の属性別の分析をしていないこと、そして人物の同一性の信号がないことです。'
      ]
    },
    sources: [paper('Paper §V Discussion and limitations', '論文 §V 考察と限界')]
  },

  // 19 ────────────────────────────────────────────
  {
    title: ['Conclusion', 'まとめ'],
    section: 3,
    minutes: 0.5,
    html: () => `
      ${head(L('Conclusion', 'まとめ'), L('Face quality <span class="accent">explains</span> black-box failures — and partly fixes them', '顔画像品質でブラックボックスの失敗を<span class="accent">説明</span>し、一部を直せる'))}
      <div class="findings">
        <div class="fd reveal"><p class="fd-k">RQ1 · ${L('Explain', '説明')}</p><p class="fd-big">${L('Too clean,<br>too regular', 'きれいすぎ、<br>規則的すぎ')}</p><p class="fd-sub">${L('what the missed avatars look like', '見逃されたアバターの特徴')}</p></div>
        <div class="fd reveal"><p class="fd-k">RQ2 · ${L('Improve', '改善')}</p><p class="fd-big"><span class="fd-from">44.7%</span> → ${count(72.9, { dec: 1, from: 44.7, suffix: '%', delay: 900 })}</p><p class="fd-sub">${L('avatar recall, without retraining', 'アバターの再現率（再学習なし）')}</p></div>
        <div class="fd limit reveal"><p class="fd-k">RQ3 · ${L('Generalize', '汎化')}</p><p class="fd-big"><span class="ok">${L('Seen ✓', '既知 ✓')}</span> <span class="ng">${L('Unseen ✕', '未知 ✕')}</span></p><p class="fd-sub">${L('transfers within known families, reverses on new ones', '既知のファミリー内では有効、未知のファミリーでは逆転')}</p></div>
      </div>`,
    notes: {
      en: [
        'To conclude, in three lines. RQ1: face quality explains the failure — the missed avatars are too clean and move too regularly, hidden behind a pooled AUC of 0.829.',
        'RQ2: fused with the score, without retraining, avatar recall goes from 44.7 to 72.9 percent, AUC from 0.829 to 0.896, at a small cost in specificity, 84.1 to 81.8 percent.',
        'RQ3: it is not zero-shot — it transfers within families the models have seen, and reverses on unseen ones.'
      ],
      ja: [
        '3行でまとめます。RQ1：顔画像品質で失敗を説明できます。見逃されたアバターは、きれいすぎ、動きが規則的すぎます。これが全体の AUC 0.829 の陰に隠れていました。',
        'RQ2：再学習なしでスコアと融合すると、アバターの再現率は 44.7% から 72.9%、AUC は 0.829 から 0.896 に上がります。代償として特異度は 84.1% から 81.8% にわずかに下がります。',
        'RQ3：ゼロショットではありません。モデルが見たファミリー内では有効ですが、未知のファミリーでは逆転します。'
      ]
    },
    sources: [paper('Paper §IV, §VI Conclusion', '論文 §IV、§VI 結論')]
  },

  // 20 ────────────────────────────────────────────
  {
    title: ['What still needs to be done', '残された課題'],
    section: 3,
    minutes: 0.25,
    html: () => `
      ${head(L('Future work', '今後の課題'), L('What still needs to be done', '残された課題'))}
      <div class="next-list">
        <div class="next reveal"><span>01</span><p>${L('Set the operating point from <b>real costs</b> of false accepts and false rejects', '誤受理と誤拒否の<b>実際のコスト</b>から動作点を決める')}</p></div>
        <div class="next reveal"><span>02</span><p>${L('Deploy as <b>assistive review</b>, not an automatic gate', '自動の関門ではなく<b>審査の補助</b>として運用する')}</p></div>
        <div class="next reveal"><span>03</span><p>${L('Validate on more detectors, capture and compression conditions — and the <b>fairness</b> of the trade‑off', '検出器や撮影・圧縮条件を広げて検証し、トレードオフの<b>公平性</b>を評価する')}</p></div>
      </div>`,
    notes: {
      en: ['What still needs to be done: set the operating point from real costs, deploy it as assistive review rather than an automatic gate, and validate it more broadly — more detectors, capture and compression conditions — including fairness.'],
      ja: ['残された課題です。実際のコストから動作点を決めること、自動の関門ではなく審査の補助として運用すること、そして検出器や撮影・圧縮条件を広げ、公平性も含めてより広く検証することです。']
    },
    sources: [paper('Paper §V Discussion, §VI Conclusion', '論文 §V 考察、§VI 結論')]
  },
  // 21 ────────────────────────────────────────────
  {
    title: ['Thank you · Authors', 'ありがとうございました · 著者'],
    section: null,
    minutes: 0.25,
    className: 'closing',
    html: () => `
      <div class="closing-head reveal">
        <div>
          <p class="eyebrow">${L('Thank you · Questions welcome', 'ご清聴ありがとうございました · ご質問をどうぞ')}</p>
          <span class="rule" aria-hidden="true"></span>
          <h2>${L(titleEn, titleJa)}</h2>
        </div>
        <div class="qr-card"><img src="${asset('qr-slides.svg')}" alt="${L('QR code to these slides', 'このスライドの QR コード')}" width="150" height="150"><p>${L('Slides', 'スライド')}</p></div>
      </div>
      <ul class="authors">
        ${authors.map((a) => `<li class="author reveal${a.presenter ? ' presenter' : ''}">
          <div class="face"><img class="author-photo" src="${asset(a.photo)}" alt="${authorName(a)}" data-initials="${a.short}" width="180" height="180"></div>
          <p class="a-name">${authorName(a)}</p>
          <p class="a-org">${a.org}</p>
          ${a.presenter ? `<p class="a-tag">${L('Speaker', '発表者')}</p>` : ''}
        </li>`).join('')}
      </ul>
      <div class="closing-foot reveal">
        ${logos()}
        <a class="mail" href="mailto:ko.watanabe@dfki.de">ko.watanabe@dfki.de</a>
      </div>`,
    notes: {
      en: [
        'Thank you very much. These are my co-authors from DFKI, RPTU and NII. I am happy to take your questions.',
        'Likely questions: (1) Why not retrain the detector? — Operators often cannot; it is a third-party black box. (2) Would jitter defeat this? — Yes, likely; that is why we frame it as a current weakness and a review aid. (3) Face-swap? — OFIQ does not measure identity, so little gain is expected. (4) Cost of the specificity drop? — Needs a cost-aware threshold per deployment; demographic effects are future work.'
      ],
      ja: [
        'ありがとうございました。共著者は DFKI、RPTU、NII のメンバーです。ご質問をお受けします。',
        '想定質問：(1) なぜ検出器を再学習しないのか — 運用者は多くの場合できません。外部のブラックボックスだからです。(2) 揺れを加えれば回避されるのでは — おそらくそうです。だから今の弱点であり、審査の補助と位置づけています。(3) フェイススワップは — OFIQ は同一性を測らないので、改善はあまり期待できません。(4) 特異度低下の代償は — 運用ごとにコストを考慮した閾値が必要で、属性別の影響は今後の課題です。'
      ]
    },
    sources: [paper('Author list and affiliations', '著者と所属')]
  },

  // 22 ────────────────────────────────────────────
  {
    title: ['Appendix · Two ways to read the quality evidence', '付録 · 品質の根拠の2つの読み方'],
    section: null,
    minutes: 0,
    html: () => `
      ${head(L('Appendix · Fusion models', '付録 · 融合モデル'), L('Two ways to read the quality evidence: <span class="accent">a profile</span> or <span class="accent">a sequence</span>', '品質の根拠の2つの読み方：<span class="accent">プロファイル</span>か<span class="accent">系列</span>か'))}
      ${modelViz()}
      ${takeaway(L('Both models only add inputs next to the frozen score — the detector itself is never modified.', 'どちらのモデルも、固定されたスコアの横に入力を足すだけ — 検出器そのものには手を加えない。'))}`,
    notes: {
      en: [
        'Two ways to read the evidence. LightGBM summarizes each video into one quality profile: the average of each of the 28 measures, how much it fluctuates, plus the detector\'s score — 57 features. It had the best held-out AUC among four tree models.',
        'The GRU keeps the frames in order and reads how quality changes over time, not just how much. Either way, the detector itself is never modified.'
      ],
      ja: [
        '根拠の読み方は2通りです。LightGBM は各動画を1つの品質プロファイルに要約します。28 計測値それぞれの平均、どれだけ揺れるか、そして検出器のスコアで 57 特徴です。4種類の木モデルの中で検証 AUC が最良でした。',
        'GRU はフレームの順番を保ったまま、品質の量だけでなく、どう変化するかを読みます。どちらの場合も、検出器そのものには手を加えません。'
      ]
    },
    sources: [paper('Paper §III-C Baseline and fusion models', '論文 §III-C ベースラインと融合モデル')]
  }
];
