/** The opening film: 20 seconds, loops, no sound. render(t) draws any moment, so it can be filmed picture by picture. */
import { C, draw, name, scallop, tick } from "/site/js/symbols.js";
const cv = document.getElementById("c"), g = cv.getContext("2d", { willReadFrequently: false }), W = 1600, H = 900, TAU = Math.PI * 2;
export const LONG = 20;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const out = (x, k = 6) => (x <= 0 ? 0 : x >= 1 ? 1 : (1 - Math.exp(-k * x)) / (1 - Math.exp(-k)));
const io = (x) => { x = cl(x); return x < 0.5 ? 8 * x ** 4 : 1 - 8 * (1 - x) ** 4; };
const inn = (x) => cl(x) ** 3, u = (t, a, d) => cl((t - a) / d);
const pics = {};
const load = (n) => new Promise((r) => { const i = new Image(); i.onload = () => r(pics[n] = i); i.onerror = () => r(); i.src = `/WORK/frames/${String(n).padStart(4, "0")}.webp`; });
const clip = (a, b, k) => pics[a + 2 * Math.round(((b - a) / 2) * cl(k))];
const cover = (im, x, y, w, h, z = 1, c = g) => { const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s; c.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], small = document.createElement("canvas"), sg = small.getContext("2d", { willReadFrequently: true });
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Footage as a few flat inks in chunky dots. */
function dots(im, x, y, w, h, across, inks, z = 1, lift = 0) {
  const a = Math.round(across), b = Math.round((across * h) / w); small.width = a; small.height = b; cover(im, 0, 0, a, b, z, sg);
  const d = sg.getImageData(0, 0, a, b), p = d.data, pal = inks.map(rgb), n = pal.length - 1;
  for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const k = (j * a + i) * 4; let l = (p[k] * 0.35 + p[k + 1] * 0.5 + p[k + 2] * 0.15) / 255; l = cl((l - 0.08) * 1.22 + lift); const q = pal[Math.min(n, Math.floor(l * n + (B4[(j & 3) * 4 + (i & 3)] + 0.5) / 16))]; p[k] = q[0]; p[k + 1] = q[1]; p[k + 2] = q[2]; }
  sg.putImageData(d, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(small, x, y, w, h); g.imageSmoothingEnabled = true;
}
const fill = (c, x = 0, y = 0, w = W, h = H) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function type(s, x, y, size, col, align = "center", sx = 1) { g.save(); g.translate(x, y); g.scale(sx, 1); g.font = `${size}px LG`; g.textAlign = align; g.textBaseline = "alphabetic"; g.letterSpacing = `${-size * 0.008}px`; g.fillStyle = g.strokeStyle = col; g.lineWidth = size * 0.02; g.lineJoin = "round"; g.fillText(s, 0, 0); g.strokeText(s, 0, 0); g.restore(); }
/** Words rise out of their own line. */
function rise(s, x, y, size, col, k, gone = 0, align = "center") { g.save(); g.beginPath(); g.rect(0, y - size * 0.8, W, size * 0.86); g.clip(); type(s, x, y + (1 - out(k)) * size - inn(gone) * size, size, col, align); g.restore(); }
function tile(sym, x, y, s, bg, cols, t, k = 1) { g.save(); g.translate(x + s / 2, y + s / 2); g.scale(Math.max(0.001, k), 1); g.fillStyle = bg; g.fillRect(-s / 2 - 0.5, -s / 2 - 0.5, s + 1, s + 1); draw(g, sym, 0, 0, s * 0.38, t, cols); g.restore(); }
function frame(x, y, w, h, col = C.ink) { g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(x, y, w, h); for (const [a, b] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { fill(C.white, a - 11, b - 11, 22, 22); g.lineWidth = 5; g.strokeRect(a - 11, b - 11, 22, 22); } }
function hand(x, y, who, col, ink = C.white) { g.save(); g.translate(x, y); g.fillStyle = col; g.strokeStyle = C.ink; g.lineWidth = 4; g.lineJoin = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(44, 18); g.lineTo(22, 26); g.lineTo(14, 48); g.closePath(); g.fill(); g.stroke(); g.font = "30px DM"; g.letterSpacing = "-1px"; const w = g.measureText(who).width + 44; g.beginPath(); g.roundRect(34, 40, w, 58, [6, 29, 29, 29]); g.fill(); g.stroke(); g.fillStyle = ink; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(who, 56, 71); g.restore(); }
const flower = (x, y, r, t, a = C.gold, b = "#ff7a1a", c = C.pink) => draw(g, "marigold", x, y, r, t, [a, b, c]);
function garland(x1, x2, y, sag, r, t, k = 1, swing = 0) { const n = Math.round(Math.abs(x2 - x1) / (r * 1.45)); for (let i = 0; i <= n * k; i++) { const p = i / n, x = mix(x1, x2, p) + Math.sin(p * Math.PI) * swing; flower(x, y + Math.sin(p * Math.PI) * sag, r, t + i * 0.7, i % 3 ? C.gold : C.pink, i % 3 ? "#ff7a1a" : C.blush, i % 3 ? C.pink : C.gold); } }

/* 0 to 3.5: the doors */
function door(t) {
  const im = clip(109, 161, u(t, 0, 3.7) ** 1.25), z = 1 + inn(u(t, 2.3, 1.4)) * 0.5;
  dots(im, 0, 0, W, H, mix(64, 160, out(u(t, 0.1, 2.4), 2.5)), [C.wine, C.pink, "#ff7a1a", C.gold, C.cream], z);
  const o = io(u(t, 1.3, 1.5)); if (o > 0) { g.save(); scallop(g, W / 2, H / 2 + 30, o * 1080, 14, t * 0.25, 0.14); g.clip(); cover(im, 0, 0, W, H, z); g.restore(); }
  const go = io(u(t, 1.35, 1.3)) * 900, a = u(t, -0.55, 1.1);
  rise("COME", 1010 - go, 640, 560, C.white, a, 0, "right"); rise("IN", 1100 + go, 640, 560, C.white, u(t, -0.4, 1.1), 0, "left");
  garland(-60, W / 2, -8, 120, 38, t, 1, Math.sin(t * 1.6) * 14); garland(W / 2, W + 60, -8, 120, 38, t, 1, Math.sin(t * 1.6 + 1) * 14);
}
/* 3.5 to 7: weddings */
function wed(t) {
  fill(C.pink); const im = clip(1, 53, u(t, 0.4, 3.3));
  for (let r = 0; r < 4; r++) { const d = r % 2 ? 1 : -1, x = ((t * 190 * d + r * 260) % 860) - 860; for (let i = 0; i < 4; i++) type("WEDDINGS", x + i * 860, 216 + r * 226 + (1 - out(u(t, 0.05 + r * 0.08, 0.9))) * 500, 262, r % 2 ? C.blush : C.cream, "left"); }
  const k = out(u(t, 0.55, 1.2), 5), k2 = io(u(t, 1.75, 1.25)), w = mix(620 * k, W * 1.5, k2), h = mix(620 * k, W * 1.5, k2);
  if (k > 0) { g.save(); if (k2 < 1) { scallop(g, W / 2, H / 2, w / 2 + 22, 12, t * 0.35, 0.16); g.fillStyle = C.gold; g.fill(); scallop(g, W / 2, H / 2, w / 2, 12, t * 0.35, 0.16); g.clip(); } cover(im, 0, 0, W, H, 1.02 + t * 0.012); g.restore(); }
  const f = u(t, 2.35, 0.9); if (f > 0) { g.save(); g.fillStyle = C.ink; const y = mix(H + 20, 640, out(f)); fill(C.ink, 90, y, 700, 180); type("SAY YES", 440, y + 158, 180, C.gold); tile("heart", 790, y, 180, C.pink, [C.white], t); tile("rings", 970, y, 180, C.blue, [C.ink, C.blue], t); g.restore(); }
}
/* 7 to 10.4: décor tiles */
const kit = [["marigold", C.wine, [C.gold, "#ff7a1a", C.pink]], ["daisy", C.gold, [C.pink, C.ink]], ["leaves", C.pink, [C.cream, C.gold]], ["fan", C.blue, [C.ink, C.blue]], ["sun", C.green, [C.gold, C.pink]], ["knot", C.ink, [C.pink, C.gold]], ["eye", C.cream, [C.ink, C.gold, C.ink]], ["diya", C.ink, [C.pink, C.gold, C.white]], ["hourglass", C.gold, [C.ink, C.pink]], ["rings", C.pink, [C.gold, C.wine]], ["daisy", C.green, [C.white, C.gold]], ["fan", C.gold, [C.pink, C.gold]]];
function decor(t) {
  const s = 200;
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const n = i * 5 + j * 3, late = (i + j) * 0.055, k = out(u(t, late, 0.5), 5); if (k <= 0) continue; const flip = u(t, 1.55 + ((i * 3 + j * 5) % 11) * 0.045, 0.5), side = flip > 0.5 ? 7 : 0; const q = kit[(n + side) % kit.length]; tile(q[0], i * s, j * s - 50, s, q[1], q[2], t + n, k * Math.abs(Math.cos(flip * Math.PI))); }
  const im = pics[27], big = out(u(t, 0.75, 0.9)); 
  if (big > 0) { const y = 300 - 50 + 100; g.save(); g.beginPath(); g.rect(400, y, 800 * big, 300); g.clip(); fill(C.white, 400, y, 800, 300); type("DÉCOR", 800, y + 268, 318, C.ink); g.restore(); if (big > 0.98) frame(400, y, 800, 300); }
  const h = out(u(t, 1.0, 1.0), 4), h2 = io(u(t, 2.0, 0.8)); if (h > 0) hand(mix(1700, 1200, h) + h2 * 90, mix(1000, 650, h) + h2 * 40, "MADHAV", C.pink);
}
/* 10.4 to 13.8: dinner */
function dinner(t) {
  fill(C.green); const x0 = -t * 150;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = (r ? -1 : 1) * (x0 + 0) + i * 330 - (r ? 700 : 0), y = r ? 778 : 122, k = out(u(t, i * 0.05, 0.7), 5) * 128; if (k <= 0) continue; g.fillStyle = "rgb(0 60 40 / .28)"; g.beginPath(); g.arc(x + 9, y + 12, k, 0, TAU); g.fill(); g.fillStyle = C.white; g.beginPath(); g.arc(x, y, k, 0, TAU); g.fill(); const q = kit[(i * 3 + r) % 11]; draw(g, ["marigold", "daisy", "sun", "leaves"][(i + r) % 4], x, y, k * 0.72, t + i, [[C.gold, "#ff7a1a", C.pink], [C.pink, C.gold], [C.gold, C.pink], [C.green, C.gold]][(i + r) % 4]); }
  const im = clip(55, 107, u(t, 0.5, 3)), k = out(u(t, 0.4, 1), 5), z = io(u(t, 1.7, 1.2)), w = mix(900 * k, W + 60, z), h = mix(420 * k, H + 60, z);
  if (k > 0) { const x = (W - w) / 2, y = (H - h) / 2; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); cover(im, x, y, w, h); g.restore(); if (z < 1) frame(x, y, w, h); }
  if (z < 1) hand((W + w) / 2, (H + h) / 2, "DIPAK", C.blue, C.ink);
  rise("DINNER", W / 2, 590, 420, C.white, u(t, 0.7, 1), u(t, 2.95, 0.4));
}
/* 13.8 to 17: stage */
function stage(t) {
  const im = clip(163, 213, u(t, 0, 3.2)); dots(im, 0, 0, W, H, mix(180, 100, u(t, 0, 3)), [C.ink, "#2b1a78", C.blue, C.pink, C.blush], 1.25 - t * 0.05, -0.06);
  g.save(); g.globalCompositeOperation = "screen"; for (let i = 0; i < 6; i++) { const x = i * 320, a = Math.sin(t * 1.7 + i * 1.4) * 420; g.fillStyle = [C.pink, C.gold, C.blue][i % 3] + "77"; g.beginPath(); g.moveTo(x - 10, -10); g.lineTo(x + 10, -10); g.lineTo(x + a + 130, H); g.lineTo(x + a - 130, H); g.fill(); } g.restore();
  const n = 20; for (let i = 0; i < n; i++) { const v = Math.abs(Math.sin(t * 4.2 + i * 0.9) * Math.cos(t * 1.9 + i * 0.37)), q = Math.round((v * 0.8 + 0.12) * 9 * out(u(t, 0.1 + i * 0.015, 0.7))); for (let k = 0; k < q; k++) fill([C.gold, C.gold, C.pink, C.pink, C.pink, C.blue, C.blue, C.white, C.white][k], i * 80 + 5, H - 38 - k * 38, 70, 31); }
  for (const [i, w] of ["LIGHTS", "SOUND", "STAGE"].entries()) rise(w, W / 2, 560, 520, C.white, u(t, 0.15 + i * 0.95, 0.75), i < 2 ? u(t, 0.95 + i * 0.95, 0.22) : u(t, 2.85, 0.35));
}
/* 17 to 20: the name */
const word = name(40, 44, 18), paths = word.letters.map((l) => new Path2D(l.d));
function end(t) {
  fill(C.white); g.strokeStyle = "#eee9ee"; g.lineWidth = 2; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 100, 0); g.lineTo(i * 100, H); g.stroke(); } for (let i = 0; i <= 9; i++) { g.beginPath(); g.moveTo(0, i * 100); g.lineTo(W, i * 100); g.stroke(); }
  const x0 = (W - word.width) / 2, y0 = 318;
  word.letters.forEach((l, i) => { const k = out(u(t, 0.1 + i * 0.07, 0.9), 6); g.save(); g.beginPath(); g.rect(0, y0 - 6, W, word.height + 12); g.clip(); g.translate(x0 + l.x, y0 + (1 - k) * 320); g.fillStyle = C.ink; g.fill(paths[i]); g.restore(); });
  const f = out(u(t, 0.55, 0.9)); if (f > 0) { const p = mix(-160, 46, f); frame(x0 - p, y0 - p, word.width + p * 2, word.height + p * 2, C.pink); }
  const k = u(t, 0.4, 0.8); for (let i = 0; i < 16; i++) { const q = kit[(i * 5 + 1) % kit.length], y = i % 2 ? 0 : 0; tile(q[0], i * 100, -100 + 100 * out(cl(k * 1.6 - i * 0.03)), 100, q[1], q[2], t + i); const p = kit[(i * 7 + 4) % kit.length]; tile(p[0], i * 100, H - 100 * out(cl(k * 1.6 - (15 - i) * 0.03)), 100, p[1], p[2], t + i * 2); }
}
/** Each scene covers the last one with its own shape. */
const cuts = [[0, door], [3.5, wed], [7, decor], [10.4, dinner], [13.8, stage], [17, end]];
const wipes = { 3.5: ["flower", C.pink], 10.4: ["plate", C.green], 13.8: ["bars", C.ink], 17: ["flower", C.white], 20: ["flower", C.gold] };
export function render(t) {
  t = ((t % LONG) + LONG) % LONG; g.setTransform(1, 0, 0, 1, 0, 0);
  let i = cuts.length - 1; while (cuts[i][0] > t) i--;
  g.save(); cuts[i][1](t - cuts[i][0]); g.restore();
  for (const [at, [kind, col]] of Object.entries(wipes)) { const a = +at, k = (t - (a - 0.5)) / 0.5; if (k > 0 && k < 1) { const e = inn(k); if (kind === "bars") for (let j = 0; j < 16; j++) fill(col, j * 100, H - H * io(cl(k * 1.7 - ((j * 7) % 16) * 0.045)), 101, H); else { g.fillStyle = col; scallop(g, W / 2, H / 2, e * 1080, kind === "plate" ? 40 : 12, k * 1.2, kind === "plate" ? 0.03 : 0.16); g.fill(); } } }
  // the first moment opens out of the gold of the last one
  if (t < 0.45) { g.save(); const k = out(t / 0.45, 4); g.beginPath(); g.rect(0, 0, W, H); const p = new Path2D(); p.rect(0, 0, W, H); g.fillStyle = C.gold; for (let j = 0; j < 9; j++) for (let q = 0; q < 16; q++) if (((q * 7 + j * 11) % 13) / 13 > k) g.fillRect(q * 100, j * 100, 101, 101); g.restore(); }
}
window.ready = (async () => { await Promise.all([document.fonts.load("100px LG"), document.fonts.load("30px DM")]); const ids = []; for (let i = 1; i <= 213; i += 2) ids.push(i); await Promise.all(ids.map(load)); return true; })();
window.render = render;
