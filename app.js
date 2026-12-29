(function () {
'use strict';

const B = window.BOOK;
const TM = window.BOOK_TIMINGS || {};
const SECS = B.sections;
const app = document.getElementById('app');
const audio = document.getElementById('audio');
const mini = document.getElementById('mini');
const FA_D = '۰۱۲۳۴۵۶۷۸۹';
const fa = (s) => String(s).replace(/[0-9]/g, (d) => FA_D[+d]);
const faNum = (n) => fa(n).replace('.', '٫');
const fmt = (sec) => { sec = Math.max(0, Math.floor(+sec || 0)); return fa(Math.floor(sec / 60)) + ':' + fa(String(sec % 60).padStart(2, '0')); };
const fmtLong = (sec) => fmt(Math.round(+sec || 0));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PUBLIC_BASE = 'https://parsa-mostafaie.github.io/levers-city/';
const baseURL = () => {
  if (location.protocol === 'file:') return PUBLIC_BASE;
  const u = location.href.split('#')[0].split('?')[0];
  return /^https?:/i.test(u) ? u.replace(/index\.html$/i, '') : u;
};

const IC = {
  play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L9.8 4.2C9 3.7 8 4.3 8 5.2z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6.2" y="4.5" width="4.2" height="15" rx="1.6"/><rect x="13.6" y="4.5" width="4.2" height="15" rx="1.6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.2" height="7" rx="2"/><rect x="16.8" y="13" width="4.2" height="7" rx="2"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  mic: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/></svg>',
  spark: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
  qr: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.6"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 20.5h1.5M20.5 14v1.5"/></svg>',
  link: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z"/><path d="M14 6.5l3.5 3.5"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'
};
const skipSvg = (dir) => '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (dir < 0 ? 'M3.5 8.5A9 9 0 1 1 3 13' : 'M20.5 8.5A9 9 0 1 0 21 13') + '"/><path d="' + (dir < 0 ? 'M3.2 4.5v4.3h4.3' : 'M20.8 4.5v4.3h-4.3') + '"/><text x="12" y="15.7" text-anchor="middle" font-size="6.6" font-weight="800" fill="currentColor" stroke="none" font-family="Vazirmatn,sans-serif">۱۰</text></svg>';

// ---------- avatars ----------
let avaSeq = 0;
const AVA = {
  narrator: { bg: ['#f3c67c', '#8a5a1e'], skin: '#f1c8a2', hair: '#ece7df', robe: '#0f3d3a', inner: '#e9b872' },
  edward: { bg: ['#67ded2', '#0f5f59'], skin: '#f3cda8', hair: '#5b3a22', robe: '#143b47', inner: '#e9b872' },
  guard: { bg: ['#f6b26b', '#8a4714'], skin: '#dfa87d', hair: '#3f2817', robe: '#2f3740', inner: '#c98a2e' },
  albert: { bg: ['#c2abff', '#4b3a86'], skin: '#efc29b', hair: '#2c2233', robe: '#2b2442', inner: '#e9b872' },
  scientist: { bg: ['#9fd6ff', '#1f4f7a'], skin: '#f0cdae', hair: '#f3f5f7', robe: '#eef3f7', inner: '#7cc4fb' },
  quote: { bg: ['#7fe3d9', '#155e57'], skin: '#f1c8a2', hair: '#e9b872', robe: '#143b47', inner: '#f7dca6' }
};
function avaSVG(key, size) {
  if (key === 'note') key = 'quote';
  const c = AVA[key] || AVA.narrator;
  const id = ++avaSeq, s = size || 40;
  const face = '<ellipse cx="32" cy="27" rx="12.2" ry="13.6" fill="' + c.skin + '"/><circle cx="19.4" cy="28" r="2.3" fill="' + c.skin + '"/><circle cx="44.6" cy="28" r="2.3" fill="' + c.skin + '"/>';
  const eyes = '<circle cx="27.1" cy="27.5" r="1.4" fill="#182226"/><circle cx="36.9" cy="27.5" r="1.4" fill="#182226"/>';
  const mouth = '<path d="M29 33.4q3 2.6 6 0" stroke="#8a4632" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  const body = '<path d="M7 65c1.5-13.5 10.5-21 25-21s23.5 7.5 25 21z" fill="' + c.robe + '"/><path d="M25 44l7 9 7-9 3 2-6.2 11.5h-7.6L22 46z" fill="' + c.inner + '"/>';
  let hair = '', extra = '';
  if (key === 'guard') {
    hair = '<path d="M18.8 28c.2 9.5 5.8 16 13.2 16s13-6.5 13.2-16c-2.2 3.4-4.8 5-7.6 5.8v-4.2c-1.6 1.6-3.4 2.4-5.6 2.4s-4-.8-5.6-2.4v4.2C23.6 33 21 31.4 18.8 28z" fill="' + c.hair + '"/>'
      + '<path d="M17 25c0-9 6.5-15 15-15s15 6 15 15v2H17z" fill="#3f4c57"/><rect x="15.5" y="25" width="33" height="4" rx="2" fill="#5d6d7b"/><circle cx="32" cy="13" r="2.2" fill="#e9b872"/>'
      + '<path d="M26.4 31.6c1.8-1.4 3.8-1.4 5.6 0 1.8-1.4 3.8-1.4 5.6 0-1.2 1.7-3.4 2.1-5.6.8-2.2 1.3-4.4.9-5.6-.8z" fill="' + c.hair + '"/>';
  } else if (key === 'edward') {
    hair = '<path d="M18.6 26c-.6-9 5.2-15 13.4-15 8.8 0 14.2 6.2 13.4 15-1.6-3.2-3.2-5.2-5.4-6.6-1.6 2.6-5 4.2-9.8 4.4-3.2.1-5.8.9-7.8 3-1.1-.2-2.4-.6-3.8-1.8z" fill="' + c.hair + '"/>';
  } else if (key === 'albert') {
    hair = '<path d="M18.8 26c0-8.4 5.2-14.4 13.2-14.4s13.2 6 13.2 14.4c-1.6-3.4-3.4-5.4-5.8-6.6-2.2 2.6-5.6 4-10 4-3.4 0-6 1.4-7.8 4.4-1.2-.4-2-.8-2.8-1.8z" fill="' + c.hair + '"/>'
      + '<circle cx="19.8" cy="22.4" r="3.4" fill="' + c.hair + '"/><circle cx="23.6" cy="16.4" r="4" fill="' + c.hair + '"/><circle cx="31" cy="13.4" r="4.2" fill="' + c.hair + '"/><circle cx="38.6" cy="15.4" r="4" fill="' + c.hair + '"/><circle cx="43.6" cy="20.8" r="3.6" fill="' + c.hair + '"/>';
    extra = '<g fill="rgba(255,255,255,.14)" stroke="#f7dca6" stroke-width="1.25"><circle cx="27.1" cy="27.5" r="4.1"/><circle cx="36.9" cy="27.5" r="4.1"/><path d="M31.2 27.5h1.6" fill="none"/></g>';
  } else if (key === 'scientist') {
    hair = '<path d="M18.6 25c-.4-8 5-14 13.4-14s13.8 6 13.4 14c-1.8-3.8-4.6-6.2-7.8-7-2 2.4-5.4 3.6-9.4 3.6-3.2 0-5.8 1-7.6 4.2-.8-.2-1.4-.4-2-.8z" fill="' + c.hair + '"/>'
      + '<circle cx="20.8" cy="20.4" r="3.6" fill="' + c.hair + '"/><circle cx="26" cy="15.2" r="4.2" fill="' + c.hair + '"/><circle cx="34" cy="14" r="4.4" fill="' + c.hair + '"/><circle cx="41.4" cy="17.4" r="4" fill="' + c.hair + '"/><circle cx="44.6" cy="23" r="3.2" fill="' + c.hair + '"/>'
      + '<path d="M26.6 32.2c1.7-1.4 3.7-1.4 5.4 0 1.7-1.4 3.7-1.4 5.4 0-1.1 1.7-3.2 2.1-5.4.8-2.2 1.3-4.3.9-5.4-.8z" fill="' + c.hair + '"/>';
    extra = '<g fill="rgba(255,255,255,.14)" stroke="#2b3b47" stroke-width="1.3"><circle cx="27.1" cy="27.5" r="4.1"/><circle cx="36.9" cy="27.5" r="4.1"/><path d="M31.2 27.5h1.6" fill="none"/></g>';
  } else {
    hair = '<path d="M18.5 25.5c-.4-8.5 5-14.5 13.5-14.5s13.9 6 13.5 14.5c-2.2-4.8-5.4-7.2-8.6-8.1-2.2 2.2-6 3.4-10.8 3.4-2.8 0-5.2.9-7.6 4.7z" fill="' + c.hair + '"/>'
      + '<path d="M27.2 32.2c1.5-1.3 3.3-1.3 4.8 0 1.5-1.3 3.3-1.3 4.8 0-.9 1.5-2.7 1.9-4.8.7-2.1 1.2-3.9.8-4.8-.7z" fill="' + c.hair + '"/>';
  }
  return '<svg class="ava-svg" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'
    + '<defs><radialGradient id="ag' + id + '" cx=".28" cy=".22" r=".95"><stop offset="0" stop-color="' + c.bg[0] + '"/><stop offset="1" stop-color="' + c.bg[1] + '"/></radialGradient>'
    + '<clipPath id="ac' + id + '"><circle cx="32" cy="32" r="32"/></clipPath></defs>'
    + '<g clip-path="url(#ac' + id + ')"><rect width="64" height="64" fill="url(#ag' + id + ')"/>'
    + '<circle cx="48" cy="12" r="14" fill="rgba(255,255,255,.10)"/><circle cx="10" cy="54" r="16" fill="rgba(0,0,0,.10)"/>'
    + body + face + hair + mouth + eyes + extra + '</g>'
    + '<circle cx="32" cy="32" r="31.2" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/></svg>';
}
const tokensOf = (t) => String(t).trim().split(/\s+/).filter(Boolean);
function wordsHTML(text, term) {
  const attr = term ? 'tw' : 'w';
  return tokensOf(text).map((w, i) => '<span class="w" data-' + attr + '="' + i + '">' + esc(w) + '</span>').join(' ');
}
// ---------- tracks ----------
const secById = (n) => SECS.find((s) => s.id === +n);
function trackFor(key) {
  if (key === 'full') return { key: 'full', src: B.full.audio, dur: B.full.dur, peaks: B.full.peaks, title: B.title, sub: 'کتاب کامل — ' + fmtLong(B.full.dur), href: '#/' };
  const s = secById(String(key).replace(/^s/, ''));
  if (!s) return null;
  return { key: 's' + s.id, id: s.id, src: s.audio, dur: s.dur, peaks: s.peaks, title: s.title, sub: 'بخش ' + fa(s.id) + ' • ' + fmtLong(s.dur), href: '#/s/' + s.id };
}

// ---------- state ----------
const RATES = [1, 1.25, 1.5, 1.75, 2];
let savedRate = 1;
try { savedRate = parseFloat(localStorage.getItem('lc_rate')) || 1; } catch (e) {}
if (RATES.indexOf(savedRate) < 0) savedRate = 1;
const S = { track: null, playing: false, rate: savedRate, pendingSeek: null, drag: null, dragFrac: 0 };
let followText = false;
const positions = {};
let currentRoute = { name: 'home' };
let lastKey = '';
let modalLink = '';
let qrSeq = 0;
let mAvaKey = '';

// ---------- QR ----------
function qrSVG(text, size) {
  const qr = qrcode(0, 'Q');
  qr.addData(text, 'Byte');
  qr.make();
  const n = qr.getModuleCount(), M = 4, V = n + 2 * M, uid = 'qr' + (++qrSeq);
  const c0 = n / 2, R = size >= 180 ? 2.0 : 0;
  const inFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  let rects = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!qr.isDark(r, c) || inFinder(r, c)) continue;
    if (R && Math.abs(c + 0.5 - c0) < R && Math.abs(r + 0.5 - c0) < R) continue;
    rects += '<rect x="' + (c + M) + '" y="' + (r + M) + '" width="1.02" height="1.02" rx="0.24"/>';
  }
  const eye = (r, c) => '<rect x="' + (c + M) + '" y="' + (r + M) + '" width="7" height="7" rx="1.1"/><rect x="' + (c + M + 1) + '" y="' + (r + M + 1) + '" width="5" height="5" rx="0.6" fill="#fbf5e6"/><rect x="' + (c + M + 2) + '" y="' + (r + M + 2) + '" width="3" height="3" rx="0.6"/>';
  const eyes = eye(0, 0) + eye(0, n - 7) + eye(n - 7, 0);
  const cx = V / 2;
  const emblem = R ? '<g transform="translate(' + cx + ' ' + cx + ')"><rect x="-1.8" y="-1.8" width="3.6" height="3.6" rx="1.1" fill="#fbf5e6" stroke="url(#' + uid + 'g)" stroke-width="0.28"/><path d="M0 -0.1 L0.85 1.0 H-0.85 Z" fill="#a86a18"/><rect x="-1.2" y="-0.92" width="2.4" height="0.36" rx="0.18" fill="#0e4f49" transform="rotate(-13)"/><circle cx="0.95" cy="-0.85" r="0.32" fill="#b8791f"/><circle cx="-0.95" cy="-0.3" r="0.25" fill="#0d8a80"/></g>' : '';
  return '<svg viewBox="0 0 ' + V + ' ' + V + '" width="' + size + '" height="' + size + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="کد QR">'
    + '<defs>'
    + '<linearGradient id="' + uid + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#123b38"/><stop offset=".55" stop-color="#0e514b"/><stop offset="1" stop-color="#7b4e18"/></linearGradient>'
    + '<linearGradient id="' + uid + 'e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f302e"/><stop offset="1" stop-color="#0b4e48"/></linearGradient>'
    + '<linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9b872"/><stop offset="1" stop-color="#2aa79c"/></linearGradient>'
    + '</defs>'
    + '<rect x="0" y="0" width="' + V + '" height="' + V + '" rx="2.4" fill="#fbf5e6"/>'
    + '<g fill="url(#' + uid + 'm)">' + rects + '</g>'
    + '<g fill="url(#' + uid + 'e)">' + eyes + '</g>'
    + emblem + '</svg>';
}

