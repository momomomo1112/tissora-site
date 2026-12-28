/** Small moving symbols from an Indian wedding, drawn from plain shapes. Used in the film and all over the page. */
export const C = { ink: "#15101a", white: "#ffffff", pink: "#ec1e63", gold: "#fdb022", green: "#1fae74", blue: "#3cb6f2", cream: "#fff3dc", wine: "#5b1235", blush: "#ffc2d4" };
const TAU = Math.PI * 2;
const circle = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
export function scallop(g, x, y, r, n, turn = 0, deep = 0.2) { g.beginPath(); for (let i = 0; i < n; i++) { const a = turn + (i / n) * TAU, b = a + TAU / n, m = (a + b) / 2, k = r * (1 - deep); i || g.moveTo(x + Math.cos(a) * k, y + Math.sin(a) * k); g.quadraticCurveTo(x + Math.cos(m) * r * (1 + deep * 0.9), y + Math.sin(m) * r * (1 + deep * 0.9), x + Math.cos(b) * k, y + Math.sin(b) * k); } g.closePath(); }
/** Turns in quick steps with a rest between, like a clock hand. */
export const tick = (t, every = 1, part = Math.PI / 4) => { const n = Math.floor(t / every), u = Math.min(1, (t / every - n) * 2.2); return (n + 1 - Math.pow(1 - u, 4)) * part; };
const soft = (t, s = 1) => Math.sin(t * s * TAU) * 0.5 + 0.5;
export const symbols = {
  marigold(g, t, a, b, c) { for (const [k, col, n, d] of [[1, a, 12, 1], [0.7, b, 10, -1], [0.38, c, 8, 1]]) { scallop(g, 0, 0, k * 0.86, n, t * 0.5 * d); g.fillStyle = col; g.fill(); } },
  daisy(g, t, a, b) { g.save(); g.rotate(tick(t, 1.1)); g.fillStyle = a; for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); g.beginPath(); g.ellipse(0, -0.62, 0.21, 0.37, 0, 0, TAU); g.fill(); } g.restore(); circle(g, 0, 0, 0.24, b); },
  rings(g, t, a, b) { const u = (t * 0.6) % 1; for (let i = 0; i < 4; i++) { const r = 1 - (i + u) * 0.25 + 0.25; if (r <= 1) circle(g, 0, 0, r, i % 2 ? b : a); } circle(g, 0, 0, 0.13, a); },
  leaves(g, t, a, b) { g.save(); g.rotate(tick(t, 1.3, Math.PI / 2)); g.fillStyle = a; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0.95, -0.12, 0.94, -0.94); g.quadraticCurveTo(0.12, -0.95, 0, 0); g.fill(); } g.restore(); circle(g, 0, 0, 0.2, b); },
  diya(g, t, a, b, c) { const f = 1 + Math.sin(t * 9) * 0.08; g.fillStyle = b; g.beginPath(); g.moveTo(0, -0.95 * f); g.quadraticCurveTo(0.46, -0.3, 0, 0.05); g.quadraticCurveTo(-0.46, -0.3, 0, -0.95 * f); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(0, -0.2, 0.11, 0.22 * f, 0, 0, TAU); g.fill(); g.fillStyle = a; g.beginPath(); g.moveTo(-0.95, 0.12); g.lineTo(0.95, 0.12); g.quadraticCurveTo(0.7, 0.9, 0, 0.9); g.quadraticCurveTo(-0.7, 0.9, -0.95, 0.12); g.fill(); },
  sun(g, t, a, b) { g.save(); g.rotate(t * 0.4); g.fillStyle = a; g.beginPath(); for (let i = 0; i < 32; i++) { const r = i % 2 ? 0.62 : 0.97, q = (i / 32) * TAU; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.fill(); g.restore(); circle(g, 0, 0, 0.4 + soft(t, 0.5) * 0.08, b); },
  eye(g, t, a, b, c) { const open = (t % 3.2) > 3 ? 0.08 : 1; g.fillStyle = a; g.beginPath(); g.moveTo(-0.95, 0); g.quadraticCurveTo(0, -1.1 * open, 0.95, 0); g.quadraticCurveTo(0, 1.1 * open, -0.95, 0); g.fill(); g.save(); g.scale(1, open); const x = Math.sin(t * 1.4) * 0.24; circle(g, x, 0, 0.36, b); circle(g, x, 0, 0.15, c); g.restore(); },
  fan(g, t, a, b) { const k = Math.floor(t / 0.9) % 4; for (let i = 0; i < 4; i++) { g.save(); g.rotate((i * Math.PI) / 2); g.fillStyle = (i + k) % 2 ? a : b; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.96, 0, Math.PI / 2); g.fill(); g.restore(); } },
  knot(g, t, a, b) { const o = 0.46 + Math.sin(t * 2.2) * 0.07; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) circle(g, x * o, y * o, 0.45, a); g.save(); g.rotate(t * 0.8); g.fillStyle = b; g.fillRect(-0.24, -0.24, 0.48, 0.48); g.restore(); },
  hourglass(g, t, a, b) { g.save(); g.rotate(tick(t, 1.6, Math.PI / 2)); g.fillStyle = a; scallop(g, 0, -0.5, 0.48, 7); g.fill(); scallop(g, 0, 0.5, 0.48, 7); g.fill(); g.fillStyle = b; g.fillRect(-0.5, -0.1, 1, 0.2); g.restore(); },
  bars(g, t, a, b) { for (let i = 0; i < 5; i++) { const h = 0.35 + 0.6 * Math.abs(Math.sin(t * 3 + i * 1.3)); g.fillStyle = i % 2 ? b : a; g.fillRect(-0.92 + i * 0.38, 0.92 - h * 1.84, 0.3, h * 1.84); } },
  heart(g, t, a) { const k = 0.9 + 0.1 * Math.pow(soft(t, 0.8), 3); g.save(); g.scale(k, k); g.fillStyle = a; g.beginPath(); g.moveTo(0, 0.9); g.bezierCurveTo(-1.5, -0.15, -0.75, -1.15, 0, -0.42); g.bezierCurveTo(0.75, -1.15, 1.5, -0.15, 0, 0.9); g.fill(); g.restore(); },
};
export function draw(g, name, x, y, r, t, cols, turn = 0) { g.save(); g.translate(x, y); g.rotate(turn); g.scale(r, r); symbols[name](g, t, ...cols); g.restore(); }

