// Drawing kit for the turtle game: every picture is drawn on canvas, no image files.
const A = {};
A.shade = (hex, p) => {
  const n = parseInt(hex.slice(1), 16), f = p < 0 ? 0 : 255, t = Math.abs(p);
  const ch = v => Math.round(v + (f - v) * t);
  return `rgb(${ch(n >> 16)},${ch(n >> 8 & 255)},${ch(n & 255)})`;
};
A.lerpHex = (a, b, t) => {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const m = s => Math.round((x >> s & 255) + ((y >> s & 255) - (x >> s & 255)) * t);
  return `rgb(${m(16)},${m(8)},${m(0)})`;
};
A.rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

A.sky = (c, W, H, top, bot) => {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
};

A.cloud = (c, x, y, s, col = '#ffffff', shadow = 'rgba(160,190,230,.45)') => {
  const parts = [[0, 0, .5], [.48, -.12, .4], [-.46, .06, .38], [.86, .12, .28], [-.82, .16, .26], [.15, -.35, .36]];
  const draw = (dy, fill) => {
    c.fillStyle = fill; c.beginPath();
    for (const [px, py, pr] of parts) { c.moveTo(x + px * s + pr * s, y + py * s + dy); c.arc(x + px * s, y + py * s + dy, pr * s, 0, 7); }
    c.fill();
    A.rr(c, x - .95 * s, y + dy, 1.9 * s, .4 * s, .2 * s); c.fill();
  };
  draw(s * .08, shadow); draw(0, col);
};

A.starPath = (c, R) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * .5 : R;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  c.closePath();
};
A.STARS = { gold: ['#ffd84a', '#f0a020'], pink: ['#ffa6d9', '#e5559b'], blue: ['#9fe0ff', '#3a9bd9'] };
A.star = (c, x, y, R, rot = 0, kind = 'gold', t = 0, face = true) => {
  c.save(); c.translate(x, y);
  const gl = c.createRadialGradient(0, 0, R * .3, 0, 0, R * 2.1);
  gl.addColorStop(0, 'rgba(255,240,170,.55)'); gl.addColorStop(1, 'rgba(255,240,170,0)');
  c.fillStyle = gl; c.beginPath(); c.arc(0, 0, R * 2.1, 0, 7); c.fill();
  c.rotate(rot);
  let fill, line;
  if (kind === 'rainbow') { fill = `hsl(${t * 160 % 360},95%,70%)`; line = `hsl(${(t * 160 + 40) % 360},85%,50%)`; }
  else[fill, line] = A.STARS[kind];
  c.lineJoin = 'round'; c.lineWidth = R * .2;
  A.starPath(c, R); c.fillStyle = fill; c.strokeStyle = line; c.stroke(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-R * .28, -R * .32, R * .12, R * .07, -.6, 0, 7); c.fill();
  if (face) {
    c.fillStyle = '#5a3a1a';
    c.beginPath(); c.arc(-R * .18, -R * .02, R * .075, 0, 7); c.arc(R * .18, -R * .02, R * .075, 0, 7); c.fill();
    c.strokeStyle = '#5a3a1a'; c.lineWidth = R * .07; c.lineCap = 'round';
    c.beginPath(); c.arc(0, R * .1, R * .13, .3, Math.PI - .3); c.stroke();
    c.fillStyle = 'rgba(255,120,150,.45)';
    c.beginPath(); c.arc(-R * .32, R * .12, R * .07, 0, 7); c.arc(R * .32, R * .12, R * .07, 0, 7); c.fill();
  }
  c.restore();
};
A.sparkle = (c, x, y, s, col = '#fff') => {
  c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath();
  c.moveTo(0, -s); c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s); c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s);
  c.fill(); c.restore();
};