// ---------- voice player ----------
function reducePeaks(peaks, n) {
  if (peaks.length === n) return peaks;
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * peaks.length / n), b = Math.max(a + 1, Math.floor((i + 1) * peaks.length / n));
    let s = 0, c = 0;
    for (let j = a; j < b && j < peaks.length; j++) { s += peaks[j]; c++; }
    out.push(Math.round(s / (c || 1)));
  }
  return out;
}
function voiceHTML(tr, opt) {
  opt = opt || {};
  const big = !!opt.big;
  const n = opt.bars || (big ? 112 : 38);
  const p = reducePeaks(tr.peaks, n);
  const base = big ? 8 : 4, amp = big ? 40 : 18;
  const bars = p.map((v) => '<i style="height:' + Math.round(base + v * amp / 100) + 'px"></i>').join('');
  return '<div class="voice' + (big ? ' big' : '') + '" data-player data-key="' + tr.key + '" data-dur="' + tr.dur + '">'
    + '<button class="vplay" type="button" aria-label="پخش یا توقف"><span class="ic-play">' + IC.play + '</span><span class="ic-pause">' + IC.pause + '</span></button>'
    + '<div class="vmain">'
    + '<div class="wave" role="slider" aria-label="نوار پیشرفت" aria-valuemin="0" aria-valuemax="' + Math.round(tr.dur) + '" aria-valuenow="0" tabindex="0"><div class="wave-base">' + bars + '</div><div class="wave-play">' + bars + '</div></div>'
    + '<div class="vmeta"><span class="vtime">' + fmt(0) + ' / ' + fmt(tr.dur) + '</span><span class="vtag">' + (big ? 'پیام صوتی کتاب' : 'ویس') + '</span></div>'
    + '</div>'
    + '<button class="vspeed" type="button" aria-label="تغییر سرعت پخش">' + faNum(S.rate) + '×</button>'
    + '</div>';
}

