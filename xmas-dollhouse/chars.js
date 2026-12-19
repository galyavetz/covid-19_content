// דמויות: מראה (look) = אינדקסים לכל חלק.
import { sh } from './items.js';

export const SKIN = ['#ffe0c7', '#f6c7a1', '#e0a47c', '#c07f54', '#8d5a3b', '#5e3a26'];
export const HAIRC = ['#2b1d16', '#5a3825', '#a0522d', '#e8b24a', '#f4e1a6', '#d9472b', '#7b5ea7', '#3f8f8a'];
export const CLOTH = ['#d62839', '#2a9d6f', '#3a6fd8', '#f4b400', '#8a4fd1', '#f06ea9', '#ffffff', '#33363d'];
export const N = { sk: 6, hs: 7, hc: 8, ey: 4, mo: 4, of: 6, oc: 8, ht: 6, hk: 8 };
export const CW = 120, CH = 200;

export function randLook() {
  const L = {};
  for (const k in N) L[k] = Math.random() * N[k] | 0;
  return L;
}

const DK = '#2b1d16';
const CAP = 'M20 58 Q20 16 60 16 Q100 16 100 58 Q96 40 82 36 Q70 46 46 42 Q30 42 20 58Z';

export function charInner(L) {
  const sk = SKIN[L.sk], hc = HAIRC[L.hc], oc = CLOTH[L.oc], hk = CLOTH[L.hk], skd = sh(sk, -.14);
  let back = '', front = '';
  switch (L.hs) {
    case 0: front = `<path d="${CAP}" fill="${hc}"/>`; break;
    case 1: back = `<path d="M18 56 Q18 14 60 14 Q102 14 102 56 V122 Q102 134 90 134 H30 Q18 134 18 122Z" fill="${hc}"/>`; front = `<path d="${CAP}" fill="${hc}"/>`; break;
    case 2: front = `<circle cx="26" cy="26" r="15" fill="${hc}"/><circle cx="94" cy="26" r="15" fill="${hc}"/><path d="${CAP}" fill="${hc}"/>`; break;
    case 3: {
      let s = '';
      for (let a = 180; a <= 360; a += 22) { const r = a * Math.PI / 180; s += `<circle cx="${(60 + 38 * Math.cos(r)).toFixed(1)}" cy="${(58 + 38 * Math.sin(r)).toFixed(1)}" r="14" fill="${hc}"/>`; }
      front = s + `<ellipse cx="60" cy="30" rx="34" ry="16" fill="${hc}"/>`;
      back = `<circle cx="22" cy="80" r="13" fill="${hc}"/><circle cx="98" cy="80" r="13" fill="${hc}"/>`;
      break;
    }
    case 4: front = `<path d="M20 60 L20 30 L34 38 L38 10 L50 30 L60 4 L70 30 L82 10 L86 38 L100 30 L100 60 Q92 40 60 40 Q28 40 20 60Z" fill="${hc}"/>`; break;
    case 5: back = `<ellipse cx="104" cy="72" rx="13" ry="32" fill="${hc}" transform="rotate(-12 104 72)"/>`; front = `<path d="${CAP}" fill="${hc}"/><circle cx="98" cy="40" r="6" fill="${hk}"/>`; break;
  }

  const pants = ['#3b4a6b', sh(oc, -.3), sh(oc, -.2), oc, '#3b4a6b', sk][L.of];
  const shoe = L.of === 1 ? '#2a9d6f' : '#3a2a22';
  let torso = '';
  switch (L.of) {
    case 0: torso = `<rect x="30" y="94" width="60" height="62" rx="20" fill="${oc}"/><path d="M32 118 l7 -7 l7 7 l7 -7 l7 7 l7 -7 l7 7 l7 -7 l7 7" stroke="${oc === '#ffffff' ? '#d62839' : '#fff'}" stroke-width="4" fill="none" stroke-linejoin="round"/><rect x="30" y="142" width="60" height="14" rx="7" fill="${sh(oc, -.18)}"/>`; break;
    case 1: torso = `<path d="M32 94 H88 Q92 94 92 106 L98 156 L88 148 L78 158 L68 148 L58 158 L48 148 L38 158 L28 148 L22 156 L28 106 Q28 94 32 94Z" fill="${oc}"/><path d="M40 94 L50 106 L60 94 L70 106 L80 94Z" fill="${sh(oc, -.25)}"/><rect x="27" y="124" width="66" height="9" fill="#33363d"/><rect x="53" y="122" width="14" height="13" rx="2" fill="none" stroke="#f4c430" stroke-width="3"/>`; break;
    case 2: torso = `<rect x="30" y="94" width="60" height="64" rx="18" fill="${oc}"/><rect x="55" y="94" width="10" height="64" fill="#fff"/><rect x="30" y="146" width="60" height="12" rx="6" fill="#fff"/><rect x="30" y="122" width="60" height="9" fill="#33363d"/><rect x="53" y="120" width="14" height="13" rx="2" fill="#f4c430"/>`; break;
    case 3: torso = `<rect x="30" y="94" width="60" height="62" rx="20" fill="${oc}"/>` + [[42, 108], [72, 112], [50, 132], [80, 138], [38, 146], [64, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity=".85"/>`).join('') + `<path d="M48 94 L60 104 L72 94" stroke="#fff" stroke-width="4" fill="none"/>`; break;
    case 4: { const sc = CLOTH[(L.oc + 3) % 8]; torso = `<rect x="30" y="94" width="60" height="64" rx="18" fill="${oc}"/><circle cx="60" cy="118" r="3.5" fill="${sh(oc, -.35)}"/><circle cx="60" cy="134" r="3.5" fill="${sh(oc, -.35)}"/><circle cx="60" cy="150" r="3.5" fill="${sh(oc, -.35)}"/><rect x="34" y="90" width="52" height="14" rx="7" fill="${sc}"/><rect x="66" y="96" width="13" height="36" rx="5" fill="${sc}"/><path d="M66 112 h13 M66 122 h13" stroke="#fff" stroke-width="3"/>`; break; }
    case 5: torso = `<path d="M40 94 H80 Q88 94 90 104 L102 156 Q60 166 18 156 L30 104 Q32 94 40 94Z" fill="${oc}"/><path d="M18 156 Q60 166 102 156 L100 149 Q60 159 20 149Z" fill="#fff"/><circle cx="60" cy="104" r="5" fill="#fff"/>`; break;
  }

  const eyes = [
    `<circle cx="45" cy="62" r="5.5" fill="${DK}"/><circle cx="75" cy="62" r="5.5" fill="${DK}"/><circle cx="47" cy="60" r="1.8" fill="#fff"/><circle cx="77" cy="60" r="1.8" fill="#fff"/>`,
    `<path d="M38 64 Q45 55 52 64 M68 64 Q75 55 82 64" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    `<ellipse cx="45" cy="61" rx="8" ry="9" fill="#fff"/><ellipse cx="75" cy="61" rx="8" ry="9" fill="#fff"/><circle cx="46" cy="62" r="5" fill="${DK}"/><circle cx="76" cy="62" r="5" fill="${DK}"/><circle cx="48" cy="60" r="1.8" fill="#fff"/><circle cx="78" cy="60" r="1.8" fill="#fff"/>`,
    `<circle cx="45" cy="62" r="5.5" fill="${DK}"/><circle cx="47" cy="60" r="1.8" fill="#fff"/><path d="M68 64 Q75 55 82 64" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  ][L.ey];
  const mouth = [
    `<path d="M50 80 Q60 90 70 80" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    `<path d="M48 79 Q60 98 72 79Z" fill="#8c2a2a"/><path d="M53 88 Q60 94 67 88 Q60 85 53 88Z" fill="#ff8a8a"/>`,
    `<ellipse cx="60" cy="84" rx="5" ry="6" fill="#8c2a2a"/>`,
    `<path d="M50 82 Q55 87 60 82 Q65 87 70 82" stroke="${DK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  ][L.mo];
  const hat = [
    '',
    `<path d="M22 40 Q40 -2 92 8 Q110 14 108 34 L98 40Z" fill="${hk === '#ffffff' ? '#d62839' : hk}"/><circle cx="108" cy="34" r="9" fill="#fff"/><rect x="16" y="32" width="88" height="16" rx="8" fill="#fff"/>`,
    `<path d="M22 40 Q50 -10 112 4 Q84 12 98 40Z" fill="${hk}"/><circle cx="111" cy="5" r="6" fill="#f4c430"/><rect x="18" y="34" width="84" height="12" rx="6" fill="${sh(hk, -.25)}"/>`,
    `<path d="M20 46 Q20 6 60 6 Q100 6 100 46Z" fill="${hk}"/><path d="M40 12 V40 M60 8 V40 M80 12 V40" stroke="${sh(hk, -.15)}" stroke-width="3"/><rect x="16" y="36" width="88" height="16" rx="7" fill="${sh(hk, .3)}"/><circle cx="60" cy="7" r="11" fill="#fff"/>`,
    `<g stroke="#8a5a32" stroke-width="7" stroke-linecap="round" fill="none"><path d="M36 26 L24 2 M29 13 L13 8"/><path d="M84 26 L96 2 M91 13 L107 8"/></g><path d="M22 42 Q60 8 98 42" stroke="${hk}" stroke-width="6" fill="none"/>`,
    `<path d="M22 56 Q22 12 60 12 Q98 12 98 56" stroke="${sh(hk, -.2)}" stroke-width="7" fill="none"/><circle cx="20" cy="64" r="14" fill="${hk}"/><circle cx="100" cy="64" r="14" fill="${hk}"/>`,
  ][L.ht];

  return `${back}
<rect x="40" y="148" width="17" height="40" rx="7" fill="${pants}"/><rect x="63" y="148" width="17" height="40" rx="7" fill="${pants}"/>
<ellipse cx="46" cy="190" rx="13" ry="8" fill="${shoe}"/><ellipse cx="74" cy="190" rx="13" ry="8" fill="${shoe}"/>
<rect x="18" y="102" width="18" height="52" rx="9" fill="${oc}" transform="rotate(16 27 104)"/><rect x="84" y="102" width="18" height="52" rx="9" fill="${oc}" transform="rotate(-16 93 104)"/>
<circle cx="13" cy="153" r="9" fill="${sk}"/><circle cx="107" cy="153" r="9" fill="${sk}"/>
<rect x="52" y="86" width="16" height="12" fill="${skd}"/>
${torso}
<circle cx="20" cy="62" r="8" fill="${skd}"/><circle cx="100" cy="62" r="8" fill="${skd}"/>
<circle cx="60" cy="58" r="40" fill="${sk}"/>
<circle cx="36" cy="76" r="7" fill="#ff8fa3" opacity=".55"/><circle cx="84" cy="76" r="7" fill="#ff8fa3" opacity=".55"/>
${eyes}<ellipse cx="60" cy="72" rx="4" ry="3" fill="${skd}"/>${mouth}
${front}${hat}`;
}

export const charSVG = (L, vb = `0 0 ${CW} ${CH}`) =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" overflow="visible">${charInner(L)}</svg>`;
