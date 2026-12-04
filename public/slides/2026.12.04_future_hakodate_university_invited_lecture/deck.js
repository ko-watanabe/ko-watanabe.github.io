import { slides, stops } from './slides.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const SVG_NS = 'http://www.w3.org/2000/svg';

const viewport = $('#viewport');
const slideHost = $('#slides');
const outline = $('#outline-dialog');
const notes = $('#notes-dialog');
const params = new URLSearchParams(location.search);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionRequestedOff = params.get('motion') === 'off';
const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || params.get('presenter') === '1';
const presenterMode = isLocalHost;
const TALK_MINUTES = slides.reduce((sum, s) => sum + s.minutes, 0);
let motionDisabled = reducedMotion.matches || motionRequestedOff;
document.documentElement.classList.toggle('reduce-motion', motionDisabled);
document.documentElement.classList.toggle('is-presenter', presenterMode);

let current = -1;
let noticeTimeout;
let pointerStart;
let elapsed = 0;
let timerStarted = null;
const pad = (n) => String(n).padStart(2, '0');

function notify(message) {
  clearTimeout(noticeTimeout);
  $('#notice').textContent = message;
  $('#notice').hidden = false;
  noticeTimeout = setTimeout(() => { $('#notice').hidden = true; }, 5000);
}

/* ── Stage scaling (1600 × 900, letterboxed) ─────────────────────────── */
// Phones held upright get a scrolling, single-column layout instead of a tiny letterboxed slide.
const mobileQuery = matchMedia('(max-width: 820px) and (orientation: portrait), (max-width: 560px)');
const isMobile = () => mobileQuery.matches;
function scaleStage() {
  const mobile = isMobile();
  document.documentElement.classList.toggle('is-mobile', mobile);
  if (mobile) {
    document.documentElement.style.setProperty('--scale', '1');
    document.documentElement.style.setProperty('--jscale', String(Math.min(1, (window.innerWidth - 20) / 1540)));
    return;
  }
  const scale = Math.min(viewport.clientWidth / 1600, viewport.clientHeight / 900);
  document.documentElement.style.setProperty('--scale', String(scale));
}
new ResizeObserver(scaleStage).observe(viewport);
window.addEventListener('resize', scaleStage);
mobileQuery.addEventListener('change', scaleStage);
scaleStage();

/* ── Journey geometry (footer map) ───────────────────────────────────── */
// Coordinates are in px inside the 1520 × 78 journey box.
const MAIN_Y = 48;
const BRANCH_Y = 16;
const geometry = {
  start: [24, MAIN_Y], school: [150, MAIN_Y], bachelor: [272, MAIN_Y], master: [394, MAIN_Y],
  work: [516, MAIN_Y], phd: [640, MAIN_Y], med: [768, MAIN_Y], sec: [896, MAIN_Y],
  startup: [1020, BRANCH_Y], life: [1150, BRANCH_Y], pi: [1290, MAIN_Y], goal: [1470, MAIN_Y]
};
// Path segment that ends at each stop (route order = stops order).
const segments = stops.map((stop, i) => {
  const [x, y] = geometry[stop.id];
  if (i === 0) return `M${x} ${y}`;
  const [px, py] = geometry[stops[i - 1].id];
  if (py !== y) {
    const mid = (x - px) / 2;
    return `C${px + mid * 0.85} ${py} ${x - mid * 0.85} ${y} ${x} ${y}`;
  }
  return `L${x} ${y}`;
});
const routeD = segments.join(' ');
const shortcutD = `M${geometry.sec[0]} ${MAIN_Y} L${geometry.pi[0]} ${MAIN_Y}`;
const stopIndex = Object.fromEntries(stops.map((s, i) => [s.id, i]));

