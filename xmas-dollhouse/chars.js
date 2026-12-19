// דמויות: מראה (look) = אינדקסים לכל חלק.
// ראש רחב וגדול, שיער עבה עם פוני, עיניים קטנות ומבריקות, גוף קטן ונעלי ספורט.
import { sh } from './items.js';

export const SKIN = ['#ffe3cf', '#f7cba8', '#e3a983', '#c48658', '#93603f', '#64402b'];
export const HAIRC = ['#2e211c', '#5c3a26', '#a25a33', '#e6b45a', '#f3dfa8', '#d4643f', '#8d78c2', '#6fb5b0'];
export const CLOTH = ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b', '#b48ec9', '#e89aa6', '#ffffff', '#4a3f3a'];
export const N = { sk: 6, hs: 7, hc: 8, ey: 4, mo: 4, of: 6, oc: 8, ht: 6, hk: 8 };
export const CW = 120, CH = 200;

export function randLook() {
  const L = {};
  for (const k in N) L[k] = Math.random() * N[k] | 0;
  return L;
}

const DK = '#3a2a24';
const HEAD = 'M14 64 Q14 22 60 22 Q106 22 106 64 Q106 106 60 108 Q14 106 14 64Z';
const BANGS = 'M12 64 Q8 14 60 13 Q112 14 108 64 Q102 48 94 42 L88 54 L80 42 L70 52 L60 40 L50 52 L40 42 L32 54 L26 42 Q18 48 12 64Z';
const SWOOP = 'M12 62 Q10 13 60 13 Q110 13 108 62 Q104 44 96 38 Q78 48 62 36 Q44 48 26 38 Q16 46 12 62Z';
const STRAIGHT = 'M13 60 Q11 14 60 13 Q109 14 107 60 Q106 52 100 50 H20 Q14 52 13 60Z';
const SIDE = 'M12 66 Q10 13 60 13 Q110 13 108 64 Q100 38 72 34 Q46 52 12 66Z';
const shine = '<path d="M36 24 Q48 17 62 19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/>';