// ---------- blocks ----------
function blocksHTML(s) {
  const SP = B.speakers;
  return s.blocks.map((b, k) => {
    const at = ' data-b="' + k + '"';
    if (b.kind === 'narration') return '<p class="blk narration"' + at + '>' + wordsHTML(b.text) + '</p>';
    if (b.kind === 'cue') return '<p class="blk cue"' + at + '>' + wordsHTML(b.text) + '</p>';
    if (b.kind === 'point') return '<div class="blk point"' + at + '><div class="p-term">' + wordsHTML(b.term, true) + '</div><p class="p-text">' + wordsHTML(b.text) + '</p></div>';
    if (b.kind === 'note') return '<div class="blk note"' + at + '><div class="n-head">' + IC.pen + ' از دفترچهٔ ادوارد</div><p class="n-text">' + wordsHTML(b.text) + '</p></div>';
    const sp = SP[b.speaker] || SP.quote;
    return '<div class="blk dialogue"' + at + ' data-sp="' + esc(b.speaker) + '"><div class="d-head"><span class="d-ava">' + avaSVG(b.speaker, 36) + '</span><span class="d-name">' + esc(sp.name) + '</span><span class="d-voice">صدای ' + esc(sp.voice) + '</span></div><p class="d-text">«' + wordsHTML(b.text) + '»</p></div>';
  }).join('');
}

// ---------- pages ----------
const coverArt = '<svg class="cover-art" viewBox="0 0 220 120" width="200" height="110" aria-hidden="true">'
  + '<defs><linearGradient id="cvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dca6"/><stop offset=".5" stop-color="#e9b872"/><stop offset="1" stop-color="#45d0c2"/></linearGradient></defs>'
  + '<circle cx="110" cy="64" r="48" fill="none" stroke="rgba(247,220,166,.2)" stroke-width="1" stroke-dasharray="3 6"/>'
  + '<path d="M110 52 L136 96 H84 Z" fill="url(#cvg)"/>'
  + '<rect x="26" y="46" width="168" height="9" rx="4.5" fill="url(#cvg)" transform="rotate(-9 110 50)"/>'
  + '<circle cx="40" cy="46" r="14" fill="url(#cvg)"/>'
  + '<text x="40" y="50.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0b1c22">۱۰۰</text>'
  + '<circle cx="183" cy="24" r="9" fill="#45d0c2"/>'
  + '<circle cx="183" cy="24" r="16" fill="none" stroke="rgba(69,208,194,.45)" stroke-width="1.2"/>'
  + '</svg>';