// Turtle: an upright, chubby turtle seen from the front, feet at (x,y), about 2.8r tall.
// Options: dir (-1/1 look direction), color (back shell), skin, leg, sq (squash), arm (0 down .. 1 up),
// blink, bow, crown, cape, cup.
A.turtle = (c, x, y, r, o = {}) => {
  const d = o.dir || 1, col = o.color || '#ff8fc8', skin = o.skin || '#86e6d8';
  const sk = A.shade(skin, -.4), sh = A.shade(col, -.35), sq = o.sq || 0, arm = o.arm || 0, lp = Math.sin(o.leg || 0);
  c.save(); c.translate(x, y); c.scale(1 + sq * .18, 1 - sq * .18); c.rotate(d * .06 * (o.lean ?? 1));
  c.lineWidth = r * .07; c.lineJoin = c.lineCap = 'round';
  if (o.cape) {
    c.fillStyle = o.cape; c.strokeStyle = A.shade(o.cape, -.3);
    c.beginPath(); c.moveTo(-r * .6, -r * 1.55); c.quadraticCurveTo(-r * 1.35, -r * .6, -r * 1.1, -r * .02);
    c.lineTo(r * 1.1, -r * .02); c.quadraticCurveTo(r * 1.35, -r * .6, r * .6, -r * 1.55); c.closePath(); c.fill(); c.stroke();
  }
  // tail
  c.fillStyle = skin; c.strokeStyle = sk;
  c.beginPath(); c.moveTo(-d * r * .5, -r * .45); c.quadraticCurveTo(-d * r * 1.15, -r * .4, -d * r * 1.05, -r * .85);
  c.quadraticCurveTo(-d * r * .85, -r * .55, -d * r * .4, -r * .7); c.closePath(); c.fill(); c.stroke();
  // back shell peeking out on both sides
  c.fillStyle = col; c.strokeStyle = sh;
  c.beginPath(); c.ellipse(0, -r * .95, r * .98, r * .92, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = A.shade(col, .35);
  for (const [px, py] of [[-.78, -1.2], [.78, -1.2], [-.82, -.7], [.82, -.7]]) { c.beginPath(); c.arc(px * r, py * r, r * .09, 0, 7); c.fill(); }
  // feet
  c.fillStyle = skin; c.strokeStyle = sk;
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .38, -r * .14 - (s * lp > 0 ? s * lp * r * .1 : 0), r * .27, r * .17, 0, 0, 7); c.fill(); c.stroke(); }
  // arms
  for (const s of [-1, 1]) {
    c.save(); c.translate(s * r * .62, -r * 1.12); c.rotate(s * (.5 - arm * 1.9));
    c.fillStyle = skin; c.strokeStyle = sk; c.beginPath(); c.ellipse(s * r * .22, 0, r * .3, r * .15, 0, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
  // body and yellow belly plate
  c.fillStyle = skin; c.strokeStyle = sk;
  c.beginPath(); c.ellipse(0, -r * .82, r * .72, r * .74, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#ffe27a'; c.strokeStyle = '#d8a93e';
  c.beginPath(); c.ellipse(0, -r * .78, r * .55, r * .6, 0, 0, 7); c.fill(); c.stroke();
  c.lineWidth = r * .045; c.beginPath();
  c.moveTo(-r * .5, -r * 1.02); c.quadraticCurveTo(0, -r * .95, r * .5, -r * 1.02);
  c.moveTo(-r * .53, -r * .68); c.quadraticCurveTo(0, -r * .6, r * .53, -r * .68);
  c.moveTo(0, -r * 1.3); c.lineTo(0, -r * .22); c.stroke();
  c.lineWidth = r * .07;
  if (o.cup) {
    const cx = d * r * 1.0, cy = -r * (1.3 + arm * .2);
    c.fillStyle = '#fff'; c.strokeStyle = '#e58fb8'; A.rr(c, cx - r * .2, cy - r * .2, r * .4, r * .32, r * .08); c.fill(); c.stroke();
    c.beginPath(); c.arc(cx + d * r * .24, cy - r * .05, r * .1, -1.4, 1.4); c.stroke();
  }
  // head
  const hy = -r * 1.98, ex = d * r * .07;
  c.fillStyle = skin; c.strokeStyle = sk;
  c.beginPath(); c.ellipse(0, hy, r * .82, r * .74, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r * .3, hy - r * .42, r * .28, r * .14, -.4, 0, 7); c.fill();
  const bl = o.blink ? .12 : 1;
  for (const s of [-1, 1]) {
    const px = s * r * .32 + ex, py = hy - r * .02;
    c.fillStyle = '#2a2140'; c.beginPath(); c.ellipse(px, py, r * .16, r * .21 * bl, 0, 0, 7); c.fill();
    if (!o.blink) {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(px - r * .05, py - r * .08, r * .065, 0, 7); c.fill();
      c.beginPath(); c.arc(px + r * .06, py + r * .08, r * .03, 0, 7); c.fill();
    }
  }
  c.fillStyle = 'rgba(255,105,150,.55)';
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .55 + ex, hy + r * .25, r * .13, r * .09, 0, 0, 7); c.fill(); }
  if (o.happy) {
    c.fillStyle = '#e2507f'; c.beginPath(); c.arc(ex, hy + r * .28, r * .17, 0, Math.PI); c.closePath(); c.fill();
  } else {
    c.strokeStyle = '#2a2140'; c.lineWidth = r * .055;
    c.beginPath(); c.arc(ex, hy + r * .2, r * .17, .35, Math.PI - .35); c.stroke();
  }
  if (o.bow) {
    c.fillStyle = o.bow; c.strokeStyle = A.shade(o.bow, -.3); c.lineWidth = r * .05;
    const bx = r * .45, by = hy - r * .6, w = r * .32;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + s * w, by - w * .6); c.lineTo(bx + s * w, by + w * .55); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(bx, by, w * .25, 0, 7); c.fill(); c.stroke();
  }
  if (o.crown) {
    const cy = hy - r * .62, w = r * .9, h = r * .42;
    c.fillStyle = '#ffd23f'; c.strokeStyle = '#d99a00'; c.lineWidth = r * .05;
    c.beginPath(); c.moveTo(-w / 2, cy + h * .3); c.lineTo(-w / 2, cy - h * .6); c.lineTo(-w / 4, cy - h * .1);
    c.lineTo(0, cy - h); c.lineTo(w / 4, cy - h * .1); c.lineTo(w / 2, cy - h * .6); c.lineTo(w / 2, cy + h * .3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff5fa8'; c.beginPath(); c.arc(0, cy - h * .05, r * .08, 0, 7); c.fill();
    c.fillStyle = '#7fd6ff'; c.beginPath(); c.arc(-w * .3, cy, r * .055, 0, 7); c.arc(w * .3, cy, r * .055, 0, 7); c.fill();
  }
  c.restore();
};