function hair(L, hc) {
  const f = d => `<path d="${d}" fill="${hc}"/>`;
  let back = '', front = '';
  switch (L.hs) {
    case 0: front = f(SWOOP); break; // קצר
    case 1: back = f('M10 60 Q8 12 60 11 Q112 12 110 60 L113 142 Q88 150 60 147 Q32 150 7 142Z'); front = f(STRAIGHT); break; // ארוך חלק
    case 2: back = `<circle cx="22" cy="22" r="17" fill="${hc}"/><circle cx="98" cy="22" r="17" fill="${hc}"/>`; front = f(BANGS); break; // קוקיות כדור
    case 3: { // מתולתל
      let s = '';
      for (let a = 140; a <= 400; a += 20) { const r = a * Math.PI / 180; s += `<circle cx="${(60 + 47 * Math.cos(r)).toFixed(1)}" cy="${(62 + 44 * Math.sin(r)).toFixed(1)}" r="17" fill="${hc}"/>`; }
      back = s;
      front = [[28, 36], [44, 28], [60, 25], [76, 28], [92, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${hc}"/>`).join('') + `<path d="M18 52 Q60 2 102 52 Q60 30 18 52Z" fill="${hc}"/>`;
      break;
    }
    case 4: front = f('M12 64 Q10 30 22 24 L18 8 L36 18 L42 2 L56 15 L66 0 L74 16 L90 4 L90 22 L104 18 Q110 34 108 64 Q100 44 88 40 L80 50 L70 40 L58 50 L48 40 L38 50 L28 42 Q18 48 12 64Z'); break; // פרוע
    case 5: back = `<path d="M92 26 Q124 30 116 86 Q112 110 100 116 Q106 80 92 44Z" fill="${hc}"/>`; front = f(BANGS) + `<circle cx="96" cy="28" r="7" fill="#e89aa6"/>`; break; // קוקו
    case 6: back = f('M9 62 Q7 12 60 11 Q113 12 111 62 V100 Q111 114 96 112 H24 Q9 114 9 100Z'); front = f(SIDE); break; // קארה
  }
  return { back, front: front + shine };
}

function hat(L, hk) {
  const red = hk === '#ffffff' ? '#c8553d' : hk;
  return [
    '',
    `<path d="M18 40 Q34 -6 90 4 Q114 10 112 34 L100 40Z" fill="${red}"/><rect x="10" y="30" width="100" height="17" rx="8.5" fill="#fff"/><circle cx="112" cy="34" r="9" fill="#fff"/>`,
    `<g transform="rotate(-14 34 22)"><path d="M34 22 L10 8 Q2 22 10 36Z M34 22 L58 8 Q66 22 58 36Z" fill="${red}"/><path d="M30 26 L22 44 L30 40 L34 46 L36 28Z" fill="${sh(red, -.1)}"/><circle cx="34" cy="22" r="7" fill="${sh(red, -.18)}"/></g>`,
    `<path d="M12 46 Q12 2 60 2 Q108 2 108 46Z" fill="${hk}"/><path d="M36 10 V40 M60 4 V40 M84 10 V40" stroke="${sh(hk, -.18)}" stroke-width="3"/><rect x="8" y="36" width="104" height="17" rx="8" fill="${sh(hk, .3)}"/><circle cx="60" cy="4" r="11" fill="#fff"/>`,
    `<g stroke="#8a5a44" stroke-width="7" stroke-linecap="round" fill="none"><path d="M36 28 L26 4 M30 16 L14 12"/><path d="M84 28 L94 4 M90 16 L106 12"/></g><path d="M14 58 Q60 2 106 58" stroke="${hk}" stroke-width="6" fill="none"/>`,
    `<path d="M14 66 Q14 10 60 10 Q106 10 106 66" stroke="${sh(hk, -.2)}" stroke-width="7" fill="none"/><circle cx="12" cy="72" r="15" fill="${hk}"/><circle cx="108" cy="72" r="15" fill="${hk}"/><circle cx="12" cy="72" r="7" fill="${sh(hk, .35)}"/><circle cx="108" cy="72" r="7" fill="${sh(hk, .35)}"/>`,
  ][L.ht];
}

const TORSO = 'M38 106 H82 Q90 106 92 116 L94 154 Q60 160 26 154 L28 116 Q30 106 38 106Z';
function outfit(L, oc) {
  const dk = sh(oc, -.2), lt = oc === '#ffffff' ? '#c8553d' : '#fff';
  const base = `<path d="${TORSO}" fill="${oc}"/>`;
  switch (L.of) {
    case 0: return base + `<path d="M28 126 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" stroke="${lt}" stroke-width="3.5" fill="none" stroke-linejoin="round"/><circle cx="60" cy="140" r="3" fill="${lt}"/><path d="M48 106 Q60 116 72 106" fill="${dk}"/>`;
    case 1: return base + `<path d="M34 108 Q60 90 86 108 Q76 116 60 116 Q44 116 34 108Z" fill="${dk}"/><path d="M52 116 V132 M68 116 V132" stroke="${lt}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 136 H80 L76 152 H44Z" fill="${dk}"/><rect x="26" y="148" width="68" height="9" rx="4.5" fill="${dk}"/>`;
    case 2: return `<path d="${TORSO}" fill="#fff"/><path d="M28 116 H92 M27 128 H93 M27 140 H93" stroke="${sh(oc, .25)}" stroke-width="5"/><path d="M42 124 H78 V158 Q60 162 42 158Z" fill="${oc}"/><path d="M44 126 L38 106 M76 126 L82 106" stroke="${oc}" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="130" r="2.6" fill="#e9bf5a"/><circle cx="74" cy="130" r="2.6" fill="#e9bf5a"/><rect x="52" y="134" width="16" height="11" rx="2" fill="${dk}"/>`;
    case 3: return base + [[42, 120], [74, 118], [52, 138], [82, 142], [36, 146], [64, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${lt}" opacity=".9"/>`).join('') + `<path d="M46 106 L60 118 L74 106Z" fill="${lt}"/><path d="M60 118 V154" stroke="${dk}" stroke-width="2"/>`;
    case 4: { const sc = CLOTH[(L.oc + 3) % 8]; return base + `<circle cx="60" cy="128" r="3" fill="${dk}"/><circle cx="60" cy="142" r="3" fill="${dk}"/><rect x="34" y="102" width="52" height="13" rx="6.5" fill="${sc}"/><rect x="66" y="108" width="12" height="32" rx="5" fill="${sc}"/><path d="M66 124 h12 M66 132 h12" stroke="#fff" stroke-width="2.5"/>`; }
    case 5: return `<path d="M40 106 H80 Q88 106 88 116 V130 L104 162 Q60 170 16 162 L32 130 V116 Q32 106 40 106Z" fill="${oc}"/><path d="M16 162 Q60 170 104 162 L101 155 Q60 163 19 155Z" fill="#fff"/><rect x="32" y="128" width="56" height="6" fill="${dk}"/><path d="M52 110 L60 116 L68 110 L68 122 L60 116 L52 122Z" fill="${lt}"/>`;
  }
}

export function charInner(L) {
  const sk = SKIN[L.sk], hc = HAIRC[L.hc], oc = CLOTH[L.oc], hk = CLOTH[L.hk], skd = sh(sk, -.12);
  const { back, front } = hair(L, hc);
  const pants = ['#4f5f7f', '#4f5f7f', oc, oc, '#4f5f7f', '#fff'][L.of];
  const shoe = CLOTH[(L.oc + 5) % 8] === '#ffffff' ? '#e89aa6' : CLOTH[(L.oc + 5) % 8];
  const sneaker = x => `<path d="M${x} 188 Q${x} 175 ${x + 13} 175 Q${x + 26} 175 ${x + 26} 188Z" fill="${shoe}"/><rect x="${x - 1}" y="185" width="28" height="7" rx="3.5" fill="#fff"/>`;
  const brow = sh(hc, -.35);
  const eyes = [
    `<ellipse cx="44" cy="72" rx="5" ry="6.5" fill="${DK}"/><ellipse cx="76" cy="72" rx="5" ry="6.5" fill="${DK}"/><circle cx="46" cy="69.5" r="2" fill="#fff"/><circle cx="78" cy="69.5" r="2" fill="#fff"/>`,
    `<path d="M37 73 Q44 65 51 73 M69 73 Q76 65 83 73" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    `<ellipse cx="44" cy="72" rx="5" ry="6.5" fill="${DK}"/><ellipse cx="76" cy="72" rx="5" ry="6.5" fill="${DK}"/><circle cx="46" cy="69.5" r="2" fill="#fff"/><circle cx="78" cy="69.5" r="2" fill="#fff"/><path d="M39 67 L35 64 M81 67 L85 64" stroke="${DK}" stroke-width="2.5" stroke-linecap="round"/>`,
    `<ellipse cx="44" cy="72" rx="5" ry="6.5" fill="${DK}"/><circle cx="46" cy="69.5" r="2" fill="#fff"/><path d="M70 68 L80 72 L70 76" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  ][L.ey];
  const mouth = [
    `<path d="M53 90 Q60 96 67 90" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<path d="M51 88 Q60 102 69 88Z" fill="#8a3b36" stroke="${DK}" stroke-width="2" stroke-linejoin="round"/><path d="M55 95 Q60 99 65 95 Q60 92 55 95Z" fill="#f08c8c" stroke="none"/>`,
    `<ellipse cx="60" cy="92" rx="3.5" ry="4.5" fill="#8a3b36" stroke="${DK}" stroke-width="2"/>`,
    `<path d="M52 89 Q60 95 68 89" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 92 Q57 100 62 100 Q66 100 65 92Z" fill="#f08c8c" stroke="${DK}" stroke-width="2"/>`,
  ][L.mo];

  return `${back}
<rect x="44" y="150" width="13" height="30" rx="5" fill="${pants}"/><rect x="63" y="150" width="13" height="30" rx="5" fill="${pants}"/>
${sneaker(36)}${sneaker(58)}
<rect x="24" y="110" width="14" height="40" rx="7" fill="${oc}" transform="rotate(12 31 112)"/><rect x="82" y="110" width="14" height="40" rx="7" fill="${oc}" transform="rotate(-12 89 112)"/>
<circle cx="23" cy="151" r="7.5" fill="${sk}"/><circle cx="97" cy="151" r="7.5" fill="${sk}"/>
<rect x="53" y="98" width="14" height="12" fill="${skd}"/>
${outfit(L, oc)}
<ellipse cx="15" cy="72" rx="7" ry="9" fill="${sk}"/><ellipse cx="105" cy="72" rx="7" ry="9" fill="${sk}"/>
<path d="${HEAD}" fill="${sk}"/>
<ellipse cx="34" cy="85" rx="7.5" ry="4.5" fill="#f29b95" opacity=".55"/><ellipse cx="86" cy="85" rx="7.5" ry="4.5" fill="#f29b95" opacity=".55"/>
<path d="M37 59 Q44 55 51 59 M69 59 Q76 55 83 59" stroke="${brow}" stroke-width="3" fill="none" stroke-linecap="round"/>
${eyes}<path d="M57 82 Q60 85 63 82" stroke="${skd === sk ? DK : sh(sk, -.3)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${mouth}
${front}${hat(L, hk)}`;
}

export const charSVG = (L, vb = `0 0 ${CW} ${CH}`) =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" overflow="visible">${charInner(L)}</svg>`;
