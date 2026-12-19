import { ITEMS, CATS, SURPRISES, sh } from './items.js';
import { charInner, charSVG, randLook, SKIN, HAIRC, CLOTH, N, CW, CH } from './chars.js';

// רשימת השכונות. שכונה חדשה = קובץ חדש בתיקיית hoods ושורה כאן.
const HOODS = [
  { id: 'snow', file: './hoods/snow-village.js', name: 'כפר השלג', icon: 'snowman' },
];

const W = 1000, H = 600, FLOOR = 430;
const $ = s => document.querySelector(s);
const app = $('#app'), top = $('#top'), mapEl = $('#map'), roomEl = $('#room'), stage = $('#stage'),
  bg = $('#bg'), layer = $('#layer'), tray = $('#tray'), tb = $('#tools'), bin = $('#bin'), maker = $('#maker');

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } },
};

let hood = null, view = 'map', hi = 0, ri = 0, items = [], sel = null, undo = [], k = 1;
let cat = store.get('xd1:cat') || 'xmas', muted = !!store.get('xd1:muted');
let uid = 1;
const nid = () => 'i' + Date.now().toString(36) + (uid++);
const house = () => hood.houses[hi], room = () => house().rooms[ri];
const rkey = () => `xd1:${hood.id}:${house().id}:${room().id}`;
const def = it => it.t === 'char' ? { w: CW * 1.2, h: CH * 1.2 } : ITEMS[it.t];
const cur = () => items.find(i => i.id === sel);

// ---------- צליל ----------
let ac;
function tone(f, t = 0, d = .3, v = .08, type = 'triangle') {
  if (muted) return;
  try {
    ac = ac || new AudioContext();
    const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d);
    o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .05);
  } catch (e) { }
}
const NOTES = [523, 587, 659, 784, 880, 1047];
const plink = () => tone(NOTES[Math.random() * 6 | 0]);
const jingle = () => [784, 988, 1175, 1568, 1319].forEach((f, i) => tone(f, i * .08, .4, .07, 'sine'));
const thud = () => tone(160, 0, .2, .12, 'sine');

