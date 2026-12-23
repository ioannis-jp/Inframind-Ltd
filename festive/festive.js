// INFRAMIND festive theme. Removes itself after 5 January 2027, with no new deploy.
// To switch it off earlier, delete the <script src="/festive/festive.js"> line from index.html.
(() => {
if (Date.now() > Date.parse('2027-01-06T00:00:00+02:00')) return;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, TAU = Math.PI * 2;
const base = document.currentScript.src.replace(/[^/]*$/, '');
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const MONO = '"JetBrains Mono","SF Mono",Menlo,Consolas,monospace';
const LIGHTS = ['f34','fb2','3df','f5a','8f4','a7f','f83','fe6','6bf','f3c','f22','fff'];
const SKI = ['e23','e80','0a6','08c','c2a','84e','f05','2a4'];   // readable on white and on dark

document.head.insertAdjacentHTML('beforeend', `<style>
#home{background:radial-gradient(circle at 78% 48%,#0b3a24 0,#051a11 48%,#020705 100%);border-bottom-color:#0b3a24}
#home::before{opacity:.05}
#home .hero-logo{filter:invert(1) brightness(1.6)}
#home .hero-tagline,#home .hero-typewriter{color:#fff}
#home .hero-eyebrow{color:#9fd8b6}#home .hero-sub{color:#cfe6d8}
#home .typewriter-cursor{background:#fff}
#home .btn{color:#fff;border-color:#fff}#home .btn:hover{background:#fff;color:#051a11}
#home .btn-ghost{border-color:#5fa87c}
#home .stream-bit{color:#8fe3b0}
#heroCanvas{display:none}
#xTree{position:absolute;right:5%;top:74px;height:calc(100% - 84px);max-height:820px;aspect-ratio:760/1120;mix-blend-mode:screen;pointer-events:none;z-index:1}
@media(max-width:1500px){#xTree{height:78%;right:2%}#home{padding-bottom:64px}.hero-content{max-width:56%}}
@media(max-width:900px){#xTree{top:auto;bottom:6px;right:50%;transform:translateX(50%);height:480px}#home{padding-bottom:490px}.hero-content{max-width:100%}}
#xSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:98}
#xLights{position:absolute;left:0;right:0;top:100%;height:26px;width:100%;pointer-events:none}
</style>`);

const canvas = (id, parent) => { const c = document.createElement('canvas'); c.id = id; c.setAttribute('aria-hidden', 'true'); parent.append(c); return c; };

/* 1. The card's tree in the hero */
const glow = {};
for (const h of [...LIGHTS, 'fd8']) { const c = glow[h] = document.createElement('canvas'); c.width = c.height = 96; const q = c.getContext('2d'), G = q.createRadialGradient(48, 48, 0, 48, 48, 48);
  G.addColorStop(0, '#' + h + 'f'); G.addColorStop(.12, '#' + h + 'a'); G.addColorStop(.4, '#' + h + '3'); G.addColorStop(1, '#' + h + '0'); q.fillStyle = G; q.fillRect(0, 0, 96, 96); }
let drawTree = () => {};
{
  const cv = canvas('xTree', document.getElementById('home')), g = cv.getContext('2d'); cv.width = 760; cv.height = 1120;
  let s = 20261225; const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, rr = (a, b) => a + (b - a) * R();
  const X0 = -192, Y0 = 250, S = .7, AX = 352, TOP = 72, half = y => (y - TOP) * .56;
  const pts = [[AX,176],[AX-50,246],[AX+50,246],[AX-85,312],[AX,322],[AX+85,312],...[[500,232],[850,245],[1040,150],[1097,243],[720,262],[805,348],[985,370],[1150,398],[600,330],[437,355],[838,480],[1000,470],[1146,525],[690,626],[905,648],[575,565],[408,702],[738,852],[608,813],[960,923],[1088,920],[825,1055],[485,973]].map(p => [X0 + p[0] * S, Y0 + p[1] * S])];
  const L = pts.map(([x, y], i) => ({ x, y, i, d: rr(2.4, 4.4), p: R() }));
  const bg = document.createElement('canvas'); bg.width = 680; bg.height = 1020;
  const img = new Image(); img.onload = () => {
    const q = bg.getContext('2d'); q.globalCompositeOperation = 'lighter'; q.drawImage(img, X0, Y0, img.width * S, img.height * S);
    const N = [[AX, TOP]]; for (let y = 125; y <= 450; y += 30) { const w = half(y), n = 2 + Math.round(w / 42); for (let i = 0; i < n; i++) N.push([AX + w * (2 * i / (n - 1) - 1) * rr(.9, 1.06), y + rr(-9, 9)]); }
    for (const [i, a] of N.entries()) for (const b of N.slice(i + 1)) { if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 105 || b[1] < a[1] - 16) continue;
      const e = Math.abs(a[0] - AX) > half(a[1]) * .85 && Math.abs(b[0] - AX) > half(b[1]) * .85, f = 1 - Math.max(0, (b[1] - 370) / 90);
      for (let k = 0; k < (e ? 3 : 2); k++) { q.globalAlpha = Math.max(0, f) * (e ? .7 : rr(.2, .5)); q.strokeStyle = e ? '#6fd896' : '#2f9e60'; q.lineWidth = k ? .7 : 1.3; q.beginPath(); q.moveTo(a[0] + rr(-2, 2) * k, a[1] + rr(-2, 2) * k); q.lineTo(b[0] + rr(-3, 3) * k, b[1] + rr(-3, 3) * k); q.stroke(); } }
    drawTree = t => {
      g.setTransform(1, 0, 0, 1, 40, 70); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(-40, -70, 760, 1120); g.globalCompositeOperation = 'lighter'; g.drawImage(bg, 0, 0);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 25px ' + MONO;
      for (const l of L) { const u = t / l.d + l.p, n = Math.floor(u), f = u % 1, on = Math.min(1, f / .12) * Math.min(1, Math.max(0, (.78 - f) / .2)), h = LIGHTS[(l.i * 5 + (l.i >> 2) * 3 + n * 7) % 12], r = 46 + 34 * on;
        g.globalAlpha = .12 + .88 * on; g.drawImage(glow[h], l.x - r, l.y - r, 2 * r, 2 * r); g.fillStyle = '#fff'; g.beginPath(); g.arc(l.x, l.y, 3.6, 0, TAU); g.fill();
        g.globalCompositeOperation = 'source-over'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = '#03140c'; g.strokeText(h, l.x, l.y + 23); g.globalAlpha = .3 + .7 * on; g.fillStyle = '#' + h; g.fillText(h, l.x, l.y + 23); g.globalCompositeOperation = 'lighter'; }
      const r = 100 + 25 * Math.sin(t * 1.6); g.globalAlpha = .9; g.drawImage(glow.fd8, AX - r, TOP - 14 - r, 2 * r, 2 * r);
      g.globalAlpha = 1; g.fillStyle = '#ffd25a'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? 14 : 34; g.lineTo(AX + Math.cos(a) * d, TOP - 14 + Math.sin(a) * d); } g.fill();
    };
    drawTree(1.4);
  }; img.src = base + 'tree.jpg';
}