const walkerSVG = `<svg viewBox="0 0 26 36" width="26" height="36" aria-hidden="true">
  <ellipse class="w-shadow" cx="13" cy="35" rx="7" ry="1.6"/>
  <g class="w-body">
    <g class="w-leg back"><line x1="13" y1="22" x2="13" y2="33"/></g>
    <g class="w-arm back"><line x1="14" y1="13" x2="14" y2="20.5"/></g>
    <rect class="w-pack" x="6.6" y="11.4" width="6" height="8.6" rx="2"/>
    <line class="w-torso" x1="14" y1="11" x2="13" y2="22"/>
    <g class="w-leg front"><line x1="13" y1="22" x2="13" y2="33"/></g>
    <g class="w-arm front"><line x1="14" y1="13" x2="14" y2="20.5"/></g>
    <circle class="w-head" cx="14.6" cy="6.2" r="4.3"/>
  </g>
</svg>`;

function journeyMarkup(activeIndex) {
  const stopsMarkup = stops.map((stop, i) => {
    const [x, y] = geometry[stop.id];
    const state = i < activeIndex ? 'passed' : i === activeIndex ? 'current' : 'future';
    const labelY = stop.branch ? y + 22 : y + 25;
    return `<g class="stop ${state} ${stop.branch ? 'branch' : ''}" data-stop="${i}">
      <circle class="ring" cx="${x}" cy="${y}" r="7"/>
      <circle class="dot" cx="${x}" cy="${y}" r="6"/>
      <text x="${x}" y="${labelY}" text-anchor="middle">${stop.label}</text>
    </g>`;
  }).join('');
  return `<svg class="journey-svg" viewBox="0 0 1520 78" width="1520" height="78">
    <path class="shortcut" d="${shortcutD}"/>
    <path class="track" d="${routeD}"/>
    <path class="walked" d="${routeD}"/>
    ${stopsMarkup}
  </svg>`;
}

/* ── Build slides ────────────────────────────────────────────────────── */
const contactMarkup = $('.contact-bar').outerHTML;
slides.forEach((slide, index) => {
  const section = document.createElement('section');
  section.className = `slide ${slide.className || ''}`;
  section.setAttribute('aria-label', `スライド ${index + 1}: ${slide.title}`);
  section.setAttribute('aria-hidden', 'true');
  section.dataset.slide = index + 1;
  section.innerHTML = `<div class="slide-inner" tabindex="-1">${slide.html}</div>
    <div class="print-footer" aria-hidden="true"><div class="journey static">${journeyMarkup(stopIndex[slide.stop])}<div class="walker idle static-walker">${walkerSVG}</div></div>${contactMarkup}</div>`;
  $$('.reveal', section).forEach((element, i) => element.style.setProperty('--i', String(Math.min(i, 12))));
  slideHost.append(section);

  const button = document.createElement('button');
  button.innerHTML = `<span>${pad(index + 1)}</span><span>${slide.title}</span><span class="mins">${slide.minutes}分</span>`;
  button.addEventListener('click', () => { outline.close(); goTo(index); });
  $('#outline-list').append(button);
});
const sections = $$('.slide', slideHost);
$$('.print-footer .page').forEach((el, i) => { el.textContent = `${pad(i + 1)} / ${slides.length}`; el.removeAttribute('id'); });

/* ── Live journey with the walking figure ────────────────────────────── */
const journey = $('#journey');
journey.innerHTML = journeyMarkup(-1);
const walker = document.createElement('div');
walker.className = 'walker';
walker.innerHTML = `<div class="walker-flip">${walkerSVG}</div>`;
journey.append(walker);
const track = $('.track', journey);
const walked = $('.walked', journey);
const totalLength = track.getTotalLength();
const stopLengths = segments.map((_, i) => {
  const probe = document.createElementNS(SVG_NS, 'path');
  probe.setAttribute('d', segments.slice(0, i + 1).join(' '));
  probe.style.visibility = 'hidden';
  journey.firstElementChild.append(probe);
  const length = probe.getTotalLength();
  probe.remove();
  return length;
});
// Static (print) walkers sit on their stop.
$$('.slide').forEach((section, i) => {
  const [x, y] = geometry[slides[i].stop];
  const w = $('.static-walker', section);
  w.style.transform = `translate(${x - 13}px, ${y - 35}px)`;
  const len = stopLengths[stopIndex[slides[i].stop]];
  $('.walked', section).style.strokeDasharray = `${len} ${totalLength + 10}`;
});