// ---------- אייקונים ----------
const IC = {
  home: '<path d="M4 12 L12 4 L20 12 V20 H4Z"/><path d="M10 20 V14 H14 V20"/>',
  undo: '<path d="M9 7 L4 12 L9 17"/><path d="M4 12 H14 A6 6 0 0 1 14 24"/>',
  sound: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z"/><path d="M16 9 Q19 12 16 15 M18 6 Q23 12 18 18"/>',
  mute: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z"/><path d="M16 9 L22 15 M22 9 L16 15"/>',
  reset: '<path d="M20 12 A8 8 0 1 1 17 6"/><path d="M17 2 V6 H21"/>',
  big: '<circle cx="11" cy="11" r="7"/><path d="M16 16 L21 21 M8 11 H14 M11 8 V14"/>',
  small: '<circle cx="11" cy="11" r="7"/><path d="M16 16 L21 21 M8 11 H14"/>',
  flip: '<path d="M12 3 V21"/><path d="M9 7 L3 12 L9 17Z M15 7 L21 12 L15 17Z"/>',
  back: '<rect x="3" y="9" width="12" height="12" rx="2"/><path d="M9 9 V3 H21 V15 H15"/>',
  dup: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8 V3 H3 V16 H8"/>',
  del: '<path d="M4 7 H20 M9 7 V4 H15 V7 M6 7 L7 21 H17 L18 7"/>',
  edit: '<path d="M4 20 L5 15 L16 4 L20 8 L9 19Z"/>',
  gift: '<rect x="4" y="10" width="16" height="11" rx="1"/><path d="M3 7 H21 V10 H3Z M12 7 V21 M12 7 Q6 0 6 6 M12 7 Q18 0 18 6"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3"/><circle cx="15" cy="15" r="1.3"/><circle cx="15" cy="9" r="1.3"/><circle cx="9" cy="15" r="1.3"/>',
  plus: '<path d="M12 5 V19 M5 12 H19"/>',
  ok: '<path d="M5 12 L10 17 L19 7"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V8 A4 4 0 0 1 16 8 V11"/>',
};
const pic = (t, c = 0) => { const d = ITEMS[t] || ITEMS.gift; return `<svg viewBox="0 0 ${d.w} ${d.h}" class="pic" aria-hidden="true">${d.svg(d.cs ? d.cs[c % d.cs.length] : null)}</svg>`; };
const ic = n => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${IC[n]}</svg>`;

// ---------- ציור רקעים ----------
const OL = '#5a3b2e';
function wallPattern(r) {
  const c = sh(r.wall, -.06), d = sh(r.wall, -.14);
  let s = '';
  if (r.pat === 'stripes') for (let x = 0; x < W; x += 56) s += `<rect x="${x}" y="0" width="22" height="${FLOOR}" fill="${c}" class="nl"/>`;
  if (r.pat === 'tile') for (let y = 0, j = 0; y < 250; y += 22, j++) for (let x = (j % 2) * -22; x < W; x += 44) s += `<rect x="${x}" y="${y}" width="44" height="22" fill="${r.wall}" stroke="${d}" stroke-width="1.5"/>`;
  if (r.pat === 'dots') for (let y = 30; y < 250; y += 46) for (let x = (y / 46 % 2) * 28 + 20; x < W; x += 56) s += `<circle cx="${x}" cy="${y}" r="4" fill="${c}" class="nl"/>`;
  if (r.pat === 'planks') for (let x = 0; x < W; x += 50) s += `<path d="M${x} 0 V${FLOOR}" stroke="${d}" stroke-width="2"/>`;
  if (r.pat === 'brick') for (let y = 0, j = 0; y < 250; y += 26, j++) for (let x = (j % 2) * -30; x < W; x += 60) s += `<rect x="${x + 2}" y="${y + 2}" width="56" height="22" rx="3" fill="${c}" stroke="${d}" stroke-width="1.2"/>`;
  // חיפוי עץ בחצי התחתון של הקיר
  s += `<rect x="0" y="250" width="${W}" height="${FLOOR - 250}" fill="${r.panel || sh(r.wall, -.04)}" class="nl"/>`;
  for (let x = 12; x < W; x += 40) s += `<path d="M${x} 262 V${FLOOR - 24}" stroke="${sh(r.panel || r.wall, -.15)}" stroke-width="2"/>`;
  s += `<rect x="0" y="246" width="${W}" height="12" fill="${sh(r.panel || r.wall, .3)}" stroke="${OL}" stroke-width="2"/>`;
  return s;
}
function floorPattern(r) {
  const a = r.floor, b = sh(a, -.1), c = sh(a, .08);
  if (r.fpat === 'tiles') {
    let s = '';
    for (let y = FLOOR, j = 0; y < H; y += 34, j++) for (let x = (j % 2) * -34; x < W; x += 68) s += `<rect x="${x}" y="${y}" width="68" height="34" fill="${(x / 68 + j) % 2 ? a : c}" stroke="${b}" stroke-width="1.5"/>`;
    return s;
  }
  // פרקט אדרה (הרינגבון)
  return `<defs><pattern id="hb" width="64" height="32" patternUnits="userSpaceOnUse"><rect width="64" height="32" fill="${a}"/>
