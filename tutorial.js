(() => {
'use strict';
// One script for both tutorials: tutorial.html (the Mac app) and tutorial-windows.html (the Windows
// app, which speaks German when Windows does). <html data-os="win"> says which window this page draws.
const OS = document.documentElement.dataset.os === 'win' ? 'win' : 'mac', WIN = OS === 'win';

/* ================= Helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const on = (sel, ev, fn) => { const el = typeof sel === 'string' ? $(sel) : sel; if (el) el.addEventListener(ev, fn); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const G = () => WIN && document.documentElement.dataset.lang === 'de';   // the Windows app in German
const nt = s => `<span translate="no">${esc(s)}</span>`;   // a name: never translated
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const pad2 = n => String(n).padStart(2, '0');
function mmss(sec) { const s = Math.max(0, Math.round(sec)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h}:${pad2(m)}:${pad2(x)}` : `${m}:${pad2(x)}`; }
function hmm(sec) { const m = Math.round(sec / 60); return `${Math.floor(m / 60)}:${pad2(m % 60)}`; }
const SESSION_START = 10 * 3600 + 15 * 60;   // the set's "Starts at", 10:15
function clockAt(sec) { const m = Math.floor((SESSION_START + sec) / 60); return `${Math.floor(m / 60) % 24}:${pad2(m % 60)}`; }
const bpmText = b => b == null ? '–' : b.toFixed(1);
function setHTML(el, h) { if (typeof el === 'string') el = $(el); if (el && el._h !== h) { el.innerHTML = h; el._h = h; } }
function setText(sel, text) { const el = $(sel); if (el && el.textContent !== text) el.textContent = text; }
// The next frame, or a timer if frames are held back (a background tab, a thumbnail being taken).
function nextFrame(cb) { let done = false; const run = () => { if (!done) { done = true; cb(); } }; requestAnimationFrame(run); setTimeout(run, 120); return 1; }

/* ================= Icons (16 × 16, drawn in the text colour) ================= */
const ICONS = {
  play: '<path d="M5 3.2v9.6l7.6-4.8z" class="f"/>',
  pause: '<path d="M4.4 3.2h2.4v9.6H4.4zM9.2 3.2h2.4v9.6H9.2z" class="f"/>',
  back: '<path d="M8 3a5 5 0 1 1-4.6 3"/><path d="M3 2.4l.4 3.7 3.6-.9"/><text x="8" y="10.2" class="ict">15</text>',
  fwd: '<path d="M8 3a5 5 0 1 0 4.6 3"/><path d="M13 2.4l-.4 3.7-3.6-.9"/><text x="8" y="10.2" class="ict">15</text>',
  mic: '<rect x="6" y="1.8" width="4" height="8" rx="2"/><path d="M3.6 7.6a4.4 4.4 0 0 0 8.8 0M8 12v2.2"/>',
  fade: '<path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z"/><path d="M10.6 6.2l3.2 3.6M13.8 6.2l-3.2 3.6"/>',
  plusc: '<circle cx="8" cy="8" r="5.6"/><path d="M8 5.4v5.2M5.4 8h5.2"/>',
  minusc: '<circle cx="8" cy="8" r="5.6"/><path d="M5.4 8h5.2"/>',
  next: '<path d="M3.5 3.4v9.2l7-4.6z" class="f"/><path d="M12.6 3.4v9.2" stroke-width="1.8"/>',
  sliders: '<path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/><circle cx="10.5" cy="4.5" r="1.6" class="f"/><circle cx="5.5" cy="8" r="1.6" class="f"/><circle cx="9" cy="11.5" r="1.6" class="f"/>',
  setwin: '<rect x="2" y="3" width="12" height="10" rx="1.6"/><path d="M2 10h12"/>',
  sparkle: '<path d="M8 1.8l1.4 4.8 4.8 1.4-4.8 1.4L8 14.2l-1.4-4.8L1.8 8l4.8-1.4z" class="f"/>',
  live: '<circle cx="8" cy="8" r="1.4" class="f"/><path d="M5.3 5.3a3.8 3.8 0 0 0 0 5.4M10.7 5.3a3.8 3.8 0 0 1 0 5.4M3.4 3.4a6.5 6.5 0 0 0 0 9.2M12.6 3.4a6.5 6.5 0 0 1 0 9.2"/>',
  clock: '<circle cx="8" cy="8" r="5.8"/><path d="M8 4.8V8l2.2 1.4"/>',
  curve: '<path d="M1.8 12.5c2.6 0 3-8.5 6.2-8.5s3.4 6 6.2 6"/>',
  library: '<path d="M3 2.8v10.4M6 2.8v10.4M8.8 3.4l3.4 9.8"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  minus: '<path d="M3 8h10"/>',
  refresh: '<path d="M13 8a5 5 0 1 1-1.6-3.7"/><path d="M11.8 1.8v2.8H9"/>',
  newset: '<rect x="2" y="5" width="12" height="8.5" rx="1.6"/><path d="M4 2.8h8"/>',
  check: '<path d="M4.4 8.3l2.4 2.4 4.8-5.2"/>',
  x: '<path d="M5 5l6 6M11 5l-6 6"/>',
  note: '<path d="M6 12V3.8l7-1.4v8"/><circle cx="4.3" cy="12" r="1.9"/><circle cx="11.3" cy="10.4" r="1.9"/>',
  search: '<circle cx="7" cy="7" r="4.3"/><path d="M10.2 10.2L13.5 13.5"/>',
  sidebar: '<rect x="2" y="3" width="12" height="10" rx="1.8"/><path d="M10 3v10"/>',
  share: '<path d="M8 2v8M5.2 4.8L8 2l2.8 2.8"/><path d="M4.5 7.5v5.5h7V7.5"/>',
  drive: '<rect x="2" y="5" width="12" height="6" rx="1.5"/><circle cx="11" cy="8" r=".9" class="f"/>',
  people: '<circle cx="6" cy="6" r="2"/><path d="M2.5 13c.4-2 1.8-3 3.5-3s3.1 1 3.5 3"/><circle cx="11" cy="6.5" r="1.6"/><path d="M10.5 10c1.5 0 2.6.9 3 2.5"/>',
};
const ic = n => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ================= Example catalogue =================
   The songs and values from the manual's pictures, and a few calm and middle songs so a set can
   start and end gently. [title, artist, time, BPM, rhythm, automatic intensity, your rating,
   direction, key, character]. Rhythm: R regular, V variable, F free. Direction: U up, S steady,
   D down, E either. EXTRA: [album, album read from the folder, vocals, words, tags]. */
const RAW = [
  ['Adiemus', 'Adiemus', '4:00', 100.6, 'R', 5, 0, 'S', 'D major', 'light low end, sparse, quiet'],
  ['Fanaa', 'The Spy From Cairo', '4:47', 113.3, 'V', 8, 0, 'S', '', 'sustained, bass-heavy, loud'],
  ['Fire Gathering (Porangui)', 'Liquid Bloom', '7:16', 120.0, 'R', 8, 8, 'S', 'D minor', 'bass-heavy, sustained, fast'],
  ['Wake Up', 'Äl Jawala', '3:05', 101.5, 'R', 7, 0, 'S', 'F minor', 'bright, percussive, light low end'],
  ['The Arrival And The Reunion', 'Dead Can Dance', '1:39', null, 'F', 1, 0, 'S', 'C minor', 'floating, no clear beat, light low end'],
  ['Tuva Groove', 'Kongar-ool Ondar', '3:17', 107.6, 'R', 9, 9, 'S', 'E♭ major', 'driving beat, bass-heavy, fast'],
  ['Lonzania', '2fox', '6:49', 120.0, 'R', 9, 0, 'S', '', 'driving beat, bass-heavy, loud'],
  ['Smek', 'Yuma', '2:40', 92.0, 'R', 2, 0, 'S', 'E minor', 'light low end, slow, sustained'],
  ['Journey', 'Sam Garrett / Mollie Mendoza', '6:53', null, 'F', 2, 0, 'S', '', 'floating, no clear beat, sustained'],
  ['Sastanàqqàm', 'Tinariwen', '3:25', 98.2, 'R', 8, 8, 'S', '', 'percussive, bass-heavy, busy'],
  ['Wolf Totem', 'The HU', '5:38', 86.0, 'R', 7, 0, 'S', 'E♭ major', 'percussive, sparse, loud'],
  ['Ekahalat', 'Okolokolo', '4:46', 156.0, 'R', 9, 0, 'S', 'D major', 'driving beat, fast, bright'],
  ['He Is Behind Your Eyes', 'Art Of Life', '9:12', 90.0, 'R', 7, 0, 'S', 'E minor', 'driving beat, bass-heavy, sustained'],
  ['Let It Go', 'Bahramji & Mashti', '5:52', 112.0, 'R', 8, 0, 'S', 'C♯ minor', 'bright, fast'],
  ['Storm', 'Otyken', '4:30', 128.0, 'R', 8, 0, 'D', 'D major', 'loud, fast'],
  ['Zendegi', 'Sedaa', '4:19', 92.0, 'R', 4, 0, 'S', 'C major', 'slow, sustained, light low end'],
  ['Copal', 'Oliver Koletzki', '6:05', 108.0, 'R', 9, 0, 'S', 'F major', 'driving beat, busy, bass-heavy'],
  ['Remember To Breathe', 'Byron Metcalf', '10:15', 90.0, 'V', 8, 0, 'S', 'A minor', 'driving beat, busy, percussive'],
  ['Raganu nakts', 'Tautumeitas', '3:11', 134.0, 'R', 9, 0, 'E', 'F♯ major', 'percussive, bright, fast'],
  ['Club DZ', 'Acid Arab', '5:06', 119.4, 'R', 8, 0, 'S', 'D minor', 'loud, busy, fast'],
  ['Artificial Body', 'Oma Nata', '6:44', 131.0, 'R', 8, 0, 'S', 'G major', 'driving beat, dark, bass-heavy'],
  ['Wacko King Hako', 'Peatbog Faeries', '5:29', 109.3, 'R', 5, 0, 'S', 'F major', 'light low end, bright, slow'],
  ['Gummihammer', 'Der Dritte Raum', '6:47', 123.0, 'R', 9, 0, 'S', '', 'driving beat, bass-heavy, fast'],
  ['Send In The Drums', 'James Asher', '5:59', 99.3, 'R', 7, 0, 'S', 'G major', 'driving beat, busy, bright'],
  ['An Ending (Ascent)', 'Brian Eno', '4:26', null, 'F', 1, 0, 'D', '', 'floating, no clear beat, quiet'],
  ['Spiegel im Spiegel', 'Arvo Pärt', '9:58', null, 'F', 1, 0, 'D', 'F major', 'sparse, quiet, sustained'],
  ['Gayatri Mantra', 'Deva Premal', '7:31', 72.0, 'V', 2, 0, 'S', '', 'sustained, slow, light low end'],
  ['The Host of Seraphim', 'Dead Can Dance', '6:19', null, 'F', 3, 0, 'E', '', 'floating, no clear beat, dark'],
  ['Teardrop', 'Massive Attack', '5:30', 77.0, 'R', 4, 0, 'S', '', 'slow, sparse, dark'],
  ['Says', 'Nils Frahm', '8:18', null, 'F', 5, 0, 'U', '', 'sustained, bright, slow'],
  ['Kiara', 'Bonobo', '3:49', 95.0, 'R', 6, 0, 'U', '', 'bright, busy, light low end'],
];
const EXTRA = {
  0: ['', 0, 'Throughout', 'Not Understood', ''], 1: ['', 0, 'Some', 'Not Understood (Arabic)', ''],
  2: ['', 0, 'Some', 'Not Understood', 'fire, drums'], 3: ['', 0, 'Throughout', 'Unknown', ''],
  4: ['', 0, 'None', 'None', ''], 5: ['', 0, 'Throughout', 'Not Understood (Tuvan)', 'throat singing, drums'],
  6: ['', 0, 'None', 'None', ''], 7: ['', 0, 'Some', 'Unknown', ''],
  8: ['Ceremony Songs', 1, 'Throughout', 'Understood (English)', 'heart'], 9: ['', 0, 'Throughout', 'Not Understood (Tamasheq)', ''],
  10: ['The Gereg', 0, 'Throughout', 'Not Understood (Mongolian)', 'drums, chant'], 11: ['', 0, 'Some', 'Not Understood', ''],
  12: ['', 0, 'Some', 'Understood (English)', ''], 13: ['', 0, 'Some', 'Not Understood (Persian)', ''],
  14: ['', 0, 'Throughout', 'Unknown', ''], 15: ['', 0, 'Throughout', 'Not Understood (Persian)', ''],
  16: ['', 0, 'None', 'None', ''], 17: ['', 0, 'Some', 'Understood (English)', 'drums'],
  18: ['', 0, 'Throughout', 'Not Understood (Latvian)', ''], 19: ['', 0, 'Some', 'Not Understood (Arabic)', ''],
  20: ['', 0, 'Some', 'Unknown', ''], 21: ['', 0, 'None', 'None', ''], 22: ['', 0, 'None', 'None', ''],
  23: ['', 0, 'None', 'None', 'drums'], 24: ['Apollo', 0, 'None', 'None', 'landing'], 25: ['Alina', 0, 'None', 'None', 'landing'],
  26: ['The Essence', 0, 'Throughout', 'Not Understood (Sanskrit)', 'mantra, heart'], 27: ['The Serpent’s Egg', 0, 'Throughout', 'Not Understood', ''],
  28: ['Mezzanine', 0, 'Throughout', 'Understood (English)', ''], 29: ['Spaces', 0, 'None', 'None', ''], 30: ['Black Sands', 0, 'Some', 'Not Understood', ''],
};
const FORMATS = ['FLAC · 16/44.1', 'MP3 · 320 kbps', 'AAC · 256 kbps'];
const SONGS = RAW.map(([title, artist, time, bpm, rhythm, auto, rated, dir, key, character], id) => {
  const [m, s] = time.split(':').map(Number), len = m * 60 + s, h = hash(title);
  const [album, albumGrey, vocals, words, tags] = EXTRA[id];
  return { id, title, artist, len, bpm, rhythm, auto, rated: rated || null, dir, key, character, album, albumGrey, vocals, words, tags,
    fmt: FORMATS[id % 3], lufs: -(8 + (h % 70) / 10), sets: h % 3, intro: Math.round(len * .09), outro: Math.round(len * .9) };
});
const RHYTHM = { R: 'Regular', V: 'Variable', F: 'Free' };
const DIRECTION = { U: ['↗', 'Up'], S: ['→', 'Steady'], D: ['↘', 'Down'], E: ['↔', 'Either'] };
const level = s => s.rated ?? s.auto;   // yours always win
const step10 = v => Math.min(10, Math.max(1, Math.round(v)));
const OFFLINE = new Set([24, 25, 26, 27, 28, 29, 30]);   // the songs on "Music Drive", for the lesson on drives
function chip(s, big = false, pop = false) {
  const v = level(s), k = step10(v);
  return `<span class="chip${s.rated ? ' rated' : ''}${big ? ' big' : ''}${pop ? ' pop' : ''}" style="--c:var(--i${k});--k:var(--k${k})" title="Intensity ${v}: ${s.rated ? 'your rating' : 'automatic'}">${v}</span>`;
}

/* ================= Curves, phases, keys, transitions ================= */
const PRESETS = {
  arc: { name: 'Breathwork Arc', pts: [[0, 2], [.058, 2.5], [.217, 6], [.383, 8.5], [.417, 9], [.567, 9], [.617, 5], [.75, 5], [1, 1]] },
  build: { name: 'Long Build', pts: [[0, 2], [.3, 4], [.6, 7.5], [.72, 9.5], [.8, 6], [1, 1]] },
  peaks: { name: 'Two Peaks', pts: [[0, 2], [.18, 7], [.28, 8], [.42, 4.5], [.58, 9], [.66, 9], [.8, 4], [1, 1]] },
  wave: { name: 'Gentle Wave', pts: [[0, 2], [.2, 5], [.4, 3], [.6, 5.5], [.8, 3], [1, 1]] },
};
const SHORT_DEMO = [[0, 2], [.15, 4], [.25, 6], [.65, 6], [.75, 4], [1, 1]];   // stays at 6, which few songs are
const PHASES = [{ name: 'Evocative', x: 0 }, { name: 'Breakthrough', x: .3 }, { name: 'Heart', x: .6 }, { name: 'Meditative', x: .8 }];
const TARGET = 3600;
const SPEED = 30;   // preview and live play run 30 times faster than real time

function curveAt(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * ((x - x0) / ((x1 - x0) || 1)); }
  return pts[pts.length - 1][1];
}
function avgCurve(pts, a, b) { let s = 0; for (let k = 0; k <= 8; k++) s += curveAt(pts, a + (b - a) * k / 8); return s / 9; }

const profiles = new Map();
function noiseOf(s, n, salt) {
  const key = `${s.id}:${n}:${salt}`; let p = profiles.get(key);
  if (!p) { const r = rng(hash(s.title + salt)); p = []; let v = 0; for (let k = 0; k < n; k++) { v = salt ? r() : v * .55 + (r() - .5) * .5; p.push(v); } profiles.set(key, p); }
  return p;
}
function songLevel(s, u) {   // the song's own intensity at a point u (0–1) of the song
  const p = noiseOf(s, Math.max(16, Math.round(s.len / 10)), '');
  const f = clamp(u) * (p.length - 1), i = Math.floor(f), w = f - i;
  const noise = p[i] * (1 - w) + p[Math.min(i + 1, p.length - 1)] * w;
  let shape = 1;
  if (u < .12) shape = .5 + .5 * (u / .12); else if (u > .9) shape = 1 - .4 * ((u - .9) / .1);
  return clamp(level(s) * shape * (1 + noise), .5, 10);
}
function songPeak(s, u) { const p = noiseOf(s, Math.max(40, Math.round(s.len / 2)), 'w'); return .45 + .5 * p[Math.min(p.length - 1, Math.floor(clamp(u) * p.length))]; }
const VOCAL_SPANS = { Throughout: [[.12, .88]], Some: [[.3, .42], [.6, .7]], None: [] };

const CAMELOT = { 'A♭ minor': '1A', 'E♭ minor': '2A', 'B♭ minor': '3A', 'F minor': '4A', 'C minor': '5A', 'G minor': '6A', 'D minor': '7A', 'A minor': '8A', 'E minor': '9A', 'B minor': '10A', 'F♯ minor': '11A', 'C♯ minor': '12A', 'B major': '1B', 'F♯ major': '2B', 'D♭ major': '3B', 'A♭ major': '4B', 'E♭ major': '5B', 'B♭ major': '6B', 'F major': '7B', 'C major': '8B', 'G major': '9B', 'D major': '10B', 'A major': '11B', 'E major': '12B' };
function keysClash(a, b) {
  const x = CAMELOT[a.key], y = CAMELOT[b.key];
  if (!x || !y) return false;
  const nx = parseInt(x, 10), ny = parseInt(y, 10);
  if (nx === ny) return false;
  const d = Math.min((nx - ny + 12) % 12, (ny - nx + 12) % 12);
  return !(d === 1 && x.slice(-1) === y.slice(-1));
}

const KINDS = { cross: 'Crossfade', blend: 'Beatmatched Blend', bass: 'Bass Swap', eq: 'EQ Blend', sweep: 'Filter Sweep' };
const KINDS_DE = { cross: 'Crossfade', blend: 'Beatmatch-Blend', bass: 'Bass-Swap', eq: 'EQ-Blend', sweep: 'Filter-Sweep' };
const kname = k => (G() ? KINDS_DE : KINDS)[k];
const KIND_A = { cross: 'a crossfade', blend: 'a beatmatched blend', bass: 'a bass swap', eq: 'an EQ blend', sweep: 'a filter sweep' };
const KIND_TEXT = {
  cross: 'One song fades out while the next fades in. Works with any music.',
  blend: 'A crossfade with the two songs’ beats locked together.',
  bass: 'Beatmatched, and only one song has the bass at a time. The bass changes over on one beat.',
  eq: 'Beatmatched, and the gentlest handover: first the highs change over, then the mids, then the bass.',
  sweep: 'A rising filter thins the outgoing song, opens up the incoming one, or does both.',
};
const FADES = { even: 'Even', smooth: 'Smooth', slowout: 'Slow Out', slowin: 'Slow In', drawn: 'Drawn' };
const SHAPES = {
  even: [u => Math.cos(u * Math.PI / 2), u => Math.sin(u * Math.PI / 2)],
  smooth: [u => .5 + .5 * Math.cos(Math.PI * clamp((u - .25) / .5)), u => .5 - .5 * Math.cos(Math.PI * clamp((u - .25) / .5))],
  slowout: [u => Math.cos(Math.PI / 2 * u * u), u => Math.sin(Math.PI / 2 * Math.sqrt(u))],
  slowin: [u => Math.cos(Math.PI / 2 * Math.sqrt(u)), u => Math.sin(Math.PI / 2 * u * u)],
};
const DRAWN = [[[0, 1], [.35, .92], [.7, .3], [1, 0]], [[0, 0], [.3, .5], [.6, .95], [1, 1]]];
const lerpPts = (pts, u) => { for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
const SET_STANDARD = 'bass';
const BEATMATCHED = new Set(['blend', 'bass', 'eq']);
const hasBeat = s => s.bpm != null && s.rhythm !== 'F';
function canMeet(a, b) { if (!hasBeat(a) || !hasBeat(b)) return false; const mid = (a.bpm + b.bpm) / 2; return Math.abs(mid - a.bpm) / a.bpm <= .04 && Math.abs(mid - b.bpm) / b.bpm <= .04; }
/* Recommended transitions (ADR-0083): nine criteria, measured where two songs meet; the kind most of
   them point to wins. Kinds that need matched beats are out where 1, 2, 4 or 5 holds. */
const CRITERIA = [null,
  ['no beat in either', 'cross'], ['tempos too far apart', 'cross'], ['keys clash', 'out'], ['a beat starts', 'in'], ['a beat ends', 'out'],
  ['strong bass in both', 'bass'], ['vocals in both', 'eq'], ['intensity rises a lot', 'in'], ['intensity drops a lot', 'out']];
const bassy = s => /bass-heavy/.test(s.character), vocal = s => s.vocals === 'Throughout';
function advise(a, b) {
  const ba = hasBeat(a), bb = hasBeat(b), held = [], d = level(b) - level(a);
  if (!ba && !bb) held.push(1);
  if (ba && bb && !canMeet(a, b)) held.push(2);
  if (keysClash(a, b)) held.push(3);
  if (!ba && bb) held.push(4);
  if (ba && !bb) held.push(5);
  if (bassy(a) && bassy(b)) held.push(6);
  if (vocal(a) && vocal(b)) held.push(7);
  if (d >= 2) held.push(8);
  if (d <= -2) held.push(9);
  const noMatch = held.some(n => n === 1 || n === 2 || n === 4 || n === 5), votes = {};
  for (const n of held) { const k = CRITERIA[n][1]; if (noMatch && (k === 'bass' || k === 'eq')) continue; (votes[k] = votes[k] || []).push(n); }
  let best = null;
  for (const k of Object.keys(votes)) if (!best || votes[k].length > votes[best].length) best = k;
  if (!best) return { kind: 'blend', dir: null, why: [] };
  return { kind: best === 'in' || best === 'out' ? 'sweep' : best, dir: best === 'in' ? 'In' : best === 'out' ? 'Out' : null, why: votes[best] };
}
const advLabel = r => r.kind === 'sweep' ? `${KINDS.sweep} ${r.dir}` : KINDS[r.kind];
const andList = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0];
const advWhy = r => r.why.length ? `because of ${andList(r.why.map(n => `${n} (${CRITERIA[n][0]})`))}` : 'beats in both, tempos meet, nothing against it';
function stdNow() { return S.ov.std ?? V.std ?? SET_STANDARD; }   // the set's standard: a kind, or 'rec' for Recommended
const stdLabel = std => std === 'rec' ? 'Recommended' : KINDS[std];
function transitionOf(m, i) {
  const c = m.clips[i], a = m.clips[i - 1].song, b = c.song, std = stdNow(), adv = advise(a, b);
  const chosen = c.kind || (std === 'rec' ? adv.kind : std);
  const ok = !BEATMATCHED.has(chosen) || canMeet(a, b);
  return { chosen, effective: ok ? chosen : 'cross', fellBack: !ok, a, b, adv, auto: !c.kind, std };
}
const autoLabel = tr => tr.std === 'rec' ? `Automatic (${advLabel(tr.adv)}, recommended)` : `Automatic (${KINDS[tr.std]})`;
function kindOptions(c, tr) {
  return [['', autoLabel(tr)], ...Object.entries(KINDS)].map(([k, n]) => `<option value="${k}"${(c.kind || '') === k ? ' selected' : ''}>${n}${k && k === tr.adv.kind ? ' (recommended)' : ''}</option>`).join('');
}
function recLine(tr) {   // "Recommended: Bass Swap, because of 6 (strong bass in both)."
  const as = tr.effective === tr.adv.kind;
  return `${as ? 'As recommended' : 'Recommended'}: ${advLabel(tr.adv)}, ${advWhy(tr.adv)}.`;
}
function fadeOf(m, i) {   // Automatic picks by the music
  const c = m.clips[i];
  if (c.fade) return c.fade;
  const a = m.clips[i - 1].song, b = c.song;
  if (!hasBeat(a) && !hasBeat(b)) return 'smooth';
  const x = (c.start + c.ov / 2) / m.setLen, d = curveAt(m.curve, x + .03) - curveAt(m.curve, x - .03);
  return d > .3 ? 'slowout' : d < -.3 ? 'slowin' : 'even';
}

/* ================= Sets: arranging and generating ================= */
function autoOverlap(a, b) { const base = (a.song.rhythm === 'F' || b.song.rhythm === 'F') ? 60 : 30; return Math.min(base, a.len / 2, b.len / 2); }
function layout(m) {
  m.clips.forEach((c, i) => {
    if (i === 0) { c.ov = 0; c.start = 0; return; }
    const p = m.clips[i - 1];
    c.ov = c.ovSet != null ? Math.min(c.ovSet, p.len / 2, c.len / 2) : autoOverlap(p, c);
    c.start = p.start + p.len - c.ov;
  });
  const last = m.clips[m.clips.length - 1];
  m.setLen = last ? last.start + last.len : TARGET;
  return m;
}
const newClip = s => ({ song: s, len: s.len, pinned: false, kind: null, fade: null, ovSet: null, ov: 0, start: 0 });
function cloneModel(m) { return { clips: m.clips.map(c => ({ ...c })), curve: m.curve.map(p => [...p]), phases: m.phases.map(p => ({ ...p })), setLen: m.setLen }; }
function clipIndexAt(m, t) { let k = 0; for (let i = 0; i < m.clips.length; i++) { if (m.clips[i].start <= t + .001) k = i; else break; } return k; }
function phaseIndexAt(m, t) { let k = 0; m.phases.forEach((p, i) => { if (p.x * m.setLen <= t + .001) k = i; }); return k; }

function generate(m, seed, required) {
  const r = rng(seed), pts = m.curve;
  const pinned = m.clips.filter(c => c.pinned).sort((a, b) => a.start - b.start);
  const used = new Set(pinned.map(c => c.song.id));
  const out = [];
  const overlap = (a, b) => Math.min((a.rhythm === 'F' || b.rhythm === 'F') ? 60 : 30, a.len / 2, b.len / 2);
  let end = 0, pi = 0;
  while (end < TARGET - 45 && out.length < 40) {
    const prev = out[out.length - 1], pin = pinned[pi];
    if (pin && end + 120 >= pin.start) { out.push({ ...pin }); end = (prev ? end - overlap(prev.song, pin.song) : 0) + pin.len; pi++; continue; }
    let best = null, bestScore = Infinity, bestStart = 0;
    for (const s of SONGS) {
      if (used.has(s.id)) continue;
      const n = out.length;
      if (n >= 2 && out[n - 1].song.artist === s.artist && out[n - 2].song.artist === s.artist) continue;   // never three by one artist in a row
      const st = prev ? end - overlap(prev.song, s) : 0;
      const a = st / TARGET, b = Math.min(1, (st + s.len) / TARGET);
      let score = Math.abs(level(s) - avgCurve(pts, a, b));
      const slope = curveAt(pts, b) - curveAt(pts, a);
      if (s.dir === 'U' && slope < -.5) score += 1.2;
      if (s.dir === 'D' && slope > .5) score += 1.2;
      if (prev && keysClash(prev.song, s)) score += .35;   // keys only decide between songs that fit about equally well
      if (required.has(s.id)) score -= .8;
      const over = st + s.len - TARGET;
      if (over > 90) score += over / 200;
      score += r() * .9;
      if (score < bestScore) { bestScore = score; best = s; bestStart = st; }
    }
    if (!best) break;
    out.push(newClip(best)); used.add(best.id); end = bestStart + best.len;
  }
  while (pi < pinned.length) out.push({ ...pinned[pi++] });
  m.clips = out; layout(m);
  for (const id of required) {   // a required song that didn't come up takes the place where the curve fits it best
    if (out.some(c => c.song.id === id)) continue;
    const s = SONGS[id]; let bi = -1, bd = Infinity;
    out.forEach((c, i) => { if (c.pinned || required.has(c.song.id)) return; const d = Math.abs(level(s) - avgCurve(pts, c.start / m.setLen, (c.start + c.len) / m.setLen)); if (d < bd) { bd = d; bi = i; } });
    if (bi >= 0) { out[bi] = newClip(s); layout(m); }
  }
  const last = out[out.length - 1];   // the set ends early so it fits its length
  if (last && m.setLen > TARGET + 60) { last.len = Math.max(90, TARGET - last.start); layout(m); }
  return m;
}
function regenerateRun(m, i0, i1, seed) {   // Regenerate These Songs: the run chosen again, the rest stays
  const r = rng(seed), before = m.setLen, used = new Set(m.clips.map(c => c.song.id));
  for (let i = i0; i <= i1; i++) {
    const c = m.clips[i]; if (c.pinned) continue;
    const target = avgCurve(m.curve, c.start / m.setLen, (c.start + c.len) / m.setLen);
    let best = null, bs = Infinity;
    for (const s of SONGS) { if (used.has(s.id)) continue; const sc = Math.abs(level(s) - target) + Math.abs(s.len - c.len) / 600 + r() * .9; if (sc < bs) { bs = sc; best = s; } }
    if (best) { used.delete(c.song.id); used.add(best.id); m.clips[i] = newClip(best); }
  }
  layout(m);
  return { count: i1 - i0 + 1, delta: m.setLen - before };
}
function thinStretches(pts) {   // where fewer than four songs fit the curve
  const res = []; let cur = null;
  for (let k = 0; k <= 150; k++) {
    const x = k / 150, y = curveAt(pts, x); let c = 0;
    for (const s of SONGS) if (Math.abs(level(s) - y) <= 1) c++;
    if (c < 4) { if (!cur) cur = { a: x, b: x, n: c }; else { cur.b = x; cur.n = Math.min(cur.n, c); } } else if (cur) { res.push(cur); cur = null; }
  }
  if (cur) res.push(cur);
  return res.filter(r => r.b - r.a > .008);
}
function shortfall(pts) {   // an intensity the curve needs more than 3 minutes more of than the pool has (ADR-0062)
  const demand = new Array(11).fill(0), supply = new Array(11).fill(0);
  for (let s = 0; s < TARGET; s += 10) demand[step10(curveAt(pts, s / TARGET))] += 10;
  for (const s of SONGS) supply[step10(level(s))] += Math.max(0, s.len - 30);
  const res = [];
  for (let k = 1; k <= 10; k++) { const miss = demand[k] - supply[k]; if (miss > 180) res.push({ k, need: demand[k], have: supply[k], songs: Math.max(1, Math.round(miss / 300)) }); }
  return res;
}

/* ================= Drawing a timeline ================= */
function drawTimeline(svg, m, v) {
  const box = svg.parentElement, w = box.clientWidth, h = box.clientHeight;
  if (!w || !h) return;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const id = svg.id, n = m.clips.length, L = m.setLen || TARGET;
  const padL = v.axis ? 30 : 8, padR = v.tempo ? 34 : v.axis ? 14 : 8;
  const tight = h < 190;
  const phaseH = tight ? 17 : 22, rulerH = tight ? 21 : 23;
  const laneH = Math.round(clamp(h * .2, tight ? 14 : 22, 64));
  const gapH = v.edit ? (tight ? 24 : 30) : (tight ? 13 : 18);
  const cTop = phaseH + (tight ? 4 : 8), cBot = h - rulerH - laneH - gapH;
  const laneTop = cBot + gapH, laneBot = laneTop + laneH, PW = w - padL - padR;
  const X = s => padL + s / L * PW, XF = f => padL + f * PW;
  const Y = val => cBot - (val - 1) / 9 * (cBot - cTop);
  const pts = v.curve || m.curve, layers = v.layers || new Set(['i']);
  const o = [];
  o.push(`<defs><linearGradient id="${id}-g" gradientUnits="userSpaceOnUse" x1="0" y1="${Y(1)}" x2="0" y2="${Y(10)}">`);
  for (let k = 1; k <= 10; k++) o.push(`<stop offset="${(k - 1) / 9}" class="s${k}"/>`);
  o.push(`</linearGradient><pattern id="${id}-h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" class="hatch-line"/></pattern>`);
  o.push(`<clipPath id="${id}-rv"><rect x="0" y="0" width="${XF(v.reveal ?? 1)}" height="${h}"/></clipPath></defs>`);
  for (let k = 2; k <= 10; k += 2) {
    o.push(`<line class="gridl" x1="${padL}" x2="${w - padR}" y1="${Y(k)}" y2="${Y(k)}"/>`);
    if (v.axis) o.push(`<text class="axis" x="${padL - 11}" y="${Y(k) + 3}" text-anchor="end">${k}</text>`);
  }
  if (v.axis) o.push(`<rect x="${padL - 6}" y="${Y(10)}" width="3" height="${Y(1) - Y(10)}" rx="1.5" fill="url(#${id}-g)"/>`);
  m.phases.forEach((p, i) => {
    const x0 = XF(p.x), x1 = i < m.phases.length - 1 ? XF(m.phases[i + 1].x) : w - padR;
    if (i > 0) o.push(`<line class="ph-line" x1="${x0}" x2="${x0}" y1="4" y2="${cBot}"/>`);
    if (v.win) o.push(`<rect class="ph-strip" x="${x0 + .5}" y="1" width="${Math.max(0, x1 - x0 - 1)}" height="${phaseH - 2}" rx="2"/>`);
    const room = Math.floor((x1 - x0 - 10) / (v.win ? 6.2 : 7.4));
    let label = v.win ? p.name : p.name.toUpperCase();
    if (room < 3) label = ''; else if (label.length > room) label = label.slice(0, room - 1) + '…';
    if (label) o.push(`<text class="ph-name" x="${x0 + 6}" y="${tight ? 12 : 14}">${esc(label)}</text>`);
  });
  o.push(`<rect class="fz" data-f="phases" x="${padL}" y="0" width="${PW}" height="${phaseH}" fill="none"/>`);
  o.push(`<rect class="fz" data-f="curve" x="${padL}" y="${cTop - 4}" width="${PW}" height="${cBot - cTop + 4}" fill="none"/>`);
  o.push(`<rect class="fz" data-f="lane" x="${padL}" y="${laneTop}" width="${PW}" height="${laneH}" fill="none"/>`);
  o.push(`<rect class="fz" data-f="marks" x="${padL}" y="${laneTop - 16}" width="${PW}" height="14" fill="none"/>`);
  o.push(`<rect class="fz" data-f="axis" x="${padL}" y="${laneBot}" width="${PW}" height="${rulerH}" fill="none"/>`);
  const line = pts.map(([x, y]) => `${XF(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' L');
  o.push(`<path class="area" d="M${XF(pts[0][0])},${Y(1)} L${line} L${XF(pts[pts.length - 1][0])},${Y(1)} Z" fill="url(#${id}-g)"/>`);
  o.push(`<path class="cline" d="M${line}"/>`);
  if (v.tempo) {   // the tempo line: the curve's shape stretched over 80–128 BPM, on a BPM scale on the right
    const YB = b => cBot - (clamp(b, 60, 180) - 60) / 120 * (cBot - cTop);
    o.push(`<g data-f="tempoline">`);
    for (const b of [60, 90, 120, 150, 180]) o.push(`<text class="axis" x="${w - padR + 5}" y="${YB(b) + 3}">${b}</text>`);
    o.push(`<text class="axis" x="${w - padR + 5}" y="${cTop - 8}">BPM</text>`);
    m.clips.forEach((c, i) => { if (!hasBeat(c.song) || v.clips === false) return; const x0 = X(c.start + (i ? c.ov : 0)), x1 = X(c.start + c.len - (i < n - 1 ? m.clips[i + 1].ov : 0)); if (x1 > x0) o.push(`<line class="bpmseg" x1="${x0}" x2="${x1}" y1="${YB(c.song.bpm)}" y2="${YB(c.song.bpm)}"/>`); });
    o.push(`<path class="tempo" d="M${pts.map(([x, y]) => `${XF(x).toFixed(1)},${YB(80 + (y - 1) / 9 * 48).toFixed(1)}`).join(' L')}"/></g>`);
  }
  if (v.edit) o.push(`<path class="hit-line" d="M${line}" data-hit="line"/>`);
  const thin = v.hatch ? thinStretches(pts) : [], short = v.hatch ? shortfall(pts) : [];
  if (v.hatch && (thin.length || short.length)) {
    o.push('<g data-f="bands">');
    for (const r of thin) { const x0 = XF(r.a), x1 = XF(r.b); o.push(`<rect x="${x0}" y="${laneTop}" width="${Math.max(2, x1 - x0)}" height="${laneH}" fill="url(#${id}-h)"><title>Only ${r.n} songs fit here</title></rect>`); }
    for (const s of short) {   // an orange band under the curve where it's at a short intensity
      let a = null;
      for (let k = 0; k <= 200; k++) {
        const x = k / 200, on = step10(curveAt(pts, x)) === s.k;
        if (on && a === null) a = x;
        if ((!on || k === 200) && a !== null) { const b = on ? 1 : x; o.push(`<rect class="short" x="${XF(a)}" y="${cBot - 6}" width="${Math.max(2, XF(b) - XF(a))}" height="5" rx="1"/>`); if (XF(b) - XF(a) > 150) o.push(`<text class="short-label" x="${XF(a) + 4}" y="${cBot - 10}">Intensity ${s.k} short · about ${s.songs} more songs</text>`); a = null; }
      }
    }
    o.push('</g>');
  }
  if (v.clips !== false && n) {
    o.push(`<g class="clips${v.dim ? ' dim' : ''}"${(v.reveal ?? 1) < 1 ? ` clip-path="url(#${id}-rv)"` : ''}>`);
    m.clips.forEach((c, i) => {
      const x0 = X(c.start), x1 = X(c.start + c.len);
      const ovIn = i ? c.ov : 0, ovOut = i < n - 1 ? m.clips[i + 1].ov : 0;
      const env = local => { let e = 1; if (ovIn && local < ovIn) e = local / ovIn; if (ovOut && c.len - local < ovOut) e = Math.min(e, (c.len - local) / ovOut); return e; };
      const N = Math.max(8, Math.round((x1 - x0) / 2.5));
      if (layers.has('i')) {
        let d = `M${x0.toFixed(1)},${laneBot}`;
        for (let k = 0; k <= N; k++) { const local = c.len * k / N; d += ` L${(x0 + (x1 - x0) * k / N).toFixed(1)},${(laneBot - songLevel(c.song, local / c.song.len) * env(local) / 10 * laneH).toFixed(1)}`; }
        o.push(`<path d="${d} L${x1.toFixed(1)},${laneBot} Z" class="clip-art" style="fill:var(--i${step10(level(c.song))})"/>`);
      }
      if (layers.has('w')) {
        const NW = Math.max(10, Math.round((x1 - x0) / 1.6));
        let d = `M${x0.toFixed(1)},${laneBot}`;
        for (let k = 0; k <= NW; k++) { const local = c.len * k / NW; d += ` L${(x0 + (x1 - x0) * k / NW).toFixed(1)},${(laneBot - songPeak(c.song, local / c.song.len) * env(local) * laneH * .95).toFixed(1)}`; }
        o.push(`<path d="${d} L${x1.toFixed(1)},${laneBot}${layers.has('i') ? '' : ' Z'}" class="clip-wave${layers.has('i') ? '' : ' solo'}"/>`);
      }
      if (layers.has('v')) for (const [a, b] of VOCAL_SPANS[c.song.vocals] || []) {
        const s0 = Math.max(0, a * c.song.len), s1 = Math.min(c.len, b * c.song.len);
        if (s1 > s0) o.push(`<rect class="voc" x="${X(c.start + s0)}" y="${laneTop}" width="${X(c.start + s1) - X(c.start + s0)}" height="${laneH}"/>`);
      }
    });
    if (v.edit) m.clips.forEach((c, i) => {
      const ovIn = i ? c.ov : 0, ovOut = i < n - 1 ? m.clips[i + 1].ov : 0;
      const x0 = X(c.start + ovIn / 2), x1 = X(c.start + c.len - ovOut / 2);
      o.push(`<rect class="clip-hit" x="${x0}" y="${laneTop}" width="${Math.max(1, x1 - x0)}" height="${laneH}" data-clip="${i}"><title>${esc(c.song.title)}</title></rect>`);
    });
    if (v.marks) for (let i = 1; i < n; i++) {
      const c = m.clips[i], tx = X(c.start + c.ov / 2), ty = laneTop - 8, tr = transitionOf(m, i);
      if (BEATMATCHED.has(tr.effective)) o.push(`<path class="mark" d="M${tx - 3.6},${ty + 4} L${tx},${ty - 4.2} L${tx + 3.6},${ty + 4} Z M${tx},${ty + 2} L${tx + 2.8},${ty - 3}"/>`);
      else o.push(`<path class="mark" d="M${tx - 3},${ty - 3} L${tx + 3},${ty + 3} M${tx + 3},${ty - 3} L${tx - 3},${ty + 3}"/>`);
      if (keysClash(m.clips[i - 1].song, c.song)) o.push(`<circle class="clash" cx="${tx + 5.5}" cy="${ty - 5}" r="2"/>`);
      if (v.edit) o.push(`<circle class="mark-hit" cx="${tx}" cy="${ty}" r="9" data-tr="${i}"><title>${esc(m.clips[i - 1].song.title)} → ${esc(c.song.title)}</title></circle>`);
    }
    if (v.maxbpm) {
      const dots = m.clips.filter(c => c.song.bpm != null && c.song.bpm > v.maxbpm);
      dots.forEach(c => o.push(`<circle class="reddot" cx="${X(c.start + c.len / 2)}" cy="${laneTop + 5}" r="3.2"><title>Too fast: ${bpmText(c.song.bpm)} BPM</title></circle>`));
      if (dots.length) { const xs = dots.map(c => X(c.start + c.len / 2)); o.push(`<rect class="fz" data-f="reddots" x="${Math.min(...xs) - 10}" y="${laneTop - 4}" width="${Math.max(...xs) - Math.min(...xs) + 20}" height="18" fill="none"/>`); }
    }
    o.push('</g>');
  } else if (v.clips === false) {
    o.push(`<text class="lane-hint" x="${XF(.5)}" y="${laneTop + laneH / 2 + 4}" text-anchor="middle">Generate fills this row with songs</text>`);
  }
  for (const r of thin) { const x0 = XF(r.a), x1 = XF(r.b); if (x1 - x0 > 104) o.push(`<text class="hatch-label" x="${x0 + 4}" y="${laneBot - 5}">Only ${r.n} songs fit here</text>`); }
  if (layers.has('o') && n && v.vol) {   // the set's volume line, −24 to +12 dB over the songs
    const YV = db => laneTop + (12 - db) / 36 * laneH;
    const vp = v.vol.map(([x, db]) => [XF(x), YV(db)]);
    o.push(`<g data-f="volline"><path class="vol" d="M${vp.map(p => p.map(q => q.toFixed(1)).join(',')).join(' L')}"/>`);
    vp.forEach((p, i) => { if (i > 0 && i < vp.length - 1) o.push(`<circle class="vol-pt" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`); if (i > 0) { const mx = (vp[i - 1][0] + p[0]) / 2, my = (vp[i - 1][1] + p[1]) / 2; if (Math.abs(p[1] - vp[i - 1][1]) > 1) o.push(`<path class="vol-dia" d="M${mx},${my - 3} l3,3 l-3,3 l-3,-3 Z"/>`); } });
    o.push('</g>');
  }
  if (v.played) {
    const xp = X(v.played);
    o.push(`<rect class="played" x="${padL}" y="0" width="${Math.max(0, xp - padL)}" height="${laneBot}" data-f="played"/><text class="played-l" x="${padL + 6}" y="${cTop + 12}">PLAYED</text>`);
  }
  const label = (text, cx) => { const half = Math.min(PW / 2, text.length * 2.9 + 4); return `<text class="sel-label" translate="no" x="${clamp(cx, padL + half, w - padR - half)}" y="${cBot + 13}" text-anchor="middle">${esc(text)}</text>`; };
  if (v.run && n) {
    const [a, b] = v.run, x0 = X(m.clips[a].start), x1 = X(m.clips[b].start + m.clips[b].len);
    o.push(`<rect class="sel-box" x="${x0}" y="${laneTop - 2}" width="${x1 - x0}" height="${laneH + 3}" rx="4"/>`, label(`${b - a + 1} ${G() ? 'Songs' : 'songs'}`, (x0 + x1) / 2));
  } else if (v.sel && n && m.clips[v.sel.i]) {
    const c = m.clips[v.sel.i];
    if (v.sel.kind === 'clip') {
      const x0 = X(c.start), x1 = X(c.start + c.len);
      o.push(`<rect class="sel-box" x="${x0}" y="${laneTop - 2}" width="${Math.max(4, x1 - x0)}" height="${laneH + 3}" rx="4"/>`, label(c.song.title, (x0 + x1) / 2));
    } else if (v.sel.kind === 'tr' && v.sel.i > 0) {
      const x0 = X(c.start), x1 = X(c.start + c.ov), tr = transitionOf(m, v.sel.i);
      o.push(`<rect class="sel-box" x="${x0 - 3}" y="${laneTop - 16}" width="${Math.max(8, x1 - x0) + 6}" height="${laneH + 17}" rx="4"/>`, label(`${m.clips[v.sel.i - 1].song.title} → ${c.song.title} · ${G() ? kname(tr.effective) : KINDS[tr.effective].toLowerCase()}`, (x0 + x1) / 2));
    }
  }
  const ry = laneBot + 3, minPx = PW / (L / 60), major = minPx * 10 >= 40 ? 600 : 1200;
  o.push('<g class="ruler">');
  for (let s = 0; s <= L + 1; s += 300) {
    const x = X(s), isMajor = s % major === 0;
    o.push(`<line x1="${x}" x2="${x}" y1="${ry}" y2="${ry + (isMajor ? 5 : 3)}"/>`);
    if (isMajor) o.push(`<text x="${x}" y="${h - 3}" text-anchor="${s === 0 ? 'start' : x > w - padR - 14 ? 'end' : 'middle'}">${hmm(s)}</text>`);
  }
  o.push('</g>');
  if (v.playhead != null) o.push(`<g class="ph-g" transform="translate(${X(v.playhead).toFixed(1)},0)"><line x1="0" x2="0" y1="${cTop - 6}" y2="${laneBot + 3}"/><path d="M-4,${laneBot + 3} h8 v3 l-4,4 l-4,-4 Z"/></g>`);
  if (v.edit && v.points) pts.forEach(([x, y], i) => o.push(`<circle class="pt-hit" cx="${XF(x)}" cy="${Y(y)}" r="12" data-pt="${i}"/><circle class="pt${drag && drag.i === i ? ' on' : ''}" cx="${XF(x)}" cy="${Y(y)}" r="5"/>`));
  svg.innerHTML = o.join('');
  svg._g = { X, padL, PW, cTop, cBot, laneTop, laneBot, L };
}
function movePlayhead(svg, sec) { const g = svg.querySelector('.ph-g'); if (g && svg._g) g.setAttribute('transform', `translate(${svg._g.X(sec).toFixed(1)},0)`); }

/* A song's intensity over its whole length, as in the Inspector and the details */
function drawSongChart(svg, s, opt = {}) {
  const box = svg.parentElement, w = box.clientWidth, h = box.clientHeight;
  if (!w || !h) return;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const id = svg.id, top = 4, bot = h - 12, X = u => 2 + u * (w - 4), Y = v => bot - v / 10 * (bot - top);
  const o = [`<defs><linearGradient id="${id}-g" gradientUnits="userSpaceOnUse" x1="0" y1="${bot}" x2="0" y2="${top}">`];
  for (let k = 1; k <= 10; k++) o.push(`<stop offset="${(k - 1) / 9}" class="s${k}"/>`);
  o.push('</linearGradient></defs>');
  let d = `M${X(0)},${bot}`;
  for (let k = 0; k <= 80; k++) d += ` L${X(k / 80).toFixed(1)},${Y(songLevel(s, k / 80)).toFixed(1)}`;
  o.push(`<path d="${d} L${X(1)},${bot} Z" fill="url(#${id}-g)" fill-opacity=".9"/>`);
  const mark = (u, t) => o.push(`<line x1="${X(u)}" x2="${X(u)}" y1="${top}" y2="${bot}" class="cu-mark"/><text class="cu-lbl" x="${X(u) + 3}" y="${h - 2}">${t}</text>`);
  if (opt.markers) { mark(s.intro / s.len, 'intro'); mark(s.outro / s.len, 'outro'); }
  if (opt.part) { const [a, b] = opt.part; o.push(`<rect x="${X(0)}" y="${top}" width="${X(a) - X(0)}" height="${bot - top}" fill="var(--window)" fill-opacity=".6"/><rect x="${X(b)}" y="${top}" width="${X(1) - X(b)}" height="${bot - top}" fill="var(--window)" fill-opacity=".6"/><rect x="${X(a)}" y="${top}" width="${X(b) - X(a)}" height="${bot - top}" rx="3" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`); }
  if (opt.leave) { const [a, b] = opt.leave; o.push(`<rect x="${X(a)}" y="${top}" width="${X(b) - X(a)}" height="${bot - top}" fill="var(--fg2)" fill-opacity=".35"/><rect x="${X(a)}" y="${top}" width="${X(b) - X(a)}" height="${bot - top}" fill="none" stroke="var(--accent)" stroke-width="1.6"/><text class="cu-lbl" x="${X(a) + 3}" y="${top + 10}">left out</text>`); }
  if (opt.loop) { const [a, b] = opt.loop; o.push(`<rect x="${X(a)}" y="${top}" width="${X(b) - X(a)}" height="${bot - top}" fill="var(--accent)" fill-opacity=".12" stroke="var(--accent)" stroke-width="1.6" rx="2"/><text class="cu-lbl" x="${X(a) + 3}" y="${top + 10}">↻ up to 2 times</text>`); }
  o.push(`<line x1="${X(opt.play || 0)}" x2="${X(opt.play || 0)}" y1="${top - 2}" y2="${bot}" stroke="var(--accent)" stroke-width="1.5"/>`);
  svg.innerHTML = o.join('');
}

/* A transition close up: the outgoing song above, the incoming one below, the overlap shaded */
function drawCloseup(svg, m, i) {
  const box = svg.parentElement, w = box.clientWidth, h = box.clientHeight;
  if (!w || !h || !m.clips[i] || i < 1) return;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const c = m.clips[i], p = m.clips[i - 1], tr = transitionOf(m, i), fade = BEATMATCHED.has(tr.effective) || tr.effective === 'cross' ? fadeOf(m, i) : 'even';
  const ov = c.ov, pre = Math.max(8, ov * .45), span = pre * 2 + ov;
  const X = t => 6 + (t + pre) / span * (w - 12);
  const laneH = (h - 26) / 2, y0 = 3, y1 = 8 + laneH;
  const [gOut, gIn] = fade === 'drawn' ? [u => lerpPts(DRAWN[0], u), u => lerpPts(DRAWN[1], u)] : SHAPES[fade] || SHAPES.even;
  const o = [`<rect class="cu-ov" x="${X(0)}" y="0" width="${X(ov) - X(0)}" height="${h - 16}"/>`];
  const wave = (s, from, to, gain, top, col) => {
    const N = Math.max(20, Math.round((X(to) - X(from)) / 2)), mid = top + laneH / 2; let up = '', dn = '';
    for (let k = 0; k <= N; k++) { const t = from + (to - from) * k / N, a = songPeak(s, k / N) * gain(t) * laneH / 2; up += ` L${X(t).toFixed(1)},${(mid - a).toFixed(1)}`; dn = ` L${X(t).toFixed(1)},${(mid + a).toFixed(1)}` + dn; }
    o.push(`<path class="cu-wave" style="--c:var(--i${col})" d="M${X(from).toFixed(1)},${mid}${up}${dn} Z"/>`);
  };
  wave(p.song, -pre, ov, t => t < 0 ? 1 : clamp(gOut(clamp(t / ov))), y0, step10(level(p.song)));
  wave(c.song, 0, ov + pre, t => t > ov ? 1 : clamp(gIn(clamp(t / ov))), y1, step10(level(c.song)));
  if (BEATMATCHED.has(tr.effective)) { const beat = 60 / ((p.song.bpm + c.song.bpm) / 2); for (let t = 0; t <= ov; t += beat * 4) o.push(`<line x1="${X(t)}" x2="${X(t)}" y1="${y0}" y2="${y1 + laneH}" stroke="var(--fg3)" stroke-width=".6"/>`); }
  o.push(`<line class="cu-edge" x1="${X(0)}" x2="${X(0)}" y1="0" y2="${h - 16}"/><line class="cu-edge" x1="${X(ov)}" x2="${X(ov)}" y1="0" y2="${h - 16}"/>`);
  const mk = (u, t) => o.push(`<line class="cu-mark" x1="${X(u * ov)}" x2="${X(u * ov)}" y1="0" y2="${h - 16}"/><text class="cu-mark-l" x="${X(u * ov) + 3}" y="${y1 - 3}">${t}</text>`);
  if (tr.effective === 'bass') mk(.5, 'bass');
  if (tr.effective === 'eq') { mk(.3, 'highs'); mk(.55, 'mids'); mk(.8, 'bass'); }
  if (tr.effective === 'sweep') o.push(`<text class="cu-mark-l" x="${X(.1 * ov)}" y="${y1 - 3}">filter ↗</text>`);
  if (tr.effective === 'cross' || tr.effective === 'blend') {   // the two volume lines
    const GY = g => 2 + (1 - g) * (h - 22);
    let a = '', b = '';
    for (let k = 0; k <= 40; k++) { const u = k / 40; a += `${k ? ' L' : 'M'}${X(u * ov).toFixed(1)},${GY(clamp(gOut(u))).toFixed(1)}`; b += `${k ? ' L' : 'M'}${X(u * ov).toFixed(1)},${GY(clamp(gIn(u))).toFixed(1)}`; }
    o.push(`<path class="cu-gain" d="${a}"/><path class="cu-gain in" d="${b}"/>`);
    if (fade === 'drawn') DRAWN.forEach((pp, k) => pp.forEach(([u, g]) => o.push(`<circle class="cu-pt" cx="${X(u * ov)}" cy="${GY(g)}" r="3.4"${k ? ' style="stroke:var(--accent)"' : ''}/>`)));
  }
  o.push(`<text class="cu-lbl" x="${X(-pre) + 3}" y="${y0 + 11}">${esc(p.song.title)}</text><text class="cu-lbl" x="${X(0) + 3}" y="${y1 + 11}">${esc(c.song.title)}</text>`);
  for (let t = -Math.floor(pre / 5) * 5; t <= ov + pre; t += 10) o.push(`<text class="cu-lbl" x="${X(t)}" y="${h - 3}" text-anchor="middle">${t < 0 ? '−' : t > 0 ? '+' : ''}${mmss(Math.abs(t))}</text>`);
  svg.innerHTML = o.join('');
}

/* ================= State ================= */
const S = {
  model: { clips: [], curve: PRESETS.arc.pts.map(p => [...p]), phases: PHASES.map(p => ({ ...p })), setLen: TARGET },
  preset: 'arc', touched: false, dirty: false, seed: 5,
  required: new Set([3, 11]),     // Wake Up and Ekahalat, as in the manual's picture
  sel: { kind: 'clip', i: 0 }, run: null, runMsg: '',
  playhead: 0, playing: false,
  catSel: [0], retrainNew: 3, pop: null,
  revealAnim: 1, manualGen: false,
  vol: [[0, 0], [.68, 0], [.74, -6], [.84, -6], [.9, 0], [1, 0]],
  ov: {},                          // what you changed in the window since the last lesson point
};
const LV = { model: null, state: 'ready', playing: false, t: 0, talk: false, faded: false, msg: null, undo: null, sheet: null };
const DEF = { std: SET_STANDARD, scene: 'cat', rows: 'all', cols: '', insp: '0', song: '0', drive: '0', menu: '', sheet: '', imode: '', search: '', gen: '1', morph: '0', det: '', clip: 'auto', layers: 'i', tempo: '0', maxbpm: '0', demo: '', pop: '', bar: '', kind: '', fade: '', live: '', lsheet: '', preloop: '0', focus: '' };
let V = { ...DEF }, act = null, actP = 0, drag = null, lastPt = null;
const W = () => ({ ...V, ...S.ov });   // the view: the lesson's state, with what you changed on top

const win = $('#win'), tlSvg = $('#tlSvg'), lvSvg = $('#lvSvg'), ring = $('#ring');

/* ================= The Windows window in German =================
   The Windows app speaks German when Windows does, so on tutorial-windows.html in German the window
   does too. Its texts are the app's own (tutorial-de.js, from Windows/App/German): English → German,
   %1, %2 standing for what's filled in, which is translated too where it can be. Every text in the
   window is looked up as it appears; names (translate="no") stay as they are. */
const L10N = (() => {
  const none = { walk() {}, restore() {}, missing: new Set() };
  if (!WIN) return none;
  const norm = s => s.replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  const exact = new Map(), pats = [];
  for (const [en0, de] of Object.entries(window.TC_DE || {})) {
    const en = norm(en0.replace(/&(?=\S)/g, '').replace(/\t.*$/, ''));
    if (!/%\d/.test(en)) { exact.set(en, de.replace(/&(?=\S)/g, '').replace(/\t.*$/, '')); continue; }
    const lit = en.replace(/%\d/g, '');
    if (lit.replace(/[\s.,:;·()–—\-+×%/]/g, '').length < 2) continue;   // "%1 (%2)" and the like would match anything
    const names = [];
    const re = new RegExp('^' + en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%(\d)/g, (_, n) => { names.push(n); return '(.+?)'; }) + '$');
    pats.push({ re, names, de, w: lit.length });
  }
  pats.sort((a, b) => b.w - a.w);
  const cache = new Map(), missing = new Set();
  function tr(text, depth = 0) {
    const key = norm(text), hit = cache.get(key);
    if (hit !== undefined) return hit;
    let out = null;
    if (/[A-Za-z]/.test(key)) {
      if (exact.has(key)) out = exact.get(key);
      else if (depth < 3) for (const p of pats) {
        const m = key.match(p.re); if (!m) continue;
        out = p.de; p.names.forEach((n, i) => { const v = m[i + 1]; out = out.replace('%' + n, tr(v, depth + 1) ?? v); });
        break;
      }
      if (out == null && key.includes(', ')) {   // a list such as "floating, no clear beat, quiet": the longest known phrases first
        const parts = key.split(', '), got = []; let i = 0;
        while (i < parts.length) { let j = parts.length; for (; j > i; j--) { const t = exact.get(parts.slice(i, j).join(', ')); if (t) { got.push(t); break; } } if (j === i) break; i = j; }
        if (i === parts.length) out = got.join(', ');
      }
    }
    cache.set(key, out);
    return out;
  }
  function one(n) {
    const p = n.parentElement;
    if (!p || p.closest('[translate="no"],script,style,title')) return;
    const v = n.nodeValue;
    if (v === n.__de || !v.trim()) return;
    const core = v.trim(), t = tr(core);
    if (t != null) { n.__en = v; n.__de = v.replace(core, t); n.nodeValue = n.__de; }
    else if (/[A-Za-z]{2}/.test(core)) missing.add(core);
  }
  function walk(root) {
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = it.nextNode())) one(n);
    $$('[placeholder]', root).forEach(el => { if (el.dataset.en == null) el.dataset.en = el.placeholder; el.placeholder = tr(el.dataset.en) ?? el.dataset.en; });
  }
  function restore(root) {
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = it.nextNode())) if (n.__en != null && n.nodeValue === n.__de) { n.nodeValue = n.__en; n.__de = null; }
    $$('[data-en]', root).forEach(el => { el.placeholder = el.dataset.en; });
  }
  new MutationObserver(list => {
    if (!G()) return;
    for (const r of list) {
      if (r.type === 'characterData') one(r.target);
      else r.addedNodes.forEach(x => { if (x.nodeType === 3) one(x); else if (x.nodeType === 1 && x.isConnected) walk(x); });
    }
  }).observe(win, { childList: true, subtree: true, characterData: true });
  return { walk, restore, missing, tr };
})();
window.__tcL10N = L10N;   // for checking which texts have no German yet

function selectDefault() { S.sel = { kind: 'clip', i: clipIndexAt(S.model, 18 * 60) }; }
function regenerate(newSeed) { if (newSeed) S.seed++; generate(S.model, S.seed, S.required); S.dirty = false; selectDefault(); S.run = null; S.runMsg = ''; if (S.playhead > S.model.setLen) S.playhead = 0; }
function displayCurve(w) {
  if (w.demo === 'short') return SHORT_DEMO;
  if (w.morph === '1' && !S.touched) { const e = ease(clamp(actP * 2.2)); return S.model.curve.map(([x, y]) => [x, 2 + (y - 2) * e]); }
  return S.model.curve;
}
function editCurve() { if (!S.touched) { S.model.curve = displayCurve(W()).map(p => [...p]); S.touched = true; } S.preset = null; S.dirty = true; renderPresets(); return S.model.curve; }
function transitionIndex(which) {
  const m = S.model;
  if (which === 'beat') { for (let i = 1; i < m.clips.length; i++) if (canMeet(m.clips[i - 1].song, m.clips[i].song)) return i; }
  if (which === 'rec') {   // one whose recommendation differs from what it is, with the most reasons
    let best = -1, bi = 0;
    for (let i = 1; i < m.clips.length; i++) { const tr = transitionOf(m, i), n = tr.adv.why.length + (tr.adv.kind !== tr.effective ? 2 : 0); if (n > best) { best = n; bi = i; } }
    if (bi) return bi;
  }
  return Math.max(1, clipIndexAt(m, 18 * 60));
}

/* ================= Rendering ================= */
const pending = new Set(); let flushRaf = 0;
function invalidate(...parts) { parts.forEach(p => pending.add(p)); if (!flushRaf) flushRaf = nextFrame(flush); }
function flush() {
  flushRaf = 0;
  const d = new Set(pending); pending.clear();
  const w = W();
  win.dataset.scene = w.scene;
  if (d.has('all') || d.has('cat')) renderCatalogue(w);
  if (d.has('all') || d.has('set')) renderSet(w);
  if (d.has('all') || d.has('tl')) renderTimeline(w);
  if (d.has('all') || d.has('tp')) transportText();
  if (d.has('all') || d.has('live')) renderLive();
  placeRing(w.focus);
}

/* ----- The catalogue ----- */
const COLS = {
  t: ['Title', 'minmax(0,2fr)'], ar: ['Artist', 'minmax(0,1.5fr)'], al: ['Album', 'minmax(0,1.3fr)'], tm: ['Time', '38px', 'num'],
  bpm: ['BPM', '44px', 'num'], rhy: ['Rhythm', '60px'], int: ['Intensity', '52px', 'c-int'], dir: ['Direction', '72px'],
  key: ['Key', '64px'], voc: ['Vocals', '76px'], wor: ['Words', 'minmax(0,1.7fr)'], chr: ['Character', 'minmax(0,1.8fr)'],
  tag: ['Tags', 'minmax(0,1.3fr)'], sets: ['Sets', '34px', 'num'], lufs: ['Loudness', '62px', 'num'], fmt: ['Format', 'minmax(0,1.3fr)'],
};
function cell(s, k, ok, pop) {
  const g = t => `<span class="grey">${esc(t)}</span>`;
  switch (k) {
    case 't': return (OFFLINE.has(s.id) && V.drive === '1' ? ic('drive') + ' ' : '') + nt(s.title);
    case 'ar': return nt(s.artist);
    case 'al': return s.albumGrey ? `<span class="grey" translate="no">${esc(s.album)}</span>` : nt(s.album);
    case 'tm': return mmss(s.len);
    case 'bpm': return ok ? bpmText(s.bpm) : '<span class="wait">…</span>';
    case 'rhy': return ok ? g(RHYTHM[s.rhythm]) : '';
    case 'int': return ok ? chip(s, false, pop) : '<i class="spin"></i>';
    case 'dir': return ok ? g(WIN ? DIRECTION[s.dir][1] : DIRECTION[s.dir].join(' ')) : '';
    case 'key': return ok ? g(s.key || '–') : '';
    case 'voc': return ok ? g(s.vocals) : '';
    case 'wor': return ok ? g(WIN ? s.words.replace(/ \(.*\)/, '') : s.words) : '';   // Windows shows the language on hover
    case 'chr': return ok ? g(s.character) : '';
    case 'tag': return esc(s.tags);
    case 'sets': return ok ? String(s.sets) : '';
    case 'lufs': return ok ? s.lufs.toFixed(1) : '';
    case 'fmt': return g(s.fmt);
  }
  return '';
}
let catShownBefore = 0;
function renderCatalogue(w) {
  const insp = (S.ov.insp ?? w.insp) === '1';
  $('#insp').hidden = !insp; $('#btnInsp').classList.toggle('on', insp);   // before measuring: the Inspector takes the table's room
  const cat = $('.scene-cat .cat'), width = cat.clientWidth || 600;
  const focusCol = (w.focus || '').startsWith('col:') ? w.focus.slice(4) : '';
  const list = (w.cols || 't,ar,tm,bpm,rhy,int,dir,chr').split(',');
  const max = width < 380 ? 3 : width < 520 ? 4 : width < 680 ? 5 : width < 860 ? 7 : 9;
  const cols = list.slice(0, max);
  if (focusCol && !cols.includes(focusCol) && list.includes(focusCol)) cols[cols.length - 1] = focusCol;
  cat.style.setProperty('--cols', cols.map(k => COLS[k][1]).join(' '));
  $('#catHead').innerHTML = cols.map(k => `<span class="${COLS[k][2] || ''}" data-f="col:${k}">${COLS[k][0]}</span>`).join('');
  const n = SONGS.length;
  let shown = n, done = n;
  if (w.rows === 'empty') shown = done = 0;
  if (w.rows === 'add') { shown = Math.round(clamp((actP - .04) / .3) * n); done = Math.round(clamp((actP - .14) / .55) * n); }
  const q = (S.ov.searchText ?? w.search).trim().toLowerCase();
  const inp = $('#searchIn'); if (document.activeElement !== inp && inp.value !== (S.ov.searchText ?? w.search)) inp.value = S.ov.searchText ?? w.search;
  const sel = new Set(w.song === 'multi' && !S.ov.song ? [2, 5, 9] : S.catSel);
  const rows = SONGS.slice(0, shown).filter(s => !q || `${s.title} ${s.artist} ${s.album}`.toLowerCase().includes(q));
  $('#catBody').innerHTML = rows.map((s, idx) => {
    const ok = s.id < done, off = w.drive === '1' && OFFLINE.has(s.id);
    return `<div class="trow${sel.has(s.id) ? ' sel' : ''}${off ? ' off' : ''}${s.id >= catShownBefore && w.rows === 'add' ? ' new' : ''}" data-song="${s.id}">${cols.map(k => `<span class="${COLS[k][2] || ''}">${cell(s, k, ok, S.pop === s.id)}</span>`).join('')}</div>`;
  }).join('');
  catShownBefore = shown; S.pop = null;
  $('#catDrop').hidden = shown > 0;
  const analysing = shown - done;
  setText('#catSub', shown === 0 ? 'No songs' : w.drive === '1' ? `${n} songs · “Music Drive” isn’t connected` : analysing > 0 ? `${shown} songs · analysing ${analysing}…` : q ? `${rows.length} of ${n} songs` : `${n} songs`);
  $('#btnRetrain').textContent = S.retrainNew ? `Re-train (${S.retrainNew} new)` : 'Re-train';
  if (WIN) setText('#catCount', `${shown} songs`);
  if (insp) (WIN ? renderInspectorWin : renderInspector)(w, sel);
  renderOverlay($('#catOv'), w, 'cat');
}
function row(label, ctl, f) { return `<div class="i-row"${f ? ` data-f="${f}"` : ''}><span>${label}</span><span class="i-ctl">${ctl}</span></div>`; }
const fld = (t, grey) => `<span class="fld${grey ? ' grey' : ''}">${esc(t)}</span>`;
const popb = t => `<span class="pop-btn">${esc(t)} ${ic('chev')}</span>`;
const cbx = (t, on) => `<span class="cb${on ? ' on' : ''}"><i></i>${esc(t)}</span>`;
function renderInspector(w, sel) {
  const ids = [...sel], el = $('#inspIn');
  if (ids.length > 1) {
    const ss = ids.map(i => SONGS[i]);
    el.innerHTML = `<div data-f="i-head"><h4>${ss.length} Songs</h4><p class="by">${esc(ss.map(s => s.title).join(', '))}</p></div>
      <div class="i-group" data-f="i-info"><h5>Info</h5>${row('Artist', fld('Several', true))}${row('Album', fld('Several', true))}<p class="by" style="margin:6px 0 0">Type one and press Return to set it for all of them.</p></div>`;
    return;
  }
  const s = SONGS[ids[0] ?? 0], mode = w.imode;
  const auto = !s.rated;
  el.innerHTML = `<div data-f="i-head"><h4>${esc(s.title)}</h4><p class="by">${esc(s.artist)}</p></div>
    <div class="i-player" data-f="i-player"><button class="mini" type="button" tabindex="-1">${ic('play')}</button>${ic('back')}${ic('fwd')}<span>0:00 / ${mmss(s.len)}</span></div>
    <div class="i-chart" data-f="i-chart"><svg id="inspChart"></svg></div>
    <div class="i-ctl" data-f="i-parts" style="margin-bottom:8px">${mode === 'leave' ? '<button class="mini on" type="button" tabindex="-1">Leave Out Parts…</button><button class="mini" type="button" tabindex="-1">Edit This Song</button><button class="mini" type="button" tabindex="-1">Save as New Song…</button>' : mode === 'loop' ? '<button class="mini" type="button" tabindex="-1">Leave Out Parts…</button><button class="mini on" type="button" tabindex="-1">Loop Part…</button><button class="mini" type="button" tabindex="-1">Hear the Join</button>' : '<button class="mini" type="button" tabindex="-1">Leave Out Parts…</button><button class="mini" type="button" tabindex="-1">Loop Part…</button>'}</div>
    <div class="i-ctl" data-f="i-sep" style="margin-bottom:10px"><span class="segm"><button class="on" type="button" tabindex="-1">Both</button><button type="button" tabindex="-1">Vocals</button><button type="button" tabindex="-1">Music</button></span></div>
    <div class="i-group" data-f="i-class"><h5>Classification</h5>
      ${row('Rhythm', popb(`Automatic (${RHYTHM[s.rhythm]})`))}
      <div data-f="i-bpm">${row('BPM', `${fld(bpmText(s.bpm))}<button class="mini" type="button" tabindex="-1">Tap</button><button class="mini" type="button" tabindex="-1">½</button><button class="mini" type="button" tabindex="-1">×2</button><button class="link" type="button" tabindex="-1">Detected</button>`)}
      ${row('', cbx('Moved by half a beat'))}${row('', cbx('Fine in a set with a lower maximum'))}</div>
      ${row('Intensity', `${fld(String(level(s)), auto)}<button class="mini" type="button" tabindex="-1">Confirm</button>`)}
      ${row('Direction', popb(`${DIRECTION[s.dir][0]} ${DIRECTION[s.dir][1]}`), 'i-dir')}
      ${row('Key', popb(s.key || 'No Clear Key'), 'i-key')}
      <div data-f="i-words">${row('Vocals', popb(s.vocals))}${row('Words', popb(s.words.replace(/ \(.*\)/, '')))}${row('Language', `<span class="muted">${/\(/.test(s.words) ? esc(s.words.match(/\((.*)\)/)[1]) + ', from MusicBrainz' : s.words === 'Unknown' ? 'Not found yet' : 'Unknown'}</span> <button class="link" type="button" tabindex="-1">Listen</button>`)}</div>
    </div>
    <div class="i-group" data-f="i-markers"><h5>Markers</h5>
      ${row('Intro ends', `${fld(mmss(s.intro), true)}<button class="mini" type="button" tabindex="-1">Now</button>`)}
      ${row('Outro starts', `${fld(mmss(s.outro), true)}<button class="mini" type="button" tabindex="-1">Now</button>`)}
      ${row('Use from', `${fld('0:00', true)} ${popb('Use only')}`)}
      ${row('Use until', fld(mmss(s.len), true))}
      ${row('', '<button class="link" type="button" tabindex="-1">All Markers to Automatic</button>')}
    </div>
    <div class="i-group" data-f="i-level"><h5>Level</h5>${row('Level', '<span class="slider"><i style="left:50%"></i></span>')}${row('', '<span class="muted">As levelled · −6 to +6 dB</span>')}</div>
    <div class="i-group" data-f="i-tags"><h5>Tags</h5>${row('Tags', fld(s.tags || ' '))}${row('Character', `<span class="muted">${esc(s.character)}</span>`)}${row('Loudness', `<span class="muted">${s.lufs.toFixed(1)} LUFS</span>`)}</div>
    <div class="i-group" data-f="i-info"><h5>Info</h5>${row('Title', fld(s.title))}${row('Artist', fld(s.artist))}${row('Album', fld(s.album || ' ', s.albumGrey))}${row('', '<button class="link" type="button" tabindex="-1">Revert to File Info</button>')}</div>
    <div class="i-group" data-f="i-copies"><h5>Other Copies</h5>${s.id === 10 ? `${row('MP3', '<span class="muted">320 kbps · Wolf Totem.mp3</span>')}${row('', '<button class="link" type="button" tabindex="-1">These Are Different Songs</button>')}` : row('', '<span class="muted">None</span>')}</div>
    <div class="i-group"><button class="mini" type="button" tabindex="-1">Reset to Automatic</button></div>`;
  drawSongChart($('#inspChart'), s, { markers: !mode, leave: mode === 'leave' ? [.42, .53] : null, loop: mode === 'loop' ? [.55, .74] : null });
}

/* ----- Menus, popovers and sheets ----- */
const mi = (t, cls = '') => `<div class="${cls}">${esc(t)}</div>`;
const MENUS = {
  cat: { pos: 'left:58px;top:40px', items: [mi('This Mac · 31 songs', 'ck'), mi('Music Drive'), mi('Tuesday Selection'), '<hr>', mi('New Catalogue…'), mi('Rename “This Mac”…'), mi('Delete “This Mac”…'), '<hr>', mi('Export “This Mac” as CSV…')] },
  ctx: { pos: 'left:30%;top:58px', items: [mi('Play'), '<hr>', mi('Rhythm', 'sub'), mi('Intensity', 'sub'), mi('Direction', 'sub'), mi('Vocals', 'sub'), mi('Words', 'sub'), mi('Confirm Intensity'), mi('Reset to Automatic'), mi('Markers to Automatic'), '<hr>', mi('Edit Title…'), mi('Set Artist…'), mi('Set Album…'), mi('Revert to File Info'), mi('Re-analyse'), mi('Double BPM'), mi('Halve BPM'), '<hr>', mi('Copy to Catalogue', 'sub hl'), mi('Move to Catalogue', 'sub'), mi('Export 3 Songs as CSV…'), mi('Show in Finder'), mi('Remove from Catalogue')] },
  phase: { pos: 'left:38%;top:70px', items: [mi('Phase Rules…'), mi('Rename…'), mi('Add Phase Here'), mi('Regenerate This Phase'), '<hr>', mi('Remove Phase')] },
  clipctx: { pos: 'left:42%;top:34%', items: [mi('Play Set from Here'), mi('Play Transition In'), mi('Play Song Alone'), '<hr>', mi('Pin'), mi('Automatic Crossfade'), mi('Start After the Intro'), mi('Move Earlier'), mi('Move Later'), '<hr>', mi('Regenerate This Song'), mi('Remove from Set')] },
  poolctx: { pos: 'left:110px;top:120px', items: [mi('Play'), mi('Add to End of Set'), mi('Use', 'sub hl'), mi('Position in Set…'), mi('Repeats', 'sub'), mi('It’s Fine, Include It'), '<hr>', mi('Remove from Pool')] },
};
function curveMenu() {
  return `<div class="menu" data-f="menu" style="right:150px;top:44px"><div class="mh">Presets</div>${Object.entries(PRESETS).map(([k, p]) => `<div class="${S.preset === k ? 'ck' : ''}" data-preset="${k}" role="button" tabindex="0">${p.name}</div>`).join('')}<hr><div class="mh">Templates</div>${mi('Tuesday Arc')}${mi('Morning Yoga')}<hr>${mi('Save as Template…')}${mi('Manage Templates')}</div>`;
}
const og = (f, title, body) => `<div class="grp" data-f="${f}"><b>${title}</b>${body}</div>`;
const segm = (items, on) => `<span class="segm">${items.map(t => `<button type="button" tabindex="-1"${t === on ? ' class="on"' : ''}>${t}</button>`).join('')}</span>`;
function optionsPopover(w) {
  const mx = w.maxbpm !== '0' ? w.maxbpm : '';
  return `<div class="popover" data-f="popover"><div class="pop-in">
    <h5>Tuesday Group</h5><p class="sub">The set's options</p>
    ${og('o-length', 'Length', row('Minutes', `${fld('58')}–${fld('62')} <button class="mini" type="button" tabindex="-1">1 h</button><button class="mini" type="button" tabindex="-1">2 h</button><button class="mini" type="button" tabindex="-1">3 h</button>`) + row('', cbx('Plan in Minutes')))}
    ${og('o-clock', 'Clock', row('Starts at', fld('10:15')))}
    ${og('o-tempo', 'Tempo', row('Maximum BPM', fld(mx || ' ')) + row('', cbx('Tempo line', w.tempo === '1') + ` ${fld('80')}–${fld('128')}`))}
    ${og('o-trans', 'Transitions', row('Kind', popb(stdLabel(stdNow()))) + row('Crossfades', segm(['Shorter', 'Normal', 'Longer', 'Much Longer'], 'Normal')))}
    ${og('o-group', 'Group', row('Group', popb('Tuesday Group')))}
    ${og('o-loops', 'Loops', row('Pre Loop', '<span class="muted">2 songs</span>') + row('Post Loop', '<span class="muted">1 song</span>'))}
    ${og('o-other', 'Other sets', row('', cbx('Prefer songs not used in other sets', true)) + row('', cbx('In production')))}
    ${og('o-songs', 'Songs', row('', cbx('Cut songs to follow the curve', true)) + row('Plays alone', popb('90 s')))}
    ${og('o-keys', 'Keys', row('Key Fit', segm(['Off', 'Some', 'Strong', 'Must Fit'], 'Some')))}
    ${og('o-words', 'Understood Words', row('', segm(['Include', 'Exclude', 'Per Phase'], 'Include')))}
    ${og('o-fades', 'Fades', row('Shape', popb('Automatic')) + row('', cbx('End with a fade')) + row('', '<button class="mini" type="button" tabindex="-1">Reset Volume</button>'))}
  </div></div>`;
}
const btns = (...b) => `<div class="sbtns">${b.join('')}</div>`;
const sbtn = (t, go, act = 'close') => `<button class="mini${go ? ' go' : ''}" type="button" data-act="${act}">${t}</button>`;
function sheetHTML(name) {
  if (WIN) { const h = sheetWin(name); if (h != null) return h; }
  const rated = SONGS.filter(s => s.rated != null).length;
  const S1 = (title, sub, body, b) => `<div class="sheet-l" data-f="sheet"><div class="sheet-in"><h5>${title}</h5>${sub ? `<p class="sub">${sub}</p>` : ''}${body}${b}</div></div>`;
  switch (name) {
    case 'update': return S1('A new version of Faden is available', 'Install it now? The app never asks while a set plays.', '<p class="sub">After the update, What’s New shows what changed.</p>', btns(sbtn('Skip This Version'), sbtn('Later'), sbtn('Install', 1)));
    case 'settings': return S1('Settings', '', [
      og('set-appearance', 'Appearance', row('Appearance', popb('Same as System'))),
      og('set-trans', 'Transitions', row('In new sets', popb('Recommended'))),
      og('set-preview', 'Sessions', row('Preview output', popb('Headphones')) + row('', cbx('Warn when a live change leaves the length range', true))),
      og('set-group', 'Groups', row('Fresh again', popb('After 8 weeks'))),
      og('set-lang', 'Languages', row('', cbx('Look up song languages online', true)) + row('Understood', '<span class="muted">English, German</span> <button class="link" type="button" tabindex="-1">Edit…</button>') + row('Language model', '<span class="muted">Not downloaded</span> <button class="mini" type="button" tabindex="-1">Download</button>') + row('Vocals model', '<span class="muted">80 MB</span> <button class="mini" type="button" tabindex="-1">Remove</button>')),
      og('set-ask', 'Questions', row('', cbx('Tell me what Move to Catalogue did', true)) + row('', cbx('Offer to change a folder’s other songs too', true))),
      og('set-update', 'Updates', row('', cbx('Check for updates automatically', true))),
    ].join(''), btns(sbtn('Done', 1)));
    case 'tags': return S1('Songs Without Tags', 'Read from the folder “Field Recordings - Forest”. Correct anything that’s wrong; the files aren’t changed.', `<table class="ttbl"><tr><th>File</th><th>Artist</th><th>Album</th><th>Title</th></tr>${[['01 Morning.flac', 'Morning'], ['02 Creek.flac', 'Creek'], ['03 Rain at Night.flac', 'Rain at Night']].map(([f, t]) => `<tr><td class="muted">${f}</td><td>${fld('Field Recordings')}</td><td>${fld('Forest')}</td><td>${fld(t)}</td></tr>`).join('')}</table>`, btns(sbtn('Skip All'), sbtn('Skip'), sbtn('Confirm', 1)));
    case 'retrain': return rated < 10
      ? S1('Re-train needs at least 10 ratings', `You have ${rated}. Rate songs the app gets wrong, and confirm ones it gets right.`, '', btns(sbtn('OK', 1)))
      : S1(`Re-trained on ${rated} ratings`, 'The new way of judging intensity matches your ratings better, so it’s kept. Songs you rated keep your rating.', '<p class="sub">Edit › Undo puts the previous way back.</p>', btns(sbtn('OK', 1)));
    case 'folder': return S1('Also change the 4 other songs from “Field Recordings - Forest”?', 'They had the same album as this song.', row('', cbx('Don’t ask again')), btns(sbtn('Only This Song'), sbtn('Change All', 1)));
    case 'rules': return S1(WIN ? 'Phase Rules: Breakthrough' : 'Phase Rules · Breakthrough', '', row('Name', fld('Breakthrough')) + og('r-which', 'Which songs', row('Vocals', popb('Any')) + row('Room to talk', popb('Off')) + row('Beat', popb('Any')) + row('Tempo', `${fld(' ')} – ${fld(' ')} BPM`) + row('Only tagged', fld(' ')) + row('Never tagged', fld(' ')) + row('Songs', popb('Any')) + row('', cbx('One song per artist'))) + og('r-how', 'How they play', row('', cbx('Whole songs')) + row('', cbx('No loops')) + row('Transitions', popb('As the Set')) + row('Crossfades', popb('As the Set')) + row('Fade shape', popb('As the Set')) + row('Keys', popb('As the Set'))) + '<p class="sub" style="margin-top:6px">27 pool songs keep these rules.</p>', btns(sbtn('Cancel'), sbtn('OK', 1)));
    case 'shortq': return S1('The pool is short of intensity 6', 'The curve needs about 24 minutes at 6; the pool has about 3.', '', btns(sbtn('Cancel'), sbtn('Approximate'), sbtn('Add 4 from the Catalogue', 1)));
    case 'review': { const m = S.model, i = Math.min(3, m.clips.length - 1); return S1('Review', `Transition ${i} of ${m.clips.length - 1} · ${esc(m.clips[i - 1]?.song.title || '')} → ${esc(m.clips[i]?.song.title || '')}`, '<p class="sub">Every transition, every join inside a song and every phase start, 5 seconds either side.</p>', btns(sbtn('Replay'), sbtn('Adjust'), sbtn('Next'), sbtn('Keep', 1))); }
    case 'exportsheet': return S1('Export “Tuesday Group”', 'One audio file of the whole set.', og('', 'Format', ['FLAC (lossless, 24-bit)', 'WAV, 24-bit', 'WAV, 16-bit (CD quality)', 'MP3, 320 kbps'].map((t, i) => row('', `<span class="cb${i ? '' : ' on'}"><i style="border-radius:50%"></i>${t}</span>`)).join('')) + row('', cbx('Also save the tracklist, as text and CSV', true)), btns(sbtn('Cancel'), sbtn('Choose Folder and Export…', 1)));
    case 'transitions': return transitionsSheet();
    case 'box': {   // Send to Box… (ADR-0074), as the Mac's window has it
      const radio = (t, on) => `<span class="cb${on ? ' on' : ''}"><i style="border-radius:50%"></i>${t}</span>`;
      const ph = [['Evocative: 30 min of extra music'], ['Breakthrough: 30 min of extra music'], ['Heart: only 18 min of extra music fit', 1], ['Meditative: 30 min of extra music']];
      return S1('Send “Tuesday Group” to a Box', '',
        row('Extra music per phase', popb('30 min'), 'bx-extra')
        + `<div class="bx-lines" data-f="bx-phases">${ph.map(([t, short]) => `<p class="sub${short ? ' orange' : ''}">${t}</p>`).join('')}</div>`
        + `<p class="sub" data-f="bx-size">41 songs, about 1.2 GB as FLAC. Songs already on the box aren’t sent again.</p>`
        + og('bx-boxes', 'Boxes on this network', row('', radio('Anna’s Faden Box', true)))
        + `<p class="bx-disc" data-f="bx-wifi">${ic('chev')}<span>The box’s Wi-Fi</span></p>`,
        `<div class="sbtns"><button class="mini" type="button" data-act="close" data-f="bx-reset" style="margin-right:auto">Make Reset Stick…</button>${sbtn('Cancel')}<button class="mini" type="button" data-act="close" data-f="bx-stick">USB Stick…</button><button class="mini go" type="button" data-act="close" data-f="bx-send">Send</button></div>`);
    }
    case 'setupbox': {   // Set Up a Box… (ADR-0084): not built yet, so the sketch says it's coming
      const radio = (t, on) => `<span class="cb${on ? ' on' : ''}"><i style="border-radius:50%"></i>${t}</span>`;
      return S1('Set Up a Box <span class="soon">Coming soon</span>', 'Writes the Faden Box onto a microSD card, with your Wi-Fi.',
        og('sb-name', '1 · The box', row('Name', fld('Anna’s Faden Box')))
        + og('sb-wifi', '2 · Your Wi-Fi', row('Network', fld('Anna’s Wi-Fi')) + row('Password', fld('••••••••••')) + '<p class="sub">The box needs a 2.4 GHz network.</p>')
        + og('sb-card', '3 · The card', row('', radio('SD Card · 32 GB', true)) + '<p class="sub red">Everything on this card will be erased.</p>'),
        btns(sbtn('Cancel'), '<button class="mini go" type="button" data-act="close" data-f="sb-go">Set Up Box</button>'));
    }
  }
  return '';
}
function transitionsSheet() {   // Review › Transitions… on the Mac, Options ▾ › Transitions… on Windows
  const m = S.model, rows = []; let same = 0;
  for (let i = 1; i < m.clips.length; i++) {
    const tr = transitionOf(m, i), r = tr.adv, as = tr.effective === r.kind;
    if (as) same++;
    const now = `${KINDS[tr.effective]}${!tr.auto ? ', as you set it' : tr.std === 'rec' ? ', as recommended' : ', the set’s standard'}`;
    rows.push(`<tr${as ? '' : ' class="diff"'}><td class="muted">${i}.</td><td>${nt(m.clips[i - 1].song.title)} → ${nt(tr.b.title)}</td><td>${esc(now)}</td><td><b>${esc(advLabel(r))}</b></td><td class="muted">${r.why.join(', ') || '–'}</td><td>${as ? '' : `<button class="mini" type="button" data-act="use-rec-row" data-i="${i}">Use</button>`}</td></tr>`);
  }
  const crit = CRITERIA.slice(1).map((c, k) => `<li><b>${k + 1}</b> ${esc(c[0])}</li>`).join('');
  return `<div class="sheet-l wide" data-f="sheet"><div class="sheet-in"><h5>Transitions</h5><p class="sub"><span>The set’s standard is ${esc(stdLabel(stdNow()))}.</span> <span>${same} of ${m.clips.length - 1} transitions are as recommended.</span></p>
    <div class="rec-list" data-f="reclist"><table class="ttbl rec"><tr><th>No.</th><th>Songs</th><th>Now</th><th>Recommended</th><th>Criteria</th><th></th></tr>${rows.join('')}</table></div>
    <ol class="crit" data-f="criteria">${crit}</ol>
    ${btns(`<button class="mini" type="button" data-act="use-rec-all" data-f="recall">Use Recommended for All</button>`, sbtn(WIN ? 'Close' : 'Done', 1))}</div></div>`;
}
function renderOverlay(el, w, scene) {
  const pop = S.ov.pop ?? w.pop, sheet = S.ov.sheet ?? w.sheet, menu = S.ov.menu ?? w.menu;
  let h = '', dim = false;
  if (sheet) { h = sheetHTML(sheet); dim = !!h; }
  else if (scene === 'set' && pop === 'options') h = WIN ? optionsMenuWin(w) : optionsPopover(w);
  else if (scene === 'set' && pop === 'curve') h = WIN ? curveMenuWin() : curveMenu();
  else { const M = WIN ? MENUS_WIN : MENUS; if (menu && M[menu] && ((scene === 'cat') === ['cat', 'catx', 'ctx', 'file'].includes(menu))) h = `<div class="menu" data-f="menu" style="${M[menu].pos}">${M[menu].items.join('')}</div>`; }
  el.hidden = !h; el.classList.toggle('dim', dim);
  if (el._h !== h) { el.innerHTML = h; el._h = h; }
}

/* ----- The set window ----- */
function renderSet(w) {
  setText('#optsLbl', `58–62 min${w.maxbpm !== '0' ? ` · max ${w.maxbpm} BPM` : ''}`);
  if (WIN) renderPoolWin(w);
  else $$('#poolList').forEach(el => {
    el.innerHTML = SONGS.map(s => {
      const on = S.required.has(s.id), fast = w.maxbpm !== '0' && s.bpm > +w.maxbpm;
      const notes = fast ? `<span class="red">too fast · ${bpmText(s.bpm)}</span>` : s.sets ? `in ${s.sets} other set${s.sets > 1 ? 's' : ''}` : '';
      return `<div class="prow"><button class="req${on ? ' on' : ''}" type="button" data-req="${s.id}" aria-pressed="${on}" aria-label="Required: ${esc(s.title)}">${ic('check')}</button><span class="tx"><span class="t">${esc(s.title)}</span><span class="a">${esc(s.artist)}${notes ? ` <span class="notes">· ${notes}</span>` : ''}</span></span><span class="dir" title="${DIRECTION[s.dir][1]}">${DIRECTION[s.dir][0]}</span>${chip(s)}</div>`;
    }).join('');
  });
  setText('#poolCount', `${SONGS.length} songs · ${mmss(SONGS.reduce((a, s) => a + s.len, 0))}`);
  const layers = new Set((S.ov.layers ?? w.layers).split('+'));
  $$('#lyr button').forEach(b => b.classList.toggle('on', layers.has(b.dataset.l === 'vol' ? 'o' : b.dataset.l)));
  $('#lyr').classList.toggle('show', w.focus === 'layers' || w.focus === 'volline' || (S.ov.layers ?? w.layers) !== 'i');   // on a phone, only where they're the subject
  $('#adjBar').hidden = w.bar !== 'adjust';
  const det = S.ov.det ?? w.det;
  $('#details').classList.toggle('open', WIN ? det === 'song' || det === 'tr' : !!det);
  if (WIN) { $('.scene-set .set-main').classList.toggle('runfocus', w.focus === 'running'); renderOptionsWin(w); renderRunList(w); renderDetailsWin(w, det); } else renderDetails(w, det);
  renderOverlay($('#setOv'), w, 'set');
  $('#btnGen').classList.toggle('nudge', S.dirty && w.gen !== '0');
}
function renderTimeline(w) {
  if (w.scene !== 'set') return;
  const det = S.ov.det ?? w.det;
  const gen = w.gen === '0' && !S.manualGen ? false : undefined;
  const reveal = w.gen === 'scroll' && !S.manualGen ? Math.min(clamp(actP * 1.9 - .05), S.revealAnim) : S.revealAnim;
  const layers = new Set((S.ov.layers ?? w.layers).split('+'));
  drawTimeline(tlSvg, S.model, {
    curve: displayCurve(w), edit: true, axis: true, marks: true, points: w.demo !== 'short', hatch: w.gen !== '0' || w.demo === 'short' || S.touched,
    clips: w.demo === 'short' ? false : gen, reveal, layers, win: WIN, tempo: w.tempo === '1', maxbpm: +w.maxbpm || 0, vol: S.vol,
    sel: det === 'song' || det === 'tr' ? S.sel : null, run: det === 'run' ? S.run : null,
    played: w.bar === 'adjust' ? 14 * 60 : 0,
    playhead: det || S.playing ? S.playhead : null,
  });
  const d = $('#det');
  if (det === 'tr') { const svg = $('#cuSvg', d); if (svg) drawCloseup(svg, S.model, S.sel.i); }
  if (det === 'song') { const svg = $('#partSvg', d), c = S.model.clips[S.sel.i]; if (svg && c) drawSongChart(svg, c.song, { part: [0, c.len / c.song.len] }); }
}
let tpPlaying = null;
function transportText() {
  const m = S.model, t = S.playhead, w = W(), ready = w.gen !== '0' && w.demo !== 'short' && m.clips.length;
  if (tpPlaying !== S.playing) { tpPlaying = S.playing; const b = $('#tpPlay'); if (WIN) b.textContent = S.playing ? 'Pause' : 'Play'; else b.innerHTML = ic(S.playing ? 'pause' : 'play'); b.setAttribute('aria-label', S.playing ? 'Pause' : 'Play'); }
  $$('#tpPlay,#tpBack,#tpFwd').forEach(b => { b.disabled = !ready; });
  if (WIN) { setText('#tpPos', ready ? positionWin(m, t) : ''); return; }
  if (!ready) { setText('#tpTime', '0:00'); setText('#tpOf', 'of 58–62 min'); setText('#tpPh', m.phases[0].name); setText('#tpNow', 'No songs yet: Generate fills the set'); setText('#tpLeft', ''); return; }
  const i = clipIndexAt(m, t), c = m.clips[i], nx = m.clips[i + 1];
  setText('#tpTime', mmss(t)); setText('#tpOf', `of ${mmss(m.setLen)}`); setText('#tpPh', m.phases[phaseIndexAt(m, t)].name);
  const now = $('#tpNow'), html = `Playing <b>${esc(c.song.title)}</b>${nx ? ` · ${esc(nx.song.title)} in ${mmss(nx.start - t)}` : ''}`;
  if (now.innerHTML !== html) now.innerHTML = html;
  setText('#tpLeft', `${mmss(m.setLen - t)} left`);
}
function renderDetails(w, det) {
  const m = S.model, el = $('#det');
  el.classList.remove('one');
  el.classList.toggle('tr', det === 'tr');
  if (!det || !m.clips.length) { el.innerHTML = ''; return; }
  if (det === 'summary') {
    const sh = shortfall(displayCurve(w)), bm = m.clips.slice(1).filter((c, k) => BEATMATCHED.has(transitionOf(m, k + 1).effective)).length;
    el.innerHTML = `<div><p class="eb">Tuesday Group</p><h4>${m.clips.length} songs · ${mmss(m.setLen)}</h4><p class="by">${S.preset ? PRESETS[S.preset].name : 'Your own curve'} · ${m.phases.length} phases</p>
      <dl class="kv"><dt>Transitions</dt><dd>${bm} beatmatched, ${m.clips.length - 1 - bm} crossfades</dd><dt>Starts at</dt><dd>10:15, ends ${clockAt(m.setLen)}</dd></dl></div>
      <div><p class="alt-h">The pool</p>${sh.length ? sh.map(s => `<p class="note-s"><b>Intensity ${s.k} short</b>: the curve needs ${Math.round(s.need / 60)} min, the pool has ${Math.round(s.have / 60)} · about ${s.songs} more songs</p>`).join('') + '<button class="mini go" type="button" tabindex="-1">Add 4 from the Catalogue</button> <button class="link" type="button" tabindex="-1">Ask Before Approximating</button>' : '<p class="note-s">The pool has enough songs at every intensity the curve needs.</p>'}</div>`;
    return;
  }
  if (det === 'run') {
    if (!S.run) { const i = Math.max(1, clipIndexAt(m, 12 * 60)); S.run = [i, Math.min(m.clips.length - 2, i + 3)]; }
    const [a, b] = S.run, c0 = m.clips[a], c1 = m.clips[b];
    el.innerHTML = `<div><p class="eb">${b - a + 1} songs · ${mmss(c0.start)} – ${mmss(c1.start + c1.len)}</p><h4>${esc(c0.song.title)} → ${esc(c1.song.title)}</h4><p class="by">${esc(m.clips.slice(a, b + 1).map(c => c.song.title).join(', '))}</p>
      <p class="note-s">${S.runMsg ? esc(S.runMsg) : `${mmss(c1.start + c1.len - c0.start)} long. The songs before and after stay.`}</p>
      <button class="mini go" type="button" data-act="regen-run" data-f="regen">${ic('sparkle')} Regenerate These Songs</button></div><div class="hide-n"><p class="alt-h">In the run</p>${m.clips.slice(a, b + 1).map(c => `<div class="alt">${chip(c.song)}<span class="tx"><span class="t">${esc(c.song.title)}</span><span class="n">${mmss(c.start)} · ${mmss(c.len)}</span></span><span></span></div>`).join('')}</div>`;
    return;
  }
  if (det === 'tr' && S.sel.kind === 'tr' && m.clips[S.sel.i] && S.sel.i > 0) {
    const i = S.sel.i, c = m.clips[i], tr = transitionOf(m, i), a = tr.a, b = tr.b, f = fadeOf(m, i);
    const kinds = kindOptions(c, tr);
    const fades = [['', `Automatic (${FADES[f === 'drawn' ? 'even' : f]})`], ...Object.entries(FADES)].map(([k, n]) => `<option value="${k}"${(c.fade || '') === k ? ' selected' : ''}>${n}</option>`).join('');
    let note;
    if (tr.fellBack) note = !hasBeat(a) || !hasBeat(b) ? `Can’t be ${KIND_A[tr.chosen]}, so it’s a crossfade: ${esc(!hasBeat(a) ? a.title : b.title)} has no steady beat.` : `Can’t be ${KIND_A[tr.chosen]}, so it’s a crossfade. ${bpmText(a.bpm)} and ${bpmText(b.bpm)} BPM are too far apart to meet halfway: each song may be stretched by at most 4%.`;
    else if (BEATMATCHED.has(tr.effective)) note = `${KIND_TEXT[tr.effective]} ${bpmText(a.bpm)} → ${bpmText((a.bpm + b.bpm) / 2)} ← ${bpmText(b.bpm)} BPM: they meet halfway.`;
    else note = KIND_TEXT[tr.effective];
    el.innerHTML = `<div style="display:flex;flex-direction:column;min-height:0"><p class="eb">Transition ${i} → ${i + 1} · ${mmss(c.start)} in the set</p><h4>${esc(a.title)} → ${esc(b.title)}</h4><p class="by">Keys: ${a.key || 'no clear key'} → ${b.key || 'no clear key'}${keysClash(a, b) ? ' · they clash here' : ''}</p>
      <div class="closeup" data-f="closeup" style="flex:1"><svg id="cuSvg"></svg></div></div>
      <div><div class="trline" data-f="kind"><label class="lbl" for="kindSel">Kind</label><select class="sel" id="kindSel">${kinds}</select></div>
      <div class="trline"><label class="lbl" for="fadeSel">Fade</label><select class="sel" id="fadeSel">${fades}</select></div>
      <p class="note-s">${note}</p>
      <p class="note-s rec" data-f="recline">${esc(recLine(tr))}${tr.effective === tr.adv.kind ? '' : ' <button class="link" type="button" data-act="use-rec">Use</button>'}</p>
      <div class="trline" data-f="trlen"><span class="lbl">Length</span><b>${mmss(c.ov)}</b><button class="mini" type="button" data-len="-5" aria-label="5 seconds shorter">−</button><button class="mini" type="button" data-len="5" aria-label="5 seconds longer">+</button>${c.ovSet != null ? '<button class="link" type="button" data-len="auto">Automatic</button>' : '<span class="muted">automatic</span>'}</div>
      <div class="trline" data-f="beats"><span class="lbl">Beats</span><button class="mini" type="button" tabindex="-1">‹</button><button class="mini" type="button" tabindex="-1">›</button></div>
      <div class="trline" data-f="trbtns"><button class="mini" type="button" data-act="play-tr">${ic('play')} Play Transition</button><button class="mini hide-n" type="button" tabindex="-1">Play from the Ramp</button><button class="link" type="button" data-act="reset-tr">Reset to Automatic</button></div></div>`;
    return;
  }
  const i = Math.min(Math.max(0, S.sel.i), m.clips.length - 1);
  S.sel = { kind: 'clip', i };
  const c = m.clips[i], s = c.song, target = avgCurve(m.curve, c.start / m.setLen, (c.start + c.len) / m.setLen);
  const inSet = new Set(m.clips.map(x => x.song.id));
  const alts = SONGS.filter(x => !inSet.has(x.id)).map(x => ({ s: x, d: Math.abs(level(x) - target) })).sort((p, q) => p.d - q.d).slice(0, 4);
  const fit = d => d <= .6 ? 'good fit' : d <= 1.4 ? 'fair fit' : 'poor fit';
  const delta = x => { const dd = x.len - c.len; return Math.abs(dd) < 10 ? 'same length' : `${dd > 0 ? '+' : '−'}${mmss(Math.abs(dd))}`; };
  el.innerHTML = `<div><p class="eb">Song ${i + 1} of ${m.clips.length}</p><h4>${esc(s.title)}</h4><p class="by">${esc(s.artist)} · ${mmss(c.start)} – ${mmss(c.start + c.len)}</p>
      <div class="partchart" data-f="partchart"><svg id="partSvg"></svg></div>
      <dl class="kv"><dt>Intensity</dt><dd>${chip(s)} <span class="muted">${s.rated ? 'your rating' : 'automatic'}</span></dd><dt>Tempo</dt><dd>${hasBeat(s) ? `${bpmText(s.bpm)} BPM · ${RHYTHM[s.rhythm].toLowerCase()}` : 'no steady beat'}</dd></dl>
      <div class="trline" data-f="pin"><label class="cb${c.pinned ? ' on' : ''}" data-act="pin"><i></i>Pinned</label><span class="cb"><i></i>After the intro</span><button class="link" type="button" tabindex="-1">Remove from Set</button></div></div>
    <div data-f="alts"><p class="alt-h">Alternatives for this place</p>
      <div class="alt">${chip(s)}<span class="tx"><span class="t">${esc(s.title)}</span><span class="n">${fit(Math.abs(level(s) - target))} · now in the set</span></span><span class="cur">current</span></div>
      ${alts.map(x => `<div class="alt">${chip(x.s)}<span class="tx"><span class="t">${esc(x.s.title)}</span><span class="n">${fit(x.d)} · ${delta(x.s)}</span></span><button class="mini" type="button" data-swap="${x.s.id}">Swap</button></div>`).join('')}</div>`;
}

/* ----- The Windows windows (tutorial-windows.html) -----
   The same set and songs, drawn as the Windows app lays them out: options in rows over the timeline,
   the running order under it, the selected song or transition below that, and its controls in rows. */
const wb = (t, extra = '') => `<button class="wb" type="button" tabindex="-1"${extra}>${esc(t)}</button>`;
const wf = (t, grey, raw) => `<span class="wf${grey ? ' grey' : ''}">${raw ? t : esc(t)}</span>`;
const wc = (t, f) => `<span class="wc"${f ? ` data-f="${f}"` : ''}>${esc(t)}</span>`;
const wk = (t, on, extra = '') => `<span class="wk${on ? ' on' : ''}"${extra}><i></i>${esc(t)}</span>`;
const wrow = (label, ctl, f) => `<div class="i-row"${f ? ` data-f="${f}"` : ''}><span>${esc(label)}</span><span class="i-ctl">${ctl}</span></div>`;
function renderInspectorWin(w, sel) {
  const ids = [...sel], el = $('#inspIn');
  if (ids.length > 1) {
    const ss = ids.map(i => SONGS[i]);
    el.innerHTML = `<div data-f="i-head"><h4>${ss.length} songs</h4><p class="by" translate="no">${esc(ss.map(s => s.title).join(', '))}</p></div>
      <div class="i-group" data-f="i-info"><h5>Info</h5>${wrow('Artist', wf('Several', true))}${wrow('Album', wf('Several', true))}<p class="by">Type one and press Enter to set it for every selected song.</p></div>`;
    return;
  }
  const s = SONGS[ids[0] ?? 0], mode = w.imode, lang = /\(/.test(s.words) ? s.words.match(/\((.*)\)/)[1] : '';
  el.innerHTML = `<div data-f="i-head"><h4>${nt(s.title)}</h4></div>
    <div class="i-player" data-f="i-player">${wb('Play')}${wb('−15 s')}${wb('+15 s')}<span class="sp"></span><span data-f="i-sep" class="i-sep"><span>Hear:</span><span class="segm"><button class="on" type="button" tabindex="-1">Both</button><button type="button" tabindex="-1">Vocals</button><button type="button" tabindex="-1">Music</button></span></span></div>
    <div class="i-chart" data-f="i-chart"><svg id="inspChart"></svg></div>
    <div class="i-ctl" data-f="i-parts" style="margin-bottom:8px">${mode === 'leave' ? wb('Edit This Song') + wb('Save as New Song…') + wb('Play the Whole Song') : wb('Leave Out Parts…')}</div>
    <div class="i-group" data-f="i-class"><h5>Classification</h5>
      ${wrow('Rhythm', wc(`Automatic (${RHYTHM[s.rhythm]})`))}
      <div data-f="i-bpm">${wrow('BPM', wf(hasBeat(s) ? `Detected (${bpmText(s.bpm)})` : 'Detected (–)', true) + wb('Tap'))}${wrow('', wb('½') + wb('×2') + wb('Detected'))}${wrow('', wk('Moved by half a beat'))}${wrow('', wk('Fine in a set with a lower maximum'))}</div>
      ${wrow('Intensity', (s.rated ? wf(String(s.rated)) : wf(`Automatic (${s.auto})`, true)) + wb('Confirm'))}
      ${wrow('Direction', wc(`Automatic (${DIRECTION[s.dir][1]})`), 'i-dir')}
      ${wrow('Key', wc(s.key ? `Automatic (${s.key})` : 'No Clear Key'), 'i-key')}
      <div data-f="i-words">${wrow('Vocals', wc(s.vocals))}${wrow('Words', wc(s.words.replace(/ \(.*\)/, '')))}${wrow('Language', `<span class="muted">${lang ? `<span>${esc(lang)}, from MusicBrainz</span>` : '<span>Unknown</span>'}</span>${wb('Look Up Again')}${wb('Listen')}`)}</div>
    </div>
    <div class="i-group" data-f="i-markers"><h5>Markers</h5>
      ${wrow('Intro ends', wf(`Automatic (${mmss(s.intro)})`, true) + wb('Now') + wb('↺'))}
      ${wrow('Outro starts', wf(`Automatic (${mmss(s.outro)})`, true) + wb('Now') + wb('↺'))}
      ${wrow('Use from', wf('Start', true) + wb('Now') + wb('↺'))}
      ${wrow('Use until', wf('End', true) + wb('Now') + wb('↺'))}
      ${wrow('Use only', wc('The Whole Song'))}
      ${wrow('', wb('All Markers to Automatic'))}
    </div>
    <div class="i-group" data-f="i-level"><h5>Level</h5>${wrow('Level', '<span class="slider"><i style="left:50%"></i></span>' + wb('↺'))}<p class="by">−6 to +6 dB, in steps of 0.5 dB</p></div>
    <div class="i-group" data-f="i-tags"><h5>Tags</h5>${wrow('Tags', s.tags ? wf(`<span translate="no">${esc(s.tags)}</span>`, false, true) : wf('e.g. drumming, chant, heart', true))}
      <p class="by"><span>Character: ${esc(s.character)}</span><br><span>Loudness: ${s.lufs.toFixed(1)} LUFS · peak −1.2 dBTP</span></p></div>
    <div class="i-group" data-f="i-info"><h5>Info</h5>${wrow('Title', wf(nt(s.title), false, true))}${wrow('Artist', wf(nt(s.artist), false, true))}${wrow('Album', wf(nt(s.album || ''), s.albumGrey, true))}${wrow('', wb('Revert to File Info') + wb('Reset to Automatic'))}</div>
    <div class="i-group" data-f="i-copies"><h5>Other Copies</h5>${s.id === 10 ? `${wrow('MP3', '<span class="muted">320 kbps · <span translate="no">Wolf Totem.mp3</span></span>')}${wrow('', wb('These Are Different Songs'))}` : '<p class="by">None</p>'}</div>`;
  drawSongChart($('#inspChart'), s, { markers: !mode, leave: mode === 'leave' ? [.42, .53] : null });
}
function renderPoolWin(w) {
  const inSet = new Set(S.model.clips.map(c => c.song.id)), fastOn = w.maxbpm !== '0';
  setHTML('#poolList', SONGS.map(s => {
    const req = S.required.has(s.id), fast = fastOn && s.bpm > +w.maxbpm;
    const notes = fast ? `<span class="red">too fast</span> ${bpmText(s.bpm)}` : s.sets ? `<span>also in ${s.sets} ${s.sets > 1 ? 'sets' : 'set'}</span>` : '';
    return `<div class="prow" data-req="${s.id}" role="button" aria-pressed="${req}"><span class="mk">${req ? '✔' : inSet.has(s.id) ? '·' : ''}</span><span class="t">${nt(s.title)}</span><span class="c-int">${chip(s)}</span><span class="notes">${notes}</span></div>`;
  }).join(''));
}
function renderOptionsWin(w) {
  const mx = w.maxbpm !== '0' ? w.maxbpm : '';
  setHTML('#wMax', mx ? esc(mx) : '<span class="grey">No limit</span>');
  $('#wTempo')?.classList.toggle('on', w.tempo === '1');
  setText('#wStd', stdLabel(stdNow()));
}
function positionWin(m, t) {   // "12:30 of 58:12 · Wake Up – Äl Jawala · next: Storm in 42 s"
  const i = clipIndexAt(m, t), c = m.clips[i], nx = m.clips[i + 1], left = nx ? nx.start - t : Infinity;
  return (G() ? `${mmss(t)} von ${mmss(m.setLen)}` : `${mmss(t)} of ${mmss(m.setLen)}`) + ` · ${c.song.title} – ${c.song.artist}`
    + (left < 60 ? (G() ? ` · als Nächstes: ${nx.song.title} in ${Math.round(left)} s` : ` · next: ${nx.song.title} in ${Math.round(left)} s`) : '');
}
function renderRunList(w) {
  const el = $('#runList'); if (!el) return;
  const m = S.model, det = S.ov.det ?? w.det, ready = (w.gen !== '0' || S.manualGen) && w.demo !== 'short' && m.clips.length;
  const head = '<div class="rl rl-h"><span>#</span><span>Starts</span><span>Song or transition</span><span class="num">BPM</span><span class="c-int">Intensity</span><span class="num">Length</span></div>';
  const rows = [];
  if (ready) m.clips.forEach((c, i) => {
    if (i) {
      const tr = transitionOf(m, i), on = det === 'tr' && S.sel.kind === 'tr' && S.sel.i === i;
      rows.push(`<div class="rl tr${on ? ' sel' : ''}" data-tr="${i}"><span></span><span class="num">${mmss(c.start)}</span><span>↳ <span>${tr.auto ? `${KINDS[tr.effective]} (automatic)` : KINDS[tr.effective]}</span></span><span></span><span></span><span class="num">${mmss(c.ov)}</span></div>`);
    }
    const on = det === 'song' && S.sel.kind === 'clip' && S.sel.i === i;
    rows.push(`<div class="rl${on ? ' sel' : ''}" data-clip="${i}"><span class="num">${i + 1}</span><span class="num">${mmss(c.start)}</span><span>${c.pinned ? '📌 ' : ''}${nt(`${c.song.title} – ${c.song.artist}`)}</span><span class="num">${hasBeat(c.song) ? bpmText(c.song.bpm) : ''}</span><span class="c-int">${chip(c.song)}</span><span class="num">${mmss(c.len)}</span></div>`);
  });
  setHTML(el, `${head}<div class="rl-body">${rows.join('')}</div>`);
  const s = $('.rl.sel', el), b = $('.rl-body', el);
  if (s && b) { const top = s.offsetTop - b.offsetTop; if (top < b.scrollTop || top > b.scrollTop + b.clientHeight - 20) b.scrollTop = top - b.clientHeight / 2 + 10; }
}
function renderDetailsWin(w, det) {
  const m = S.model, el = $('#det');
  el.className = `det w${det === 'tr' ? ' tr' : ''}`;
  let d = '', r1 = '', r2 = '', st = '';
  const none = !m.clips.length || ((w.gen === '0' && !S.manualGen) || w.demo === 'short');
  if (det === 'summary' || w.demo === 'short') {
    const sh = shortfall(displayCurve(w));
    st = sh.length ? sh.map(s => `<span>Intensity ${s.k}: the curve needs ${mmss(s.need)}, the pool has ${mmss(s.have)}, about ${s.songs} more songs.</span>`).join('<br>') : '<span>The pool isn’t short of any intensity.</span>';
  } else if (none) {
    st = '<span>Generate fills the set with songs from the pool.</span>';
  } else if (det === 'run') {
    if (!S.run) { const i = Math.max(1, clipIndexAt(m, 12 * 60)); S.run = [i, Math.min(m.clips.length - 2, i + 3)]; }
    const [a, b] = S.run, c0 = m.clips[a], c1 = m.clips[b], end = c1.start + c1.len;
    st = `<span class="ws-run">${S.runMsg ? `<span>${esc(S.runMsg)}</span>` : `<span>${b - a + 1} songs</span> · <span>${mmss(c0.start)} – ${mmss(end)}</span> · <span>${mmss(end - c0.start)}</span>`}</span><button class="wb" type="button" data-act="regen-run" data-f="regen">Regenerate These Songs</button>`;
  } else if (det === 'tr' && S.sel.kind === 'tr' && m.clips[S.sel.i] && S.sel.i > 0) {
    const i = S.sel.i, c = m.clips[i], tr = transitionOf(m, i), a = tr.a, b = tr.b, f = fadeOf(m, i), as = tr.effective === tr.adv.kind;
    const fades = [['', `Automatic (${FADES[f === 'drawn' ? 'even' : f]})`], ...Object.entries(FADES)].map(([k, n]) => `<option value="${k}"${(c.fade || '') === k ? ' selected' : ''}>${n}</option>`).join('');
    const meet = BEATMATCHED.has(tr.effective) ? `<span>${KINDS[tr.effective]}, meeting at ${bpmText((a.bpm + b.bpm) / 2)} BPM</span>` : '<span>Both play as recorded</span>';
    d = `<div class="cu-cap">${meet}</div><div class="closeup" data-f="closeup"><svg id="cuSvg"></svg></div>`;
    const mid = tr.effective === 'sweep' ? `<span class="wgrp"><span class="lbl">Sweep:</span>${wc(tr.adv.dir || 'Both')}</span>`
      : tr.effective === 'bass' || tr.effective === 'eq' ? `<span class="wgrp"><span class="lbl">Swap:</span>${wb('◀')}${wb('▶')}</span>`
      : `<span class="wgrp"><span class="lbl">Fade:</span><select class="wsel" id="fadeSel">${fades}</select></span>`;
    r1 = `<span class="wgrp" data-f="kind"><span class="lbl">Transition:</span><select class="wsel" id="kindSel">${kindOptions(c, tr)}</select></span>${mid}<span class="wgrp" data-f="trlen"><span class="lbl">Length ${mmss(c.ov)}</span><button class="wb" type="button" data-len="-5">−5 s</button><button class="wb" type="button" data-len="5">+5 s</button><button class="wb" type="button" data-len="auto"${c.ovSet == null ? ' disabled' : ''}>Automatic</button></span><span class="wgrp" data-f="beats"><span class="lbl">Beats</span>${wb('◀')}${wb('▶')}</span>`;
    r2 = `<span class="wgrp" data-f="trbtns"><button class="wb" type="button" data-act="play-tr">${S.playing ? 'Pause Transition' : 'Play Transition'}</button><button class="wb hide-l" type="button" tabindex="-1">Play from the Ramp</button><button class="wb" type="button" data-act="reset-tr">Reset to Automatic</button><button class="wb" type="button" data-act="use-rec" data-f="userec"${as ? ' disabled' : ''}>Use Recommended</button></span>`;
    let note;
    if (tr.fellBack) note = !hasBeat(a) || !hasBeat(b) ? `Can’t be ${KIND_A[tr.chosen]}, so it’s a crossfade. ${(!hasBeat(a) ? a : b).title} has no beat to match, or its beats aren’t tracked yet.` : `Can’t be ${KIND_A[tr.chosen]}, so it’s a crossfade: ${bpmText(a.bpm)} and ${bpmText(b.bpm)} BPM are too far apart to meet halfway.`;
    else note = KIND_TEXT[tr.effective];
    st = `<span translate="no">${esc(G() ? noteDE(tr) : note)}</span><br><span data-f="recline" translate="no">${esc(G() ? recLineDE(tr) : recLine(tr))}</span>`;
  } else if (det === 'song') {
    const i = Math.min(Math.max(0, S.sel.i), m.clips.length - 1); S.sel = { kind: 'clip', i };
    const c = m.clips[i], s = c.song, target = avgCurve(m.curve, c.start / m.setLen, (c.start + c.len) / m.setLen), inSet = new Set(m.clips.map(x => x.song.id));
    const alts = SONGS.filter(x => !inSet.has(x.id)).map(x => ({ s: x, d: Math.abs(level(x) - target) })).sort((p, q) => p.d - q.d).slice(0, 4);
    const pick = Math.min(S.altPick ?? 0, alts.length - 1);
    d = `<div class="partchart" data-f="partchart"><svg id="partSvg"></svg></div>
      <div class="walts" data-f="alts"><div class="wa wa-h"><span>Would fit here</span><span class="c-int">Intensity</span><span class="num">Length</span></div>${alts.map((x, k) => `<div class="wa${k === pick ? ' sel' : ''}" data-act="pick" data-i="${k}"><span>${nt(x.s.title)}</span><span class="c-int">${chip(x.s)}</span><span class="num">${mmss(x.s.len)}</span></div>`).join('')}
      <div class="wa-foot"><span class="sp"></span>${alts[pick] ? `<button class="wb" type="button" data-swap="${alts[pick].s.id}" data-f="swapin">Swap In</button>` : ''}</div></div>`;
    r1 = `<b class="ws-title" translate="no">${esc(s.title)}</b><span class="wgrp" data-f="pin">${wk('Pinned', c.pinned, ' data-act="pin" role="button"')}${wb('◀ Earlier')}${wb('Later ▶')}${wb('Remove from Set')}</span>${wk('After the intro')}`;
    const gain = Math.round((-16 - s.lufs) * 2) / 2;
    st = `<span translate="no">${esc(s.title)} – ${esc(s.artist)}</span> · ${hasBeat(s) ? `${bpmText(s.bpm)} BPM · ` : ''}<span>intensity ${level(s).toFixed(1)}</span> · <span>${gain >= 0 ? `raised by ${Math.abs(gain).toFixed(1)} dB (${s.lufs.toFixed(1)} LUFS)` : `lowered by ${Math.abs(gain).toFixed(1)} dB (${s.lufs.toFixed(1)} LUFS)`}</span>`;
  } else {
    st = `<span>${m.clips.length} songs</span> · ${mmss(m.setLen)}`;
  }
  setHTML(el, d); setHTML('#wSel', r1); setHTML('#wSel2', r2); setHTML('#wStatus', st);
}
// The two texts in a transition's status that are built from parts, in German
const CRITERIA_DE = [null, 'kein Beat in beiden', 'Tempi zu weit auseinander', 'Tonarten beißen sich', 'ein Beat beginnt', 'ein Beat endet', 'starker Bass in beiden', 'Gesang in beiden', 'Intensität steigt stark', 'Intensität fällt stark'];
function recLineDE(tr) {
  const r = tr.adv, l = r.kind === 'sweep' ? `${KINDS_DE.sweep} ${r.dir === 'In' ? 'Eingehend' : 'Ausgehend'}` : KINDS_DE[r.kind];
  const list = r.why.map(n => `${n} (${CRITERIA_DE[n]})`), why = r.why.length ? `wegen ${list.length > 1 ? `${list.slice(0, -1).join(', ')} und ${list[list.length - 1]}` : list[0]}` : 'Beats in beiden, die Tempi treffen sich, nichts spricht dagegen';
  return `${tr.effective === r.kind ? 'Wie empfohlen' : 'Empfohlen'}: ${l}, ${why}.`;
}
function noteDE(tr) {
  const a = tr.a, b = tr.b, A = { cross: 'ein Crossfade', blend: 'ein Beatmatch-Blend', bass: 'ein Bass-Swap', eq: 'ein EQ-Blend', sweep: 'ein Filter-Sweep' };
  if (tr.fellBack) return !hasBeat(a) || !hasBeat(b) ? `Kann kein ${A[tr.chosen].slice(4)} sein, also ist es ein Crossfade. ${(!hasBeat(a) ? a : b).title} hat keinen Beat zum Angleichen, oder seine Beats sind noch nicht erfasst.` : `Kann kein ${A[tr.chosen].slice(4)} sein, also ist es ein Crossfade: ${bpmText(a.bpm)} und ${bpmText(b.bpm)} BPM liegen zu weit auseinander, um sich in der Mitte zu treffen.`;
  return { cross: 'Ein Song blendet aus, während der nächste einblendet. Passt zu jeder Musik.', blend: 'Ein Crossfade, bei dem die Beats beider Songs aufeinanderliegen.', bass: 'Mit angeglichenen Beats, und immer nur ein Song hat den Bass. Der Bass wechselt auf einem Beat.', eq: 'Mit angeglichenen Beats, und die sanfteste Übergabe: erst wechseln die Höhen, dann die Mitten, dann der Bass.', sweep: 'Ein steigender Filter dünnt den ausgehenden Song aus, öffnet den kommenden oder beides.' }[tr.effective];
}
const MENUS_WIN = {
  cat: { pos: 'left:72px;top:104px', items: [mi('This PC — 31 songs', 'ck'), mi('Music Drive — 7 songs'), mi('Tuesday Selection — 12 songs')] },
  file: { pos: 'left:4px;top:50px', items: [mi('Add Folder…'), mi('Add Songs…'), mi('Look for New Songs'), '<hr>', mi('New Set'), mi('Open Set…'), '<hr>', mi('Export as CSV…'), mi('Add Folder Not in Another Catalogue…', 'hl'), '<hr>', mi('Settings…'), '<hr>', mi('Exit')] },
  catx: { pos: 'left:250px;top:104px', items: [mi('New Catalogue…'), mi('Rename “This PC”…'), mi('Delete “This PC”…')] },
  ctx: { pos: 'left:26%;top:132px', items: [mi('Rhythm', 'sub'), mi('Intensity', 'sub'), mi('Direction', 'sub'), mi('Vocals', 'sub'), mi('Words', 'sub'), '<hr>', mi('Confirm Intensity'), mi('Reset to Automatic'), mi('Markers to Automatic'), '<hr>', mi('Edit Title…'), mi('Set Artist…'), mi('Set Album…'), mi('Revert to File Info'), mi('Re-analyse'), mi('Double BPM'), mi('Halve BPM'), mi('Use Detected BPM'), '<hr>', mi('Copy to Catalogue', 'sub hl'), mi('Move to Catalogue', 'sub'), mi('Show in Explorer'), mi('Remove from Catalogue')] },
  phase: { pos: 'left:40%;top:156px', items: [mi('Phase Rules…'), mi('Add Phase Here'), mi('Rename “Breakthrough”…'), mi('Regenerate This Phase'), '<hr>', mi('Remove Phase')] },
  clipctx: { pos: 'left:42%;top:42%', items: [mi('Regenerate This Song'), '<hr>', mi('Remove from Set')] },
  poolctx: { pos: 'left:96px;top:150px', items: [mi('Use', 'sub hl'), mi('Position in Set…'), mi('Repeats', 'sub'), mi('It’s Fine, Include It'), '<hr>', mi('Add to End of Set'), mi('Place After the Selected Song'), '<hr>', mi('Remove from Pool')] },
};
function optionsMenuWin() {
  const it = (t, cls, f) => `<div class="${cls || ''}"${f ? ` data-f="${f}"` : ''}>${esc(t)}</div>`;
  return `<div class="menu" data-f="menu" style="right:84px;top:118px">${it('Transitions…', '', 'o-translist')}<hr>${it('Starts At 10:15…', '', 'o-clock')}<hr>${it('Group: Tuesday Group', 'sub', 'o-group')}<hr>${it('Pre Loop (2)', 'sub', 'o-loops')}${it('Post Loop (1)', 'sub')}<hr>${it('Key Fit: Some', 'sub', 'o-keys')}${it('Understood Words: Include', 'sub', 'o-words')}<hr>${it('Cut Songs to Follow the Curve', 'ck', 'o-songs')}${it('Shortest Time a Cut Song Plays Alone: 90 s', 'sub')}<hr>${it('Plan in Minutes', '', 'o-length')}${it('Phase Minutes…', 'off')}<hr>${it('Fade Shape', 'sub', 'o-fades')}${it('End with a Fade')}${it('Reset Volume')}${it('End Fade Length', 'sub')}${it('End Fade Shape', 'sub')}</div>`;
}
function curveMenuWin() {
  return `<div class="menu" data-f="menu" style="right:8px;top:118px">${Object.entries(PRESETS).map(([k, p]) => `<div class="${S.preset === k ? 'ck' : ''}" data-preset="${k}" role="button" tabindex="0">${p.name}</div>`).join('')}<hr>${mi('Tuesday Arc')}${mi('Morning Yoga')}<hr>${mi('Save as Template…')}${mi('Manage Templates', 'sub')}</div>`;
}
function sheetWin(name) {
  const D = (title, body, b) => `<div class="sheet-l" data-f="sheet"><div class="sheet-in"><h5>${title}</h5>${body}${b}</div></div>`;
  const p = t => `<p class="sub">${t}</p>`;
  switch (name) {
    case 'settings': return D('Settings', [
      og('set-trans', '', wrow('Transitions in new sets:', wc('Recommended')) + p('A set keeps the kind it was made with; change it in the set, or a transition’s own.')),
      og('set-preview', '', wrow('', wk('Warn when a live change leaves the length range', true)) + wrow('Preview output:', wc('Headphones'))),
      og('set-group', '', wrow('Songs a group had are fresh again:', wc('After 8 weeks'))),
      og('set-update', '', wrow('', wk('Check for updates automatically', true))),
      og('set-ask', '', wrow('', wk('Ask after moving songs to another catalogue', true)) + wrow('', wk('Offer to change a folder’s other songs too', true))),
      og('set-lang', '', wrow('', wk('Look up song languages online', true)) + wrow('Understood languages:', '<span class="muted">English, German</span>') + wrow('Language model:', '<span class="muted">Not downloaded</span>') + wrow('Vocals and music model:', '<span class="muted">80 MB</span>' + wb('Remove'))),
    ].join(''), btns(sbtn('Close', 1)));
    case 'update': return D('Faden 0.9.13 is available', p('You have 0.9.12. Install it now? Faden closes, installs it and starts again.') + p('What’s New in Faden shows what changed.'), btns(sbtn('Install', 1), sbtn('Later'), sbtn('Skip This Version')));
    case 'shortq': return D('The pool is short of intensity 6', p('Intensity 6: the curve needs 24:00, the pool has 3:10, about 4 more songs.') + p('Approximate lets the nearest intensities the pool has stand in, and marks those songs. The set remembers it.') + p('<b>Approximate now?</b>') + p('Yes: approximate. No: add 4 songs from the catalogue at these intensities to the pool first.'), btns(sbtn('Yes', 1), sbtn('No'), sbtn('Cancel')));
    case 'exportsheet': return D('Export…', p('Faden asks where to save the file, in the format chosen next to Export….') + p('A tracklist is saved next to it, as text and as a spreadsheet (CSV).'), btns(sbtn('OK', 1)));
  }
  return null;
}

/* ----- The live view ----- */
function liveReady() { LV.model = cloneModel(S.model.clips.length ? S.model : (regenerate(false), S.model)); Object.assign(LV, { state: 'ready', playing: false, t: 0, talk: false, faded: false, msg: null, undo: null, sheet: null }); }
function renderLive() {
  if (!LV.model) return;
  const ready = LV.state === 'ready', play = $('#lvPlay'), w = W();
  $('.scene-live').classList.toggle('ready', ready);
  liveText();
  drawTimeline(lvSvg, LV.model, { marks: true, playhead: LV.t, dim: LV.talk || LV.faded, win: WIN });
  play.classList.toggle('start', ready);
  play.innerHTML = ready ? 'Start' : WIN ? (LV.playing ? 'Pause' : 'Play') : ic(LV.playing ? 'pause' : 'play');
  play.setAttribute('aria-label', ready ? 'Start' : LV.playing ? 'Pause' : 'Play');
  if (WIN) play.setAttribute('translate', ready ? 'no' : 'yes');   // Start is Start in German too
  $('#lvPre').hidden = !(ready && w.preloop === '1');
  $$('.lv-need').forEach(b => { b.disabled = ready; });
  $('#lvTalk').classList.toggle('on', LV.talk);
  $('#lvFade').classList.toggle('on', LV.faded);
  $('#lvEnd').hidden = ready;
  renderSheet();
}
function liveText() {
  const m = LV.model, t = LV.t, i = clipIndexAt(m, t), c = m.clips[i], nx = m.clips[i + 1];
  const pi = phaseIndexAt(m, t), phEnd = pi < m.phases.length - 1 ? m.phases[pi + 1].x * m.setLen : m.setLen;
  if (WIN) { setHTML('#lvPhase', `<span>${esc(m.phases[pi].name)}</span> · <span>${mmss(phEnd - t)} LEFT</span>`); setHTML('#lvLeft', `<span>${mmss(m.setLen - t)} left of ${mmss(m.setLen)}</span> · <span>ends ${clockAt(m.setLen)}</span>`); }
  else { setText('#lvPhase', `${m.phases[pi].name} · ${mmss(phEnd - t)} left`); setText('#lvLeft', `${mmss(m.setLen - t)} left of ${mmss(m.setLen)} · ends ${clockAt(m.setLen)}`); }
  setText('#lvBig', mmss(t));
  setText('#lvClock', clockAt(t));
  setText('#lvSub', `${m.clips.length} songs · ${mmss(m.setLen)}`);
  setText('#lvNow', c.song.title); setText('#lvNowA', c.song.artist);
  setText('#lvNextEb', nx ? (WIN ? `NEXT · IN ${mmss(nx.start - t)}` : `Next · in ${mmss(nx.start - t)}`) : 'Last song');
  setText('#lvNext', nx ? nx.song.title : '');
  if (LV.undo && t >= LV.undo.until) LV.undo = null;
  setText('#lvMsgT', LV.state === 'ready' ? (W().preloop === '1' ? 'Ready. Pre Loop plays while everyone settles.' : 'Ready. The room hears nothing until you press Start.') : LV.msg ? LV.msg(t) : '');
  $('#lvUndo').hidden = !LV.undo;
}
function stretch(m, t0, D, oldLen) {
  const newLen = oldLen + D, y0 = curveAt(m.curve, t0 / oldLen), out = []; let done = false;
  for (const [x, y] of m.curve) { const T = x * oldLen; if (!done && T > t0) { out.push([t0 / newLen, y0], [(t0 + D) / newLen, y0]); done = true; } out.push([(T <= t0 ? T : T + D) / newLen, y]); }
  m.curve = out;
  m.phases = m.phases.map(p => { const T = p.x * oldLen; return { ...p, x: (T <= t0 ? T : T + D) / newLen }; });
}
function compress(m, t0, d, oldLen) {
  if (d <= 0) return;
  const newLen = oldLen - d, y1 = curveAt(m.curve, (t0 + d) / oldLen), out = []; let added = false;
  for (const [x, y] of m.curve) { const T = x * oldLen; if (T < t0) out.push([T / newLen, y]); else if (T >= t0 + d) { if (!added) { out.push([t0 / newLen, y1]); added = true; } out.push([(T - d) / newLen, y]); } }
  m.curve = out.map(([x, y]) => [clamp(x), y]);
  m.phases = m.phases.map(p => { const T = p.x * oldLen; return { ...p, x: clamp((T < t0 ? T : T < t0 + d ? t0 : T - d) / newLen) }; });
}
function proposeProlong(min) {
  const m = cloneModel(LV.model), t = LV.t, i = clipIndexAt(m, t), lvl = curveAt(m.curve, t / m.setLen), used = new Set(m.clips.map(c => c.song.id));
  const cands = SONGS.filter(s => !used.has(s.id)).sort((a, b) => Math.abs(level(a) - lvl) - Math.abs(level(b) - lvl) || a.id - b.id);
  const add = []; let total = 0;
  for (const s of cands) { if (total >= min * 60 - 40) break; if (add.length && total + s.len - 30 > min * 60 + 150) continue; add.push(newClip(s)); total += s.len - 30; }
  if (!add.length) return null;
  const oldLen = m.setLen, t0 = m.clips[i].start + m.clips[i].len - 30;
  m.clips.splice(i + 1, 0, ...add); layout(m); stretch(m, t0, m.setLen - oldLen, oldLen);
  return { model: m, heard: m.clips[i + 1].start, comes: add.map(c => c.song), goes: [], after: m.clips[i].song };
}
function proposeShorten(min) {
  const m = cloneModel(LV.model), t = LV.t, i = clipIndexAt(m, t), pi = phaseIndexAt(m, t), phaseOf = c => phaseIndexAt(m, c.start + c.len / 2), order = [];
  for (let p = pi; p < m.phases.length; p++) { const inP = m.clips.map((c, j) => j).filter(j => j > i && j < m.clips.length - 1 && phaseOf(m.clips[j]) === p).reverse(); order.push(...inP.slice(0, Math.max(0, inP.length - (p === pi ? 0 : 1)))); }
  const drop = []; let removed = 0;
  for (const j of order) { if (removed >= min * 60 - 60) break; drop.push(j); removed += m.clips[j].len - m.clips[j].ov; }
  if (!drop.length) return null;
  const first = Math.min(...drop), goes = [];
  drop.sort((a, b) => b - a).forEach(j => { const before = m.setLen, t0 = m.clips[j].start; goes.unshift(m.clips[j].song); m.clips.splice(j, 1); layout(m); compress(m, t0, before - m.setLen, before); });
  return { model: m, heard: (m.clips[first] || m.clips[m.clips.length - 1]).start, comes: [], goes };
}
function proposeWrap() {
  const m = cloneModel(LV.model), t = LV.t, i = clipIndexAt(m, t), pi = phaseIndexAt(m, t);
  if (pi >= m.phases.length - 1) return null;
  const nextStart = m.phases[pi + 1].x * m.setLen, oldLen = m.setLen, drop = [];
  for (let j = i + 1; j < m.clips.length - 1; j++) if (m.clips[j].start + m.clips[j].len / 2 < nextStart) drop.push(j);
  const goes = drop.map(j => m.clips[j].song);
  drop.reverse().forEach(j => m.clips.splice(j, 1));
  const c = m.clips[i], nx = m.clips[i + 1];
  if (!nx) return null;
  nx.ovSet = 45;
  const end = t + 60 + 45; if (c.len > end - c.start) c.len = Math.max(t - c.start + 10, end - c.start);
  layout(m); compress(m, t + 60, oldLen - m.setLen, oldLen);
  m.phases[pi + 1] = { ...m.phases[pi + 1], x: clamp((nx.start + nx.ov / 2) / m.setLen, m.phases[pi].x + .01, (m.phases[pi + 2]?.x ?? 1) - .01) };
  return { model: m, heard: nx.start, comes: [], goes, phase: m.phases[pi + 1].name };
}
function proposeNext() {
  const m = cloneModel(LV.model), t = LV.t, i = clipIndexAt(m, t), c = m.clips[i], nx = m.clips[i + 1];
  if (!nx || nx.start <= t + 20) return null;
  const oldLen = m.setLen; c.len = Math.max(t - c.start + 5, t + 20 + nx.ov - c.start);
  layout(m); compress(m, t + 20, oldLen - m.setLen, oldLen);
  return { model: m, heard: m.clips[i + 1].start, comes: [], goes: [], next: nx.song };
}
const titles = list => list.map(s => s.title).join(', ');
const heardIn = at => t => (t < at ? `heard in ${mmss(at - t)}` : 'playing now');
function applyLive(r, msg) { LV.undo = { model: LV.model, until: r.heard }; LV.model = r.model; LV.msg = msg; LV.sheet = null; invalidate('live'); }
function sayLive(text) { LV.msg = () => text; invalidate('live'); }
const lopt = (act, icon, title, text) => `<button class="opt" type="button" data-sh="${act}">${ic(icon)}<span><b>${title}</b><span>${text}</span></span></button>`;
function renderSheet() {
  const el = $('#lvSheet'), sh = LV.sheet;
  el.hidden = !sh;
  if (!sh) { el.innerHTML = ''; return; }
  let h;
  if (sh === 'menu') h = `<h5>Change</h5><p class="sub">Nothing changes in the music until you confirm.</p>${lopt('prolong', 'plusc', 'Prolong', 'Stay at this level for longer: songs are added after the one playing.')}${lopt('shorten', 'minusc', 'Shorten', 'Songs go from the end of this phase, and from later phases if needed.')}${lopt('wrap', 'next', 'Wrap Up Phase', 'Within about a minute, a longer transition into the next phase.')}${lopt('changeset', 'setwin', 'Change the Set', 'Adjust the curve, songs and phases while the music goes on.')}<div class="lsbtns"><button class="sb" type="button" data-sh="close">Cancel</button></div>`;
  else if (sh === 'changeset') h = `<h5>Change the Set</h5><p class="sub">This switches to the set window while the music goes on. What has played is locked; everything after it can change. The room hears the set as it was until you adjust the running set and confirm.</p><div class="lsbtns"><button class="sb" type="button" data-sh="menu">Back</button></div>`;
  else if (sh === 'end') h = `<h5>End the session?</h5><p class="sub">The music stops. The set you prepared stays as it is.</p><div class="lsbtns"><button class="sb" type="button" data-sh="close">Cancel</button><button class="sb red" type="button" data-sh="end-yes">End Session</button></div>`;
  else { const r = sh.result; h = !r ? `<h5>${sh.title}</h5><p class="sub">${sh.none}</p><div class="lsbtns"><button class="sb" type="button" data-sh="menu">Back</button></div>` : `<h5>${sh.title}</h5><p class="sub">Nothing changes in the music until you confirm.</p><dl class="ovw"><dt>Heard</dt><dd>${clockAt(r.heard)} · in ${mmss(r.heard - LV.t)}</dd><dt>Set ends</dt><dd>${clockAt(r.model.setLen)} instead of ${clockAt(LV.model.setLen)}</dd>${r.comes.length ? `<dt>Comes in</dt><dd>${esc(titles(r.comes))}</dd>` : ''}${r.goes.length ? `<dt>Goes</dt><dd>${esc(titles(r.goes))}</dd>` : ''}</dl><div class="lsbtns"><button class="sb" type="button" data-sh="listen" data-f="listen">Listen on the Preview Output</button><button class="sb" type="button" data-sh="menu">Back</button><button class="sb go" type="button" data-sh="confirm">Confirm</button></div>`; }
  el.innerHTML = `<div class="lsheet" role="dialog" aria-modal="true" aria-label="Change" data-f="lsheet">${h}</div>`;
}
function openProposal(a) {
  if (a === 'prolong') LV.sheet = { kind: a, title: 'Prolong by 10 minutes', result: proposeProlong(10), none: 'No more songs fit here.' };
  else if (a === 'shorten') LV.sheet = { kind: a, title: 'Shorten by 5 minutes', result: proposeShorten(5), none: 'Nothing can go: each later phase keeps a song, and the last song stays.' };
  else if (a === 'wrap') { const r = proposeWrap(); LV.sheet = { kind: a, title: r ? `Wrap up ${LV.model.phases[phaseIndexAt(LV.model, LV.t)].name}` : 'Wrap Up Phase', result: r, none: 'This is the last phase.' }; }
}

/* ----- The ring: what the text is about ----- */
let ringKey = '';
function placeRing(key) {
  ringKey = key || '';
  const hide = () => ring.classList.remove('on');
  if (!key) return hide();
  const scene = $(`.scene-${W().scene}`);
  let target = $(`[data-f="${CSS.escape(key)}"]`, scene);
  if (key === 'tb-set') target = $('.tb', scene);
  if (!target) { (window.__ringMiss = window.__ringMiss || new Set()).add(key); return hide(); }   // for checking lessons against the window
  const box = target.closest('.insp, .popover, .sheet-l, .det');   // bring it into view inside a panel
  if (box) { const tr = target.getBoundingClientRect(), br = box.getBoundingClientRect(); if (tr.top < br.top + 8 || tr.bottom > br.bottom - 8) box.scrollTop += tr.top - br.top - 14; }
  const wr = win.getBoundingClientRect();
  let r = target.getBoundingClientRect();
  if (key.startsWith('col:')) { const body = $('#catBody').getBoundingClientRect(); r = { left: r.left - 5, right: r.right + 5, top: r.top, bottom: Math.min(body.bottom, wr.bottom - 6) }; }
  if (!r.width && r.right - r.left <= 0 || r.bottom - r.top <= 0) return hide();
  const L = clamp(r.left - wr.left - 4, 2, wr.width - 8), T = clamp(r.top - wr.top - 4, 2, wr.height - 8);
  const R = clamp(r.right - wr.left + 4, L + 6, wr.width - 2), B = clamp(r.bottom - wr.top + 4, T + 6, wr.height - 2);
  Object.assign(ring.style, { left: `${L}px`, top: `${T}px`, width: `${R - L}px`, height: `${B - T}px` });
  ring.classList.add('on');
}

/* ================= Lessons, contents and scrolling ================= */
let stateEls = [];
const visible = el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
function collect() { stateEls = $$('#lessons [data-s]').filter(visible); }
function lessonOf(el) { return el.closest('.lesson, .chapter'); }
function parseS(str) { const o = {}; (str || '').split(';').forEach(kv => { const i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i).trim()] = kv.slice(i + 1).trim(); }); return o; }
function activationLine() {
  if (innerWidth < 900) { const col = $('#stageCol'), b = (parseFloat(getComputedStyle(col).top) || 52) + col.offsetHeight; return b + (innerHeight - b) * .35; }
  return innerHeight * .5;
}
function enter(el) {   // a new lesson point: its state, with what you changed reset
  act = el;
  const base = lessonOf(el), merged = { ...DEF, ...parseS(base.dataset.s), ...(el === base ? {} : parseS(el.dataset.s)) };
  const was = V; V = merged; S.ov = {};
  if (V.scene === 'cat') S.catSel = V.song === 'multi' ? [2, 5, 9] : [+V.song];
  if (V.scene === 'set') {
    if (S.dirty || !S.model.clips.length) regenerate(false);
    if (V.det === 'tr') {
      const i = transitionIndex(V.clip); S.sel = { kind: 'tr', i };
      const c = S.model.clips[i];
      if (V.kind) c.kind = V.kind === 'auto' ? null : V.kind;
      if (V.fade) c.fade = V.fade;
    } else if (V.det === 'song') { if (was.det !== 'song' || S.sel.kind !== 'clip') selectDefault(); }
    else if (V.det === 'run') { if (was.det !== 'run') { S.run = null; S.runMsg = ''; } }
  }
  if (V.live === 'ready' && (LV.state !== 'ready' || !LV.model || was.live !== 'ready')) liveReady();
  if (V.live === 'live') { if (!LV.model || LV.state === 'ready') { liveReady(); LV.state = 'live'; LV.t = 845; } }
  if (V.scene === 'live' && !LV.model) liveReady();
  if (V.lsheet === 'menu') LV.sheet = 'menu';
  else if (V.lsheet === 'prolong') openProposal('prolong');
  else if (V.scene === 'live') LV.sheet = null;
  closeTocPop();
  $$('.lesson.on').forEach(x => x.classList.remove('on'));
  const lesson = el.closest('.lesson'); if (lesson) lesson.classList.add('on');
  $$('#lessons .now').forEach(x => x.classList.remove('now')); if (el !== base) el.classList.add('now');
  markToc(base.id);
  invalidate('all');
}
let scrollRaf = 0;
function onScroll() {
  scrollRaf = 0;
  const line = activationLine();
  let active = stateEls[0], p = 0;
  for (const el of stateEls) { const r = el.getBoundingClientRect(); if (r.top <= line) { active = el; p = clamp((line - r.top) / (r.height || 1)); } }
  if (!active) return;
  const base = lessonOf(active), br = base.getBoundingClientRect();
  base.style.setProperty('--p', clamp((line - br.top) / (br.height || 1)).toFixed(3));
  actP = active === base ? p : actP;
  if (active !== act) enter(active);
  else if (V.rows === 'add' || V.gen === 'scroll' || V.morph === '1') invalidate(V.scene === 'cat' ? 'cat' : 'tl');
  document.documentElement.classList.toggle('hero-top', $('#top').getBoundingClientRect().bottom > 52);
}
function goTo(id) { const el = document.getElementById(id); if (!el) return; const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - activationLine() + 24, behavior: reduceMotion ? 'auto' : 'smooth' }); }

const lang = () => document.documentElement.dataset.lang === 'de' ? 'de' : 'en';
const T = { lessons: { en: n => `${n} lessons`, de: n => `${n} Lektionen` } };
function buildContents() {
  const l = lang(), parts = [];
  const chapters = $$('#lessons > .chapter');
  chapters.forEach((ch, ci) => {
    const lessons = []; let el = ch.nextElementSibling;
    while (el && !el.classList.contains('chapter')) { if (el.classList.contains('lesson')) lessons.push(el); el = el.nextElementSibling; }
    lessons.forEach((les, li) => {
      const no = $('.l-no', les);
      no.innerHTML = `${ci + 1}.${li + 1}${les.hasAttribute('data-mac') ? ' <span class="badge">Mac</span>' : ''}`;
    });
    parts.push({ ch, title: $(`:scope > [lang="${l}"] h2`, ch).textContent, lessons: lessons.map(les => ({ id: les.id, no: $('.l-no', les).textContent.replace('Mac', '').trim(), title: $(`:scope > [lang="${l}"] h3`, les).textContent })) });
  });
  const list = parts.map((p, i) => `<div class="toc-ch" data-ch="${p.ch.id}"><a href="#${p.ch.id}"><span class="n">${i + 1}</span>${esc(p.title)}</a><ol>${p.lessons.map(x => `<li><a href="#${x.id}" data-id="${x.id}">${esc(x.title)}</a></li>`).join('')}</ol></div>`).join('');
  $('#toc').innerHTML = list; $('#tocPop').innerHTML = list;
  $('#chapterGrid').innerHTML = parts.map((p, i) => `<li><a href="#${p.ch.id}"><span class="n">${l === 'de' ? 'KAPITEL' : 'CHAPTER'} ${i + 1}</span><b>${esc(p.title)}</b><span>${T.lessons[l](p.lessons.length)}</span></a></li>`).join('');
  buildContents.parts = parts;
}
function markToc(id) {
  const parts = buildContents.parts || [];
  let chId = id, cur = null;
  for (const p of parts) { if (p.ch.id === id) { chId = p.ch.id; break; } const les = p.lessons.find(x => x.id === id); if (les) { chId = p.ch.id; cur = les; break; } }
  $$('.toc-ch').forEach(d => d.classList.toggle('open', d.dataset.ch === chId));
  $$('.toc a[data-id], .toc-pop a[data-id]').forEach(a => a.setAttribute('aria-current', String(a.dataset.id === id)));
  const ch = parts.find(p => p.ch.id === chId);
  setText('#where', cur ? `${cur.no} · ${cur.title}` : ch ? ch.title : '');
}
function setLang(l, keep = true) {
  const anchor = keep && act ? lessonOf(act) : null, before = anchor ? anchor.getBoundingClientRect().top : 0;
  document.documentElement.dataset.lang = l; document.documentElement.lang = l;
  document.title = document.documentElement.dataset[l === 'de' ? 'titleDe' : 'titleEn'] || document.title;
  if (WIN) { if (l === 'de') L10N.walk(win); else L10N.restore(win); tpPlaying = null; invalidate('all'); }
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('tc-lang', l); } catch (e) { /* storage may be blocked */ }
  buildContents(); collect();
  if (anchor) { const after = anchor.getBoundingClientRect().top; scrollBy(0, after - before); }
  act = null; onScroll();
}
function closeTocPop() { $('#tocPop').hidden = true; $('#tocBtn').setAttribute('aria-expanded', 'false'); }

/* ================= Animation ================= */
let ticking = false, lastT = 0;
function tick(now) {
  const dt = Math.min(.1, (now - lastT) / 1000); lastT = now; let more = false;
  if (S.playing) { S.playhead += dt * SPEED; if (S.playhead >= S.model.setLen) { S.playhead = S.model.setLen; S.playing = false; } if (W().scene === 'set') { movePlayhead(tlSvg, S.playhead); transportText(); } more = S.playing; if (!S.playing) transportText(); }
  if (LV.playing) { LV.t += dt * SPEED; if (LV.t >= LV.model.setLen) { LV.t = LV.model.setLen; LV.playing = false; invalidate('live'); } if (W().scene === 'live') { movePlayhead(lvSvg, LV.t); liveText(); } more = true; }
  if (S.revealAnim < 1) { S.revealAnim = Math.min(1, S.revealAnim + dt / .9); invalidate('tl'); more = true; }
  if (more) requestAnimationFrame(tick); else ticking = false;
}
function kick() { if (!ticking) { ticking = true; lastT = performance.now(); requestAnimationFrame(tick); } }

/* ================= Interaction ================= */
function rateKey(k) {
  if (W().scene !== 'cat') return;
  const ids = S.ov.song ? S.catSel : (V.song === 'multi' ? [2, 5, 9] : S.catSel);
  ids.forEach(id => { const s = SONGS[id]; s.rated = k === 'c' ? s.auto : k === '0' ? 10 : Number(k); });
  S.retrainNew += ids.length; S.pop = ids[0];
  $$(`[data-key="${k}"]`).forEach(b => { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); });
  invalidate('cat', 'set');
}
function generateAgain() { regenerate(true); S.manualGen = true; S.revealAnim = reduceMotion ? 1 : 0; kick(); invalidate('all'); }
function renderPresets() { $$('[data-presets]').forEach(el => { el.innerHTML = Object.entries(PRESETS).map(([k, p]) => `<button type="button" data-preset="${k}" aria-pressed="${S.preset === k}">${p.name}</button>`).join(''); }); }
function applyPreset(k) { S.model.curve = PRESETS[k].pts.map(p => [...p]); S.model.phases = PHASES.map(p => ({ ...p })); S.preset = k; S.touched = true; S.dirty = true; S.ov.pop = ''; renderPresets(); invalidate('all'); }

document.addEventListener('click', e => {
  const t = e.target;
  const lb = t.closest('.lang button'); if (lb) { setLang(lb.dataset.lang); return; }
  const osa = t.closest('.os a, a[href^="tutorial"]');   // the other app's tutorial, in this language, at this lesson
  if (osa && !osa.hasAttribute('aria-current')) { e.preventDefault(); const id = act ? lessonOf(act).id : ''; location.href = `${osa.getAttribute('href')}?lang=${lang()}${id ? '#' + id : ''}`; return; }
  if (t.closest('#tocBtn')) { const p = $('#tocPop'); p.hidden = !p.hidden; $('#tocBtn').setAttribute('aria-expanded', String(!p.hidden)); return; }
  if (t.closest('#tocPop a')) { closeTocPop(); return; }
  const key = t.closest('[data-key]'); if (key) { rateKey(key.dataset.key); return; }
  const pre = t.closest('[data-preset]'); if (pre) { applyPreset(pre.dataset.preset); return; }
  if (t.closest('[data-gen]')) { generateAgain(); return; }
});
on('#catBody', 'click', e => { const r = e.target.closest('[data-song]'); if (!r) return; S.catSel = [+r.dataset.song]; S.ov.song = '1'; invalidate('cat'); });
on('#searchIn', 'input', e => { S.ov.searchText = e.target.value; invalidate('cat'); });
on('#searchIn', 'keydown', e => { if (e.key === 'Escape') { e.target.value = ''; S.ov.searchText = ''; invalidate('cat'); } });
on('#btnInsp', 'click', () => { S.ov.insp = (S.ov.insp ?? V.insp) === '1' ? '0' : '1'; invalidate('cat'); });
on('#btnRetrain', 'click', () => { S.ov.sheet = 'retrain'; if (SONGS.filter(s => s.rated != null).length >= 10) S.retrainNew = 0; invalidate('cat'); });
on('#btnNewSet', 'click', () => goTo('new-set'));
['#catOv', '#setOv'].forEach(sel => $(sel).addEventListener('click', e => {
  if (e.target.closest('[data-preset]')) return;
  const a = e.target.closest('[data-act]');
  if (a && a.dataset.act === 'use-rec-row') { const i = +a.dataset.i, c = S.model.clips[i]; if (c) c.kind = advise(S.model.clips[i - 1].song, c.song).kind; invalidate('all'); return; }
  if (a && a.dataset.act === 'use-rec-all') { S.ov.std = 'rec'; invalidate('all'); return; }
  if (e.target === e.currentTarget || (a && a.dataset.act === 'close')) { S.ov.sheet = ''; S.ov.menu = ''; S.ov.pop = ''; invalidate('all'); }
}));
on('#btnCurve', 'click', () => { S.ov.pop = (S.ov.pop ?? V.pop) === 'curve' ? '' : 'curve'; invalidate('set'); });
on('#btnOpts', 'click', () => { S.ov.pop = (S.ov.pop ?? V.pop) === 'options' ? '' : 'options'; invalidate('set'); });
on('#btnGen', 'click', generateAgain);
on('#btnAgain', 'click', generateAgain);
on('#btnReview', 'click', () => { S.ov.sheet = 'review'; invalidate('set'); });
on('#btnExport', 'click', () => { S.ov.sheet = 'exportsheet'; invalidate('set'); });
on('#btnLive', 'click', () => goTo('go-live'));
on('#lyr', 'click', e => {
  const b = e.target.closest('[data-l]'); if (!b) return;
  const l = b.dataset.l === 'vol' ? 'o' : b.dataset.l, cur = new Set((S.ov.layers ?? V.layers).split('+'));
  if (cur.has(l)) cur.delete(l); else cur.add(l);
  S.ov.layers = [...cur].join('+') || 'i'; invalidate('set', 'tl');
});
on('#poolList', 'click', e => { const b = e.target.closest('[data-req]'); if (!b) return; const id = +b.dataset.req; if (S.required.has(id)) S.required.delete(id); else S.required.add(id); invalidate('set'); });

tlSvg.addEventListener('pointerdown', e => {
  if (W().scene !== 'set' || e.button > 0 || W().demo === 'short') return;
  const t = e.target, g = tlSvg._g; if (!g) return;
  const rect = tlSvg.getBoundingClientRect();
  const toXY = ev => [(ev.clientX - rect.left - g.padL) / g.PW, 1 + (g.cBot - (ev.clientY - rect.top)) / (g.cBot - g.cTop) * 9];
  if (t.dataset.pt != null) {
    const i = +t.dataset.pt, pts = editCurve(), now = performance.now();
    if (lastPt && lastPt.i === i && now - lastPt.t < 400) { lastPt = null; if (i > 0 && i < pts.length - 1 && pts.length > 3) { pts.splice(i, 1); invalidate('tl'); } e.preventDefault(); return; }
    lastPt = { i, t: now }; drag = { i, toXY };
  } else if (t.dataset.hit === 'line') {
    const pts = editCurve(), [x, y] = toXY(e), i = pts.findIndex(p => p[0] > x);
    if (i <= 0) return;
    pts.splice(i, 0, [x, Math.round(clamp(y, 1, 10) * 10) / 10]); drag = { i, toXY }; invalidate('tl');
  } else return;
  e.preventDefault(); tlSvg.setPointerCapture(e.pointerId);
});
tlSvg.addEventListener('pointermove', e => {
  if (!drag) return;
  const pts = S.model.curve, [x, y] = drag.toXY(e), i = drag.i, last = pts.length - 1;
  drag.moved = true; lastPt = null;
  let nx = pts[i][0]; if (i > 0 && i < last) nx = clamp(x, pts[i - 1][0] + .015, pts[i + 1][0] - .015);   // the first and last points only move up and down
  pts[i] = [nx, Math.round(clamp(y, 1, 10) * 10) / 10]; invalidate('tl');
});
const endDrag = () => { if (drag) { const moved = drag.moved; drag = null; if (moved) invalidate('tl', 'set'); } };
tlSvg.addEventListener('pointerup', endDrag); tlSvg.addEventListener('pointercancel', endDrag);
tlSvg.addEventListener('click', e => {
  if (W().scene !== 'set') return;
  const t = e.target;
  if (t.dataset.clip != null) { S.sel = { kind: 'clip', i: +t.dataset.clip }; S.ov.det = 'song'; invalidate('set', 'tl'); }
  else if (t.dataset.tr != null) { S.sel = { kind: 'tr', i: +t.dataset.tr }; S.ov.det = 'tr'; invalidate('set', 'tl'); }
  else if (t.dataset.pt == null && t.dataset.hit == null) { const g = tlSvg._g, r = tlSvg.getBoundingClientRect(); if (g && e.clientY - r.top < g.laneTop) { S.playhead = clamp((e.clientX - r.left - g.padL) / g.PW) * g.L; S.ov.det = S.ov.det ?? (V.det || ''); invalidate('tl', 'tp'); } }
});
tlSvg.addEventListener('dblclick', e => { const t = e.target; if (t.dataset.clip != null) { S.playhead = S.model.clips[+t.dataset.clip].start; S.playing = true; kick(); invalidate('tl', 'tp'); } });
on('#tpPlay', 'click', () => { if (S.playhead >= S.model.setLen - 1) S.playhead = 0; S.playing = !S.playing; if (S.playing) kick(); invalidate('tl', 'tp'); });
on('#tpBack', 'click', () => { S.playhead = Math.max(0, S.playhead - (WIN ? 30 : 15)); invalidate('tl', 'tp'); });
on('#tpFwd', 'click', () => { S.playhead = Math.min(S.model.setLen, S.playhead + (WIN ? 30 : 15)); invalidate('tl', 'tp'); });
on('#runList', 'click', e => {
  const r = e.target.closest('[data-clip],[data-tr]'); if (!r) return;
  if (r.dataset.clip != null) { S.sel = { kind: 'clip', i: +r.dataset.clip }; S.ov.det = 'song'; } else { S.sel = { kind: 'tr', i: +r.dataset.tr }; S.ov.det = 'tr'; }
  invalidate('set', 'tl');
});
const detClick = e => {
  const m = S.model, t = e.target;
  const sw = t.closest('[data-swap]');
  if (sw) { const c = m.clips[S.sel.i], s = SONGS[+sw.dataset.swap]; Object.assign(c, { song: s, len: s.len, pinned: true, kind: null, fade: null, ovSet: null }); layout(m); invalidate('set', 'tl', 'tp'); return; }
  const len = t.closest('[data-len]');
  if (len && S.sel.kind === 'tr') { const c = m.clips[S.sel.i], p = m.clips[S.sel.i - 1]; c.ovSet = len.dataset.len === 'auto' ? null : clamp(c.ov + +len.dataset.len, 5, Math.min(p.len, c.len) / 2); layout(m); invalidate('set', 'tl', 'tp'); return; }
  const a = t.closest('[data-act]'); if (!a) return;
  if (a.dataset.act === 'pin') { const c = m.clips[S.sel.i]; c.pinned = !c.pinned; invalidate('set'); }
  if (a.dataset.act === 'play-tr') { S.playhead = Math.max(0, m.clips[S.sel.i].start - 15); S.playing = true; S.ov.det = 'tr'; kick(); invalidate('tl', 'tp'); }
  if (a.dataset.act === 'use-rec') { const c = m.clips[S.sel.i]; c.kind = advise(m.clips[S.sel.i - 1].song, c.song).kind; invalidate('set', 'tl'); }
  if (a.dataset.act === 'reset-tr') { const c = m.clips[S.sel.i]; c.kind = null; c.fade = null; c.ovSet = null; layout(m); invalidate('set', 'tl'); }
  if (a.dataset.act === 'regen-run' && S.run) { S.seed++; const r = regenerateRun(m, S.run[0], S.run[1], S.seed); S.runMsg = `Regenerated ${r.count} songs · ${r.delta >= 0 ? '+' : '−'}${mmss(Math.abs(r.delta))}`; invalidate('set', 'tl', 'tp'); }
  if (a.dataset.act === 'pick') { S.altPick = +a.dataset.i; invalidate('set'); }
};
['#det', '#wSel', '#wSel2', '#wStatus'].forEach(sel => on(sel, 'click', detClick));
const detChange = e => {
  const c = S.model.clips[S.sel.i]; if (!c) return;
  if (e.target.id === 'kindSel') c.kind = e.target.value || null;
  if (e.target.id === 'fadeSel') c.fade = e.target.value || null;
  invalidate('set', 'tl');
};
['#det', '#wSel'].forEach(sel => on(sel, 'change', detChange));

on('#lvPlay', 'click', () => { if (LV.state === 'ready') { LV.state = 'live'; LV.playing = true; LV.msg = null; } else { LV.playing = !LV.playing; if (LV.playing) LV.faded = false; } if (LV.playing) kick(); invalidate('live'); });
on('#lvPre', 'click', () => sayLive('Pre Loop is playing. Start fades it under the set’s first song.'));
on('#lvBack', 'click', () => { LV.t = Math.max(0, LV.t - 15); movePlayhead(lvSvg, LV.t); liveText(); });
on('#lvFwd', 'click', () => { LV.t = Math.min(LV.model.setLen, LV.t + 15); movePlayhead(lvSvg, LV.t); liveText(); });
function talk() { LV.talk = !LV.talk; sayLive(LV.talk ? 'Talk: the music is lower so you can speak. Press Talk again to bring it back.' : 'The music is back.'); }
function fade() { LV.faded = !LV.faded; LV.playing = !LV.faded; if (LV.playing) kick(); sayLive(LV.faded ? 'Faded out and paused. Fade Out again fades back in.' : 'Faded back in.'); }
on('#lvTalk', 'click', talk);
on('#lvFade', 'click', fade);
$$('[data-more]').forEach(b => b.addEventListener('click', () => {
  const min = +b.dataset.more, r = proposeProlong(min);
  if (!r) { sayLive('No more songs fit here.'); return; }
  const end = clockAt(r.model.setLen), n = r.comes.length;
  applyLive(r, t => `+${min} min: ${n} ${n === 1 ? 'song' : 'songs'} after ${r.after.title}, ${heardIn(r.heard)(t)}. Ends ${end}.`);
}));
on('#lvNextBtn', 'click', () => { const r = proposeNext(); if (!r) { sayLive('The next song is already coming in.'); return; } applyLive(r, t => `${r.next.title}: ${heardIn(r.heard)(t)}.`); });
on('#lvUndo', 'click', () => { if (!LV.undo) return; LV.model = LV.undo.model; LV.undo = null; sayLive('Undone. The set plays as it was.'); });
on('#lvChange', 'click', () => { LV.sheet = 'menu'; renderSheet(); placeRing(''); });
on('#lvEnd', 'click', () => { LV.sheet = 'end'; renderSheet(); });
on('#lvShow', 'click', () => goTo('change-set'));
on('#lvSheet', 'click', e => {
  if (e.target === e.currentTarget) { LV.sheet = null; renderSheet(); return; }
  const b = e.target.closest('[data-sh]'); if (!b) return;
  const a = b.dataset.sh;
  if (a === 'close') LV.sheet = null;
  else if (a === 'menu' || a === 'changeset') LV.sheet = a;
  else if (a === 'prolong' || a === 'shorten' || a === 'wrap') openProposal(a);
  else if (a === 'listen') { sayLive('Playing the change on the preview output. The room hears the set as it is.'); return; }
  else if (a === 'end-yes') { liveReady(); invalidate('live'); return; }
  else if (a === 'confirm' && LV.sheet && LV.sheet.result) {
    const sh = LV.sheet, r = sh.result, end = clockAt(r.model.setLen), count = l => `${l.length} ${l.length === 1 ? 'song' : 'songs'}`;
    applyLive(r, sh.kind === 'prolong' ? t => `Prolonged by ${count(r.comes)}, ${heardIn(r.heard)(t)}. Ends ${end}.` : sh.kind === 'shorten' ? t => `Shortened by ${count(r.goes)}, ${heardIn(r.heard)(t)}. Ends ${end}.` : t => `${r.phase} begins, ${heardIn(r.heard)(t)}. Ends ${end}.`);
    return;
  }
  renderSheet();
});
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName || '')) return;
  const k = e.key.toLowerCase(), w = W();
  if (w.scene === 'cat' && /^[0-9c]$/.test(k)) { rateKey(k); e.preventDefault(); }
  else if (w.scene === 'live' && LV.state === 'live' && !LV.sheet && (k === 't' || k === 'f')) { if (k === 't') talk(); else fade(); e.preventDefault(); }
  else if (k === 'escape') { closeTocPop(); if (LV.sheet) { LV.sheet = null; renderSheet(); } S.ov.menu = ''; S.ov.pop = ''; S.ov.sheet = ''; invalidate('all'); }
});

/* ================= Start ================= */
$$('[data-ic]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)));
$$('[data-keys]').forEach(el => { el.innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'c'].map(k => `<button class="key" type="button" data-key="${k}" style="--c:${k === 'c' ? 'var(--sep)' : `var(--i${k === '0' ? 10 : k})`}" aria-label="${k === 'c' ? 'Confirm' : k === '0' ? '10' : k}">${k.toUpperCase()}</button>`).join(''); });
renderPresets();
regenerate(false);
let startLang = 'en';
try { startLang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('tc-lang') || ''; } catch (e) { startLang = ''; }
if (startLang !== 'de' && startLang !== 'en') startLang = (navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en';
setLang(startLang, false);
new ResizeObserver(() => invalidate('all')).observe(win);
addEventListener('scroll', () => { if (!scrollRaf) scrollRaf = nextFrame(onScroll); }, { passive: true });
addEventListener('resize', () => { collect(); if (!scrollRaf) scrollRaf = nextFrame(onScroll); });
onScroll();
pending.add('all'); flush();
})();
