// שכונה 1: כפר השלג.
// שכונה = קובץ אחד שנטען רק כשנכנסים אליה. חפצים בחדר: [סוג, x, y תחתון, צבע, גודל, היפוך]
// דמות: ['char', x, y, מספר מראה מתוך looks, היפוך]
import { sh } from '../items.js';

export default {
  id: 'snow',
  name: 'כפר השלג',
  sky: ['#152a4f', '#3b6a9a'],
  looks: [
    { sk: 1, hs: 1, hc: 3, ey: 2, mo: 0, of: 0, oc: 0, ht: 1, hk: 0 },
    { sk: 3, hs: 3, hc: 0, ey: 0, mo: 1, of: 4, oc: 3, ht: 3, hk: 1 },
    { sk: 4, hs: 2, hc: 1, ey: 1, mo: 0, of: 5, oc: 4, ht: 5, hk: 5 },
    { sk: 0, hs: 4, hc: 5, ey: 2, mo: 3, of: 1, oc: 1, ht: 2, hk: 1 },
    { sk: 2, hs: 5, hc: 2, ey: 0, mo: 0, of: 3, oc: 2, ht: 0, hk: 0 },
    { sk: 5, hs: 6, hc: 0, ey: 1, mo: 1, of: 2, oc: 0, ht: 4, hk: 0 },
  ],
  houses: [
    { id: 'ginger', name: 'בית הג׳ינג׳ר', style: 'ginger', body: '#c47a45', roof: '#7a3e1d', rooms: [
      { id: 'living', name: 'סלון', wall: '#f7d9c4', pat: 'stripes', floor: '#b06a3b', win: 600, items: [
        ['rug', 470, 565, 0], ['fireplace', 165, 432, 0], ['stocking', 120, 330, 0], ['stocking', 210, 330, 2],
        ['tree', 840, 565, 0], ['gift', 760, 575, 0], ['gift2', 930, 580, 2], ['gift', 880, 590, 3, .8],
        ['sofa', 470, 520, 0], ['lights', 470, 70, 0], ['char', 390, 560, 0], ['char', 560, 570, 4, 1], ['cat', 660, 585, 0],
        ['cocoa', 300, 585, 0] ] },
      { id: 'kitchen', name: 'מטבח', wall: '#d6efe3', pat: 'dots', floor: '#efe3cf', fpat: 'tiles', win: 640, items: [
        ['fridge', 90, 470, 0], ['oven', 245, 470, 1], ['ginger', 230, 300, 0], ['candle', 290, 300, 0],
        ['table', 560, 545, 0], ['chair', 455, 555, 0], ['chair', 665, 555, 0, 1, 1], ['cookies', 535, 440, 0], ['milk', 600, 440, 0], ['yulelog', 92, 232, 0, .8],
        ['char', 820, 575, 1], ['dog', 920, 590, 0], ['wreath', 420, 180, 0] ] },
    ] },
    { id: 'red', name: 'הבית האדום', style: 'tall', body: '#d33b3b', roof: '#2e5e4e', rooms: [
      { id: 'bedroom', name: 'חדר שינה', wall: '#cfe3f7', pat: 'diamonds', floor: '#c98a52', win: 640, items: [
        ['rug', 520, 570, 3], ['bed', 260, 545, 0], ['teddy', 180, 480, 0, .7], ['lamp', 470, 480, 0], ['frame', 260, 220, 0],
        ['stocking', 120, 260, 1], ['char', 600, 570, 2], ['gift', 780, 580, 4], ['candle', 860, 580, 1], ['lights', 500, 70, 0] ] },
      { id: 'play', name: 'חדר משחקים', wall: '#fde9a8', pat: 'stripes', floor: '#9fc6a5', fpat: 'tiles', win: 120, items: [
        ['bookshelf', 870, 470, 0], ['rug', 500, 570, 1], ['train', 430, 560, 0], ['drum', 600, 575, 0], ['ball', 260, 585, 1],
        ['robot', 700, 540, 1], ['penguin', 330, 520, 0], ['char', 520, 545, 3], ['star', 500, 170, 0] ] },
    ] },
    { id: 'workshop', name: 'סדנת הצעצועים', style: 'workshop', body: '#2f7d5b', roof: '#7a3e1d', rooms: [
      { id: 'shop', name: 'סדנה', wall: '#e0b787', pat: 'planks', floor: '#8a5a3a', win: 420, items: [
        ['table', 300, 540, 1], ['robot', 260, 430, 0, .8], ['drum', 340, 430, 1, .7],
        ['sack', 600, 575, 0], ['sled', 820, 585, 0], ['reindeer', 840, 520, 0], ['gift', 480, 590, 5], ['gift2', 700, 595, 0],
        ['char', 130, 575, 5], ['char', 440, 560, 3, 1], ['bell', 600, 140, 0], ['lights', 500, 66, 0] ] },
    ] },
    { id: 'square', name: 'כיכר העץ', style: 'square', rooms: [
      { id: 'plaza', name: 'כיכר', out: true, items: [
        ['tree', 500, 560, 0, 1.6], ['gift', 400, 575, 0], ['gift2', 600, 580, 3], ['gift', 640, 590, 2, .8],
        ['lamppost', 120, 560, 0], ['lamppost', 880, 560, 0], ['snowman', 230, 575, 0], ['bench', 780, 570, 0],
        ['mailbox', 330, 560, 0], ['char', 700, 580, 0, 1], ['char', 160, 590, 3], ['penguin', 440, 595, 1] ] },
    ] },
  ],

  // חפצים שקיימים רק בשכונה הזאת (נטענים רק איתה)
  items: {
    lamppost: { n: 'פנס רחוב', cat: 'home', w: 70, h: 270, cs: ['#33363d', '#2a6b4a', '#7a3e1d'], svg: c =>
      `<circle cx="35" cy="34" r="30" fill="#ffe8a3" opacity=".35" class="tw"/>
<rect x="31" y="56" width="8" height="200" fill="${c}"/><rect x="18" y="250" width="34" height="20" rx="4" fill="${c}"/>
<path d="M14 20 H56 L50 56 H20Z" fill="#ffe08a" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><rect x="12" y="12" width="46" height="10" rx="4" fill="${c}"/>
<path d="M39 80 q22 20 0 40" stroke="#d62839" stroke-width="10" fill="none"/><path d="M31 120 q-10 30 8 52" stroke="#2a8a55" stroke-width="8" fill="none"/>
<rect x="10" y="10" width="50" height="6" rx="3" fill="#fff"/>` },
    bench: { n: 'ספסל', cat: 'home', w: 200, h: 95, cs: ['#a0643a', '#2a6b4a', '#d62839'], svg: c =>
      `<rect x="10" y="6" width="180" height="16" rx="6" fill="${c}"/><rect x="10" y="28" width="180" height="16" rx="6" fill="${c}"/>
<rect x="0" y="52" width="200" height="16" rx="6" fill="${sh(c, .15)}"/>
<rect x="22" y="22" width="10" height="72" fill="#33363d"/><rect x="168" y="22" width="10" height="72" fill="#33363d"/>
<path d="M10 6 Q40 -2 70 6 Q100 -2 130 6 Q160 -2 190 6" fill="#fff"/><path d="M0 52 Q50 44 100 52 Q150 44 200 52" fill="#fff"/>` },
    mailbox: { n: 'תיבת מכתבים לצפון', cat: 'xmas', w: 80, h: 150, cs: ['#d62839', '#2a6b4a', '#3a6fd8'], svg: c =>
      `<rect x="34" y="60" width="12" height="90" fill="#5b3b25"/>
<path d="M4 64 V34 Q4 6 40 6 Q76 6 76 34 V64Z" fill="${c}"/><path d="M4 30 Q4 2 40 2 Q76 2 76 30 Q60 18 40 18 Q20 18 4 30Z" fill="#fff"/>
<rect x="22" y="34" width="36" height="7" rx="3" fill="#33363d"/>
<rect x="76" y="26" width="5" height="30" fill="#f4c430"/><rect x="76" y="24" width="16" height="12" fill="#f4c430"/>
<rect x="26" y="44" width="28" height="16" rx="2" fill="#fff" transform="rotate(-8 40 52)"/>` },
  },
};
