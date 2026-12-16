(() => {
const { slides, sectionNames, setLang } = window.WIFS;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const viewport = $('#viewport');
const slideHost = $('#slides');
const outline = $('#outline-dialog');
const notes = $('#notes-dialog');
const params = new URLSearchParams(location.search);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionRequestedOff = params.get('motion') === 'off';
const presenterMode = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || params.get('presenter') === '1';
const TALK_SECONDS = Math.round(slides.reduce((sum, s) => sum + s.minutes, 0) * 60);
let motionDisabled = reducedMotion.matches || motionRequestedOff;
document.documentElement.classList.toggle('reduce-motion', motionDisabled);
document.documentElement.classList.toggle('is-presenter', presenterMode);

let current = -1;
let step = 0;
let sections = [];
let stepCounts = [];
let noticeTimeout;
let pointerStart;
let elapsed = 0;
let timerStarted = null;
const pad = (n) => String(n).padStart(2, '0');
const mmss = (seconds) => `${pad(Math.floor(seconds / 60))}:${pad(Math.round(seconds % 60))}`;

/* ── Language (English ⇄ 日本語) ──────────────────────────────────────── */
// Chosen by ?lang=ja|en, else the last choice in this browser, else English. Toggle: button or L key.
const UI = {
  en: {
    back: '↖ Slides', outline: 'Outline', notes: 'Notes', full: 'Full screen', exitFull: 'Exit full screen', lang: '日本語',
    langTitle: 'Show in Japanese (L)', event: 'IEEE WIFS 2026 · Sendai',
    ratio: 'Ratio', ratioFit: 'Fit', ratioTitle: 'Aspect ratio: Fit window → 16:9 → 16:10 → 4:3 (A)',
    outlineEyebrow: 'IEEE WIFS 2026 · 15 min talk + 5 min Q&A', outlineTitle: 'Outline',
    hint: '← / → click &nbsp; ↓ / ↑ skip builds &nbsp; F full screen &nbsp; A aspect ratio &nbsp; L 日本語 &nbsp; N notes &nbsp; T timer &nbsp; R replay &nbsp; P print / PDF &nbsp; Esc close',
    hintPublic: '← / → click &nbsp; ↓ / ↑ skip builds &nbsp; F full screen &nbsp; A aspect ratio &nbsp; L 日本語 &nbsp; R replay &nbsp; P print / PDF &nbsp; Esc close',
    notesTitle: 'Speaker notes', sources: 'Paper reference', notesHint: 'Presenter only (localhost or ?presenter=1). N or Esc to close.',
    start: 'Start timer', resume: 'Resume timer', pause: 'Pause timer', reset: 'Reset', print: 'Print / Save PDF',
    slide: 'Slide', of: 'of', planned: 'planned', click: 'click', switched: 'English',
    fsHelp: 'Please use your browser\'s full-screen mode.', fsFail: 'Could not enter full screen.'
  },
  ja: {
    back: '↖ スライド一覧', outline: '目次', notes: 'ノート', full: '全画面', exitFull: '全画面を終了', lang: 'English',
    langTitle: '英語で表示（L）', event: 'IEEE WIFS 2026 · 仙台',
    ratio: '比率', ratioFit: '自動', ratioTitle: '画面比率：ウィンドウに合わせる → 16:9 → 16:10 → 4:3（A）',
    outlineEyebrow: 'IEEE WIFS 2026 · 発表 15 分 + 質疑 5 分', outlineTitle: '本日の構成',
    hint: '← / → クリック &nbsp; ↓ / ↑ 段階表示を飛ばす &nbsp; F 全画面 &nbsp; A 画面比率 &nbsp; L English &nbsp; N ノート &nbsp; T タイマー &nbsp; R アニメ再生 &nbsp; P 印刷 / PDF &nbsp; Esc 閉じる',
    hintPublic: '← / → クリック &nbsp; ↓ / ↑ 段階表示を飛ばす &nbsp; F 全画面 &nbsp; A 画面比率 &nbsp; L English &nbsp; R アニメ再生 &nbsp; P 印刷 / PDF &nbsp; Esc 閉じる',
    notesTitle: 'スピーカーノート', sources: '論文の該当箇所', notesHint: '発表者用（localhost または ?presenter=1 のみ）。N または Esc で閉じます。',
    start: 'タイマー開始', resume: 'タイマー再開', pause: 'タイマー一時停止', reset: 'リセット', print: '印刷 / PDF 保存',
    slide: 'スライド', of: '/', planned: '予定', click: 'クリック', switched: '日本語',
    fsHelp: 'ブラウザの全画面機能をご利用ください。', fsFail: '全画面にできませんでした。'
  }
};
function storedLang() { try { return localStorage.getItem('wifs2026-lang'); } catch { return null; } }
let lang = ['ja', 'en'].includes(params.get('lang')) ? params.get('lang') : storedLang() === 'ja' ? 'ja' : 'en';
const t = (key) => UI[lang][key];
const titleOf = (slide) => slide.title[lang === 'ja' ? 1 : 0];

function notify(message) {
  clearTimeout(noticeTimeout);
  $('#notice').textContent = message;
  $('#notice').hidden = false;
  noticeTimeout = setTimeout(() => { $('#notice').hidden = true; }, 5000);
}

/* ── Stage sizing: fill the whole window (no letterbox) ─────────────── */
// The design is 1600 × 900. The stage keeps 1600 px (or 900 px) on its short side and grows
// on the other axis to match the window's aspect ratio, then is scaled to fill the window exactly.
const stage = $('#stage');
function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement)
    || (window.innerWidth >= screen.width - 1 && window.innerHeight >= screen.height - 1);
}
/* Aspect ratio: 'fit' fills the window (one axis grows, capped at ~21:9 / 4:3);
   a fixed ratio keeps the slide at that shape and letterboxes the rest. */