let walkerLength = 0;
let walkFrame = null;
function placeWalker(length) {
  const point = track.getPointAtLength(length);
  walker.style.transform = `translate(${point.x - 13}px, ${point.y - 35}px)`;
  walked.style.strokeDasharray = `${length} ${totalLength + 10}`;
}
function setStopStates(activeIndex) {
  $$('.stop', journey).forEach((g, i) => {
    g.classList.toggle('passed', i < activeIndex);
    g.classList.toggle('current', i === activeIndex);
    g.classList.toggle('future', i > activeIndex);
  });
}
function walkTo(stopId) {
  const targetIndex = stopIndex[stopId];
  const target = stopLengths[targetIndex];
  cancelAnimationFrame(walkFrame);
  const from = walkerLength;
  const distance = Math.abs(target - from);
  if (motionDisabled || distance < 1) {
    walkerLength = target;
    placeWalker(target);
    setStopStates(targetIndex);
    walker.classList.remove('moving');
    return;
  }
  walker.classList.toggle('facing-left', target < from);
  walker.classList.add('moving');
  const duration = Math.min(3600, Math.max(900, distance / 0.2));
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 0.5 - Math.cos(Math.PI * t) / 2;
    walkerLength = from + (target - from) * eased;
    placeWalker(walkerLength);
    // Light up stops as the walker reaches them.
    const reached = stopLengths.reduce((acc, len, i) => (walkerLength + 0.5 >= len ? i : acc), 0);
    setStopStates(t === 1 ? targetIndex : reached);
    if (t < 1) walkFrame = requestAnimationFrame(step);
    else {
      walker.classList.remove('moving');
      walker.classList.remove('facing-left');
    }
  };
  walkFrame = requestAnimationFrame(step);
}

/* ── Navigation ──────────────────────────────────────────────────────── */
function readHash() {
  const value = Number(location.hash.slice(1));
  return Number.isInteger(value) && value >= 1 && value <= slides.length ? value - 1 : 0;
}