/* 2. A string of hex lights under the menu */
const nav = document.querySelector('nav'), lc = canvas('xLights', nav), lg = lc.getContext('2d');
let W, H, D;
function drawLights(t) {
  lg.setTransform(D, 0, 0, D, 0, 0); lg.clearRect(0, 0, W, 26); const n = Math.max(6, Math.round(W / 74)), w = W / n;
  lg.strokeStyle = '#2f7d53'; lg.lineWidth = 1.2; lg.beginPath(); lg.moveTo(0, 0); for (let i = 0; i < n; i++) lg.quadraticCurveTo((i + .5) * w, 15, (i + 1) * w, 0); lg.stroke();
  lg.font = '700 11px ' + MONO; lg.textAlign = 'center'; lg.textBaseline = 'middle';
  for (let i = 0; i < n; i++) { const on = .5 + .5 * Math.sin(t * 2 + i * 2.1), h = SKI[(i * 3 + (i >> 2)) % 8], x = (i + .5) * w; lg.globalAlpha = .3 + .7 * on; lg.fillStyle = '#' + h; lg.beginPath(); lg.arc(x, 8, 2.6, 0, TAU); lg.fill(); lg.fillText(h, x, 18); }
  lg.globalAlpha = 1;
}

/* 3. Snow, hex skiers and a hex Santa over the page */
const sc = canvas('xSnow', document.body), g = sc.getContext('2d');
function size() { D = Math.min(2, devicePixelRatio || 1); W = document.documentElement.clientWidth; H = innerHeight; sc.width = W * D; sc.height = H * D; lc.width = W * D; lc.height = 26 * D; if (still) drawLights(0); }
addEventListener('resize', size); size();