<polygon points="0,0 32,16 32,32 0,16" fill="${b}" stroke="${sh(a, -.25)}" stroke-width="1"/><polygon points="32,16 64,0 64,16 32,32" fill="${c}" stroke="${sh(a, -.25)}" stroke-width="1"/></pattern></defs>
<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#hb)" class="nl"/>`;
}
function windowSVG(x) {
  return `<g transform="translate(${x} 70)">
<path d="M-16 222 V80 Q-16 -16 110 -16 Q236 -16 236 80 V222Z" fill="#a07a5a"/>
<defs><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd6e6"/><stop offset="1" stop-color="#f6e9da"/></linearGradient></defs>
<path d="M0 210 V82 Q0 0 110 0 Q220 0 220 82 V210Z" fill="url(#wsky)" class="nl"/>
<circle cx="160" cy="70" r="22" fill="#fff4cf" class="nl"/>
<path d="M0 160 Q60 130 120 156 Q170 140 220 150 V210 H0Z" fill="#fbfdff"/>
<path d="M24 158 L44 112 L64 158Z M150 152 L172 100 L194 152Z" fill="#6f9a6c"/><path d="M44 112 L52 130 Q44 134 36 130Z M172 100 L181 122 Q172 126 163 122Z" fill="#fff"/>
${[[30, 40], [80, 70], [120, 30], [60, 110], [196, 60], [140, 120], [100, 96]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#fff" opacity=".95"/>`).join('')}
<path d="M110 0 V210 M0 96 H220" stroke="#a07a5a" stroke-width="8"/>
<rect x="-26" y="210" width="272" height="16" rx="5" fill="#c49a6c"/>
<path d="M-22 -10 Q110 46 242 -10" stroke="#6f9a6c" stroke-width="10" fill="none" stroke-linecap="round"/>
${[0, 1, 2, 3, 4, 5, 6].map(i => { const t = i / 6, px = -22 + t * 264, py = -10 + 4 * t * (1 - t) * 28; return `<ellipse cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" rx="9" ry="6" fill="${i % 2 ? '#86ad7c' : '#4f7a5a'}"/>`; }).join('')}
<circle cx="110" cy="18" r="8" fill="#c8553d"/></g>`;
}
function ceiling() {
  // קורת עץ, שרשרת נורות ועלים
  let p = 'M0 26', b = '';
  for (let x = 0; x <= W; x += 20) p += ` L${x} ${(26 + 26 * Math.abs(Math.sin(x / 250 * Math.PI))).toFixed(1)}`;
  for (let x = 40, i = 0; x < W; x += 52, i++) { const y = 26 + 26 * Math.abs(Math.sin(x / 250 * Math.PI)); b += `<circle cx="${x}" cy="${(y + 12).toFixed(1)}" r="7" fill="#fff8de"/><circle cx="${x}" cy="${(y + 12).toFixed(1)}" r="12" fill="#fff1b8" opacity=".35" class="tw" style="animation-delay:${(i * .3) % 1.4}s"/>`; }
  return `<rect width="${W}" height="22" fill="#a07a5a"/><path d="${p}" stroke="${OL}" stroke-width="2" fill="none"/>${b}`;
}
function skyScene(sky, w) {
  let st = '';
  for (let i = 0; i < 40; i++) st += `<circle cx="${(i * 137) % w}" cy="${(i * 71) % 260 + 10}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff" opacity=".8" class="${i % 4 ? '' : 'tw'}"/>`;
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
<rect width="${w}" height="${H}" fill="url(#sky)" class="nl"/>${st}<circle cx="${w - 140}" cy="90" r="40" fill="#fff4cf" class="nl"/>
<path d="M0 380 Q${w * .2} 300 ${w * .4} 370 Q${w * .6} 310 ${w * .8} 360 Q${w * .9} 330 ${w} 350 V${H} H0Z" fill="#dfe9f0"/>`;
}
function pines(xs, y, s = 1) {
  return xs.map(x => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-10" width="12" height="20" fill="#8a5a44"/><path d="M0 -110 L40 -10 H-40Z" fill="#6f9a6c"/><path d="M0 -110 L22 -60 Q0 -52 -22 -60Z" fill="#fff"/></g>`).join('');
}
function roomBG(r) {
  if (r.out) {
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${skyScene(hood.sky, W)}
${pines([60, 300, 700, 950], 400, .9)}
<path d="M0 ${FLOOR - 10} Q250 ${FLOOR - 30} 500 ${FLOOR - 10} Q750 ${FLOOR + 10} 1000 ${FLOOR - 15} V${H} H0Z" fill="#fbfdff"/>
<ellipse cx="500" cy="530" rx="380" ry="60" fill="#e6eef4"/>
${pebbleRing()}</svg>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
<rect width="${W}" height="${FLOOR}" fill="${r.wall}" class="nl"/>${wallPattern(r)}
${r.win != null ? windowSVG(r.win) : ''}${ceiling()}
<rect y="${FLOOR - 18}" width="${W}" height="18" fill="#f4ead9"/>
${floorPattern(r)}
<rect y="${FLOOR}" width="${W}" height="8" fill="#5a3b2e" opacity=".12"/></svg>`;
}
function pebbleRing() {
  let s = '';
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2; s += `<ellipse cx="${(500 + Math.cos(a) * 395).toFixed(0)}" cy="${(530 + Math.sin(a) * 64).toFixed(0)}" rx="${10 + i % 3 * 2}" ry="6" fill="${i % 3 ? '#e6dccd' : '#d5cbbb'}"/>`; }
  return s;
}

// ---------- מפת השכונה ----------
function houseSVG(h, i, cx) {
  const G = 470;
  if (h.style === 'square') {
    return `<g class="house" style="animation-delay:${i * .4}s" data-i="${i}" tabindex="0" role="button" aria-label="${h.name}">
<ellipse cx="${cx}" cy="${G}" rx="140" ry="22" fill="#dde9f3"/>
<g transform="translate(${cx - 105 * 1.1} ${G - 310 * 1.1}) scale(1.1)">${ITEMS.tree.svg('#6f9a6c')}</g>
<g transform="translate(${cx + 70} ${G - 120}) scale(.65)">${ITEMS.snowman.svg('#c8553d')}</g>
<g transform="translate(${cx - 140} ${G - 60}) scale(.6)">${ITEMS.gift.svg('#6e9cc0')}</g></g>`;
  }
  const w = { ginger: 230, tall: 190, workshop: 270 }[h.style], bh = { ginger: 170, tall: 250, workshop: 160 }[h.style];
  const x0 = cx - w / 2, y0 = G - bh, rh = h.style === 'workshop' ? 80 : 110;
  let win = '';
  const rows = h.style === 'tall' ? [y0 + 30, y0 + 120] : [y0 + 40];
  rows.forEach(y => [x0 + 24, x0 + w - 74].forEach(x => {
    win += `<rect x="${x}" y="${y}" width="50" height="50" rx="6" fill="#f7d488" stroke="#fff" stroke-width="6"/><path d="M${x + 25} ${y} V${y + 50} M${x} ${y + 25} H${x + 50}" stroke="#fff" stroke-width="4"/>`;
  }));
  let lights = '';
  for (let t = 0, j = 0; t <= 1.001; t += .1, j++) {
    const lx = x0 - 20 + t * (w / 2 + 20), ly = y0 - t * rh, rx = cx + t * (w / 2 + 20) - t * (w / 2 + 20) + (w / 2 + 20) * (1 - t);
    lights += `<circle cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="5" fill="${['#f08a7e', '#f7d488', '#a8d5a2', '#9fcbe3'][j % 4]}" class="tw" style="animation-delay:${(j * .3) % 1.4}s"/>`;
    lights += `<circle cx="${(cx + (w / 2 + 20) * (1 - t)).toFixed(1)}" cy="${(G - bh - rh * t + 6).toFixed(1)}" r="5" fill="${['#9fcbe3', '#a8d5a2', '#f7d488', '#f08a7e'][j % 4]}" class="tw" style="animation-delay:${(j * .23) % 1.4}s"/>`;
  }
  const icing = h.style === 'ginger' ? `<path d="M${x0} ${y0 + 12} ${Array.from({ length: 12 }, (_, j) => `Q${x0 + (j + .5) * w / 12} ${y0 + 28} ${x0 + (j + 1) * w / 12} ${y0 + 12}`).join(' ')}" stroke="#fff" stroke-width="6" fill="none"/>
<g transform="translate(${x0 - 44} ${G - 125})">${ITEMS.candycane.svg('#c8553d')}</g>` : '';
  const sign = h.style === 'workshop' ? `<rect x="${cx - 60}" y="${y0 - 30}" width="120" height="34" rx="8" fill="#e9bf5a"/><g transform="translate(${cx - 15} ${y0 - 28}) scale(.33)">${ITEMS.gift.svg('#c8553d')}</g>` : '';
  const doorW = h.style === 'workshop' ? 90 : 56;
  return `<g class="house" style="animation-delay:${i * .4}s" data-i="${i}" tabindex="0" role="button" aria-label="${h.name}">
<rect x="${cx + w / 4}" y="${y0 - rh + 10}" width="30" height="${rh}" fill="${sh(h.body, -.3)}"/><rect x="${cx + w / 4 - 4}" y="${y0 - rh + 4}" width="38" height="14" rx="4" fill="#fff"/>
<circle cx="${cx + w / 4 + 16}" cy="${y0 - rh - 16}" r="12" fill="#fff" opacity=".5" class="smoke"/>
<rect x="${x0}" y="${y0}" width="${w}" height="${bh}" fill="${h.body}"/>
<path d="M${x0 - 26} ${y0 + 6} L${cx} ${y0 - rh} L${x0 + w + 26} ${y0 + 6}Z" fill="${h.roof}"/>
<path d="M${x0 - 26} ${y0 + 6} L${cx} ${y0 - rh} L${x0 + w + 26} ${y0 + 6}" stroke="#fff" stroke-width="14" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
${icing}${win}${lights}${sign}
<rect x="${cx - doorW / 2}" y="${G - 90}" width="${doorW}" height="90" rx="${doorW / 2}" ry="22" fill="${sh(h.body, -.45)}"/>
<circle cx="${cx}" cy="${G - 64}" r="14" fill="none" stroke="#6f9a6c" stroke-width="7"/><circle cx="${cx}" cy="${G - 52}" r="4" fill="#c8553d"/>
<rect x="${cx - doorW / 2 - 10}" y="${G - 4}" width="${doorW + 20}" height="10" rx="4" fill="#fff"/></g>`;
}
function drawMap() {
  const n = hood.houses.length, MW = n * 330 + 140;
  let s = skyScene(hood.sky, MW) + pines(Array.from({ length: n + 1 }, (_, i) => 70 + i * 330), 450, .8);
  s += `<rect y="455" width="${MW}" height="${H}" fill="#f7f3ee" class="nl"/><rect y="530" width="${MW}" height="70" fill="#ece3d8" class="nl"/>`;
  hood.houses.forEach((h, i) => s += houseSVG(h, i, MW - 235 - i * 330));
  hood.looks.slice(0, n).forEach((L, i) => s += `<g transform="translate(${MW - 400 - i * 330} 405) scale(.78)" pointer-events="none">${charInner(L)}</g>`);
  mapEl.innerHTML = `<svg id="mapsvg" viewBox="0 0 ${MW} ${H}" preserveAspectRatio="xMidYMax meet">${s}</svg>`;
  mapEl.dataset.mw = MW;
  fitMap();
  mapEl.querySelectorAll('.house').forEach(g => {
    const go = () => { plink(); enterHouse(+g.dataset.i, 0); };
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}
function fitMap() {
  const svg = $('#mapsvg'); if (!svg) return;
  const r = mapEl.getBoundingClientRect(), w = r.height * mapEl.dataset.mw / H;
  svg.style.width = Math.max(w, r.width) + 'px';
}

// ---------- פס עליון ----------
function drawTop() {
  const snd = `<button class="btn ico" id="bSnd" aria-label="${muted ? 'הפעלת צלילים' : 'השתקה'}">${ic(muted ? 'mute' : 'sound')}</button>`;
  if (view === 'map') {
    top.innerHTML = `<div class="hoods">${HOODS.map(h => `<button class="pc${h.id === hood.id ? ' on' : ''}" data-h="${h.id}" aria-label="${h.name}">${pic(h.icon)}</button>`).join('')}<span class="pc soon" aria-label="שכונה חדשה בקרוב">${ic('lock')}</span></div>${snd}`;
    top.querySelectorAll('[data-h]').forEach(b => b.onclick = () => loadHood(b.dataset.h));
  } else {
    const h = house();
    top.innerHTML = `<button class="btn ico" id="bHome" aria-label="לשכונה">${ic('home')}</button>
<div class="rooms">${h.rooms.length > 1 ? h.rooms.map((r, i) => `<button class="pc${i === ri ? ' on' : ''}" data-r="${i}" aria-label="${r.name}">${pic(r.icon || 'gift')}</button>`).join('') : ''}</div>
<button class="btn ico" id="bUndo" aria-label="ביטול פעולה" ${undo.length ? '' : 'disabled'}>${ic('undo')}</button>
<button class="btn ico" id="bReset" aria-label="סידור החדר מחדש">${ic('reset')}</button>${snd}`;
    $('#bHome').onclick = () => showMap();
    top.querySelectorAll('[data-r]').forEach(b => b.onclick = () => enterHouse(hi, +b.dataset.r));
    $('#bUndo').onclick = doUndo;
    const rs = $('#bReset');
    rs.onclick = () => {
      if (!rs.classList.contains('warn')) { rs.classList.add('warn'); thud(); setTimeout(() => rs.isConnected && drawTop(), 2500); return; }
      pushUndo(); items = startItems(room()); sel = null; save(); drawRoom(); thud();
    };
  }
  $('#bSnd').onclick = () => { muted = !muted; store.set('xd1:muted', muted); drawTop(); plink(); };
}

// ---------- חדר ----------
function mk(t, x, y, o = {}) {
  const it = { id: nid(), t, x, y, s: o.s || 1, c: o.c || 0, f: o.f || 0 };
  if (t === 'char') it.look = o.look || randLook();
  return it;
}
function startItems(r) {
  return r.items.map(a => a[0] === 'char'
    ? mk('char', a[1], a[2], { look: { ...hood.looks[a[3]] }, f: a[4] })
    : mk(a[0], a[1], a[2], { c: a[3], s: a[4], f: a[5] }));
}
function save() { store.set(rkey(), items); snap(); }
function pushUndo(s) { undo.push(s || JSON.stringify(items)); if (undo.length > 30) undo.shift(); const b = $('#bUndo'); if (b) b.disabled = false; }
function doUndo() { if (!undo.length) return; items = JSON.parse(undo.pop()); sel = null; save(); drawRoom(); drawTop(); thud(); }

function itemHTML(it) {
  const d = def(it); if (!d) return '';
  const inner = it.t === 'char' ? charInner(it.look) : d.svg(d.cs ? d.cs[it.c % d.cs.length] : null);
  return `<div class="it${sel === it.id ? ' sel' : ''}" data-id="${it.id}"><div class="in"><svg viewBox="${it.t === 'char' ? `0 0 ${CW} ${CH}` : `0 0 ${d.w} ${d.h}`}" overflow="visible">${inner}</svg></div></div>`;
}
function pos(el, it) {
  const d = def(it), w = d.w * it.s, h = d.h * it.s;
  el.style.cssText = `left:${it.x - w / 2}px;top:${it.y - h}px;width:${w}px;height:${h}px`;
  el.firstChild.firstChild.style.transform = it.f ? 'scaleX(-1)' : '';
}
function drawItems() {
  layer.innerHTML = items.map(itemHTML).join('');
  [...layer.children].forEach(el => pos(el, items.find(i => i.id === el.dataset.id)));
  drawTools();
}
function drawRoom() { bg.innerHTML = roomBG(room()); drawItems(); roomEl.classList.toggle('out', !!room().out); }
const elOf = id => layer.querySelector(`[data-id="${id}"]`);
function redraw(it) { const el = elOf(it.id); if (!el) return; const n = document.createElement('div'); n.innerHTML = itemHTML(it); const ne = n.firstChild; el.replaceWith(ne); pos(ne, it); }

function enterHouse(h, r) {
  hi = h; ri = r; view = 'room'; sel = null; undo = [];
  items = (store.get(rkey()) || startItems(room())).filter(i => def(i));
  app.dataset.view = 'room';
  drawTop(); drawTray(); drawRoom(); fit(); snap(); snowOn(!!room().out);
}
function showMap() { view = 'map'; sel = null; app.dataset.view = 'map'; drawTop(); drawMap(); snap(); snowOn(true); }

function fit() {
  const r = roomEl.getBoundingClientRect();
  k = Math.min(r.width / W, r.height / H);
  stage.style.transform = `translate(${(r.width - W * k) / 2}px,${(r.height - H * k) / 2}px) scale(${k})`;
}
addEventListener('resize', () => { fit(); fitMap(); });

// ---------- סרגל כלים לחפץ נבחר ----------
function drawTools() {
  const it = cur();
  if (!it || view !== 'room') { tb.hidden = true; return; }
  const d = def(it), b = [];
  if (it.t === 'char') b.push(['edit', 'עיצוב']);
  else if (d.cs && d.cs.length > 1) b.push(['color', 'צבע']);
  if (d.act === 'gift') b.push(['open', 'לפתוח']);
  b.push(['big', 'הגדלה'], ['small', 'הקטנה'], ['flip', 'היפוך'], ['back', 'אחורה'], ['dup', 'שכפול'], ['del', 'מחיקה']);
  tb.innerHTML = b.map(([a, l]) => {
    const icon = a === 'color' ? `<i class="sw" style="background:${d.cs[(it.c + 1) % d.cs.length]}"></i>` : ic({ open: 'gift' }[a] || a);
    return `<button data-a="${a}" class="${a === 'del' ? 'dang' : ''}" aria-label="${l}" title="${l}">${icon}</button>`;
  }).join('');
  tb.hidden = false;
}
tb.addEventListener('click', e => {
  const b = e.target.closest('button'); const it = cur(); if (!b || !it) return;
  const a = b.dataset.a;
  if (a === 'edit') return openMaker(it);
  if (a === 'open') return openGift(it);
  pushUndo();
  if (a === 'color') it.c = (it.c + 1) % def(it).cs.length;
  if (a === 'big') it.s = Math.min(2.6, +(it.s * 1.15).toFixed(3));
  if (a === 'small') it.s = Math.max(.35, +(it.s / 1.15).toFixed(3));
  if (a === 'flip') it.f = it.f ? 0 : 1;
  if (a === 'back') { items = [it, ...items.filter(i => i !== it)]; save(); drawItems(); plink(); return; }
  if (a === 'dup') { const n = { ...it, id: nid(), x: Math.min(W - 20, it.x + 40), y: Math.min(H, it.y + 10), look: it.look && { ...it.look } }; items.push(n); sel = n.id; save(); drawItems(); boing(n.id); plink(); return; }
  if (a === 'del') { items = items.filter(i => i !== it); sel = null; save(); drawItems(); thud(); return; }
  save(); redraw(it); drawTools(); boing(it.id); plink();
});
function boing(id) { const el = elOf(id); if (!el) return; el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); }

function openGift(it) {
  pushUndo();
  const t = SURPRISES[Math.random() * SURPRISES.length | 0];
  const n = mk(t, it.x, it.y, { c: Math.random() * 4 | 0 });
  items[items.indexOf(it)] = n; sel = n.id;
  save(); drawItems(); boing(n.id); jingle();
  const d = def(n);
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('i');
    p.className = 'conf';
    p.style.cssText = `left:${it.x}px;top:${it.y - d.h * n.s / 2}px;background:${['#c8553d', '#f7d488', '#7fa37a', '#6e9cc0', '#fff'][i % 5]};--dx:${(Math.random() - .5) * 260}px;--dy:${-60 - Math.random() * 160}px;--r:${Math.random() * 720}deg`;
    stage.appendChild(p); setTimeout(() => p.remove(), 1000);
  }
}

// ---------- גרירה ----------
let drag = null, tdrag = null;
const toStage = e => { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function select(id) { if (sel === id) return; const o = sel && elOf(sel); if (o) o.classList.remove('sel'); sel = id; const n = id && elOf(id); if (n) n.classList.add('sel'); drawTools(); }

stage.addEventListener('pointerdown', e => {
  const el = e.target.closest('.it');
  if (!el) { select(null); return; }
  e.preventDefault();
  const it = items.find(i => i.id === el.dataset.id), p = toStage(e);
  drag = { it, el, dx: it.x - p.x, dy: it.y - p.y, sx: e.clientX, sy: e.clientY, moved: false, snap: JSON.stringify(items) };
});
function startDrag(it, el, e, s) {
  items = items.filter(i => i !== it); items.push(it); layer.appendChild(el);
  drag.moved = true; el.classList.add('drag'); roomEl.classList.add('dragging'); select(it.id);
}
addEventListener('pointermove', e => {
  if (tdrag && !drag) {
    if (tdrag.sy - e.clientY > 22 && Math.abs(tdrag.sy - e.clientY) > Math.abs(tdrag.sx - e.clientX)) {
      const p = toStage(e), it = newFromTray(tdrag.b, p.x, p.y), d = def(it);
      it.y = clamp(p.y + d.h * it.s / 2, 40, H + 20);
      pushUndo(tdrag.snap); items.push(it); layer.insertAdjacentHTML('beforeend', itemHTML(it));
      const el = elOf(it.id); pos(el, it);
      drag = { it, el, dx: 0, dy: d.h * it.s / 2, sx: e.clientX, sy: e.clientY, moved: false, fresh: true };
      startDrag(it, el); tdrag = null; plink();
    }
    return;
  }
  if (!drag) return;
  if (!drag.moved) { if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return; startDrag(drag.it, drag.el); }
  const p = toStage(e), it = drag.it;
  it.x = clamp(p.x + drag.dx, 0, W); it.y = clamp(p.y + drag.dy, 40, H + 30);
  pos(drag.el, it);
  const r = bin.getBoundingClientRect();
  bin.classList.toggle('hot', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom);
});
function endDrag() {
  if (!drag) { tdrag = null; return; }
  const { it, el, moved } = drag;
  if (moved) {
    el.classList.remove('drag'); roomEl.classList.remove('dragging');
    if (!drag.fresh) pushUndo(drag.snap);
    if (bin.classList.contains('hot')) { items = items.filter(i => i !== it); el.remove(); sel = null; drawTools(); thud(); }
    else { boing(it.id); plink(); }
    bin.classList.remove('hot'); save();
  } else {
    const was = sel === it.id;
    select(it.id); boing(it.id); plink();
    if (was && def(it).act === 'gift') openGift(it);
  }
  drag = null;
}
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', () => { if (drag?.moved) endDrag(); drag = null; tdrag = null; });

// ---------- מגירת החפצים ----------
function newFromTray(b, x, y) {
  if (b.dataset.look != null) return mk('char', x, y, { look: { ...hood.looks[+b.dataset.look] } });
  return mk(b.dataset.t, x, y);
}
function drawTray() {
  const list = cat === 'people'
    ? `<button class="ti new" data-new="1" aria-label="דמות חדשה">${ic('plus')}</button>` + hood.looks.map((L, i) => `<button class="ti" data-look="${i}" aria-label="דמות">${charSVG(L, '0 0 120 200')}</button>`).join('')
    : Object.entries(ITEMS).filter(([, d]) => d.cat === cat).map(([t, d]) => `<button class="ti" data-t="${t}" aria-label="${d.n}" title="${d.n}"><svg viewBox="0 0 ${d.w} ${d.h}">${d.svg(d.cs ? d.cs[0] : null)}</svg></button>`).join('');
  const CI = { xmas: pic('tree'), home: pic('armchair'), food: pic('cocoa'), fun: pic('teddy'), people: charSVG(hood.looks[0], '8 6 104 104') };
  tray.innerHTML = `<div class="cats">${CATS.map(([c, n]) => `<button class="pc${c === cat ? ' on' : ''}" data-c="${c}" aria-label="${n}">${CI[c]}</button>`).join('')}</div><div class="list">${list}</div>`;
  tray.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; store.set('xd1:cat', cat); drawTray(); });
  tray.querySelectorAll('.ti').forEach(b => {
    b.addEventListener('pointerdown', e => { if (!b.dataset.new) tdrag = { b, sx: e.clientX, sy: e.clientY, snap: JSON.stringify(items) }; });
    b.addEventListener('click', () => {
      if (b.dataset.new) return openMaker(null);
      const it = newFromTray(b, 0, 0), d = def(it);
      it.x = 300 + Math.random() * 400; it.y = d.h > 160 ? 560 : 480 + Math.random() * 100;
      pushUndo(); items.push(it); sel = it.id; save(); drawItems(); boing(it.id); plink();
    });
  });
}

// ---------- בונה דמויות ----------
const ROWS = [['sk', 'צבע עור', SKIN], ['hs', 'תסרוקת', 'head'], ['hc', 'צבע שיער', HAIRC], ['ey', 'עיניים', 'face'], ['mo', 'פה', 'face'],
  ['of', 'בגדים', 'body'], ['oc', 'צבע בגדים', CLOTH], ['ht', 'כובע', 'head'], ['hk', 'צבע כובע', CLOTH]];
const VB = { head: '0 -6 120 118', face: '20 50 80 56', body: '0 96 120 104' };
let mkr = null;
function openMaker(it) {
  mkr = { it, look: it ? { ...it.look } : randLook() };
  maker.hidden = false; drawMaker(); plink();
}
function drawMaker() {
  const L = mkr.look;
  maker.innerHTML = `<div class="mk">
<div class="pv">${charSVG(L)}</div>
<div class="opts">${ROWS.map(([key, name, kind]) => `<div class="row" aria-label="${name}"><div class="ch">${Array.from({ length: N[key] }, (_, i) =>
    Array.isArray(kind)
      ? `<button class="o sw${L[key] === i ? ' on' : ''}" data-k="${key}" data-v="${i}" style="background:${kind[i]}" aria-label="${name} ${i + 1}"></button>`
      : `<button class="o${L[key] === i ? ' on' : ''}" data-k="${key}" data-v="${i}" aria-label="${name} ${i + 1}">${charSVG({ ...L, [key]: i, ...(key === "hs" || key === "hc" ? { ht: 0 } : {}) }, VB[kind])}</button>`).join('')}</div></div>`).join('')}</div>
<div class="act"><button class="btn big" id="mRand" aria-label="הפתעה">${ic('dice')}</button><button class="btn big ok" id="mOk" aria-label="סיום">${ic('ok')}</button></div></div>`;
  maker.querySelectorAll('.o').forEach(b => b.onclick = () => { mkr.look[b.dataset.k] = +b.dataset.v; const sc = maker.querySelector('.opts').scrollTop; drawMaker(); maker.querySelector('.opts').scrollTop = sc; plink(); });
  $('#mRand').onclick = () => { mkr.look = randLook(); drawMaker(); jingle(); };
  $('#mOk').onclick = closeMaker;
}
function closeMaker() {
  pushUndo();
  if (mkr.it) { mkr.it.look = mkr.look; redraw(mkr.it); boing(mkr.it.id); }
  else { const it = mk('char', 500, 560, { look: mkr.look }); items.push(it); sel = it.id; drawItems(); boing(it.id); }
  save(); maker.hidden = true; mkr = null; jingle();
}
maker.addEventListener('click', e => { if (e.target === maker) closeMaker(); });

// ---------- שלג ----------
const cv = $('#snow'), cx = cv.getContext('2d');
let flakes = [], snowing = false, raf = 0;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function snowOn(on) {
  snowing = on && !calm; cv.hidden = !snowing;
  if (snowing && !raf) raf = requestAnimationFrame(tick);
}
function tick() {
  raf = 0; if (!snowing || document.hidden) return;
  const w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  if (flakes.length < 70) flakes.push({ x: Math.random() * w, y: -10, r: 1 + Math.random() * 3, v: .4 + Math.random(), p: Math.random() * 6 });
  cx.clearRect(0, 0, w, h); cx.fillStyle = 'rgba(255,255,255,.9)';
  for (const f of flakes) {
    f.y += f.v; f.p += .02; f.x += Math.sin(f.p) * .5;
    if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
    cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill();
  }
  raf = requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && snowing && !raf) raf = requestAnimationFrame(tick); });

// ---------- טעינת שכונה ושמירת מצב ----------
function snap() { store.set('xd1:last', { hood: hood?.id, view, hi, ri }); }
async function loadHood(id, st) {
  const h = HOODS.find(x => x.id === id) || HOODS[0];
  hood = (await import(h.file)).default;
  Object.assign(ITEMS, hood.items || {});
  if (st && st.view === 'room' && hood.houses[st.hi]?.rooms[st.ri]) enterHouse(st.hi, st.ri);
  else showMap();
}
window.claude?.hot?.snapshot?.(() => ({ hood: hood?.id, view, hi, ri }));
const start = d => { const st = (d && d.hood) ? d : store.get('xd1:last') || {}; loadHood(st.hood || HOODS[0].id, st); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