function cardHTML(s, i) {
  const t = trackFor('s' + s.id);
  const url = baseURL() + '#/s/' + s.id;
  return '<article class="card" style="--i:' + (i || 0) + '" data-id="' + s.id + '" tabindex="0" role="link" aria-label="بخش ' + fa(s.id) + ': ' + esc(s.title) + '">'
    + '<div class="card-top"><span class="card-num">' + fa(String(s.id).padStart(2, '0')) + '</span>'
    + '<div class="card-right"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="card-dur">' + IC.clock + ' ' + fmtLong(s.dur) + '</span></div></div>'
    + '<div class="card-title-row"><span class="card-ava">' + avaSVG('narrator', 32) + '</span><h3 class="card-title">' + esc(s.title) + '</h3></div>'
    + '<p class="card-sum">' + esc(s.summary) + '</p>'
    + voiceHTML(t)
    + '<div class="card-foot"><span class="card-go">متن و پخش ' + IC.arrowL + '</span>'
    + '<button class="qr-thumb" type="button" data-qr="' + s.id + '" aria-label="نمایش کد QR بخش ' + fa(s.id) + '" title="اسکن کن">' + qrSVG(url, 124) + '</button></div>'
    + '</article>';
}

function homeHTML() {
  return '<section class="hero">'
    + '<div class="hero-copy">'
    + '<span class="eyebrow"><i></i>کتابخانهٔ صوتی • ' + fa(SECS.length) + ' بخش</span>'
    + '<h1>شهر اسرارآمیز <span class="grad-text">اهرم‌ها</span></h1>'
    + '<p class="hero-sub">سفرنامه‌ای از جزیره‌ای که نباید وجود می‌داشت</p>'
    + '<p class="hero-lede">ادوارد بلک‌وود، کاشف جوان انگلیسی، پس از طوفان در اقیانوس هند روی ساحلی ناشناس به هوش می‌آید؛ جزیره‌ای که روی هیچ نقشه‌ای نیست و مردمش راز بزرگ‌ترین ابزار بشر را می‌دانند: اهرم. این کتابخانهٔ صوتی سفر او را بخش‌به‌بخش روایت می‌کند؛ با متن، صدا و کدی که تو را به هر بخش می‌برد.</p>'
    + '<div class="hero-cta">'
    + '<button class="btn btn-gold" data-open="1" type="button">' + IC.headphones + ' شروع از بخش ۱</button>'
    + '<button class="btn btn-ghost" data-playfull="1" type="button">' + IC.play + ' شنیدن کامل کتاب</button>'
    + '<a class="btn btn-ghost" href="#/about">' + IC.book + ' دربارهٔ کتاب</a>'
    + '</div>'
    + '<div class="chips">'
    + '<span class="chip">' + IC.clock + ' <b>' + fmtLong(B.full.dur) + '</b> دقیقه</span>'
    + '<span class="chip">' + IC.layers + ' <b>' + fa(SECS.length) + '</b> بخش صوتی</span>'
    + '<span class="chip chip-voices"><span class="ava-stack">' + ['narrator', 'edward', 'guard', 'albert', 'scientist'].map((k) => avaSVG(k, 26)).join('') + '</span><b>۵</b> صدا</span>'
    + '<span class="chip">' + IC.spark + ' <b>' + fa(B.meta.words) + '</b> واژه</span>'
    + '</div></div>'
    + '<div class="cover-wrap" aria-hidden="true">'
    + '<div class="float-badge fb1">' + IC.headphones + ' ' + fmtLong(B.full.dur) + ' دقیقه صدا</div>'
    + '<div class="float-badge fb2">' + IC.spark + ' ' + fa(B.meta.parts) + ' قطعهٔ صوتی</div>'
    + '<div class="cover"><div class="cover-top"><span>کتابخانهٔ صوتی</span><span>' + fa(SECS.length) + ' بخش</span></div>'
    + '<div class="cover-mid"><h3>شهر اسرارآمیز<br>اهرم‌ها</h3><p>سفرنامه‌ای از جزیره‌ای<br>که نباید وجود می‌داشت</p></div>'
    + coverArt
    + '<div class="cover-bot"><span>سفرنامهٔ <b>ادوارد بلک‌وود</b></span><span>' + fa(SECS.length) + ' بخش</span></div></div></div>'
    + '</section>'
    + '<section class="panel hero-player">'
    + '<div class="hp-head"><div class="hp-title"><span class="hp-ava">' + avaSVG('narrator', 38) + '</span><span>کتاب کامل، یک‌جا<small>روایت: راوی • ' + fa(SECS.length) + ' بخش • ' + fmtLong(B.full.dur) + ' دقیقه • با یک ضربه</small></span></div>'
    + '<span class="chip">' + IC.spark + ' همهٔ بخش‌ها، بدون وقفه</span></div>'
    + voiceHTML(trackFor('full'), { big: true, bars: 150 })
    + '</section>'
    + '<div class="ornament" aria-hidden="true"><span class="dia"></span></div>'
    + '<div class="section-head"><div><h2>بخش‌های کتاب</h2><p>روی هر کارت بزن تا متن باز شود و صدا شروع شود؛ یا QR را اسکن کن.</p></div>'
    + '<span class="chip">' + IC.qr + ' اسکن = رفتن به همان بخش</span></div>'
    + '<section class="cards">' + SECS.map((s, i) => cardHTML(s, i)).join('') + '</section>'
    + '<footer class="foot"><span>' + esc(B.title) + ' — ' + esc(B.subtitle) + '</span><a href="#/about">دربارهٔ کتاب و صداها</a></footer>';
}