A.flower = (c, x, y, s, col, sway = 0) => {
  c.strokeStyle = '#3f9a45'; c.lineWidth = s * .18; c.lineCap = 'round';
  const tx = x + sway * s, ty = y - s * 2.2;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - s, tx, ty); c.stroke();
  c.fillStyle = col;
  for (let i = 0; i < 5; i++) { const a = i * 1.2566; c.beginPath(); c.arc(tx + Math.cos(a) * s * .5, ty + Math.sin(a) * s * .5, s * .42, 0, 7); c.fill(); }
  c.fillStyle = '#ffe066'; c.beginPath(); c.arc(tx, ty, s * .32, 0, 7); c.fill();
};

A.land = (c, W, H, G, S, t = 0, night = 0, flowers = []) => {
  const far = A.lerpHex('#9fe08a', '#2f5a6a', night), near = A.lerpHex('#7fd46e', '#2b6a52', night);
  c.fillStyle = far; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 70 * S - Math.sin(x * .005 + 1) * 34 * S - Math.sin(x * .013) * 14 * S);
  c.lineTo(W, H); c.fill();
  c.fillStyle = near; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 26 * S - Math.sin(x * .008 + 3) * 16 * S);
  c.lineTo(W, H); c.fill();
  const g = c.createLinearGradient(0, G, 0, H);
  g.addColorStop(0, A.lerpHex('#68c95a', '#24583f', night)); g.addColorStop(1, A.lerpHex('#45a84a', '#1b4432', night));
  c.fillStyle = g; c.fillRect(0, G - 4 * S, W, H);
  c.fillStyle = A.lerpHex('#8be07a', '#357a5a', night);
  for (let x = 0; x < W; x += 14 * S) { c.beginPath(); c.moveTo(x, G - 3 * S); c.lineTo(x + 5 * S, G - 12 * S - (x * 7 % 5) * S); c.lineTo(x + 10 * S, G - 3 * S); c.fill(); }
  for (const f of flowers) A.flower(c, f.x, f.y, f.s * S, f.col, Math.sin(t * 2 + f.x) * .25);
};