const RATIOS = { fit: null, '16:9': [1600, 900], '16:10': [1600, 1000], '4:3': [1600, 1200] };
const RATIO_ORDER = Object.keys(RATIOS);
function storedRatio() { try { return localStorage.getItem('wifs2026-ratio'); } catch { return null; } }
const ratioParam = (params.get('ratio') || '').replace('-', ':').replace('x', ':');
let ratio = RATIO_ORDER.includes(ratioParam) ? ratioParam : (RATIO_ORDER.includes(storedRatio()) ? storedRatio() : 'fit');
function scaleStage() {
  const W = viewport.clientWidth || window.innerWidth;
  const H = viewport.clientHeight || window.innerHeight;
  let w = 1600, h = 900;
  if (RATIOS[ratio]) [w, h] = RATIOS[ratio];
  else if (W / H > 16 / 9) w = Math.min(2133, Math.round(900 * W / H));   // wider than 16:9 (cap ~21:9)
  else h = Math.min(1200, Math.round(1600 * H / W));                   // taller than 16:9 (cap 4:3)
  stage.style.width = `${w}px`;
  stage.style.height = `${h}px`;
  document.documentElement.style.setProperty('--scale', String(Math.min(W / w, H / h)));
  document.documentElement.style.setProperty('--slide-h', `${RATIOS[ratio] ? h : 900}px`);
  document.documentElement.classList.toggle('ratio-fixed', !!RATIOS[ratio]);
  document.documentElement.classList.toggle('is-fullscreen', isFullscreen());
  const pageRule = document.getElementById('page-size');
  if (pageRule) pageRule.textContent = `@page { size: 1600px ${RATIOS[ratio] ? h : 900}px; margin: 0; }`;
}
function setRatio(next) {
  ratio = RATIO_ORDER.includes(next) ? next : 'fit';
  try { localStorage.setItem('wifs2026-ratio', ratio); } catch { /* storage unavailable: keep in memory */ }
  const url = new URL(location.href);
  if (ratio === 'fit') url.searchParams.delete('ratio'); else url.searchParams.set('ratio', ratio.replace(':', '-'));
  history.replaceState(null, '', url);
  scaleStage();
  if (typeof applyUI === 'function') applyUI();
}
new ResizeObserver(scaleStage).observe(viewport);
window.addEventListener('resize', scaleStage);
scaleStage();

/* ── Build (and rebuild on language change) ──────────────────────────── */
const progress = $('#progress');
function progressState(index, i) {
  const s = slides[index].section;
  return s === null ? (index === 0 ? 'future' : 'passed') : i < s ? 'passed' : i === s ? 'current' : 'future';
}
function footerMarkup(index) {
  const items = sectionNames().map((name, i) => `<li class="${progressState(index, i)}"><span class="seg-bar"></span><span class="seg-name">${name}</span></li>`).join('');
  return `<span class="foot-event">${t('event')}</span><ol class="progress">${items}</ol><span class="foot-logos" aria-label="DFKI · RPTU · NII"><img src="assets/dfki-logo-full.png" alt="" class="fl-dfki"><img src="assets/rptu-logo.png" alt="" class="fl-rptu"><img src="assets/nii-logo.png" alt="" class="fl-nii"></span><span class="page">${pad(index + 1)} / ${slides.length}</span>`;
}

