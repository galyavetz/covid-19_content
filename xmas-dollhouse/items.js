// ספריית החפצים המשותפת לכל השכונות.
// כל חפץ: n שם, cat קטגוריה, w/h גודל על הבמה (במה = 1000x600), cs צבעים להחלפה, svg(c) ציור.
// act:'gift' = אפשר לפתוח.

export const sh = (hex, a) => {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a)));
  return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
};

const star = (cx, cy, R, r, fill, cls = '') => {
  let p = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R;
    p += `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)} `;
  }
  return `<polygon points="${p}" fill="${fill}" stroke="${sh(fill, -.2)}" stroke-width="2" stroke-linejoin="round" class="${cls}"/>`;
};
const LIGHTS = ['#f08a7e', '#f7d488', '#a8d5a2', '#9fcbe3', '#f4b6c2'];
const bulb = (x, y, i, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${LIGHTS[i % 5]}" class="tw" style="animation-delay:${(i * 0.37) % 1.4}s"/>`;
const WOOD = ['#c48a5c', '#a06a46', '#e2c39b', '#f4ead9', '#8fa9a0'];
const BRIGHT = ['#d9785b', '#9cb68f', '#8fb3c9', '#e6b655', '#e8a6a0', '#f3e6d3'];
const GIFT = ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b', '#b48ec9', '#e89aa6'];
const leg = (x, y, h = 16, w = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#5b3b25"/>`;

export const CATS = [['xmas', 'חג'], ['home', 'בית'], ['food', 'אוכל'], ['fun', 'צעצועים וחיות'], ['people', 'דמויות']];

export const ITEMS = {
  // ---------- חג ----------
  tree: { n: 'עץ אשוח', cat: 'xmas', w: 210, h: 310, cs: ['#6f9a6c', '#4f7a5a', '#a9c79a', '#f3f1ea'], svg: c => {
    const orn = [[80, 100, 0], [130, 120, 2], [60, 170, 3], [110, 165, 1], [155, 190, 4], [40, 240, 2], [95, 235, 0], [150, 250, 3], [185, 245, 1]];
    const lt = [[105, 70], [90, 120], [140, 150], [70, 205], [125, 205], [170, 220], [30, 260], [80, 262], [130, 268], [178, 264]];
    return `<rect x="92" y="268" width="26" height="38" rx="4" fill="#7a4a2a"/>
<path d="M105 120 L205 275 Q105 292 5 275Z" fill="${sh(c, -.15)}"/>
<path d="M105 70 L182 192 Q105 206 28 192Z" fill="${c}"/>
<path d="M105 28 L160 112 Q105 124 50 112Z" fill="${sh(c, .12)}"/>
<path d="M42 262 Q105 240 175 268" stroke="#f7d488" stroke-width="4" fill="none"/>
<path d="M50 182 Q105 165 160 186" stroke="#f7d488" stroke-width="4" fill="none"/>
${orn.map(([x, y, i]) => `<circle cx="${x}" cy="${y}" r="10" fill="${GIFT[i]}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".7"/>`).join('')}
${lt.map(([x, y], i) => bulb(x, y, i, 4)).join('')}
${star(105, 26, 24, 10, '#f7d488', 'tw')}`; } },

  gift: { n: 'מתנה', cat: 'xmas', w: 100, h: 95, cs: GIFT, act: 'gift', svg: c => {
    const rb = c === '#e3b04b' ? '#c8553d' : '#f7d488';
    return `<rect x="6" y="32" width="88" height="62" rx="6" fill="${c}"/>
<rect x="0" y="20" width="100" height="20" rx="6" fill="${sh(c, -.12)}"/>
<rect x="44" y="20" width="12" height="74" fill="${rb}"/>
<ellipse cx="36" cy="14" rx="16" ry="9" fill="${rb}" transform="rotate(20 36 14)"/>
<ellipse cx="64" cy="14" rx="16" ry="9" fill="${rb}" transform="rotate(-20 64 14)"/>
<circle cx="50" cy="19" r="7" fill="${sh(rb, -.15)}"/>`; } },

  gift2: { n: 'מתנה גבוהה', cat: 'xmas', w: 76, h: 125, cs: GIFT.slice(2).concat(GIFT.slice(0, 2)), act: 'gift', svg: c => {
    const rb = '#fff';
    return `<rect x="5" y="34" width="66" height="90" rx="6" fill="${c}"/>
<rect x="0" y="24" width="76" height="18" rx="6" fill="${sh(c, -.12)}"/>
<rect x="5" y="70" width="66" height="10" fill="${rb}"/><rect x="33" y="24" width="10" height="100" fill="${rb}"/>
<ellipse cx="28" cy="16" rx="13" ry="8" fill="${rb}" transform="rotate(20 28 16)"/>
<ellipse cx="48" cy="16" rx="13" ry="8" fill="${rb}" transform="rotate(-20 48 16)"/>
<circle cx="38" cy="22" r="6" fill="#ddd"/>`; } },

  stocking: { n: 'גרב חג', cat: 'xmas', w: 70, h: 110, cs: ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b'], svg: c =>
    `<path d="M14 24 H52 V74 Q52 102 26 106 Q2 108 4 88 Q6 76 18 72 Z" fill="${c}"/>
<path d="M4 88 Q6 76 18 72 L22 90 Q12 104 6 98Z" fill="${sh(c, .35)}"/>
<path d="M14 40 H52 M14 56 H52" stroke="${sh(c, .35)}" stroke-width="5"/>
<rect x="8" y="4" width="50" height="24" rx="8" fill="#fff"/>
<path d="M50 6 q14 -6 12 10" stroke="#ccc" stroke-width="3" fill="none"/>` },

  wreath: { n: 'זר', cat: 'xmas', w: 110, h: 115, cs: ['#6f9a6c', '#4f7a5a', '#6fbf8e'], svg: c => {
    let s = '';
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; s += `<circle cx="${(55 + 38 * Math.cos(a)).toFixed(1)}" cy="${(55 + 38 * Math.sin(a)).toFixed(1)}" r="13" fill="${i % 2 ? c : sh(c, -.18)}"/>`; }
    const b = [[30, 30], [82, 34], [24, 70], [86, 74], [55, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#d1604a"/>`).join('');
    return `${s}${b}<path d="M55 92 L30 112 L36 92 Z M55 92 L80 112 L74 92Z" fill="#c8553d"/><ellipse cx="42" cy="88" rx="14" ry="9" fill="#c8553d"/><ellipse cx="68" cy="88" rx="14" ry="9" fill="#c8553d"/><circle cx="55" cy="90" r="7" fill="#9a3b2c"/>`; } },

  candycane: { n: 'מקל סוכר', cat: 'xmas', w: 48, h: 125, cs: ['#d1604a', '#7fa37a', '#6e9cc0'], svg: c =>
    `<path d="M34 120 V36 a15 15 0 0 0 -30 0 v6" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M34 120 V36 a15 15 0 0 0 -30 0 v6" stroke="${c}" stroke-width="12" fill="none" stroke-dasharray="9 9"/>` },

  snowman: { n: 'איש שלג', cat: 'xmas', w: 130, h: 185, cs: ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b', '#b48ec9'], svg: c =>
    `<circle cx="65" cy="138" r="45" fill="#f4f8fb"/><path d="M28 160 A45 45 0 0 0 108 158 A50 50 0 0 1 28 160Z" fill="#d6e4ef"/>
<circle cx="65" cy="84" r="32" fill="#f4f8fb"/>
<circle cx="65" cy="44" r="25" fill="#f4f8fb"/>
<rect x="38" y="62" width="54" height="13" rx="6" fill="${c}"/><rect x="72" y="66" width="13" height="34" rx="5" fill="${sh(c, -.15)}"/>
<circle cx="57" cy="40" r="3.5" fill="#4a3328"/><circle cx="73" cy="40" r="3.5" fill="#4a3328"/>
<path d="M64 47 L88 52 L64 53Z" fill="#e8894a"/>
<circle cx="65" cy="88" r="4" fill="#4a3328"/><circle cx="65" cy="104" r="4" fill="#4a3328"/><circle cx="65" cy="128" r="4" fill="#4a3328"/>
<path d="M36 86 L6 70 M14 74 L8 62" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>
<path d="M94 86 L124 70 M116 74 L124 62" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>
<rect x="42" y="18" width="46" height="6" rx="3" fill="#4a3328"/><rect x="50" y="0" width="30" height="22" rx="3" fill="#4a3328"/><rect x="50" y="12" width="30" height="5" fill="${c}"/>` },

  lights: { n: 'שרשרת אורות', cat: 'xmas', w: 330, h: 60, cs: ['#2d4a2d', '#7a4a2a', '#ffffff'], svg: c => {
    let p = 'M0 14', b = '';
    for (let x = 0; x <= 330; x += 10) p += ` L${x} ${(20 + 12 * Math.sin(x / 330 * Math.PI * 3)).toFixed(1)}`;
    for (let x = 12, i = 0; x < 330; x += 30, i++) { const y = 20 + 12 * Math.sin(x / 330 * Math.PI * 3); b += `<rect x="${x - 3}" y="${(y).toFixed(1)}" width="6" height="6" fill="#444"/><ellipse cx="${x}" cy="${(y + 13).toFixed(1)}" rx="6" ry="9" fill="${LIGHTS[i % 5]}" class="tw" style="animation-delay:${(i * .31) % 1.4}s"/>`; }
    return `<path d="${p}" stroke="${c}" stroke-width="3" fill="none"/>${b}`; } },

  star: { n: 'כוכב', cat: 'xmas', w: 90, h: 90, cs: ['#f7d488', '#e5e5e5', '#ff6b6b', '#9fcbe3'], svg: c => star(45, 47, 42, 18, c) + `<circle cx="36" cy="36" r="5" fill="#fff" opacity=".6"/>` },

  candle: { n: 'נר', cat: 'xmas', w: 46, h: 100, cs: ['#c8553d', '#f3efe6', '#7fa37a', '#e3b04b'], svg: c =>
    `<circle cx="23" cy="24" r="18" fill="#f7d488" opacity=".25" class="fl"/>
<path d="M23 6 Q12 22 23 34 Q34 22 23 6Z" fill="#f0a050" class="fl"/><path d="M23 16 Q17 26 23 32 Q29 26 23 16Z" fill="#f7d488" class="fl"/>
<rect x="21" y="32" width="4" height="8" fill="#333"/>
<rect x="11" y="40" width="24" height="54" rx="4" fill="${c}"/><rect x="14" y="44" width="5" height="44" rx="2" fill="#fff" opacity=".35"/>
<ellipse cx="23" cy="95" rx="20" ry="5" fill="#c9a227"/>` },

  bell: { n: 'פעמון', cat: 'xmas', w: 80, h: 92, cs: ['#e9bf5a', '#e5e5e5', '#c8553d'], svg: c =>
    `<path d="M40 14 Q14 14 14 50 Q14 66 4 76 H76 Q66 66 66 50 Q66 14 40 14Z" fill="${c}"/>
<path d="M24 50 Q24 26 36 22" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>
<rect x="2" y="72" width="76" height="9" rx="4" fill="${sh(c, -.2)}"/><circle cx="40" cy="84" r="7" fill="${sh(c, -.3)}"/>
<ellipse cx="30" cy="9" rx="11" ry="6" fill="#6f9a6c" transform="rotate(-20 30 9)"/><ellipse cx="50" cy="9" rx="11" ry="6" fill="#6f9a6c" transform="rotate(20 50 9)"/><circle cx="40" cy="12" r="5" fill="#d1604a"/>` },

  ornament: { n: 'כדור קישוט', cat: 'xmas', w: 60, h: 72, cs: GIFT, svg: c =>
    `<path d="M30 0 v8" stroke="#999" stroke-width="2"/><rect x="22" y="8" width="16" height="10" rx="2" fill="#c9a227"/>
<circle cx="30" cy="44" r="27" fill="${c}"/><path d="M5 40 Q30 52 55 40" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>
<circle cx="20" cy="32" r="6" fill="#fff" opacity=".55"/>` },

  sled: { n: 'מזחלת', cat: 'xmas', w: 200, h: 90, cs: ['#c8553d', '#7fa37a', '#6e9cc0', '#a0643a'], svg: c =>
    `<path d="M10 76 H172 Q194 76 192 56" stroke="#8a5a32" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M40 76 V54 M150 76 V54" stroke="#8a5a32" stroke-width="6"/>
<rect x="22" y="34" width="150" height="22" rx="8" fill="${c}"/><rect x="22" y="22" width="20" height="34" rx="6" fill="${sh(c, -.15)}"/>
<path d="M40 44 H160" stroke="#fff" stroke-width="3" opacity=".5"/>` },

  reindeer: { n: 'איל צפוני', cat: 'xmas', w: 170, h: 185, cs: ['#a0643a', '#c48a52', '#6e4426', '#e8d6c0'], svg: c =>
    `<rect x="44" y="120" width="14" height="60" rx="6" fill="${sh(c, -.2)}"/><rect x="104" y="120" width="14" height="60" rx="6" fill="${sh(c, -.2)}"/>
<ellipse cx="82" cy="116" rx="56" ry="32" fill="${c}"/>
<rect x="62" y="120" width="14" height="62" rx="6" fill="${c}"/><rect x="120" y="118" width="14" height="62" rx="6" fill="${c}"/>
<ellipse cx="82" cy="126" rx="32" ry="14" fill="${sh(c, .4)}"/>
<path d="M118 102 Q132 70 140 56" stroke="${c}" stroke-width="24" stroke-linecap="round"/>
<path d="M134 34 L128 8 M130 22 L118 14 M146 32 L156 6 M150 20 L164 16" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="144" cy="50" rx="24" ry="20" fill="${c}"/><ellipse cx="160" cy="58" rx="12" ry="10" fill="${sh(c, .3)}"/>
<circle cx="166" cy="56" r="6" fill="#c8553d"/><circle cx="140" cy="44" r="4" fill="#4a3328"/>
<ellipse cx="124" cy="38" rx="10" ry="5" fill="${sh(c, -.15)}" transform="rotate(-30 124 38)"/>
<path d="M28 104 Q16 94 20 86" stroke="${sh(c, .3)}" stroke-width="8" stroke-linecap="round"/>
<rect x="110" y="72" width="34" height="10" rx="5" fill="#c8553d" transform="rotate(-50 127 77)"/><circle cx="118" cy="86" r="6" fill="#e9bf5a"/>
<rect x="40" y="174" width="20" height="8" rx="3" fill="#3a2a22"/><rect x="60" y="176" width="20" height="8" rx="3" fill="#3a2a22"/><rect x="102" y="174" width="20" height="8" rx="3" fill="#3a2a22"/><rect x="118" y="174" width="20" height="8" rx="3" fill="#3a2a22"/>` },

  sack: { n: 'שק מתנות', cat: 'xmas', w: 120, h: 135, cs: ['#c49a6c', '#c8553d', '#7fa37a'], svg: c =>
    `<rect x="30" y="2" width="34" height="34" rx="4" fill="#6e9cc0"/><rect x="44" y="2" width="6" height="34" fill="#f7d488"/>
<rect x="58" y="10" width="34" height="28" rx="4" fill="#e89aa6"/><rect x="72" y="10" width="6" height="28" fill="#fff"/>
<path d="M24 40 Q60 30 96 40 Q122 80 110 120 Q60 140 10 120 Q-2 80 24 40Z" fill="${c}"/>
<path d="M22 48 Q60 40 98 48" stroke="${sh(c, -.25)}" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M30 80 Q36 110 28 118" stroke="${sh(c, -.15)}" stroke-width="4" fill="none"/>
<circle cx="74" cy="90" r="5" fill="${sh(c, -.2)}"/><circle cx="56" cy="104" r="4" fill="${sh(c, -.2)}"/>` },

  // ---------- בית ----------
  sofa: { n: 'ספה', cat: 'home', w: 260, h: 130, cs: BRIGHT, svg: c =>
    `<rect x="12" y="12" width="236" height="78" rx="32" fill="${sh(c, -.12)}"/>
<rect x="36" y="30" width="84" height="46" rx="18" fill="${sh(c, .25)}"/><rect x="140" y="30" width="84" height="46" rx="18" fill="${sh(c, .25)}"/>
${leg(24, 112)}${leg(224, 112)}
<rect x="26" y="72" width="208" height="44" rx="16" fill="${c}"/>
<rect x="0" y="50" width="52" height="68" rx="24" fill="${sh(c, -.05)}"/><rect x="208" y="50" width="52" height="68" rx="24" fill="${sh(c, -.05)}"/>` },

  armchair: { n: 'כורסה', cat: 'home', w: 150, h: 135, cs: BRIGHT.slice(1).concat(BRIGHT[0]), svg: c =>
    `<rect x="16" y="6" width="118" height="84" rx="34" fill="${sh(c, -.12)}"/>${leg(24, 116, 18)}${leg(114, 116, 18)}
<rect x="22" y="74" width="106" height="46" rx="16" fill="${c}"/>
<rect x="0" y="50" width="42" height="72" rx="20" fill="${sh(c, -.04)}"/><rect x="108" y="50" width="42" height="72" rx="20" fill="${sh(c, -.04)}"/>` },

  table: { n: 'שולחן', cat: 'home', w: 220, h: 110, cs: WOOD, svg: c =>
    `<rect x="18" y="20" width="16" height="90" rx="5" fill="${sh(c, -.25)}"/><rect x="186" y="20" width="16" height="90" rx="5" fill="${sh(c, -.25)}"/>
<rect x="0" y="6" width="220" height="22" rx="8" fill="${c}"/>
<path d="M70 6 H150 V40 L140 34 L130 40 L120 34 L110 40 L100 34 L90 40 L80 34 L70 40Z" fill="#c8553d"/>` },

  chair: { n: 'כיסא', cat: 'home', w: 82, h: 140, cs: WOOD, svg: c =>
    `<rect x="10" y="0" width="62" height="74" rx="16" fill="${c}"/><rect x="22" y="12" width="38" height="50" rx="10" fill="${sh(c, .25)}"/>
<rect x="10" y="80" width="11" height="60" rx="4" fill="${sh(c, -.25)}"/><rect x="61" y="80" width="11" height="60" rx="4" fill="${sh(c, -.25)}"/>
<rect x="2" y="68" width="78" height="17" rx="7" fill="${sh(c, -.1)}"/>` },

  bed: { n: 'מיטה', cat: 'home', w: 290, h: 160, cs: GIFT, svg: c =>
    `<rect x="0" y="0" width="54" height="152" rx="22" fill="#8a5a32"/><rect x="260" y="56" width="30" height="96" rx="12" fill="#8a5a32"/>
<rect x="30" y="74" width="246" height="50" rx="14" fill="#fff"/>
<ellipse cx="82" cy="72" rx="36" ry="18" fill="#f1f1f1"/><ellipse cx="82" cy="68" rx="32" ry="14" fill="#fff"/>
<rect x="120" y="62" width="156" height="70" rx="18" fill="${c}"/>
<path d="M130 84 H266 M130 104 H266" stroke="#fff" stroke-width="5" opacity=".5"/>
${leg(40, 140, 18)}${leg(262, 140, 18)}` },

  lamp: { n: 'מנורה', cat: 'home', w: 80, h: 210, cs: ['#f2b33d', '#d9785b', '#2f8f6b', '#4a78c2', '#f3efe6'], svg: c =>
    `<ellipse cx="40" cy="60" rx="34" ry="12" fill="#ffe8a3" opacity=".6"/>
<rect x="37" y="56" width="6" height="140" fill="#6b5b4b"/><ellipse cx="40" cy="200" rx="30" ry="9" fill="#6b5b4b"/>
<path d="M18 2 H62 L78 60 H2Z" fill="${c}" stroke="${sh(c, -.2)}" stroke-width="3" stroke-linejoin="round"/>` },

  rug: { n: 'שטיח', cat: 'home', w: 320, h: 70, cs: ['#d9785b', '#2f8f6b', '#4a78c2', '#8e5bb5', '#f2b33d'], svg: c =>
    `<ellipse cx="160" cy="35" rx="160" ry="34" fill="${c}"/>
<ellipse cx="160" cy="35" rx="124" ry="24" fill="none" stroke="${sh(c, .45)}" stroke-width="5" stroke-dasharray="14 8"/>
<ellipse cx="160" cy="35" rx="70" ry="12" fill="${sh(c, -.18)}"/>` },

  bookshelf: { n: 'כוננית', cat: 'home', w: 150, h: 240, cs: WOOD, svg: c => {
    let b = '';
    [94, 162, 228].forEach((y, j) => {
      for (let i = 0, x = 14; ; i++) {
        const w = 10 + ((i * 7 + j * 3) % 3) * 4, h = 38 + ((i * 5 + j) % 4) * 5;
        if (x + w > 138) break;
        b += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${GIFT[(i + j * 2) % 6]}"/>`;
        x += w + 2;
      }
    });
    return `<rect width="150" height="240" rx="10" fill="${c}"/><rect x="8" y="8" width="134" height="224" rx="6" fill="${sh(c, -.35)}"/>${b}
<rect x="8" y="94" width="134" height="8" fill="${c}"/><rect x="8" y="162" width="134" height="8" fill="${c}"/>`; } },

  fireplace: { n: 'אח', cat: 'home', w: 240, h: 210, cs: ['#b5523b', '#9c9a95', '#e8dccb', '#5c7c8a'], svg: c => {
    let br = '';
    for (let r = 0; r < 6; r++) for (let i = 0; i < 5; i++) br += `<rect x="${(r % 2 ? 0 : 24) + i * 48 + 8}" y="${36 + r * 28}" width="40" height="20" rx="3" fill="${sh(c, .12)}"/>`;
    return `<rect x="8" y="20" width="224" height="190" fill="${c}"/>${br}
<path d="M58 210 V126 Q58 84 120 84 Q182 84 182 126 V210Z" fill="#2b1b14"/>
<rect x="0" y="6" width="240" height="24" rx="6" fill="#6b4226"/>
<rect x="76" y="186" width="88" height="14" rx="7" fill="#7a4a2a"/><rect x="84" y="176" width="72" height="12" rx="6" fill="#8a5a32"/>
<g class="fl"><path d="M86 186 Q80 150 104 128 Q100 156 118 164 Q114 136 132 118 Q160 156 154 186Z" fill="#ee9a4f"/>
<path d="M100 186 Q98 162 112 150 Q114 170 124 172 Q124 156 136 146 Q146 170 140 186Z" fill="#f7d488"/></g>`; } },

  plant: { n: 'עציץ', cat: 'home', w: 90, h: 150, cs: ['#d9785b', '#4a78c2', '#f3efe6', '#f2b33d'], svg: c =>
    `<ellipse cx="30" cy="60" rx="14" ry="40" fill="#6f9a6c" transform="rotate(-25 30 60)"/>
<ellipse cx="60" cy="56" rx="14" ry="42" fill="#86ad7c" transform="rotate(22 60 56)"/>
<ellipse cx="45" cy="46" rx="13" ry="44" fill="#4f7a5a"/>
<circle cx="38" cy="40" r="6" fill="#d1604a"/><circle cx="52" cy="30" r="6" fill="#d1604a"/><circle cx="60" cy="58" r="6" fill="#d1604a"/>
<path d="M16 96 H74 L66 150 H24Z" fill="${c}"/><rect x="12" y="92" width="66" height="14" rx="5" fill="${sh(c, -.15)}"/>` },

  oven: { n: 'תנור', cat: 'home', w: 150, h: 170, cs: ['#f3efe6', '#d9785b', '#7fc8b2', '#4a3f3a'], svg: c =>
    `<rect x="0" y="16" width="150" height="154" rx="12" fill="${c}"/><rect x="0" y="0" width="150" height="22" rx="6" fill="#4a4a4a"/>
<ellipse cx="40" cy="10" rx="22" ry="5" fill="#4a3328"/><ellipse cx="110" cy="10" rx="22" ry="5" fill="#4a3328"/>
<circle cx="30" cy="38" r="7" fill="${sh(c, -.35)}"/><circle cx="60" cy="38" r="7" fill="${sh(c, -.35)}"/><circle cx="90" cy="38" r="7" fill="${sh(c, -.35)}"/><circle cx="120" cy="38" r="7" fill="${sh(c, -.35)}"/>
<rect x="14" y="58" width="122" height="96" rx="10" fill="${sh(c, -.25)}"/><rect x="26" y="74" width="98" height="64" rx="8" fill="#3a2418"/>
<rect x="26" y="112" width="98" height="26" rx="6" fill="#f0a050" opacity=".55" class="tw"/>
<rect x="30" y="62" width="90" height="6" rx="3" fill="#bbb"/>` },

  fridge: { n: 'מקרר', cat: 'home', w: 120, h: 240, cs: ['#f3efe6', '#7fc8b2', '#d9785b', '#f2b33d'], svg: c =>
    `<rect x="0" y="0" width="120" height="240" rx="16" fill="${c}"/><rect x="0" y="86" width="120" height="6" fill="${sh(c, -.2)}"/>
<rect x="12" y="30" width="8" height="40" rx="4" fill="${sh(c, -.3)}"/><rect x="12" y="106" width="8" height="60" rx="4" fill="${sh(c, -.3)}"/>
<circle cx="70" cy="30" r="8" fill="#d1604a"/><rect x="58" y="120" width="34" height="40" rx="3" fill="#fff" transform="rotate(6 75 140)"/>
<path d="M64 132 h20 M64 140 h16 M64 148 h20" stroke="#6e9cc0" stroke-width="2" transform="rotate(6 75 140)"/>
<circle cx="96" cy="44" r="7" fill="#e3b04b"/>` },

  frame: { n: 'תמונה', cat: 'home', w: 110, h: 86, cs: ['#c9a227', '#8a5a32', '#d9785b', '#f3efe6'], svg: c =>
    `<rect width="110" height="86" rx="6" fill="${c}"/><rect x="10" y="10" width="90" height="66" fill="#8ec5ff"/>
<path d="M10 64 L40 34 L62 54 L76 42 L100 64 V76 H10Z" fill="#fff"/><path d="M10 64 L40 34 L50 44 L38 52Z" fill="#dbe9f6"/>
<circle cx="80" cy="26" r="8" fill="#f7d488"/>` },

  // ---------- אוכל ----------
  cocoa: { n: 'שוקו חם', cat: 'food', w: 72, h: 80, cs: ['#c8553d', '#f3efe6', '#7fa37a', '#6e9cc0'], svg: c =>
    `<path d="M22 16 q-8 -8 0 -14 M36 18 q-8 -8 0 -16" stroke="#fff" stroke-width="3" fill="none" opacity=".7" class="fl" stroke-linecap="round"/>
<path d="M52 40 q20 0 18 16 q-2 14 -18 12" stroke="${sh(c, -.15)}" stroke-width="7" fill="none"/>
<rect x="4" y="26" width="52" height="52" rx="10" fill="${c}"/><ellipse cx="30" cy="28" rx="26" ry="7" fill="#6b3a1f"/>
<rect x="16" y="22" width="9" height="8" rx="2" fill="#fff"/><rect x="30" y="20" width="9" height="8" rx="2" fill="#fff"/>
<path d="M14 52 h32" stroke="#fff" stroke-width="4" opacity=".6"/>` },

  cookies: { n: 'עוגיות', cat: 'food', w: 120, h: 46, cs: ['#f3efe6', '#7fc8b2', '#d9785b'], svg: c =>
    `<ellipse cx="60" cy="36" rx="58" ry="10" fill="${c}"/><ellipse cx="60" cy="34" rx="44" ry="6" fill="${sh(c, -.08)}"/>
${[[38, 26], [60, 20], [82, 26], [50, 14], [72, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#d9a066"/><circle cx="${x - 4}" cy="${y - 3}" r="2" fill="#5b3b25"/><circle cx="${x + 4}" cy="${y + 2}" r="2" fill="#5b3b25"/>`).join('')}` },

  ginger: { n: 'איש ג׳ינג׳ר', cat: 'food', w: 80, h: 100, cs: ['#b5743a', '#c98a52', '#8a5a32'], svg: c =>
    `<rect x="6" y="38" width="68" height="18" rx="9" fill="${c}"/><rect x="18" y="56" width="18" height="42" rx="9" fill="${c}" transform="rotate(10 27 56)"/><rect x="44" y="56" width="18" height="42" rx="9" fill="${c}" transform="rotate(-10 53 56)"/>
<rect x="22" y="34" width="36" height="40" rx="14" fill="${c}"/><circle cx="40" cy="20" r="18" fill="${c}"/>
<circle cx="34" cy="17" r="2.6" fill="#fff"/><circle cx="46" cy="17" r="2.6" fill="#fff"/><path d="M33 25 Q40 31 47 25" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="44" r="3.5" fill="#d1604a"/><circle cx="40" cy="56" r="3.5" fill="#7fa37a"/>
<path d="M10 42 l4 6 l4 -6 M62 42 l4 6 l4 -6" stroke="#fff" stroke-width="2" fill="none"/>` },

  yulelog: { n: 'עוגת בול עץ', cat: 'food', w: 150, h: 76, cs: ['#f3efe6', '#7fc8b2', '#d9785b'], svg: c =>
    `<ellipse cx="75" cy="64" rx="74" ry="11" fill="${c}"/>
<rect x="14" y="22" width="120" height="40" rx="18" fill="#6b3a1f"/><path d="M24 34 Q60 28 96 38 M30 50 Q70 44 120 52" stroke="#4a2614" stroke-width="3" fill="none"/>
<ellipse cx="128" cy="42" rx="14" ry="20" fill="#8a5a32"/><path d="M128 32 a8 10 0 1 1 -1 0 a4 5 0 1 0 1 0" stroke="#f3e0c8" stroke-width="2.4" fill="none"/>
<path d="M40 24 Q50 10 60 22 Q70 12 78 24" fill="#fff"/>
<ellipse cx="54" cy="16" rx="9" ry="5" fill="#6f9a6c" transform="rotate(-25 54 16)"/><ellipse cx="68" cy="16" rx="9" ry="5" fill="#6f9a6c" transform="rotate(25 68 16)"/><circle cx="61" cy="18" r="4" fill="#d1604a"/>` },

  milk: { n: 'כוס חלב', cat: 'food', w: 40, h: 68, cs: ['#ffffff', '#f6d0a8', '#ffc2d1'], svg: c =>
    `<path d="M4 2 H36 L32 66 H8Z" fill="#dbeefc" opacity=".8"/><path d="M6 22 H34 L32 64 H8Z" fill="${c}"/>
<path d="M10 28 V58" stroke="#fff" stroke-width="3" opacity=".7"/>` },

  // ---------- צעצועים וחיות ----------
  teddy: { n: 'דובי', cat: 'fun', w: 100, h: 120, cs: ['#c49a6c', '#e8c39e', '#e89aa6', '#6e4426'], svg: c =>
    `<circle cx="22" cy="22" r="14" fill="${c}"/><circle cx="78" cy="22" r="14" fill="${c}"/><circle cx="22" cy="22" r="7" fill="${sh(c, .4)}"/><circle cx="78" cy="22" r="7" fill="${sh(c, .4)}"/>
<ellipse cx="50" cy="86" rx="34" ry="30" fill="${c}"/><ellipse cx="50" cy="90" rx="20" ry="18" fill="${sh(c, .4)}"/>
<circle cx="18" cy="80" r="12" fill="${c}"/><circle cx="82" cy="80" r="12" fill="${c}"/>
<circle cx="28" cy="110" r="13" fill="${c}"/><circle cx="72" cy="110" r="13" fill="${c}"/>
<circle cx="50" cy="40" r="28" fill="${c}"/><ellipse cx="50" cy="50" rx="13" ry="10" fill="${sh(c, .4)}"/>
<circle cx="40" cy="36" r="3.5" fill="#4a3328"/><circle cx="60" cy="36" r="3.5" fill="#4a3328"/><ellipse cx="50" cy="46" rx="5" ry="3.5" fill="#4a3328"/>
<path d="M36 64 L50 70 L64 64 L60 76 L50 70 L40 76Z" fill="#c8553d"/>` },

  ball: { n: 'כדור', cat: 'fun', w: 64, h: 64, cs: ['#d1604a', '#6e9cc0', '#e3b04b', '#7fa37a'], svg: c =>
    `<circle cx="32" cy="32" r="30" fill="${c}"/><path d="M4 26 Q32 44 60 26" stroke="#fff" stroke-width="7" fill="none"/>
<path d="M14 48 Q32 60 50 48" stroke="${sh(c, -.25)}" stroke-width="5" fill="none"/><circle cx="22" cy="16" r="5" fill="#fff" opacity=".6"/>` },

  drum: { n: 'תוף', cat: 'fun', w: 90, h: 90, cs: ['#c8553d', '#6e9cc0', '#7fa37a'], svg: c =>
    `<rect x="6" y="20" width="78" height="62" rx="10" fill="${c}"/><path d="M6 30 L22 74 L38 30 L54 74 L70 30 L84 74" stroke="#f7d488" stroke-width="4" fill="none"/>
<ellipse cx="45" cy="20" rx="39" ry="11" fill="#f3efe6"/><ellipse cx="45" cy="82" rx="39" ry="7" fill="${sh(c, -.25)}"/>
<path d="M20 4 L40 18 M70 4 L52 18" stroke="#c48a52" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="4" r="5" fill="#fff"/><circle cx="70" cy="4" r="5" fill="#fff"/>` },

  train: { n: 'רכבת', cat: 'fun', w: 180, h: 92, cs: ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b'], svg: c =>
    `<rect x="100" y="8" width="56" height="56" rx="6" fill="${sh(c, -.12)}"/><rect x="110" y="18" width="36" height="22" rx="4" fill="#cfe9ff"/>
<rect x="18" y="34" width="146" height="40" rx="8" fill="${c}"/><rect x="30" y="6" width="18" height="30" rx="3" fill="#4a3f3a"/>
<path d="M4 74 L18 52 V74Z" fill="#f7d488"/>
${[42, 84, 138].map(x => `<circle cx="${x}" cy="76" r="15" fill="#4a3f3a"/><circle cx="${x}" cy="76" r="6" fill="#f7d488"/>`).join('')}` },

  cat: { n: 'חתול', cat: 'fun', w: 110, h: 92, cs: ['#f28c38', '#555a60', '#e8e2d8', '#e8c39e'], svg: c =>
    `<path d="M88 80 Q118 70 104 40" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>
<ellipse cx="60" cy="66" rx="34" ry="26" fill="${c}"/><ellipse cx="60" cy="74" rx="18" ry="16" fill="${sh(c, .45)}"/>
<path d="M14 26 L18 2 L32 16Z M50 16 L62 0 L64 26Z" fill="${c}"/>
<circle cx="38" cy="34" r="24" fill="${c}"/>
<circle cx="30" cy="32" r="3.5" fill="#4a3328"/><circle cx="46" cy="32" r="3.5" fill="#4a3328"/><path d="M35 40 L38 43 L41 40" stroke="#4a3328" stroke-width="2" fill="none"/>
<path d="M14 40 H4 M14 44 L5 48 M62 40 H72 M62 44 L71 48" stroke="#4a3328" stroke-width="1.5"/>
<ellipse cx="40" cy="88" rx="10" ry="5" fill="${sh(c, .3)}"/><ellipse cx="66" cy="88" rx="10" ry="5" fill="${sh(c, .3)}"/>
<rect x="24" y="54" width="30" height="7" rx="3" fill="#c8553d"/><circle cx="39" cy="62" r="4" fill="#f7d488"/>` },

  dog: { n: 'כלב', cat: 'fun', w: 120, h: 110, cs: ['#c48a52', '#f3efe6', '#3b3b3b', '#e8c39e'], svg: c =>
    `<path d="M98 66 Q116 54 112 36" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>
<ellipse cx="72" cy="74" rx="36" ry="26" fill="${c}"/>
<rect x="44" y="80" width="14" height="28" rx="6" fill="${c}"/><rect x="86" y="80" width="14" height="28" rx="6" fill="${c}"/>
<circle cx="40" cy="44" r="28" fill="${c}"/><ellipse cx="22" cy="56" rx="16" ry="12" fill="${sh(c, .35)}"/>
<ellipse cx="54" cy="34" rx="11" ry="22" fill="${sh(c, -.3)}" transform="rotate(-20 54 34)"/>
<circle cx="34" cy="38" r="4" fill="#4a3328"/><ellipse cx="12" cy="52" rx="6" ry="5" fill="#4a3328"/>
<path d="M16 62 Q22 68 30 62" stroke="#4a3328" stroke-width="2" fill="none"/>
<rect x="46" y="62" width="22" height="8" rx="4" fill="#7fa37a"/>` },

  penguin: { n: 'פינגווין', cat: 'fun', w: 80, h: 110, cs: ['#c8553d', '#7fa37a', '#6e9cc0', '#e3b04b'], svg: c =>
    `<ellipse cx="40" cy="64" rx="34" ry="42" fill="#3d3a40"/><ellipse cx="40" cy="70" rx="23" ry="32" fill="#fff"/>
<ellipse cx="8" cy="66" rx="8" ry="20" fill="#3d3a40" transform="rotate(16 8 66)"/><ellipse cx="72" cy="66" rx="8" ry="20" fill="#3d3a40" transform="rotate(-16 72 66)"/>
<circle cx="31" cy="36" r="4" fill="#fff"/><circle cx="49" cy="36" r="4" fill="#fff"/><circle cx="31" cy="36" r="2" fill="#4a3328"/><circle cx="49" cy="36" r="2" fill="#4a3328"/>
<path d="M34 44 L46 44 L40 52Z" fill="#e8894a"/>
<ellipse cx="28" cy="106" rx="10" ry="4" fill="#e8894a"/><ellipse cx="52" cy="106" rx="10" ry="4" fill="#e8894a"/>
<rect x="14" y="52" width="52" height="9" rx="4" fill="${c}"/>
<path d="M14 26 Q16 0 40 2 Q62 0 66 26Z" fill="${c}"/><circle cx="40" cy="2" r="6" fill="#fff"/>` },

  robot: { n: 'רובוט', cat: 'fun', w: 80, h: 120, cs: ['#9aa5b1', '#6e9cc0', '#d9785b', '#7fa37a'], svg: c =>
    `<path d="M40 14 V4" stroke="#666" stroke-width="3"/><circle cx="40" cy="4" r="4" fill="#d1604a" class="tw"/>
<rect x="14" y="14" width="52" height="38" rx="10" fill="${c}"/><rect x="22" y="22" width="36" height="20" rx="6" fill="#1d2b3a"/>
<circle cx="32" cy="32" r="4" fill="#9fcbe3" class="tw"/><circle cx="48" cy="32" r="4" fill="#9fcbe3" class="tw" style="animation-delay:.5s"/>
<rect x="10" y="56" width="60" height="40" rx="8" fill="${sh(c, -.12)}"/><rect x="24" y="66" width="32" height="18" rx="3" fill="#f7d488"/>
<rect x="0" y="58" width="10" height="30" rx="5" fill="${c}"/><rect x="70" y="58" width="10" height="30" rx="5" fill="${c}"/>
<rect x="18" y="96" width="14" height="22" rx="4" fill="#666"/><rect x="48" y="96" width="14" height="22" rx="4" fill="#666"/>` },
  // ---------- פריטים "קוזי" ----------
  hangplant: { n: 'עציץ תלוי', cat: 'home', w: 90, h: 190, cs: ['#d9a46a', '#f4ead9', '#c8553d', '#9cb68f'], svg: c => {
    const vine = (x, len, d) => { let s = `<path d="M${x} 66 Q${x + d * 10} ${66 + len / 2} ${x} ${66 + len}" stroke="#6f9a6c" stroke-width="3" fill="none"/>`; for (let y = 78, i = 0; y < 66 + len; y += 16, i++) s += `<ellipse cx="${x + (i % 2 ? 7 : -7) + d * 4}" cy="${y}" rx="8" ry="5" fill="${i % 3 ? '#86ad7c' : '#6f9a6c'}" transform="rotate(${i % 2 ? 30 : -30} ${x} ${y})"/>`; return s; };
    return `<path d="M45 0 L22 44 M45 0 L68 44" stroke="#a07a5a" stroke-width="2.5" fill="none"/>
${vine(26, 118, -1)}${vine(64, 90, 1)}${vine(46, 66, 0)}
<ellipse cx="34" cy="44" rx="12" ry="7" fill="#86ad7c"/><ellipse cx="56" cy="42" rx="12" ry="7" fill="#6f9a6c"/>
<path d="M18 46 H72 L66 72 Q45 80 24 72Z" fill="${c}"/><path d="M22 56 H68" stroke="${sh(c, -.2)}" stroke-width="3" fill="none"/>
<circle cx="30" cy="120" r="4" fill="#c8553d"/><circle cx="68" cy="104" r="4" fill="#c8553d"/>`; } },

  pendant: { n: 'מנורה תלויה', cat: 'home', w: 80, h: 190, cs: ['#f4ead9', '#d9a46a', '#9cb68f', '#c8553d'], svg: c =>
    `<path d="M40 0 V128" stroke="#5a3b2e" stroke-width="2.5"/>
<ellipse cx="40" cy="170" rx="34" ry="16" fill="#fff4cf" opacity=".55" class="tw"/>
<path d="M30 124 H50 V134 H30Z" fill="#a07a5a"/>
<path d="M12 172 Q12 132 40 132 Q68 132 68 172Z" fill="${c}"/>
<ellipse cx="40" cy="174" rx="10" ry="7" fill="#fff4cf"/>` },

  bulbs: { n: 'נורות עגולות', cat: 'xmas', w: 330, h: 80, cs: ['#5a3b2e', '#a07a5a', '#ffffff'], svg: c => {
    let p = 'M0 6', b = '';
    for (let x = 0; x <= 330; x += 10) p += ` L${x} ${(6 + 26 * Math.sin(x / 330 * Math.PI)).toFixed(1)}`;
    for (let x = 22, i = 0; x < 330; x += 36, i++) { const y = 6 + 26 * Math.sin(x / 330 * Math.PI); b += `<path d="M${x} ${y.toFixed(1)} v8" stroke="${c}" stroke-width="2"/><rect x="${x - 4}" y="${(y + 8).toFixed(1)}" width="8" height="6" fill="#a07a5a"/><circle cx="${x}" cy="${(y + 22).toFixed(1)}" r="9" fill="#fff8de"/><circle cx="${x}" cy="${(y + 22).toFixed(1)}" r="14" fill="#fff1b8" opacity=".35" class="tw" style="animation-delay:${(i * .29) % 1.4}s"/>`; }
    return `<path d="${p}" stroke="${c}" stroke-width="2.5" fill="none"/>${b}`; } },

  pebbles: { n: 'שטיח אבנים', cat: 'home', w: 300, h: 70, cs: ['#f4f1ea', '#e6dccd', '#dfe6dc'], svg: c => {
    let s = '';
    for (let i = 1; i < 46; i++) { const a = i * 2.399, r = Math.sqrt(i / 46); const x = 150 + Math.cos(a) * r * 132, y = 36 + Math.sin(a) * r * 26; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${10 + (i % 3) * 2}" ry="${4.5 + (i % 2)}" fill="${i % 4 ? c : sh(c, -.08)}"/>`; }
    return s; } },

  shelf: { n: 'מדף קיר', cat: 'home', w: 180, h: 100, cs: WOOD, svg: c =>
    `<rect x="18" y="30" width="18" height="50" rx="2" fill="#c8553d"/><rect x="38" y="36" width="16" height="44" rx="2" fill="#7fa37a"/><rect x="56" y="26" width="14" height="54" rx="2" fill="#e3b04b"/><rect x="72" y="42" width="12" height="38" rx="2" fill="#6e9cc0" transform="rotate(14 78 80)"/>
<path d="M104 56 h28 v24 h-28z" fill="#f4ead9"/><rect x="102" y="50" width="32" height="8" rx="3" fill="#a07a5a"/>
<path d="M144 80 h22 l-3 -20 h-16z" fill="#d9a46a"/><ellipse cx="150" cy="54" rx="6" ry="10" fill="#6f9a6c"/><ellipse cx="160" cy="52" rx="6" ry="11" fill="#86ad7c"/>
<rect x="0" y="80" width="180" height="12" rx="3" fill="${c}"/><path d="M20 92 l10 8 M160 92 l-10 8" stroke="#5a3b2e" stroke-width="3"/>` },

  mirror: { n: 'מראה', cat: 'home', w: 90, h: 140, cs: ['#d9a46a', '#f4ead9', '#9cb68f', '#c8553d'], svg: c =>
    `<path d="M4 136 V46 Q4 4 45 4 Q86 4 86 46 V136Z" fill="${c}"/><path d="M14 128 V48 Q14 14 45 14 Q76 14 76 48 V128Z" fill="#dfeef3"/>
<path d="M26 60 L46 34 M30 80 L58 44" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>` },

  dresser: { n: 'שידה', cat: 'home', w: 190, h: 140, cs: WOOD.slice(2).concat(WOOD.slice(0, 2)), svg: c =>
    `${leg(14, 120, 20)}${leg(164, 120, 20)}<rect x="0" y="0" width="190" height="124" rx="10" fill="${c}"/>
${[10, 48, 86].map(y => `<rect x="12" y="${y}" width="166" height="30" rx="6" fill="${sh(c, .25)}"/><rect x="80" y="${y + 12}" width="30" height="6" rx="3" fill="#a07a5a"/>`).join('')}` },

  basket: { n: 'סל נצרים', cat: 'home', w: 100, h: 80, cs: ['#c8553d', '#9cb68f', '#e89aa6', '#f4ead9'], svg: c =>
    `<path d="M20 30 Q30 0 52 14 Q70 -4 84 24Z" fill="${c}"/><path d="M40 12 v20 M60 10 v20" stroke="${sh(c, .4)}" stroke-width="4"/>
<path d="M6 28 H94 L84 78 H16Z" fill="#d9a46a"/>${[40, 52, 64].map(y => `<path d="M10 ${y} H90" stroke="#b07f4f" stroke-width="3"/>`).join('')}
<rect x="2" y="24" width="96" height="10" rx="5" fill="#c49a6c"/>` },

  cactus: { n: 'קקטוס', cat: 'home', w: 64, h: 120, cs: ['#d9a46a', '#f4ead9', '#c8553d', '#6e9cc0'], svg: c =>
    `<rect x="10" y="34" width="12" height="30" rx="6" fill="#86ad7c"/><rect x="42" y="24" width="12" height="34" rx="6" fill="#86ad7c"/>
<rect x="22" y="6" width="20" height="82" rx="10" fill="#7fa37a"/><circle cx="32" cy="8" r="5" fill="#e89aa6"/>
<path d="M28 30 v4 M36 50 v4 M28 66 v4" stroke="#4f7a5a" stroke-width="2"/>
<path d="M8 86 H56 L50 118 H14Z" fill="${c}"/><path d="M12 98 H52" stroke="${sh(c, -.2)}" stroke-width="3" fill="none"/>` },

  clock: { n: 'שעון', cat: 'home', w: 76, h: 76, cs: ['#f4ead9', '#9cb68f', '#e6b655', '#c8553d'], svg: c =>
    `<circle cx="38" cy="38" r="35" fill="#a07a5a"/><circle cx="38" cy="38" r="27" fill="${c}"/>
${[0, 1, 2, 3].map(i => `<circle cx="${38 + 21 * Math.cos(i * Math.PI / 2)}" cy="${38 + 21 * Math.sin(i * Math.PI / 2)}" r="2.5" fill="#5a3b2e"/>`).join('')}
<path d="M38 38 V20 M38 38 L50 44" stroke="#5a3b2e" stroke-width="3" stroke-linecap="round"/>` },

  floorlamp: { n: 'מנורת קשת', cat: 'home', w: 140, h: 240, cs: ['#5a3b2e', '#9cb68f', '#e6b655', '#f4ead9'], svg: c =>
    `<path d="M30 232 V60 Q30 14 80 14 Q112 14 116 48" stroke="${c}" stroke-width="6" fill="none"/>
<ellipse cx="116" cy="84" rx="26" ry="10" fill="#fff4cf" opacity=".6" class="tw"/>
<path d="M94 76 Q94 46 116 46 Q138 46 138 76Z" fill="${sh(c, .2)}"/><ellipse cx="30" cy="232" rx="26" ry="7" fill="${c}"/>` },

  beanbag: { n: 'פוף', cat: 'home', w: 140, h: 100, cs: ['#f4ead9', '#9cb68f', '#e8a6a0', '#d9785b'], svg: c =>
    `<path d="M10 96 Q-4 50 30 26 Q60 4 96 20 Q138 40 132 96Z" fill="${c}"/><path d="M30 60 Q70 40 110 62" stroke="${sh(c, -.12)}" stroke-width="5" fill="none"/>` },

  stool: { n: 'שרפרף', cat: 'home', w: 80, h: 90, cs: WOOD, svg: c =>
    `<path d="M16 18 L8 90 M64 18 L72 90 M30 20 L28 88 M50 20 L52 88" stroke="${sh(c, -.25)}" stroke-width="7" stroke-linecap="round"/>
<path d="M14 58 H66" stroke="${sh(c, -.25)}" stroke-width="5"/><ellipse cx="40" cy="16" rx="38" ry="12" fill="${c}"/>` },

  leafprint: { n: 'הדפס עלה', cat: 'home', w: 80, h: 100, cs: ['#f4ead9', '#e8a6a0', '#dfe6dc'], svg: c =>
    `<rect width="80" height="100" rx="3" fill="#a07a5a"/><rect x="8" y="8" width="64" height="84" fill="${c}"/>
<path d="M40 82 V24" stroke="#4f7a5a" stroke-width="3"/>${[30, 44, 58].map((y, i) => `<ellipse cx="30" cy="${y}" rx="11" ry="6" fill="#7fa37a" transform="rotate(30 30 ${y})"/><ellipse cx="50" cy="${y + 6}" rx="11" ry="6" fill="#86ad7c" transform="rotate(-30 50 ${y + 6})"/>`).join('')}` },

};

// מה יכול לצאת ממתנה
export const SURPRISES = ['teddy', 'ball', 'drum', 'train', 'robot', 'cat', 'penguin', 'star', 'bell', 'ornament', 'candycane', 'ginger', 'dog'];