function sectionHTML(s) {
  const t = trackFor('s' + s.id);
  const url = baseURL() + '#/s/' + s.id;
  const prev = secById(s.id - 1), next = secById(s.id + 1);
  const nav = (prev ? '<button class="nav-btn prev" type="button" data-open="' + prev.id + '"><small>' + IC.arrowR + ' بخش قبلی</small><b>' + esc(prev.title) + '</b></button>' : '<span class="nav-btn disabled"></span>')
    + (next ? '<button class="nav-btn next" type="button" data-open="' + next.id + '"><small>بخش بعدی ' + IC.arrowL + '</small><b>' + esc(next.title) + '</b></button>' : '<a class="nav-btn next" href="#/about"><small>پایان کتاب ' + IC.arrowL + '</small><b>دربارهٔ کتاب</b></a>');
  return '<nav class="crumbs" aria-label="مسیر"><a href="#/">خانه</a>' + IC.chev + '<span>بخش ' + fa(s.id) + '</span></nav>'
    + '<header class="sec-head"><div class="sec-num-big">' + fa(String(s.id).padStart(2, '0')) + '</div><div><h1>' + esc(s.title) + '</h1><p class="sec-sum">' + esc(s.summary) + '</p></div></header>'
    + '<div class="sec-grid">'
    + '<aside class="sec-side">'
    + '<div class="panel player-panel"><div class="pp-head"><div class="pp-who"><span class="pp-ava">' + avaSVG('narrator', 42) + '</span><div><b>پیام صوتی این بخش</b><small>روایت: راوی • صدای Kore</small></div></div><span class="pp-live" hidden><i></i>در حال پخش</span></div>'
    + voiceHTML(t, { big: true })
    + '<div class="pp-ctrl"><button class="skip-btn" type="button" data-skip="-10" aria-label="ده ثانیه عقب">' + skipSvg(-1) + '</button><button class="skip-btn" type="button" data-skip="10" aria-label="ده ثانیه جلو">' + skipSvg(1) + '</button></div>'
    + '<button class="pp-hint" type="button">' + IC.play + ' برای شروع پخش ضربه بزنید</button></div>'
    + '<div class="panel qr-panel"><div class="qr-title">' + IC.qr + ' اسکن کن، همین بخش باز می‌شود</div>'
    + '<div class="qr-frame big">' + qrSVG(url, 232) + '</div>'
    + '<p class="qr-cap">دوربین گوشی را روی کد بگیر تا مستقیم به همین صفحه بیایی.</p>'
    + '<button class="btn btn-ghost btn-sm copy-btn" type="button" data-copy="' + s.id + '">' + IC.link + ' کپی لینک این بخش</button></div>'
    + '<div class="sec-nav">' + nav + '</div>'
    + '</aside>'
    + '<article class="panel text-panel"><div class="tp-head"><div><b>متن بخش ' + fa(s.id) + '</b><span>' + fa(s.blocks.length) + ' بند • ' + fmtLong(s.dur) + ' دقیقه صدا</span></div><button class="tp-follow' + (followText ? ' on' : '') + '" type="button" data-follow aria-pressed="' + followText + '" title="هنگام پخش، متن همراه صدا اسکرول می‌شود">' + IC.spark + ' همراهی با متن</button></div>' + blocksHTML(s) + '</article>'
    + '</div>'
    + '<footer class="foot"><span>' + esc(B.title) + ' — ' + esc(B.subtitle) + '</span><a href="#/">بازگشت به کتابخانه</a></footer>';
}

function aboutHTML() {
  const spList = [
    { k: 'narrator', c: '#e9b872', d: 'روایت اصلی داستان؛ آرام، گرم و سینمایی' },
    { k: 'edward', c: '#4fd8c8', d: 'کاشف جوان و کنجکاو؛ راوی گفت‌وگوهای پرحرارت' },
    { k: 'guard', c: '#f0a35e', d: 'نگهبان دروازهٔ قلعه؛ رازدان قانون اهرم' },
    { k: 'albert', c: '#b197fc', d: 'راهنمای ادوارد در شهر و کارگاه‌ها' },
    { k: 'scientist', c: '#7cc4fb', d: 'توضیح‌دهندهٔ اهرم‌های بدن انسان' }
  ];
  const toc = SECS.map((s) => '<a class="toc-row" href="#/s/' + s.id + '"><span class="toc-n">' + fa(s.id) + '</span><b>' + esc(s.title) + '</b><span>' + fmtLong(s.dur) + '</span>' + IC.arrowL + '</a>').join('');
  const stats = [['۱۸', 'بخش صوتی'], [fmtLong(B.full.dur), 'دقیقه صدا'], [fa(B.meta.words), 'واژه'], [fa(B.meta.parts), 'قطعهٔ صوتی']];
  return '<section class="panel about-hero">'
    + '<span class="eyebrow"><i></i>دربارهٔ کتاب</span>'
    + '<h1>جزیره‌ای که نباید وجود می‌داشت</h1>'
    + '<p class="lead">«شهر اسرارآمیز اهرم‌ها» سفرنامهٔ خیالی ادوارد بلک‌وود، کاشف جوان انگلیسی است که در راه بازگشت از استرالیا به انگلستان، کشتی‌اش در اقیانوس هند گرفتار طوفان می‌شود و او تنها بازمانده، روی ساحلی ناشناس به هوش می‌آید.</p>'
    + '<p class="body">در برابر او جزیره‌ای قرار دارد که روی هیچ‌یک از نقشه‌های آن زمان اثری از آن نیست؛ جزیره‌ای که مردمش به‌جای تکیه بر نیروی بازو، قانون اهرم را کشف کرده‌اند و آن را در دروازه‌های قلعه، کارگاه‌ها، آشپزخانه‌ها و حتی بدن انسان به کار می‌گیرند. ادوارد از دروازهٔ قلعه تا پارک الاکلنگ‌ها، کارگاه بزرگ شهر، سه دستهٔ اهرم و تالار بدن انسان پیش می‌رود و همه‌چیز را در دفترچه‌اش می‌نویسد.</p>'
    + '<p class="body">این روایت، داستانی است دربارهٔ کنجکاوی و اندیشه؛ اینکه قدرت انسان نه در بزرگی بازوانش، بلکه در بزرگی اندیشه‌اش است. کتاب برای شنیدن نوشته شده است: هجده بخش مستقل، با صدای چند شخصیت، متنی که هم‌زمان با صدا نمایش داده می‌شود و کدی برای هر بخش که با اسکن، همان بخش را باز می‌کند.</p>'
    + '<div class="about-cast"><span class="ava-stack big">' + ['narrator', 'edward', 'guard', 'albert', 'scientist'].map((k) => avaSVG(k, 40)).join('') + '</span><span>۵ صدا، یک جزیره؛ روایت با راوی، ادوارد، نگهبان، آلبرت و دانشمند</span></div>'
    + '</section>'
    + '<section class="stats">' + stats.map((x) => '<div class="stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join('') + '</section>'
    + '<div class="about-cols">'
    + '<section class="panel"><h3>' + IC.mic + ' شخصیت‌ها و صداها</h3><div class="sp-list">'
    + spList.map((x) => { const sp = B.speakers[x.k]; return '<div class="sp-row"><span class="sp-ava" style="--sp:' + x.c + '">' + avaSVG(x.k, 46) + '</span><div><b>' + esc(sp.name) + '</b><small>' + x.d + '</small></div><span class="sp-voice">' + esc(sp.voice) + '</span></div>'; }).join('')
    + '</div></section>'
    + '<section class="panel"><h3>' + IC.spark + ' چطور کار می‌کند؟</h3><div class="steps">'
    + '<div class="step"><b><i>۱</i> روی کارت بزن</b><p>متن بخش باز می‌شود و صدا همان لحظه شروع می‌شود؛ دقیقاً مثل یک ویس در پیام‌رسان‌ها.</p></div>'
    + '<div class="step"><b><i>۲</i> QR را اسکن کن</b><p>هر بخش کد QR مخصوص خودش را دارد؛ دوربین گوشی را بگیر تا همان صفحه باز شود.</p></div>'
    + '<div class="step"><b><i>۳</i> گوش کن و ادامه بده</b><p>با نوار موج جلو و عقب برو، سرعت را تغییر بده و با پایان هر بخش، بخش بعدی خودش پخش می‌شود.</p></div>'
    + '</div><div class="tech-row"><span class="tech-pill">مدل صدا: <b>' + esc(B.meta.model) + '</b></span><span class="tech-pill">۵ صدا: <b>Kore · Puck · Charon · Fenrir · Orus</b></span><span class="tech-pill">اصلاح تلفظ: <b>اَهرم · الّاکُلَنگ</b></span><span class="tech-pill">بدون سرور، <b>آفلاین</b></span></div></section>'
    + '</div>'
    + '<section class="panel"><h3 class="ph">' + IC.book + ' فهرست بخش‌ها</h3><div class="toc">' + toc + '</div></section>'
    + '<footer class="foot"><span>' + esc(B.title) + ' — ' + esc(B.subtitle) + '</span><a href="#/">بازگشت به کتابخانه</a></footer>';
}

// ---------- router ----------
function route() {
  const h = location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const m = h.match(/^s\/(\d+)$/);
  if (m) { const n = +m[1]; if (n >= 1 && n <= SECS.length) return { name: 'section', n }; }
  if (h === 'about') return { name: 'about' };
  return { name: 'home' };
}
function render(r) {
  currentRoute = r;
  const key = r.name + (r.n || '');
  if (key !== lastKey) window.scrollTo(0, 0);
  lastKey = key;
  hlWordEl = null; hlBlkEl = null; hlKey = ''; hlIdx = -1;
  if (r.name === 'section') {
    const s = secById(r.n);
    document.title = 'بخش ' + fa(r.n) + ': ' + s.title + ' — ' + B.title;
    app.innerHTML = sectionHTML(s);
  } else if (r.name === 'about') {
    document.title = 'دربارهٔ کتاب — ' + B.title;
    app.innerHTML = aboutHTML();
  } else {
    document.title = B.title + ' — کتابخانهٔ صوتی';
    app.innerHTML = homeHTML();
  }
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('on', a.dataset.nav === r.name));
  app.classList.remove('page-in'); void app.offsetWidth; app.classList.add('page-in');
  syncSpeed();
  refresh(true);
}