A.sun = (c, x, y, r, t = 0) => {
  c.save(); c.translate(x, y); c.rotate(t * .2);
  c.fillStyle = 'rgba(255,220,90,.35)';
  for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(-r * .18, -r * 1.1); c.lineTo(0, -r * 1.6); c.lineTo(r * .18, -r * 1.1); c.fill(); }
  c.restore();
  c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = '#ffe98a'; c.beginPath(); c.arc(x - r * .25, y - r * .25, r * .5, 0, 7); c.fill();
};

A.castle = (c, x, y, s) => { // base centre at (x,y)
  const pink = '#ffb3d6', dpink = '#f07bb0', roof = '#a974ff', droof = '#7d4fd6';
  c.lineWidth = s * .03; c.lineJoin = 'round';
  const tower = (tx, w, h) => {
    c.fillStyle = pink; c.strokeStyle = dpink; c.fillRect(tx - w / 2, y - h, w, h); c.strokeRect(tx - w / 2, y - h, w, h);
    c.fillStyle = roof; c.strokeStyle = droof; c.beginPath(); c.moveTo(tx - w * .62, y - h); c.lineTo(tx, y - h - w * 1.15); c.lineTo(tx + w * .62, y - h); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#7d4fd6'; c.beginPath(); c.moveTo(tx, y - h - w * 1.15); c.lineTo(tx, y - h - w * 1.5); c.stroke();
    c.fillStyle = '#ff5fa8'; c.beginPath(); c.moveTo(tx, y - h - w * 1.5); c.lineTo(tx + w * .4, y - h - w * 1.4); c.lineTo(tx, y - h - w * 1.3); c.fill();
    c.fillStyle = '#7fd6ff'; A.rr(c, tx - w * .16, y - h * .75, w * .32, w * .4, [w * .16, w * .16, 2, 2]); c.fill();
  };
  tower(x - s * .42, s * .26, s * .78); tower(x + s * .42, s * .26, s * .78);
  c.fillStyle = pink; c.strokeStyle = dpink; c.fillRect(x - s * .32, y - s * .55, s * .64, s * .55); c.strokeRect(x - s * .32, y - s * .55, s * .64, s * .55);
  for (let i = 0; i < 5; i++) { c.fillRect(x - s * .32 + i * s * .14, y - s * .62, s * .08, s * .08); }
  tower(x, s * .32, s * .95);
  c.fillStyle = '#c26a9a'; A.rr(c, x - s * .1, y - s * .26, s * .2, s * .26, [s * .1, s * .1, 0, 0]); c.fill();
};