// Author photos: fall back to initials when a photo has not been added yet.
function toInitials(img) {
  const span = document.createElement('span');
  span.className = 'initials';
  span.textContent = img.dataset.initials || '';
  span.setAttribute('role', 'img');
  span.setAttribute('aria-label', img.alt);
  img.replaceWith(span);
}

function applyUI() {
  document.documentElement.lang = lang;
  $('.back-link').textContent = t('back');
  $('#outline-button').textContent = t('outline');
  $('#notes-button').textContent = t('notes');
  $('#fullscreen-button').textContent = document.fullscreenElement || document.webkitFullscreenElement ? t('exitFull') : t('full');
  $('#ratio-button').textContent = `${t('ratio')}: ${ratio === 'fit' ? t('ratioFit') : ratio}`;
  $('#ratio-button').title = t('ratioTitle');
  $('#lang-button').textContent = t('lang');
  $('#lang-button').title = t('langTitle');
  $('#lang-button').lang = lang === 'ja' ? 'en' : 'ja';
  $('.foot-event', $('#footer')).textContent = t('event');
  $('.eyebrow', outline).textContent = t('outlineEyebrow');
  $('#outline-title').textContent = t('outlineTitle');
  $('.dialog-hint', outline).innerHTML = presenterMode ? t('hint') : t('hintPublic');
  $('h3', notes).textContent = t('sources');
  $('.dialog-hint', notes).textContent = t('notesHint');
  $('#reset-timer').textContent = t('reset');
  $('#print-button').textContent = t('print');
  updateClock();
}

function buildDeck() {
  setLang(lang);
  slideHost.replaceChildren();
  $('#outline-list').replaceChildren();
  progress.replaceChildren();
  sectionNames().forEach((name, i) => {
    const li = document.createElement('li');
    li.dataset.section = i;
    li.innerHTML = `<span class="seg-bar"></span><span class="seg-name">${name}</span>`;
    progress.append(li);
  });
  let startMinute = 0;
  slides.forEach((slide, index) => {
    const section = document.createElement('section');
    section.className = `slide ${slide.className || ''}`;
    section.setAttribute('aria-label', `${t('slide')} ${index + 1}: ${titleOf(slide)}`);
    section.setAttribute('aria-hidden', 'true');
    section.dataset.slide = index + 1;
    section.innerHTML = `<div class="slide-inner" tabindex="-1">${slide.html()}</div>
      <div class="print-footer" aria-hidden="true">${footerMarkup(index)}</div>`;
    $$('.reveal', section).forEach((element, i) => element.style.setProperty('--i', String(Math.min(i, 12))));
    slideHost.append(section);

    const button = document.createElement('button');
    button.innerHTML = `<span>${pad(index + 1)}</span><span>${titleOf(slide)}</span><span class="mins">${mmss(startMinute * 60)}</span>`;
    button.addEventListener('click', () => { outline.close(); goTo(index); });
    $('#outline-list').append(button);
    startMinute += slide.minutes;
  });
  sections = $$('.slide', slideHost);
  // Build steps: elements with data-step="n" appear on the n-th click within a slide.
  stepCounts = sections.map((sec) => Math.max(0, ...$$('[data-step]', sec).map((el) => Number(el.dataset.step) || 0)));
  $$('img.author-photo').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) toInitials(img);
    else img.addEventListener('error', () => toInitials(img), { once: true });
  });
  applyUI();
}

function setLanguage(next) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem('wifs2026-lang', lang); } catch { /* storage unavailable: keep in memory */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  const keepSlide = Math.max(0, current), keepStep = step;
  buildDeck();
  current = -1;
  goTo(keepSlide, false);
  if (keepStep) setStep(Math.min(keepStep, stepCounts[current]));
  notify(t('switched'));
}
$('#lang-button').addEventListener('click', () => setLanguage(lang === 'ja' ? 'en' : 'ja'));
$('#ratio-button').addEventListener('click', () => setRatio(RATIO_ORDER[(RATIO_ORDER.indexOf(ratio) + 1) % RATIO_ORDER.length]));

