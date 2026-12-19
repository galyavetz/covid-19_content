// שכונה 1: כפר השלג.
// שכונה = קובץ אחד שנטען רק כשנכנסים אליה. חפצים בחדר: [סוג, x, y תחתון, צבע, גודל, היפוך]
// דמות: ['char', x, y, מספר מראה מתוך looks, היפוך]
import { sh } from '../items.js';

export default {
  id: 'snow',
  name: 'כפר השלג',
  sky: ['#8fa8c4', '#f1dccb'],
  looks: [
    { sk: 1, hs: 1, hc: 3, ey: 2, mo: 0, of: 0, oc: 0, ht: 1, hk: 0 },
    { sk: 3, hs: 3, hc: 0, ey: 0, mo: 1, of: 4, oc: 3, ht: 3, hk: 1 },
    { sk: 4, hs: 2, hc: 1, ey: 1, mo: 0, of: 5, oc: 4, ht: 5, hk: 5 },
    { sk: 0, hs: 4, hc: 5, ey: 2, mo: 3, of: 1, oc: 1, ht: 0, hk: 1 },
    { sk: 2, hs: 5, hc: 2, ey: 0, mo: 0, of: 3, oc: 2, ht: 0, hk: 0 },
    { sk: 5, hs: 6, hc: 0, ey: 1, mo: 1, of: 2, oc: 2, ht: 2, hk: 5 },
  ],
  houses: [
    { id: 'ginger', name: 'בית הג׳ינג׳ר', style: 'ginger', body: '#c98a5e', roof: '#8a5a44', rooms: [
      { id: 'living', icon: 'sofa', name: 'סלון', wall: '#f6ece0', pat: 'stripes', panel: '#e9cdb4', floor: '#c98f63', win: 560, items: [
        ['shelf', 390, 236, 0], ['clock', 390, 130, 0], ['hangplant', 500, 214, 0], ['hangplant', 870, 200, 3], ['pendant', 300, 140, 0],
        ['fireplace', 165, 432, 0], ['stocking', 120, 330, 0], ['stocking', 210, 330, 2], ['candle', 255, 222, 3, .7],
        ['floorlamp', 660, 525, 0], ['pebbles', 470, 590, 0], ['tree', 860, 565, 0], ['sofa', 470, 525, 5],
        ['gift', 770, 578, 0], ['gift2', 940, 585, 2], ['gift', 880, 595, 3, .8],
        ['char', 390, 562, 0], ['char', 560, 572, 4, 1], ['cat', 670, 590, 0], ['cocoa', 300, 590, 0], ['basket', 70, 590, 1] ] },
      { id: 'kitchen', icon: 'oven', name: 'מטבח', wall: '#e3ebde', pat: 'tile', panel: '#b9cdb4', floor: '#e8dccb', fpat: 'tiles', win: 620, items: [
        ['shelf', 260, 200, 0], ['clock', 470, 130, 1], ['hangplant', 880, 214, 0], ['pendant', 540, 170, 1],
        ['fridge', 90, 470, 0], ['yulelog', 92, 232, 0, .8], ['oven', 255, 470, 1], ['ginger', 230, 300, 0], ['candle', 300, 300, 0],
        ['pebbles', 560, 592, 2], ['table', 560, 545, 0], ['chair', 455, 555, 0], ['chair', 665, 555, 0, 1, 1],
        ['cookies', 535, 440, 0], ['milk', 600, 440, 0], ['cactus', 620, 440, 0, .6],
        ['char', 820, 575, 1], ['dog', 920, 590, 0], ['basket', 360, 590, 0] ] },
    ] },
    { id: 'red', name: 'הבית האדום', style: 'tall', body: '#c8553d', roof: '#5f7f63', rooms: [
      { id: 'bedroom', icon: 'bed', name: 'חדר שינה', wall: '#f3e5d8', pat: 'dots', panel: '#e8c8b4', floor: '#d9a777', win: 640, items: [
        ['leafprint', 160, 210, 0], ['frame', 280, 200, 1], ['hangplant', 900, 214, 2], ['pendant', 520, 170, 2],
        ['pebbles', 470, 592, 1], ['bed', 260, 545, 0], ['teddy', 180, 480, 0, .7],
        ['dresser', 520, 505, 0], ['mirror', 490, 365, 0], ['cactus', 585, 365, 0, .75],
        ['char', 700, 575, 2], ['gift', 830, 588, 4], ['beanbag', 910, 592, 2], ['candle', 440, 365, 1, .7] ] },
      { id: 'play', icon: 'teddy', name: 'חדר משחקים', wall: '#f4ead9', pat: 'stripes', panel: '#e6c9a0', floor: '#c98f63', win: 60, items: [
        ['bookshelf', 880, 470, 0], ['shelf', 520, 210, 0], ['clock', 690, 140, 2], ['hangplant', 380, 214, 1],
        ['rug', 500, 575, 1], ['train', 430, 565, 0], ['drum', 600, 578, 0], ['ball', 260, 588, 1],
        ['robot', 700, 545, 1], ['penguin', 330, 525, 0], ['beanbag', 760, 590, 1], ['char', 520, 550, 3] ] },
    ] },
    { id: 'workshop', name: 'סדנת הצעצועים', style: 'workshop', body: '#7fa37a', roof: '#8a5a44', rooms: [
      { id: 'shop', icon: 'sack', name: 'סדנה', wall: '#ecd7bb', pat: 'planks', panel: '#c9a37a', floor: '#b07c55', win: 400, items: [
        ['shelf', 160, 210, 2], ['shelf', 840, 210, 1], ['pendant', 300, 170, 1], ['pendant', 720, 170, 0], ['bell', 940, 130, 0],
        ['table', 300, 540, 1], ['robot', 260, 430, 0, .8], ['drum', 340, 430, 1, .7],
        ['sack', 600, 578, 0], ['sled', 820, 588, 0], ['reindeer', 840, 522, 0], ['gift', 480, 592, 5], ['gift2', 700, 596, 0],
        ['char', 130, 578, 5], ['char', 440, 562, 3, 1] ] },
    ] },
    { id: 'square', name: 'כיכר העץ', style: 'square', rooms: [
      { id: 'plaza', icon: 'tree', name: 'כיכר', out: true, items: [
        ['bulbs', 260, 110, 0], ['bulbs', 740, 110, 0],
        ['tree', 500, 560, 0, 1.6], ['gift', 400, 575, 0], ['gift2', 600, 580, 3], ['gift', 640, 590, 2, .8],
        ['lamppost', 100, 560, 0], ['lamppost', 900, 560, 0], ['snowman', 230, 575, 0], ['bench', 780, 570, 0],
        ['mailbox', 330, 560, 0], ['char', 700, 580, 0, 1], ['char', 160, 592, 3], ['penguin', 440, 596, 1] ] },
    ] },
  ],

  // חפצים שקיימים רק בשכונה הזאת (נטענים רק איתה)
  items: {
    lamppost: { n: 'פנס רחוב', cat: 'home', w: 70, h: 270, cs: ['#4a3f3a', '#5f7f63', '#8a5a44'], svg: c =>
      `<circle cx="35" cy="34" r="30" fill="#ffe8a3" opacity=".35" class="tw"/>
<rect x="31" y="56" width="8" height="200" fill="${c}"/><rect x="18" y="250" width="34" height="20" rx="4" fill="${c}"/>
<path d="M14 20 H56 L50 56 H20Z" fill="#ffe08a" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><rect x="12" y="12" width="46" height="10" rx="4" fill="${c}"/>
<path d="M39 80 q22 20 0 40" stroke="#c8553d" stroke-width="10" fill="none"/><path d="M31 120 q-10 30 8 52" stroke="#6f9a6c" stroke-width="8" fill="none"/>
<rect x="10" y="10" width="50" height="6" rx="3" fill="#fff"/>` },
    bench: { n: 'ספסל', cat: 'home', w: 200, h: 95, cs: ['#a0643a', '#5f7f63', '#c8553d'], svg: c =>
      `<rect x="10" y="6" width="180" height="16" rx="6" fill="${c}"/><rect x="10" y="28" width="180" height="16" rx="6" fill="${c}"/>
<rect x="0" y="52" width="200" height="16" rx="6" fill="${sh(c, .15)}"/>
<rect x="22" y="22" width="10" height="72" fill="#4a3f3a"/><rect x="168" y="22" width="10" height="72" fill="#4a3f3a"/>
<path d="M10 6 Q40 -2 70 6 Q100 -2 130 6 Q160 -2 190 6" fill="#fff"/><path d="M0 52 Q50 44 100 52 Q150 44 200 52" fill="#fff"/>` },
    mailbox: { n: 'תיבת מכתבים לצפון', cat: 'xmas', w: 80, h: 150, cs: ['#c8553d', '#5f7f63', '#6e9cc0'], svg: c =>
      `<rect x="34" y="60" width="12" height="90" fill="#5b3b25"/>
<path d="M4 64 V34 Q4 6 40 6 Q76 6 76 34 V64Z" fill="${c}"/><path d="M4 30 Q4 2 40 2 Q76 2 76 30 Q60 18 40 18 Q20 18 4 30Z" fill="#fff"/>
<rect x="22" y="34" width="36" height="7" rx="3" fill="#4a3f3a"/>
<rect x="76" y="26" width="5" height="30" fill="#e9bf5a"/><rect x="76" y="24" width="16" height="12" fill="#e9bf5a"/>
<rect x="26" y="44" width="28" height="16" rx="2" fill="#fff" transform="rotate(-8 40 52)"/>` },
  },
};