A.tea = (c, x, y, s) => { // table top centre at (x,y)
  c.lineWidth = s * .025; c.lineJoin = 'round';
  c.fillStyle = '#b98055'; c.fillRect(x - s * .5, y, s * .06, s * .35); c.fillRect(x + s * .44, y, s * .06, s * .35);
  c.fillStyle = '#fff'; c.strokeStyle = '#f3a6c8'; A.rr(c, x - s * .62, y - s * .04, s * 1.24, s * .1, s * .04); c.fill(); c.stroke();
  c.fillStyle = '#ffd1e6'; c.beginPath(); c.moveTo(x - s * .62, y + s * .06);
  for (let i = 0; i <= 8; i++) c.quadraticCurveTo(x - s * .62 + (i - .5) * s * .155, y + s * .2, x - s * .62 + i * s * .155, y + s * .06);
  c.fill();
  // teapot
  const px = x - s * .28, py = y - s * .04;
  c.fillStyle = '#7fd6ff'; c.strokeStyle = '#3a9bd9';
  c.beginPath(); c.ellipse(px, py - s * .13, s * .16, s * .13, 0, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(px + s * .13, py - s * .12); c.quadraticCurveTo(px + s * .28, py - s * .14, px + s * .3, py - s * .26); c.stroke();
  c.beginPath(); c.arc(px - s * .17, py - s * .13, s * .07, Math.PI * .5, Math.PI * 1.5); c.stroke();
  c.fillStyle = '#ff9ad5'; c.beginPath(); c.arc(px, py - s * .27, s * .04, 0, 7); c.fill();
  // cups
  for (const cx of [x + s * .05, x + s * .45]) {
    c.fillStyle = '#fff'; c.strokeStyle = '#e58fb8'; A.rr(c, cx - s * .06, py - s * .1, s * .12, s * .1, s * .03); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(cx, py, s * .1, s * .02, 0, 0, 7); c.stroke();
  }
  // cake
  const kx = x + s * .25;
  c.fillStyle = '#fff3c4'; c.strokeStyle = '#e8b86a'; A.rr(c, kx - s * .1, py - s * .16, s * .2, s * .16, s * .03); c.fill(); c.stroke();
  c.fillStyle = '#ff9ad5'; A.rr(c, kx - s * .11, py - s * .18, s * .22, s * .06, s * .03); c.fill();
  c.fillStyle = '#e23b5a'; c.beginPath(); c.arc(kx, py - s * .21, s * .03, 0, 7); c.fill();
};

A.moon = (c, x, y, r) => {
  const g = c.createRadialGradient(x, y, r * .8, x, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,250,210,.35)'); g.addColorStop(1, 'rgba(255,250,210,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, 7); c.fill();
  c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(230,215,160,.6)';
  for (const [dx, dy, s] of [[-.3, -.2, .18], [.3, .25, .14], [.1, -.45, .1]]) { c.beginPath(); c.arc(x + dx * r, y + dy * r, s * r, 0, 7); c.fill(); }
};
A.twinkles = (c, W, H, n, t = 0) => {
  for (let i = 0; i < n; i++) {
    const x = (i * 97.3) % W, y = (i * 53.7) % (H * .6), a = .5 + .5 * Math.sin(t * 2 + i);
    c.globalAlpha = .4 + a * .6; A.sparkle(c, x, y, 1.5 + (i % 3) * 1.2, '#fff');
  }
  c.globalAlpha = 1;
};

// ---------- stage 2: squishy land ----------
A.SQ = { bun: ['#ffc2dd', '#e98ab5'], straw: ['#ff8aa6', '#d94a6e'], donut: ['#ffd9a0', '#d39a55'], cat: ['#cdb8ff', '#8f74e0'], cloud: ['#c4f1ff', '#5fb8d9'] };
A.SQK = Object.keys(A.SQ);
// A squishy toy with a face; sq (0..1) squashes it flat.
A.squishy = (c, x, y, R, kind = 'bun', t = 0, sq = 0, glow = true) => {
  const [f, l] = A.SQ[kind], wob = Math.sin(t * 6 + x * .02) * .06;
  c.save(); c.translate(x, y);
  if (glow) {
    const g = c.createRadialGradient(0, 0, R * .4, 0, 0, R * 1.9);
    g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.9, 0, 7); c.fill();
  }
  c.scale(1 + wob + sq * .6, 1 - wob - sq * .5);
  c.lineWidth = R * .12; c.lineJoin = c.lineCap = 'round'; c.fillStyle = f; c.strokeStyle = l;
  let fy = 0;
  if (kind === 'straw') {
    c.beginPath(); c.moveTo(0, R); c.bezierCurveTo(-R * 1.35, R * .2, -R * 1.1, -R * .95, 0, -R * .72);
    c.bezierCurveTo(R * 1.1, -R * .95, R * 1.35, R * .2, 0, R); c.fill(); c.stroke();
    c.fillStyle = '#fff3a0'; for (const [a, b] of [[-.5, .3], [.5, .3], [0, .65], [-.62, -.25], [.62, -.25]]) { c.beginPath(); c.ellipse(a * R, b * R, R * .06, R * .09, 0, 0, 7); c.fill(); }
    c.fillStyle = '#6fd17a'; c.strokeStyle = '#3f9a45'; c.lineWidth = R * .07;
    for (const a of [-.7, 0, .7]) { c.beginPath(); c.ellipse(Math.sin(a) * R * .3, -R * .78, R * .14, R * .3, a, 0, 7); c.fill(); c.stroke(); }
    fy = -R * .05;
  } else if (kind === 'cat') {
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * R * .85, -R * .2); c.lineTo(s * R * .65, -R * 1.05); c.lineTo(s * R * .15, -R * .7); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0, 0, R, R * .82, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffb3d9'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * R * .62, -R * .55); c.lineTo(s * R * .6, -R * .85); c.lineTo(s * R * .35, -R * .65); c.closePath(); c.fill(); }
  } else if (kind === 'cloud') {
    c.beginPath();
    for (const [a, b, r] of [[-.55, .1, .5], [0, -.25, .62], [.55, .1, .5], [0, .25, .55]]) { c.moveTo(a * R + r * R, b * R); c.arc(a * R, b * R, r * R, 0, 7); }
    c.stroke(); c.fill();
  } else {
    c.beginPath(); c.ellipse(0, 0, R, R * .85, 0, 0, 7); c.fill(); c.stroke();
    if (kind === 'donut') {
      c.fillStyle = '#ff8fc8'; c.beginPath();
      for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, r = R * (.72 + (i % 2) * .08); c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .82 - R * .06); }
      c.fill();
      ['#fff', '#7fd6ff', '#ffe066', '#a98bff'].forEach((col, i) => { for (const k of [0, 1]) { const a = i * 1.6 + k * 3.3; c.save(); c.translate(Math.cos(a) * R * .52, Math.sin(a) * R * .4 - R * .1); c.rotate(a); c.fillStyle = col; c.fillRect(-R * .09, -R * .03, R * .18, R * .06); c.restore(); } });
      fy = R * .08;
    }
  }
  c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-R * .42, -R * .35, R * .16, R * .09, -.6, 0, 7); c.fill();
  c.fillStyle = '#2a2140';
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * R * .3, fy, R * .1, R * .13, 0, 0, 7); c.fill(); }
  c.fillStyle = '#fff'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * R * .3 - R * .03, fy - R * .05, R * .04, 0, 7); c.fill(); }
  c.strokeStyle = '#2a2140'; c.lineWidth = R * .07; c.beginPath();
  c.arc(-R * .07, fy + R * .17, R * .07, .2, Math.PI - .2); c.arc(R * .07, fy + R * .17, R * .07, .2, Math.PI - .2); c.stroke();
  c.fillStyle = 'rgba(255,90,140,.45)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * R * .55, fy + R * .17, R * .12, R * .08, 0, 0, 7); c.fill(); }
  c.restore();
};