/* ---- The name, in soft pixels: outer corners are round, inner corners are filled ---- */
const letters = { T: ["11111", "00100", "00100", "00100", "00100", "00100"], I: ["1", "1", "1", "1", "1", "1"], S: ["01111", "10000", "01110", "00001", "00001", "11110"], O: ["01110", "10001", "10001", "10001", "10001", "01110"], R: ["11110", "10001", "10001", "11110", "10010", "10001"], A: ["01110", "10001", "10001", "11111", "10001", "10001"] };
export function name(w = 20, h = 21, gap = 9, word = "TISSORA") {
  let x0 = 0; const out = [], r = w * 0.42;
  for (const L of word) {
    const m = letters[L], cols = m[0].length, on = (i, j) => m[j]?.[i] === "1"; let d = "";
    for (let j = 0; j < 6; j++) for (let i = 0; i < cols; i++) {
      const x = i * w, y = j * h;
      if (on(i, j)) {
        const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => (on(i + a, j) || on(i, j + b) || on(i + a, j + b) ? 0 : r)), W = w + (on(i + 1, j) ? 0.6 : 0), H = h + (on(i, j + 1) ? 0.6 : 0);
        d += `M${x + c[0]} ${y}H${x + W - c[1]}${c[1] ? `q${c[1]} 0 ${c[1]} ${c[1]}` : ""}V${y + H - c[2]}${c[2] ? `q0 ${c[2]} ${-c[2]} ${c[2]}` : ""}H${x + c[3]}${c[3] ? `q${-c[3]} 0 ${-c[3]} ${-c[3]}` : ""}V${y + c[0]}${c[0] ? `q0 ${-c[0]} ${c[0]} ${-c[0]}` : ""}z`;
      }
      // where two pixels only touch at a corner, or meet round an empty one, the ink runs together
      for (const [a, b, X, Y] of [[-1, -1, x, y], [1, -1, x + w, y], [1, 1, x + w, y + h], [-1, 1, x, y + h]]) if (!on(i, j) && on(i + a, j) && on(i, j + b)) d += a * b > 0 ? `M${X + a} ${Y + b}H${X - a * r}V${Y}q${a * r} 0 ${a * r} ${-b * r}H${X + a}z` : `M${X + a} ${Y + b}V${Y - b * r}H${X}q0 ${b * r} ${-a * r} ${b * r}V${Y + b}z`;
    }
    out.push({ d, x: x0, w: cols * w }); x0 += cols * w + gap;
  }
  return { letters: out, width: x0 - gap, height: 6 * h };
}