// ---------- audio ----------
function savePos() { if (S.track && !audio.ended) positions[S.track.key] = audio.currentTime; }
function onBlocked() {
  document.querySelectorAll('.pp-hint').forEach((el) => el.classList.add('show'));
}
function loadTrack(tr, autoplay) {
  if (!tr) return;
  if (S.track && S.track.key === tr.key) {
    if (autoplay && audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); }
    return;
  }
  savePos();
  S.track = tr;
  S.pendingSeek = null;
  audio.src = tr.src;
  audio.load();
  audio.playbackRate = S.rate;
  const pos = positions[tr.key] || 0;
  S.pendingSeek = (pos > 0.5 && pos < tr.dur - 1.5) ? pos : 0;
  refresh(true);
  if (autoplay) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); }
}
function togglePlay(key) {
  const tr = key ? trackFor(key) : S.track;
  if (!tr) return;
  if (!S.track || S.track.key !== tr.key) { loadTrack(tr, true); return; }
  if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); } else audio.pause();
}
function playFull() {
  if (S.track && S.track.key === 'full') { togglePlay('full'); return; }
  loadTrack(trackFor('full'), true);
}
function seekBy(delta) {
  if (!S.track || audio.readyState < 1) return;
  const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : S.track.dur;
  audio.currentTime = Math.max(0, Math.min(dur - 0.05, audio.currentTime + delta));
  refresh(false);
}
function cycleSpeed() {
  const i = RATES.indexOf(S.rate);
  S.rate = RATES[(i + 1) % RATES.length];
  try { localStorage.setItem('lc_rate', S.rate); } catch (e) {}
  audio.playbackRate = S.rate;
  syncSpeed();
}
function syncSpeed() {
  document.querySelectorAll('.vspeed').forEach((el) => { el.textContent = faNum(S.rate) + '×'; });
}
function seekFromEvent(e) {
  if (!S.drag) return;
  const rect = S.drag.wave.getBoundingClientRect();
  let frac = (rect.right - e.clientX) / rect.width;
  frac = Math.max(0, Math.min(1, frac));
  S.dragFrac = frac;
  const dur = S.drag.tr.dur;
  if (S.track && S.track.key === S.drag.tr.key && audio.readyState >= 1) { try { audio.currentTime = frac * dur; } catch (err) {} S.pendingSeek = null; }
  else S.pendingSeek = frac * dur;
  refresh(false);
}