const SANTA = ['......RRRR......','.....RRRRRR.....','...RRRRRRRRR....','.WW.WWWWWWWWW...','.WW..SSKSSKS....','.....SSSSSSSS...','.....WWWWWWWW...','BB...WWWWWWW....','BBBBRRWWWWWRR...','BBBBRRRWWWRRRRR.','BBBBRRRRWRRRRRKK','BBBBKKKKYKKK..KK','.BB.RRRRWRRR....','....RRRR.RRR....','....KKKK.KKKK...'];
const TILE = { R: ['#d5202c','#ffb3b3'], W: ['#f7fafc','#8fa6b5'], S: ['#f4c7a3','#a86e45'], K: ['#22282b','#8a979d'], B: ['#8a5a2b','#e6c08f'], Y: ['#ffcc33','#8a6200'] };
const CELL = 7, SW = 16 * CELL, SH = 15 * CELL;
const santaArt = [0, 1, 2].map(() => { const c = document.createElement('canvas'); c.width = SW * 3; c.height = SH * 3; const q = c.getContext('2d'); q.scale(3, 3); q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `700 ${CELL - .5}px ${MONO}`;
  SANTA.forEach((row, y) => [...row].forEach((k, x) => { if (k === '.') return; const [b, f] = TILE[k]; q.fillStyle = b; q.fillRect(x * CELL, y * CELL, CELL + .3, CELL + .3); q.fillStyle = f; q.fillText('0123456789abcdef'[Math.random() * 16 | 0], (x + .5) * CELL, (y + .56) * CELL); })); return c; });

// Hex snowmen: some cross the page and trip in a puff of snow, others meet for a snowball fight
const SNOWMAN = ['...KKKKK...','...KKKKK...','...RRRRR...','.KKKKKKKKK.','...NNNNN...','..NNKNNKN..','..NNNNNOOOO','...NNNNN...','..GGGGGGG..','..NNNNGGN..','.NNNKNNGNN.','NNNNNNNNNNN','NNNNKNNNNNN','.NNNNNNNNN.'];
Object.assign(TILE, { N: ['#e4eff6','#5f8199'], O: ['#ff8a1f','#8a4300'], G: ['#0f9d58','#bff0d4'] });
const NW = 11 * CELL, NH = 14 * CELL;
const manArt = document.createElement('canvas'); manArt.width = NW * 3; manArt.height = NH * 3;
{ const q = manArt.getContext('2d'); q.scale(3, 3); q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `700 ${CELL - .5}px ${MONO}`;
  SNOWMAN.forEach((row, y) => [...row].forEach((k, x) => { if (k === '.') return; const [b, f] = TILE[k]; q.fillStyle = b; q.fillRect(x * CELL, y * CELL, CELL + .3, CELL + .3); q.fillStyle = f; q.fillText('0123456789abcdef'[Math.random() * 16 | 0], (x + .5) * CELL, (y + .56) * CELL); })); }