// YouTube: load the player only when the presenter clicks play; remove it when leaving the slide.
function stopMedia(section) {
  $$('video', section).forEach((video) => video.pause());
  $$('.video-frame iframe', section).forEach((iframe) => iframe.remove());
  $$('.video-frame [data-play]', section).forEach((button) => { button.hidden = false; });
  $$('.video-frame', section).forEach((frame) => frame.classList.remove('playing'));
}
function startVideo(frame) {
  if (!frame || frame.querySelector('iframe')) return;
  const id = frame.dataset.youtube;
  const auto = 'autoplay' in frame.dataset;
  // Autoplay is muted so browsers allow it; loop needs playlist=<id> for a single video.
  const query = new URLSearchParams({ autoplay: '1', rel: '0', playsinline: '1', modestbranding: '1' });
  if (auto) { query.set('mute', '1'); query.set('loop', '1'); query.set('playlist', id); }
  const iframe = document.createElement('iframe');
  iframe.title = frame.dataset.title || 'YouTube video';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.tabIndex = -1;
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?${query}`;
  frame.append(iframe);
  frame.classList.add('playing');
  $$('[data-play]', frame).forEach((button) => { button.hidden = true; });
}
slideHost.addEventListener('click', (event) => {
  const play = event.target.closest('[data-play]');
  if (play) startVideo(play.closest('.video-frame'));
});

/* ── Door transition (marks the start of the career-path part) ─────── */
const doorOverlay = document.createElement('div');
doorOverlay.className = 'door-overlay';
doorOverlay.setAttribute('aria-hidden', 'true');
doorOverlay.innerHTML = `<div class="door left"><span class="knob"></span></div><div class="door right"><span class="knob"></span></div><div class="door-label"><p class="door-kicker"></p><p class="door-title"></p><p class="door-sub"></p></div>`;
$('#stage').insertBefore(doorOverlay, $('#footer'));
let doorTimers = [];
function resetDoor() {
  doorTimers.forEach(clearTimeout);
  doorTimers = [];
  doorOverlay.className = 'door-overlay';
}
function playDoor(door, onClosed) {
  resetDoor();
  $('.door-kicker', doorOverlay).textContent = door.kicker || '';
  $('.door-title', doorOverlay).textContent = door.title || '';
  $('.door-sub', doorOverlay).textContent = door.sub || '';
  doorOverlay.className = 'door-overlay active';
  void doorOverlay.offsetWidth;
  doorOverlay.classList.add('closed');                          // doors swing shut over the old slide
  doorTimers.push(setTimeout(onClosed, 450));                   // switch slides while hidden
  doorTimers.push(setTimeout(() => doorOverlay.classList.add('opening'), 1500)); // doors swing open
  doorTimers.push(setTimeout(resetDoor, 2900));
}

function goTo(index, updateHash = true) {
  const next = Math.max(0, Math.min(slides.length - 1, index));
  if (next === current) return;
  if (doorTimers.length) resetDoor();
  const door = slides[next].door;
  if (door && next === current + 1 && !motionDisabled) {
    playDoor(door, () => activate(next, updateHash));
    return;
  }
  activate(next, updateHash);
}

function activate(next, updateHash = true) {
  if (next === current) return;
  if (current >= 0) {
    const previous = sections[current];
    stopMedia(previous);
    previous.classList.remove('active');
    previous.setAttribute('aria-hidden', 'true');
  }
  current = next;
  const section = sections[current];
  section.classList.add('active');
  section.setAttribute('aria-hidden', 'false');
  $('#page-number').textContent = `${pad(current + 1)} / ${slides.length}`;
  $('#previous-button').disabled = current === 0;
  $('#next-button').disabled = current === slides.length - 1;
  $('#announcement').textContent = `スライド ${current + 1} / ${slides.length}。${slides[current].title}`;
  document.title = `${current + 1}. ${slides[current].title} · 渡邉 洸`;
  $$('#outline-list button').forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
  if (updateHash) history.pushState(null, '', `#${current + 1}`);
  walkTo(slides[current].stop);
  $('#stop-label').textContent = `現在地：${stops[stopIndex[slides[current].stop]].label}`;
  if (isMobile()) window.scrollTo(0, 0);
  $$('.video-frame[data-autoplay]', section).forEach(startVideo);
  updateNotes();
}

function replay() {
  if (motionDisabled) return;
  const section = sections[current];
  section.classList.add('replaying');
  void section.offsetWidth;
  section.classList.remove('replaying');
}

window.addEventListener('hashchange', () => goTo(readHash(), false));
window.addEventListener('popstate', () => goTo(readHash(), false));
$('#previous-button').addEventListener('click', () => goTo(current - 1));
$('#next-button').addEventListener('click', () => goTo(current + 1));

/* ── Dialogs ─────────────────────────────────────────────────────────── */
function toggleDialog(dialog) {
  if (dialog.open) dialog.close();
  else {
    [outline, notes].forEach((other) => { if (other.open) other.close(); });
    dialog.showModal();
  }
}
$('#outline-button').addEventListener('click', () => toggleDialog(outline));
if (presenterMode) {
  $('#notes-button').addEventListener('click', () => toggleDialog(notes));
} else {
  $('#notes-button').hidden = true;
  const hint = $('.dialog-hint', outline);
  hint.textContent = hint.textContent.replace(/\s*N ノート\s*/, ' ').replace(/\s*T タイマー\s*/, ' ');
}
$$('.close-dialog').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
}));