/* ── Count-up numbers ─────────────────────────────────────────────── */
function animateCount(el) {
  const to = Number(el.dataset.to), from = Number(el.dataset.from || 0);
  const dec = Number(el.dataset.dec || 0), suffix = el.dataset.suffix || '';
  const fmt = el.dataset.sep
    ? (v) => `${Math.round(v).toLocaleString('en-US')}${suffix}`
    : (v) => `${v.toFixed(dec)}${suffix}`;
  if (motionDisabled) { el.textContent = fmt(to); return; }
  const start = performance.now() + Number(el.dataset.delay || 300);
  const duration = 1100;
  el.textContent = fmt(from);
  const tick = (now) => {
    const p = Math.max(0, Math.min(1, (now - start) / duration));
    el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
// Run counters in `root` that are visible (not inside a build step that is still hidden).
function runCounters(root) {
  const list = root.matches('.count') ? [root] : $$('.count', root);
  list.forEach((el) => {
    const hiddenStep = el.closest('[data-step]:not(.shown)');
    if (!hiddenStep) animateCount(el);
  });
}

/* ── Navigation ──────────────────────────────────────────────────────── */
function readHash() {
  const value = Number(location.hash.slice(1));
  return Number.isInteger(value) && value >= 1 && value <= slides.length ? value - 1 : 0;
}

function setStep(n) {
  step = n;
  const section = sections[current];
  section.dataset.step = String(n);
  $$('[data-step]', section).forEach((el) => {
    const show = Number(el.dataset.step) <= n;
    if (show && !el.classList.contains('shown')) {
      el.classList.add('shown');
      if (!el.matches('rect, text')) runCounters(el);
    } else if (!show) el.classList.remove('shown');
  });
  $('#next-button').disabled = current === slides.length - 1 && step >= stepCounts[current];
  updateNotes();
}
function advance() {
  if (step < stepCounts[current]) setStep(step + 1);
  else goTo(current + 1);
}
function retreat() {
  if (step > 0) setStep(step - 1);
  else goTo(current - 1, true, true);
}

function goTo(index, updateHash = true, atEnd = false) {
  const next = Math.max(0, Math.min(slides.length - 1, index));
  if (next === current) return;
  if (current >= 0 && sections[current]) {
    sections[current].classList.remove('active');
    sections[current].setAttribute('aria-hidden', 'true');
  }
  current = next;
  const section = sections[current];
  section.classList.add('active');
  section.setAttribute('aria-hidden', 'false');
  const slide = slides[current];
  $('#page-number').textContent = `${pad(current + 1)} / ${slides.length}`;
  $('#previous-button').disabled = current === 0;
  $('#announcement').textContent = `${t('slide')} ${current + 1} ${t('of')} ${slides.length}. ${titleOf(slide)}`;
  document.title = `${current + 1}. ${titleOf(slide)} · WIFS 2026`;
  $$('#outline-list button').forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
  $$('li', progress).forEach((li, i) => { li.className = progressState(current, i); });
  document.documentElement.classList.toggle('on-cover', current === 0);
  document.documentElement.classList.toggle('on-closing', slides[current].className === 'closing');
  if (updateHash) history.pushState(null, '', `#${current + 1}`);
  $$('[data-step]', section).forEach((el) => el.classList.remove('shown'));
  setStep(atEnd ? stepCounts[current] : 0);
  runCounters(section);
}

function replay() {
  if (motionDisabled) return;
  const section = sections[current];
  section.classList.add('replaying');
  void section.offsetWidth;
  section.classList.remove('replaying');
  runCounters(section);
}

window.addEventListener('hashchange', () => goTo(readHash(), false));
window.addEventListener('popstate', () => goTo(readHash(), false));
$('#previous-button').addEventListener('click', retreat);
$('#next-button').addEventListener('click', advance);

/* ── Dialogs ─────────────────────────────────────────────────────────── */
function toggleDialog(dialog) {
  if (dialog.open) dialog.close();
  else {
    [outline, notes].forEach((other) => { if (other.open) other.close(); });
    dialog.showModal();
  }
}
$('#outline-button').addEventListener('click', () => toggleDialog(outline));
if (presenterMode) $('#notes-button').addEventListener('click', () => toggleDialog(notes));
else $('#notes-button').hidden = true;
$$('.close-dialog').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
}));

function updateNotes() {
  if (!presenterMode || current < 0) return;
  const slide = slides[current];
  const start = slides.slice(0, current).reduce((sum, item) => sum + item.minutes, 0) * 60;
  const end = start + slide.minutes * 60;
  const builds = stepCounts[current] ? ` · ${t('click')} ${step} / ${stepCounts[current]}` : '';
  $('#notes-timing').textContent = `${t('slide')} ${current + 1} / ${slides.length} · ${mmss(slide.minutes * 60)} · ${t('planned')} ${mmss(start)}–${mmss(end)}${builds}`;
  $('#notes-title').textContent = titleOf(slide);
  const content = $('#notes-content');
  content.replaceChildren();
  // In Japanese mode: the Japanese translation, with the English script (what is spoken) underneath.
  const primary = slide.notes[lang] || slide.notes.en;
  primary.forEach((paragraph, i) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    if (paragraph.startsWith('[click]')) p.className = 'cue';
    content.append(p);
    if (lang === 'ja' && slide.notes.en[i]) {
      const en = document.createElement('p');
      en.className = 'note-en';
      en.lang = 'en';
      en.textContent = slide.notes.en[i];
      content.append(en);
    }
  });
  const list = $('#notes-sources');
  list.replaceChildren();
  slide.sources.forEach((source) => {
    const li = document.createElement('li');
    li.textContent = source[lang] || source.en;
    list.append(li);
  });
}