let men = [], balls = [], duel = null, nextMan = 1.2, fightNext = true;
const ease = (a, b, v) => { const u = Math.min(1, Math.max(0, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
const puff = (x, y, n) => { for (let i = 0; i < n * 2; i++) spray.push({ x: x + rnd(-14, 14), y, vx: rnd(-170, 170), vy: rnd(-230, -40), l: rnd(.7, 1.25), c: '0123456789abcdef'[Math.random() * 16 | 0], h: '7ba6bf', r: i % 3 ? rnd(2, 6) : 0 }); };
const addMan = (dir, y, k, more) => { const m = { dir, y, k, x: dir > 0 ? -50 : W + 50, v: W < 700 ? 62 : 90, step: 0, trip: -1, thr: 9, hit: 9, duck: 9, at: [], ...more }; men.push(m); return m; };
function startMen() {
  const small = W < 700, y = rnd(.74, .96) * H, k = small ? .74 : .95;
  if (fightNext) { const c = W / 2, d = small ? W * .32 : Math.min(330, W * .24); duel = { a: addMan(1, y, k, { stop: c - d }), b: addMan(-1, y, k, { stop: c + d, at: [c + d + (W + 50 - c - d) * .45] }), t: 0, n: 0 }; }
  else { const dir = pick([1, -1]), n = small ? 1 : 2; addMan(dir, y, k, { at: Array.from({ length: n }, (_, i) => W * ((i + rnd(.3, .7)) / n)).map(x => dir > 0 ? x : W - x) }); }
  fightNext = !fightNext;
}
function fight(dt) {
  if (!duel) return; const { a, b } = duel; if (!a.ready || !b.ready) return;
  duel.t += dt;
  if (duel.n < 9 && duel.t > .4 + duel.n * .85) { const [s, r] = duel.n % 2 ? [b, a] : [a, b]; duel.n++; s.thr = 0; const miss = duel.n % 4 === 3; if (miss) r.duck = -.45;
    balls.push({ s, r, miss, t: -.16, d: .78, up: rnd(50, 95) }); }
  if (duel.t > 9.4) { for (const m of [a, b]) { m.stop = null; m.ready = false; m.dir *= -1; } duel = null; }   // shake hands, go home
}
function ball(o, dt) {
  o.t += dt; if (o.t < 0) return true; const u = o.t / o.d, k = o.s.k, x0 = o.s.x + 40 * k * o.s.dir, y0 = o.s.y - 62 * k, x1 = o.r.x - 14 * k * o.s.dir, y1 = o.r.y - (o.miss ? 96 : 52) * k;
  const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - 4 * o.up * u * (1 - u), r = 12 * k;
  if (!o.miss && u >= 1) { o.r.hit = 0; puff(x, y, 16); return false; }
  if (y > o.r.y || x < -20 || x > W + 20) { puff(x, Math.min(y, o.r.y), 8); return false; }
  g.globalAlpha = 1; g.fillStyle = '#f4fafd'; g.strokeStyle = '#7ba6bf'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#5f8199'; g.font = `700 ${12 * k}px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('*', x, y + 1); g.textBaseline = 'alphabetic'; return true;
}
function snowman(m, dt) {
  m.thr += dt; m.hit += dt; m.duck += dt; let walk = false;
  if (m.trip >= 0) { const was = m.trip; m.trip += dt; if (was < .36 && m.trip >= .36) { puff(m.x + 45 * m.k * m.dir, m.y, 34); puff(m.x + 10 * m.k * m.dir, m.y, 14); } if (was < 1.65 && m.trip >= 1.65) puff(m.x, m.y - 50 * m.k, 12); if (m.trip > 2.2) m.trip = -1; }
  else if (m.stop != null && (m.x - m.stop) * m.dir >= 0) m.ready = true;
  else { walk = true; m.x += m.v * m.dir * dt; m.step += dt; if (m.at.length && (m.x - m.at[0]) * m.dir > 0) { m.at.shift(); m.trip = 0; } }
  const p = m.trip, fall = p < 0 ? 0 : Math.min(1, p / .36) ** 2 * (1 - ease(1, 1.5, p));                          // 0 standing, 1 flat in the snow
  const shake = p > 1.5 ? Math.sin(p * 34) * .1 * (2.2 - p) / .7 : 0, jolt = m.hit < 1 ? -Math.sin(m.hit * 16) * Math.exp(-m.hit * 4) * .34 : 0, thr = m.thr < .5 ? Math.sin(m.thr / .5 * Math.PI) : 0;
  const lean = walk ? Math.sin(m.step * 8) * .11 : fall * 1.42 + shake + jolt + thr * .16, hop = walk ? Math.abs(Math.sin(m.step * 8)) * 5 : m.ready && m.hit > 1 ? Math.abs(Math.sin(m.duck * 5)) * 3 : 0;
  const duck = m.duck < .55 ? 1 - .32 * Math.max(0, Math.cos(m.duck / .55 * Math.PI / 2 * (m.duck < 0 ? 1.22 : 1))) : 1;
  g.save(); g.globalAlpha = 1; g.translate(m.x, m.y - hop * m.k); g.scale(m.k * m.dir, m.k * duck); g.lineCap = 'round'; g.imageSmoothingEnabled = true; g.shadowColor = '#0b2a1a55'; g.shadowBlur = 8;
  g.translate(26 * fall, 0); g.rotate(lean); g.translate(-26 * fall, 0);                                             // he goes over his front edge
  g.strokeStyle = '#7a4a22'; g.lineWidth = 3; const sw = walk ? Math.sin(m.step * 8) * 7 : -20 * fall;               // stick arms
  for (const d of [-1, 1]) { const up = d > 0 ? 34 * thr : 0; g.beginPath(); g.moveTo(d * 24, -30); g.lineTo(d * 46, -40 + sw * d - 14 * fall - up); g.moveTo(d * 39, -37 + sw * d * .7 - 10 * fall - up * .7); g.lineTo(d * 45, -30 + sw * d - 10 * fall - up); g.stroke(); }
  g.drawImage(manArt, -NW / 2, -NH, NW, NH); g.restore(); return m.dir > 0 ? m.x < W + 60 : m.x > -60;
}

const flakes = Array.from({ length: W < 700 ? 45 : 90 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(1, 2.8), v: rnd(24, 60), p: rnd(0, TAU), a: rnd(.35, .8) }));
let riders = [], spray = [], nextHex = .5, nextSanta = 2.5;
const pathX = r => r.cx + r.A * Math.sin(r.y / r.P * TAU + r.ph);
function start(santa) { const small = W < 700, A = santa ? W * (small ? .3 : .3) : rnd(.08, .2) * W + 30, P = santa ? (small ? 420 : 620) : rnd(300, 460);
  riders.push({ santa, A, P, ph: rnd(0, TAU), cx: santa ? W / 2 : rnd(A + 30, W - A - 30), y: -110, v: santa ? 205 : rnd(210, 300), h: pick(SKI), k: santa ? (small ? .72 : 1) : rnd(.9, 1.25), trail: [], side: 0 }); }

function ski(r, dt, t) {
  const slope = r.A / r.P * TAU * Math.cos(r.y / r.P * TAU + r.ph);        // sideways run per pixel of descent
  r.y += r.v / Math.sqrt(1 + slope * slope) * dt; const x = pathX(r), y = r.y, dir = slope >= 0 ? 1 : -1;
  r.trail.push([x, y]); if (r.trail.length > 170) r.trail.shift();
  const gap = (r.santa ? 9 : 4) * r.k;
  g.lineCap = 'round'; g.lineWidth = r.santa ? 2.6 : 1.6; g.strokeStyle = '#7fa9c4';
  for (const o of [-gap, gap]) for (let i = 4; i < r.trail.length; i += 4) { g.globalAlpha = .5 * i / r.trail.length; g.beginPath(); g.moveTo(r.trail[i - 4][0], r.trail[i - 4][1] + o * .6); g.lineTo(r.trail[i][0], r.trail[i][1] + o * .6); g.stroke(); }
  if (dir !== r.side) { if (r.side) for (let i = 0; i < (r.santa ? 16 : 7); i++) spray.push({ x, y, vx: r.side * rnd(30, 150), vy: rnd(-110, -20), l: 1, c: pick('0123456789abcdef'.split('')), h: r.santa ? pick(SKI) : r.h }); r.side = dir; }
  const down = Math.atan2(1, Math.abs(slope)), tilt = Math.min(down, .85) * dir;   // skis point where the rider goes
  g.save(); g.globalAlpha = 1; g.translate(x, y); g.scale(r.k, r.k); g.rotate(tilt * .62);
  const line = (w, c, ...p) => { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  g.scale(dir, 1);
  if (r.santa) {
    line(4, '#0a6', -62, 6, 58, 6, 72, -3); line(4, '#e80', -56, 0, 64, 0, 78, -9);
    line(2, '#5b6a72', 50, -36, 26, 6); line(2, '#5b6a72', 54, -36, 36, 4);
    g.imageSmoothingEnabled = true; g.shadowColor = '#0b2a1a66'; g.shadowBlur = 10; g.drawImage(santaArt[(t * 3 | 0) % 3], -SW / 2, -SH, SW, SH); g.shadowBlur = 0;
  } else {
    line(2.4, '#' + r.h, -17, 4, 17, 4, 23, -1); line(2.4, '#' + r.h, -13, 0, 21, 0, 27, -5); line(1.3, '#5b6a72', 17, -14, 8, 4);
    g.scale(dir, 1); g.font = '700 21px ' + MONO; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = '#fffc'; g.strokeText(r.h, 0, -4); g.fillStyle = '#' + r.h; g.fillText(r.h, 0, -4);
  }
  g.restore(); return y < H + 130;
}

function frame(t, dt) {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
  for (const f of flakes) { f.y += f.v * dt / H; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } g.globalAlpha = f.a; g.fillStyle = '#b9d3e2'; g.beginPath(); g.arc(f.x * W + Math.sin(t + f.p) * 14, f.y * H, f.r, 0, TAU); g.fill(); }
  if (t > nextHex) { if (riders.filter(r => !r.santa).length < (W < 700 ? 2 : 4)) start(false); nextHex = t + rnd(1.2, 2.8); }
  if (t > nextSanta && !riders.some(r => r.santa)) { start(true); nextSanta = t + 16; }
  if (t > nextMan && !men.length) { startMen(); nextMan = t + 5; }
  fight(dt); men = men.filter(m => snowman(m, dt)); balls = balls.filter(o => ball(o, dt));
  riders = riders.filter(r => ski(r, dt, t));
  g.font = '700 11px ' + MONO; g.textAlign = 'center';
  spray = spray.filter(s => { s.l -= dt * 1.3; s.vy += 260 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.l <= 0) return false; g.globalAlpha = s.l; if (s.r) { g.fillStyle = '#f7fcff'; g.strokeStyle = '#a9c6d6'; g.lineWidth = 1; g.beginPath(); g.arc(s.x, s.y, s.r, 0, TAU); g.fill(); g.stroke(); return true; }
    g.fillStyle = '#' + s.h; g.fillText(s.c, s.x, s.y); return true; });
  g.globalAlpha = 1; drawLights(t); if (scrollY < innerHeight * 1.3) drawTree(t);
}
if (still) return;
let clock = 0, last = 0;
window.xFrame = dt => frame(clock += dt, dt);           // lets a test step the scene
if (location.hash === '#xstep') return;
requestAnimationFrame(function loop(n) { const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; frame(clock += dt, dt); requestAnimationFrame(loop); });
})();