function updateNotes() {
  if (!presenterMode) return;
  const slide = slides[current];
  const start = slides.slice(0, current).reduce((sum, item) => sum + item.minutes, 0);
  $('#notes-timing').textContent = `スライド ${current + 1} · ${slide.minutes} 分 · 予定 ${start}:00–${start + slide.minutes}:00`;
  $('#notes-title').textContent = slide.title;
  const content = $('#notes-content');
  content.replaceChildren();
  slide.notes.forEach((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    if (paragraph.includes('【要確認】')) p.className = 'todo';
    content.append(p);
  });
  if (slide.cue) {
    const p = document.createElement('p');
    p.className = 'cue';
    p.textContent = slide.cue;
    content.append(p);
  }
  const list = $('#notes-sources');
  list.replaceChildren();
  (slide.sources.length ? slide.sources : [{ label: '登壇者の経験に基づく内容です。' }]).forEach(({ label, url }) => {
    const li = document.createElement('li');
    if (url) {
      const a = document.createElement('a');
      a.href = url;
      a.textContent = label;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.append(a);
    } else li.textContent = label;
    list.append(li);
  });
}

/* ── Fullscreen / print / timer ──────────────────────────────────────── */
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
    else notify('ブラウザのフルスクリーン機能をご利用ください。');
  } catch {
    notify('フルスクリーンを開始できませんでした。');
  }
}
$('#fullscreen-button').addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', () => {
  $('#fullscreen-button').textContent = document.fullscreenElement ? '全画面を終了' : '全画面';
  scaleStage();
});

function printDeck() {
  resetDoor();
  [outline, notes].forEach((dialog) => { if (dialog.open) dialog.close(); });
  sections.forEach(stopMedia);
  window.print();
}
$('#print-button').addEventListener('click', printDeck);

function timerSeconds() { return elapsed + (timerStarted === null ? 0 : (performance.now() - timerStarted) / 1000); }
function updateClock() {
  const seconds = Math.floor(timerSeconds());
  $('#talk-clock').textContent = `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)} / ${pad(TALK_MINUTES)}:00`;
  $('#timer-button').textContent = timerStarted === null ? (elapsed ? 'タイマー再開' : 'タイマー開始') : 'タイマー一時停止';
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
document.addEventListener('visibilitychange', () => { if (document.hidden && current >= 0) stopMedia(sections[current]); });

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === 'n' && presenterMode && !outline.open) { event.preventDefault(); toggleDialog(notes); return; }
  if (key === 'o' && !notes.open) { event.preventDefault(); toggleDialog(outline); return; }
  if ($('dialog[open]')) return;
  if (event.target.closest('video')) return;
  if (key === ' ' && event.target.closest('button,a')) return;
  if (['arrowright', 'arrowdown', 'pagedown', ' ', 'enter'].includes(key)) { event.preventDefault(); goTo(current + 1); }
  else if (['arrowleft', 'arrowup', 'pageup', 'backspace'].includes(key)) { event.preventDefault(); goTo(current - 1); }
  else if (key === 'home') { event.preventDefault(); goTo(0); }
  else if (key === 'end') { event.preventDefault(); goTo(slides.length - 1); }
  else if (key === 'f') { event.preventDefault(); toggleFullscreen(); }
  else if (key === 'r') replay();
  else if (key === 'p') { event.preventDefault(); printDeck(); }
  else if (key === 't' && presenterMode) toggleTimer();
});
viewport.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.target.closest('button,a,video')) return;
  pointerStart = { x: event.clientX, y: event.clientY };
});
viewport.addEventListener('pointerup', (event) => {
  if (!pointerStart) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  pointerStart = null;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 65) goTo(current + (dx < 0 ? 1 : -1));
});
viewport.addEventListener('pointercancel', () => { pointerStart = null; });

// Controls fade in on pointer movement, then hide so the slide stays clean.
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

goTo(readHash(), false);
updateClock();