function refresh(force) {
  const tr = S.track;
  const dur = tr ? (isFinite(audio.duration) && audio.duration > 0 ? audio.duration : tr.dur) : 0;
  const cur = tr ? audio.currentTime : 0;
  document.querySelectorAll('[data-player]').forEach((el) => {
    const key = el.dataset.key;
    const active = !!tr && tr.key === key;
    el.classList.toggle('active', active);
    el.classList.toggle('playing', active && S.playing);
    let frac = 0;
    if (active) frac = (S.drag && S.drag.tr.key === key) ? S.dragFrac : (cur / (dur || 1));
    frac = Math.max(0, Math.min(1, frac));
    const wp = el.querySelector('.wave-play');
    if (wp) wp.style.clipPath = 'inset(0 0 0 ' + ((1 - frac) * 100).toFixed(2) + '%)';
    const tm = el.querySelector('.vtime');
    if (tm) tm.textContent = (active ? fmt(cur) : fmt(0)) + ' / ' + fmt(el.dataset.dur);
    const wave = el.querySelector('.wave');
    if (wave) wave.setAttribute('aria-valuenow', active ? String(Math.round(cur)) : '0');
  });
  document.querySelectorAll('.card').forEach((c) => {
    c.classList.toggle('playing', !!tr && tr.key === 's' + c.dataset.id && S.playing);
  });
  document.querySelectorAll('.pp-live').forEach((el) => { el.hidden = !(tr && currentRoute.name === 'section' && tr.key === 's' + currentRoute.n && S.playing); });
  if (S.playing) document.querySelectorAll('.pp-hint').forEach((el) => el.classList.remove('show'));
  const r = currentRoute;
  const showMini = !!tr && !(r.name === 'home' && tr.key === 'full') && !(r.name === 'section' && tr.key === 's' + r.n);
  mini.classList.toggle('hidden', !showMini);
  if (tr) {
    mini.classList.toggle('playing', S.playing);
    document.getElementById('mTitle').textContent = tr.key === 'full' ? B.title + ' — کتاب کامل' : 'بخش ' + fa(tr.id) + ' — ' + tr.title;
    document.getElementById('mSub').textContent = (S.playing ? 'در حال پخش' : (cur > 0.2 ? 'متوقف شد' : 'آمادهٔ پخش')) + ' • ' + tr.sub;
    document.getElementById('mFill').style.width = ((dur ? Math.min(1, cur / dur) : 0) * 100).toFixed(1) + '%';
    document.getElementById('mTime').textContent = fmt(cur) + ' / ' + fmt(tr.dur);
    if (mAvaKey !== tr.key) { mAvaKey = tr.key; const ma = document.getElementById('mAva'); if (ma) ma.innerHTML = tr.key === 'full' ? IC.headphones : avaSVG('narrator', 30); }
  }
  const pf = document.getElementById('playFull');
  if (pf) {
    const isFull = !!tr && tr.key === 'full';
    pf.innerHTML = (isFull && S.playing ? IC.pause : IC.play) + '<span>' + (isFull && S.playing ? 'توقف کامل' : 'پخش کامل') + '</span>';
  }
  const tp = document.getElementById('topProg');
  if (tp) tp.style.transform = 'scaleX(' + (dur ? Math.max(0, Math.min(1, cur / dur)) : 0).toFixed(4) + ')';
  updateHL();
}

// ---------- word highlighting ----------
let hlKey = '', hlWordEl = null, hlBlkEl = null, hlIdx = -1, hlRAF = 0;
const hlFlatCache = {};
const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function hlFlat(n) {
  if (hlFlatCache[n]) return hlFlatCache[n];
  const t = TM[n] || [], flat = [];
  t.forEach((blk, b) => {
    if (!blk) return;
    if (blk.term) flat.push({ b: b, w: -1, t0: blk.term[0], t1: blk.term[1], term: true });
    (blk.w || []).forEach((span, i) => flat.push({ b: b, w: i, t0: span[0], t1: span[1] }));
  });
  return (hlFlatCache[n] = flat);
}
function clearHL() {
  if (hlWordEl) hlWordEl.classList.remove('on');
  if (hlBlkEl) hlBlkEl.classList.remove('speaking');
  hlWordEl = null; hlBlkEl = null; hlKey = ''; hlIdx = -1;
}
function followWord(el) {
  const r = el.getBoundingClientRect();
  if (r.top < 140 || r.bottom > window.innerHeight - 150) {
    const y = window.scrollY + r.top - window.innerHeight * 0.42;
    window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
function updateHL() {
  if (currentRoute.name !== 'section' || !S.track || S.track.key !== 's' + currentRoute.n) { if (hlWordEl || hlBlkEl) clearHL(); return; }
  const flat = hlFlat(currentRoute.n);
  const cur = audio.currentTime + 0.03;
  let lo = 0, hi = flat.length - 1, idx = -1;
  while (lo <= hi) { const mid = (lo + hi) >> 1; if (flat[mid].t0 <= cur) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
  let item = idx >= 0 ? flat[idx] : null;
  if (item && cur > item.t1 + 0.08) item = null;
  if (!item) { if (hlKey !== '') clearHL(); return; }
  const key = item.b + ':' + (item.term ? 't' : item.w);
  if (key === hlKey && hlWordEl) return;
  hlKey = key;
  const root = document.querySelector('.text-panel');
  const blkEl = root && root.querySelector('.blk[data-b="' + item.b + '"]');
  const wordEl = blkEl ? (item.term ? blkEl.querySelector('.p-term') : blkEl.querySelector('[data-w="' + item.w + '"]')) : null;
  if (hlWordEl && hlWordEl !== wordEl) hlWordEl.classList.remove('on');
  if (hlBlkEl && hlBlkEl !== blkEl) hlBlkEl.classList.remove('speaking');
  hlWordEl = wordEl; hlBlkEl = blkEl;
  if (wordEl) wordEl.classList.add('on');
  if (blkEl) blkEl.classList.add('speaking');
  if (followText && wordEl) followWord(wordEl);
}
function hlFrame() {
  hlRAF = 0;
  updateHL();
  if (S.playing) hlRAF = requestAnimationFrame(hlFrame);
}
function kickHL() { if (!hlRAF && S.playing) hlRAF = requestAnimationFrame(hlFrame); }
function seekToWord(w) {
  if (currentRoute.name !== 'section' || !S.track || S.track.key !== 's' + currentRoute.n) return;
  const blk = w.closest('.blk');
  if (!blk) return;
  const tb = TM[currentRoute.n] && TM[currentRoute.n][+blk.dataset.b];
  const t = tb ? (w.hasAttribute('data-tw') ? tb.term : (tb.w && tb.w[+w.dataset.w])) : null;
  if (!t || audio.readyState < 1) return;
  try { audio.currentTime = Math.max(0, t[0] + 0.01); } catch (e) {}
  if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); }
  updateHL();
}

function openSection(n) {
  const tr = trackFor('s' + n);
  if (!tr) return;
  if (!S.track || S.track.key !== tr.key) loadTrack(tr, true);
  else if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); }
  if (location.hash !== '#/s/' + n) location.hash = '#/s/' + n;
  else render({ name: 'section', n });
}
function tryAutoplay(n) {
  const tr = trackFor('s' + n);
  if (!tr) return;
  if (S.track && S.track.key === tr.key) return;
  loadTrack(tr, true);
}