/* ── Fullscreen / print / timer ──────────────────────────────────────── */
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
    else notify(t('fsHelp'));
  } catch {
    notify(t('fsFail'));
  }
}
$('#fullscreen-button').addEventListener('click', toggleFullscreen);
function onFullscreenChange() {
  $('#fullscreen-button').textContent = document.fullscreenElement || document.webkitFullscreenElement ? t('exitFull') : t('full');
  scaleStage();
}
document.addEventListener('fullscreenchange', onFullscreenChange);
document.addEventListener('webkitfullscreenchange', onFullscreenChange);

function printDeck() {
  [outline, notes].forEach((dialog) => { if (dialog.open) dialog.close(); });
  window.print();
}
$('#print-button').addEventListener('click', printDeck);

function timerSeconds() { return elapsed + (timerStarted === null ? 0 : (performance.now() - timerStarted) / 1000); }
function updateClock() {
  const seconds = Math.floor(timerSeconds());
  const clock = $('#talk-clock');
  clock.textContent = `${mmss(seconds)} / ${mmss(TALK_SECONDS)}`;
  clock.classList.toggle('over', seconds > TALK_SECONDS);
  $('#timer-button').textContent = timerStarted === null ? (elapsed ? t('resume') : t('start')) : t('pause');
}
function toggleTimer() {
  if (timerStarted === null) timerStarted = performance.now();
  else { elapsed = timerSeconds(); timerStarted = null; }
  updateClock();
}
$('#timer-button').addEventListener('click', toggleTimer);
$('#reset-timer').addEventListener('click', () => { elapsed = 0; timerStarted = null; updateClock(); });
setInterval(updateClock, 1000);

/* ── Input ───────────────────────────────────────────────────────────── */
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === 'n' && presenterMode && !outline.open) { event.preventDefault(); toggleDialog(notes); return; }
  if (key === 'o' && !notes.open) { event.preventDefault(); toggleDialog(outline); return; }
  if (key === 'l') { event.preventDefault(); setLanguage(lang === 'ja' ? 'en' : 'ja'); return; }
  if (key === 'a' && !$('dialog[open]')) { event.preventDefault(); setRatio(RATIO_ORDER[(RATIO_ORDER.indexOf(ratio) + 1) % RATIO_ORDER.length]); return; }
  if ($('dialog[open]')) return;
  if (key === ' ' && event.target.closest('button,a')) return;
  if (['arrowright', 'pagedown', ' ', 'enter'].includes(key)) { event.preventDefault(); advance(); }
  else if (['arrowleft', 'pageup', 'backspace'].includes(key)) { event.preventDefault(); retreat(); }
  else if (key === 'arrowdown') { event.preventDefault(); goTo(current + 1); }   // skip builds
  else if (key === 'arrowup') { event.preventDefault(); goTo(current - 1); }
  else if (key === 'home') { event.preventDefault(); goTo(0); }
  else if (key === 'end') { event.preventDefault(); goTo(slides.length - 1); }
  else if (key === 'f') { event.preventDefault(); toggleFullscreen(); }
  else if (key === 'r') replay();
  else if (key === 'p') { event.preventDefault(); printDeck(); }
  else if (key === 't' && presenterMode) toggleTimer();
});
viewport.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.target.closest('button,a')) return;
  pointerStart = { x: event.clientX, y: event.clientY };
});
viewport.addEventListener('pointerup', (event) => {
  if (!pointerStart) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  pointerStart = null;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 65) { if (dx < 0) advance(); else retreat(); }
});
viewport.addEventListener('pointercancel', () => { pointerStart = null; });

let uiTimeout;
function showUI() {
  document.body.classList.add('ui-visible');
  clearTimeout(uiTimeout);
  uiTimeout = setTimeout(() => document.body.classList.remove('ui-visible'), 2500);
}
document.addEventListener('pointermove', showUI);
$('.controls').addEventListener('focusin', showUI);

reducedMotion.addEventListener('change', () => {
  motionDisabled = reducedMotion.matches || motionRequestedOff;
  document.documentElement.classList.toggle('reduce-motion', motionDisabled);
});

buildDeck();
goTo(readHash(), false);
})();