A.lollipop = (c, x, y, h, col) => {
  c.strokeStyle = '#fff'; c.lineWidth = h * .06; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  const r = h * .3; c.fillStyle = col; c.beginPath(); c.arc(x, y - h, r, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = r * .18; c.beginPath();
  for (let a = 0; a < 14; a += .2) c.lineTo(x + Math.cos(a) * r * a / 14, y - h + Math.sin(a) * r * a / 14);
  c.stroke();
};
A.cane = (c, x, y, h) => {
  const path = () => { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.arc(x - h * .22, y - h, h * .22, 0, Math.PI, true); };
  c.lineCap = 'round'; c.lineWidth = h * .13;
  c.strokeStyle = '#fff'; path(); c.stroke();
  c.strokeStyle = '#ff4f7b'; c.setLineDash([h * .1, h * .1]); path(); c.stroke(); c.setLineDash([]);
};
A.balloon = (c, x, y, r, col, t = 0) => {
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(x, y + r * 1.15); c.quadraticCurveTo(x + Math.sin(t * 2 + x) * r * .4, y + r * 2, x, y + r * 2.8); c.stroke();
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * .85, r, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x, y + r * .95); c.lineTo(x - r * .15, y + r * 1.2); c.lineTo(x + r * .15, y + r * 1.2); c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x - r * .3, y - r * .4, r * .15, r * .25, -.5, 0, 7); c.fill();
};
A.candyLand = (c, W, H, G, S, t, deco = []) => {
  const cx = W * .5, cy = G + 30 * S, rr = Math.max(W * .55, 320 * S);
  c.globalAlpha = .5; c.lineWidth = 15 * S;
  ['#ff6b8b', '#ffa64d', '#ffe066', '#7ee08a', '#6cc3ff', '#b38cff'].forEach((col, i) => { c.strokeStyle = col; c.beginPath(); c.arc(cx, cy, rr - i * 15 * S, Math.PI, 2 * Math.PI); c.stroke(); });
  c.globalAlpha = 1;
  c.fillStyle = '#ffb8dc'; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 70 * S - Math.sin(x * .006 + 2) * 34 * S - Math.sin(x * .017) * 10 * S);
  c.lineTo(W, H); c.fill();
  c.fillStyle = '#ffd6ec'; for (let x = 0; x <= W; x += 70 * S) { c.beginPath(); c.arc(x + 20 * S, G - 60 * S - Math.sin(x * .006 + 2) * 34 * S, 10 * S, 0, 7); c.fill(); }
  c.fillStyle = '#a5ecd3'; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, G - 24 * S - Math.sin(x * .009 + 1) * 14 * S);
  c.lineTo(W, H); c.fill();
  for (const d of deco) {
    if (d.t === 'l') A.lollipop(c, d.x, d.y, d.h * S, d.col); else A.cane(c, d.x, d.y, d.h * S);
  }
  const g = c.createLinearGradient(0, G, 0, H); g.addColorStop(0, '#8fe3c3'); g.addColorStop(1, '#6cd0ab');
  c.fillStyle = g; c.fillRect(0, G - 4 * S, W, H);
  const cols = ['#ff6b8b', '#ffe066', '#fff', '#a98bff', '#6cc3ff'];
  for (let i = 0; i < W / 9; i++) { const x = (i * 71.3) % W, y = G + 8 * S + (i * 37.7) % (H - G - 10 * S); c.save(); c.translate(x, y); c.rotate(i); c.fillStyle = cols[i % 5]; c.fillRect(-4 * S, -1.5 * S, 8 * S, 3 * S); c.restore(); }
};
A.banner = (c, x, y, w, txt, S) => {
  const h = 62 * S;
  c.lineJoin = 'round'; c.lineWidth = 3 * S;
  c.fillStyle = '#e0458f';
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * w * .42, y - h * .3); c.lineTo(x + s * w * .62, y - h * .2); c.lineTo(x + s * w * .55, y + h * .15); c.lineTo(x + s * w * .62, y + h * .5); c.lineTo(x + s * w * .42, y + h * .45); c.closePath(); c.fill(); }
  c.fillStyle = '#fff'; c.strokeStyle = '#ff3fa4'; A.rr(c, x - w / 2, y - h / 2, w, h, h * .3); c.fill(); c.stroke();
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const fs = h * .86; c.font = `700 ${fs}px Fredoka, sans-serif`;
  c.fillStyle = '#ffb3d9'; c.fillText(txt, x, y + h * .06 + 3 * S);
  c.fillStyle = '#ff3fa4'; c.fillText(txt, x, y + h * .03);
  c.textBaseline = 'alphabetic';
  for (const s of [-1, 1]) A.sparkle(c, x + s * w * .36, y - h * .05, 7 * S, '#ffd84a');
};