// ---------- modal / toast / copy ----------
function openQRModal(n) {
  const s = secById(n);
  if (!s) return;
  modalLink = baseURL() + '#/s/' + n;
  document.getElementById('modalTitle').textContent = 'بخش ' + fa(n) + ' — ' + s.title;
  const size = Math.max(180, Math.min(320, window.innerWidth - 110, window.innerHeight - 440));
  document.getElementById('modalQR').innerHTML = qrSVG(modalLink, size);
  document.getElementById('modalURL').textContent = modalLink;
  const m = document.getElementById('modal');
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  const m = document.getElementById('modal');
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
}
let toastTimer = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}
function copyLink(text) {
  const done = () => toast('لینک کپی شد ✓');
  const fail = () => toast('کپی نشد؛ لینک: ' + text);
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done, fail));
    } else fallbackCopy(text, done, fail);
  } catch (e) { fallbackCopy(text, done, fail); }
}
function fallbackCopy(text, done, fail) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.focus(); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    ok ? done() : fail();
  } catch (e) { fail(); }
}

// ---------- events ----------
audio.addEventListener('loadedmetadata', () => {
  audio.playbackRate = S.rate;
  if (S.pendingSeek != null) {
    const pos = S.pendingSeek; S.pendingSeek = null;
    try { if (pos > 0) audio.currentTime = Math.min(pos, Math.max(0, audio.duration - 0.2)); } catch (e) {}
  }
  refresh(true);
});
audio.addEventListener('play', () => { S.playing = true; refresh(true); kickHL(); });
audio.addEventListener('pause', () => { S.playing = false; savePos(); refresh(true); });
audio.addEventListener('timeupdate', () => { savePos(); refresh(false); });
audio.addEventListener('ended', () => {
  S.playing = false;
  const tr = S.track;
  if (tr) positions[tr.key] = 0;
  refresh(true);
  if (tr && tr.id && tr.id < SECS.length && currentRoute.name === 'section' && currentRoute.n === tr.id) {
    const nx = tr.id + 1;
    const ntr = trackFor('s' + nx);
    positions[ntr.key] = 0;
    loadTrack(ntr, true);
    if (location.hash !== '#/s/' + nx) location.hash = '#/s/' + nx;
  }
});

window.addEventListener('hashchange', () => {
  const r = route();
  render(r);
  if (r.name === 'section') tryAutoplay(r.n);
  closeModal();
});

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('#modalX') || t.id === 'modal') { closeModal(); return; }
  if (t.closest('#modalCopy')) { copyLink(modalLink); return; }
  const followBtn = t.closest('[data-follow]');
  if (followBtn) { followText = !followText; followBtn.classList.toggle('on', followText); followBtn.setAttribute('aria-pressed', String(followText)); if (followText) updateHL(); return; }
  const wordEl = t.closest('.text-panel .w');
  if (wordEl) { seekToWord(wordEl); return; }
  const qrBtn = t.closest('[data-qr]');
  if (qrBtn) { e.stopPropagation(); openQRModal(+qrBtn.dataset.qr); return; }
  const copyBtn = t.closest('[data-copy]');
  if (copyBtn) { copyLink(baseURL() + '#/s/' + copyBtn.dataset.copy); return; }
  if (t.closest('#mPlay')) { togglePlay(); return; }
  if (t.closest('#mClose')) { audio.pause(); audio.removeAttribute('src'); audio.load(); S.track = null; S.playing = false; refresh(true); return; }
  if (t.closest('#mOpen')) { if (S.track) { if (location.hash !== S.track.href) location.hash = S.track.href; else render(currentRoute); } return; }
  if (t.closest('#mSpeed')) { cycleSpeed(); return; }
  if (t.closest('#playFull')) { playFull(); return; }
  if (t.closest('.pp-hint')) { if (S.track) { const p = audio.play(); if (p && p.catch) p.catch(onBlocked); } return; }
  const skip = t.closest('[data-skip]');
  if (skip) { seekBy(+skip.dataset.skip); return; }
  const playBtn = t.closest('.vplay');
  if (playBtn) { const p = playBtn.closest('[data-player]'); if (p) { e.stopPropagation(); togglePlay(p.dataset.key); } return; }
  if (t.closest('.vspeed')) { cycleSpeed(); return; }
  if (t.closest('[data-player]')) return;
  const openBtn = t.closest('[data-open]');
  if (openBtn) { openSection(+openBtn.dataset.open); return; }
  const pfBtn = t.closest('[data-playfull]');
  if (pfBtn) { playFull(); return; }
  const card = t.closest('.card');
  if (card) { openSection(+card.dataset.id); return; }
});

document.addEventListener('pointerdown', (e) => {
  const wave = e.target.closest('.wave');
  if (!wave) return;
  const p = wave.closest('[data-player]');
  if (!p) return;
  const tr = trackFor(p.dataset.key);
  if (!tr) return;
  if (!S.track || S.track.key !== tr.key) loadTrack(tr, true);
  S.drag = { wave: wave, tr: tr };
  seekFromEvent(e);
  e.preventDefault();
});
document.addEventListener('pointermove', (e) => {
  if (S.drag) { seekFromEvent(e); return; }
  const card = e.target && e.target.closest ? e.target.closest('.card') : null;
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
  card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
});
document.addEventListener('pointerup', () => { S.drag = null; });
document.addEventListener('pointercancel', () => { S.drag = null; });

const topbarEl = document.querySelector('.topbar');
const onScroll = () => { if (topbarEl) topbarEl.classList.toggle('scrolled', window.scrollY > 14); };
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.target && e.target.classList && e.target.classList.contains('card') && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openSection(+e.target.dataset.id);
  }
});

// ---------- init ----------
render(route());
if (currentRoute.name === 'section') tryAutoplay(currentRoute.n);
})();
