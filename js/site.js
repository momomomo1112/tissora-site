/** Everything that moves on the page, on one clock. */
import Lenis from "/js/lenis.js";
import { C, draw, name, scallop } from "/js/symbols.js";
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (s, dt) => 1 - Math.exp(-s * dt);
const io = (x) => { x = cl(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; }, out = (x) => 1 - (1 - cl(x)) ** 4;
C.orange = "#ff7a1a";

/* ---- One clock, and a glide for wheel mice ---- */
const glide = still ? null : new Lenis({ lerp: 0.1, autoRaf: false, anchors: { offset: 0 } });
const jobs = []; let last = 0, raf = 0, y = 0, vh = innerHeight, vw = innerWidth, speed = 0;
function frame(t) { raf = requestAnimationFrame(frame); const dt = cl((t - last) / 1000, 0.001, 0.05); last = t; glide?.raf(t); const now = Math.max(0, glide ? glide.scroll : scrollY); speed += ((now - y) / dt - speed) * ease(10, dt); y = now; for (const j of jobs) j(dt, t / 1000); }
const wake = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
document.addEventListener("visibilitychange", wake);
/** Places on the page are measured on resize, never while scrolling. */
const measured = []; const place = (el) => { const o = { el, top: 0, h: 0 }; measured.push(o); return o; };
function measure() { vh = innerHeight; vw = innerWidth; for (const o of measured) { const keep = o.el.style.transform; o.el.style.transform = "none"; let e = o.el, top = 0; while (e) { top += e.offsetTop; e = e.offsetParent; } o.top = top; o.h = o.el.offsetHeight; o.el.style.transform = keep; } }

/* ---- Symbols ---- */
const icons = $$(".s").map((el) => ({ el, g: el.getContext("2d"), kind: el.dataset.s, cols: el.dataset.c, seen: false, at: Math.random() * 9, size: 0 }));
const eyes = new IntersectionObserver((list) => { for (const e of list) { const i = icons.find((k) => k.el === e.target); i.seen = e.isIntersecting; } }, { rootMargin: "80px" });
function dress() { const d = Math.min(devicePixelRatio || 1, 2); for (const i of icons) { const s = Math.round((i.el.clientWidth || 18) * d); i.size = i.el.width = i.el.height = s; const cur = getComputedStyle(i.el).color; i.list = i.cols.split(",").map((c) => (c === "cur" ? cur : C[c] || c)); i.old = false; } }
icons.forEach((i) => eyes.observe(i.el));
let beat = 0;
jobs.push((dt, t) => { if ((beat = !beat)) return; for (const i of icons) { if (!i.seen || !i.size || (still && i.old)) continue; i.old = true; i.g.clearRect(0, 0, i.size, i.size); draw(i.g, i.kind, i.size / 2, i.size / 2, i.size * (i.el.classList.contains("tile") ? 0.38 : 0.49), t + i.at, i.list); } });
for (const a of $$(".cta")) for (const e of ["pointerenter", "pointerleave"]) a.addEventListener(e, () => setTimeout(dress, 30));

/* ---- The name ---- */
const N = name(), NS = "http://www.w3.org/2000/svg";
for (const svg of $$(".word svg, .foot-name")) { svg.setAttribute("viewBox", `0 0 ${N.width} ${N.height}`); N.letters.forEach((l) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", l.d); p.setAttribute("transform", `translate(${l.x} 0)`); const g = document.createElementNS(NS, "g"); g.append(p); svg.append(g); }); }
const big = $$(".word g").map((el, i) => ({ el, y: 170, v: 0, i }));
big.forEach((l) => l.el.addEventListener("pointerenter", () => { l.v -= 420; }));
let shown = 0;
jobs.push((dt) => { if (!shown) return; const age = (performance.now() - shown) / 1000; for (const l of big) { if (age < 0.15 + l.i * 0.06) { l.el.style.transform = "translateY(190px)"; l.el.style.opacity = 0; continue; } l.el.style.opacity = 1; const f = -l.y * 190 - l.v * 17; l.v += f * dt; l.y += l.v * dt; l.el.style.transform = `translateY(${l.y.toFixed(2)}px)`; } });

/* ---- Ruler, clock, open or shut ---- */
const ruler = $(".ruler");
function rule() { const d = Math.min(devicePixelRatio || 1, 2), w = vw, g = ruler.getContext("2d"); ruler.width = w * d; ruler.height = 39 * d; g.scale(d, d); g.strokeStyle = "#9b94a1"; g.fillStyle = "#8d8694"; g.font = "11px Inter"; g.textAlign = "center"; for (let x = 0; x < w; x += 50) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, 10); g.stroke(); if (x % 100 === 0) g.fillText(x, x || 6, 27); } }
const clock = $(".clock time"), open = $(".open-now");
function tell() { const now = new Date(); clock.textContent = now.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata" }); const h = +now.toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false }) % 24, on = h >= 9 && h < 20; open.classList.toggle("is-shut", !on); $("span", open).textContent = on ? "Open now, until 8 PM" : "Opens at 9 AM"; }
tell(); setInterval(tell, 1000);

/* ---- Videos play only while they are on screen ---- */
const film = $("#film"), link = navigator.connection || {};
// The sharpest file this browser can play. The small one only on 2G or 3G, with data saver, or after a real freeze
const slow = link.saveData || /(^|-)[23]g$/.test(link.effectiveType || "");
film.addEventListener("error", () => { if (!film.src.endsWith("/video/reel.mp4")) film.src = "/video/reel.mp4"; }, { once: true });
film.src = slow ? "/video/reel-720.mp4" : film.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') === "probably" ? "/video/reel-hevc.mp4" : "/video/reel.mp4";
let stuck = 0;
film.addEventListener("waiting", () => { if (film.seeking) return; clearTimeout(stuck); stuck = setTimeout(() => { if (film.src.endsWith("/video/reel-720.mp4")) return; const at = film.currentTime; film.src = "/video/reel-720.mp4"; film.currentTime = at; film.play().catch(() => {}); }, 4000); });
film.addEventListener("playing", () => clearTimeout(stuck));
const plays = new IntersectionObserver((list) => { for (const { target: v, isIntersecting } of list) { if (isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play?.().catch(() => {}); } else v.pause?.(); } }, { rootMargin: "240px" });
$$("video").forEach((v) => { v.muted = true; if (v !== film) plays.observe(v); });
const run = (on) => { if (on === film.paused) { if (on) film.play().catch(() => {}); else film.pause(); } };
const sound = $(".sound");
sound.addEventListener("click", () => { film.muted = !film.muted; sound.setAttribute("aria-pressed", !film.muted); sound.textContent = film.muted ? "Sound on" : "Sound off"; });

/* ---- The sides tell what the film is showing: from second, word, colours, symbols ---- */
const acts = [
  [0, "plan", C.pink, "#fff", ["eye", "heart", "sun", "fan", "rings", "leaves"]],
  [5, "build", C.gold, C.ink, ["marigold", "hourglass", "fan", "knot", "daisy", "sun"]],
  [11, "welcome", C.green, C.ink, ["diya", "marigold", "heart", "leaves", "eye", "daisy"]],
  [22, "decorate", C.blush, C.ink, ["daisy", "marigold", "leaves", "knot", "diya", "rings"]],
  [30, "perform", C.blue, C.ink, ["bars", "rings", "sun", "hourglass", "bars", "fan"]],
  [36, "celebrate", C.pink, "#fff", ["marigold", "sun", "heart", "daisy", "diya", "knot"]],
];
const coats = [[C.gold, [C.pink, C.ink, C.gold]], [C.ink, [C.gold, C.pink, C.white]], [C.pink, [C.cream, C.gold, C.wine]], [C.green, [C.cream, C.gold, C.pink]], [C.blue, [C.ink, C.cream, C.pink]], [C.cream, [C.pink, C.gold, C.ink]], [C.blush, [C.ink, C.pink, C.gold]]];
const left = $(".words"), wall = $(".wall"), wc = $("canvas", wall), wg = wc.getContext("2d"), wordEl = $(".act"), weEl = $(".words i");
let act = -1, since = 0, rw = 0, sw = 0;
function fitWord() {
  if (!sw) return left.style.removeProperty("--fit");
  left.style.setProperty("--fit", "100px");
  const text = document.createRange(); text.selectNodeContents(wordEl);
  left.style.setProperty("--fit", `${Math.min(((sw - 48) / (text.getBoundingClientRect().width || 200)) * 100, (vh - 49) * 0.44).toFixed(1)}px`);
}
function fitReel() {
  rw = vw < 760 || vw / vh < 0.95 ? 0 : Math.round((vh * 9) / 16);
  root.style.setProperty("--rw", rw ? `${rw}px` : "100vw");
  sw = rw ? (vw - rw) / 2 + 2 : 0;
  if (rw) { const d = Math.min(devicePixelRatio || 1, 2); wc.width = Math.round(sw * d); wc.height = Math.round((vh - 49) * d); }
  fitWord();
}
function turnTo(n, t) {
  act = n; since = t;
  wordEl.textContent = acts[n][1]; left.style.backgroundColor = acts[n][2]; left.style.setProperty("--on", acts[n][3]); fitWord();
  if (!still) [weEl, wordEl].forEach((e, i) => e.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { duration: 750, delay: i * 70, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
}
/** Tiles turn over one by one when the film moves on. */
function paintWall(t) {
  const w = wc.width, h = wc.height, s = w / 2, rows = Math.ceil(h / s), off = (h - rows * s) / 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) {
    const n = r * 2 + c, k = cl((t - since - n * 0.05) / 0.5), old = k < 0.5, show = old ? (act + acts.length - 1) % acts.length : act;
    const [bg, ink] = coats[(show * 3 + n * 2 + r) % 7];
    wg.fillStyle = C.ink; wg.fillRect(c * s, off + r * s, s + 1, s + 1);
    wg.save(); wg.translate((c + 0.5) * s, off + (r + 0.5) * s); wg.scale(Math.max(Math.abs(Math.cos(k * Math.PI)), 0.002), 1);
    wg.fillStyle = bg; wg.fillRect(-s / 2 - 0.5, -s / 2 - 0.5, s + 1, s + 1);
    draw(wg, acts[show][4][n % 6], 0, 0, s * 0.37, t + n, ink); wg.restore();
  }
}

/* ---- The opening ---- */
const hold = place($(".open")), reel = $(".reel"), bar = $(".reel-bar"), desk = $$(".desk > *").map((el) => { const [a, b] = el.dataset.m.split(",").map(Number); return { el, a, b, x: 0, y: 0 }; });
const wave = $(".wave"), work = place($(".work"));
let came = 0, mx = 0, my = 0;
const mouse = { x: -99, y: -99, on: false };
jobs.push((dt, t) => {
  came += ((shown ? 1 : 0) - came) * ease(3.2, dt);
  if (y < hold.top + hold.h + 50) {
    const p = cl((y - hold.top) / (vh * 3.2)), small = vw < 760, go = io(p / 0.42);
    mx += ((mouse.on ? mouse.x / vw - 0.5 : 0) - mx) * ease(4, dt); my += ((mouse.on ? mouse.y / vh - 0.5 : 0) - my) * ease(4, dt);
    // things on the desk leave at their own speeds, and lean a little to the mouse
    const away = cl(p / 0.4) ** 1.25;
    for (const d of desk) { const pop = still ? 0 : (1 - came) * 60; d.el.style.transform = `translate3d(${(d.a * away * vw * 0.5 + mx * d.a * -46 + (d.held?.x || 0)).toFixed(1)}px, ${(d.b * away * vh * 0.98 + my * d.b * 16 + pop + Math.sin(t * 0.9 + d.a * 9 + d.b * 5) * (still || !d.a ? 0 : 5) + (d.held?.y || 0)).toFixed(1)}px, 0)`; if (came < 0.995) d.el.style.opacity = cl(came * 1.4); }
    // the film: a small window that grows until it is the whole screen
    const s0 = small ? 0.72 : rw ? 0.76 : 0.5, s = mix(s0, 1, go), peek = small ? 0.2 : 0.19;
    const top = mix(1 - peek * came, 0, go) * vh; // where its top edge is
    reel.style.transform = `translate3d(0, ${(top - vh * (1 - s)).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
    reel.style.borderRadius = `${mix(26, 0, go).toFixed(1)}px`; reel.style.setProperty("--rim", (1 - go).toFixed(2));
    bar.style.transform = `translateY(${(-105 * io((p - 0.26) / 0.14)).toFixed(1)}%)`; bar.style.fontSize = `${(small ? 17 : 13) / s0}px`;
    // the sides close in as it reaches full height, and change with the film
    const shut = 1 - io((p - 0.24) / 0.18), seen = shut < 1 && p < 1;
    left.style.visibility = wall.style.visibility = seen ? "visible" : "hidden";
    left.style.transform = `translate3d(${(-shut * 101).toFixed(2)}%,0,0)`; wall.style.transform = `translate3d(${(shut * 101).toFixed(2)}%,0,0)`;
    sound.classList.toggle("is-in", p > 0.38 && p < 0.7);
    let n = acts.length - 1; while (n && acts[n][0] > film.currentTime) n--;
    if (n !== act) turnTo(n, t);
    if (seen && rw && beat) paintWall(t);
    run(!!shown && p < 1);
  } else run(false);
  // the edge of the next part swells with the speed of the scroll
  if (Math.abs(work.top - y) < vh * 1.6) wave.style.transform = `scaleY(${(1 + cl(speed / 5200, -0.35, 0.7) + (still ? 0 : Math.sin(t * 1.8) * 0.04)).toFixed(3)})`;
});

/* ---- Service cards tip in, then lean back when the next one lands ---- */
const slots = $$(".slot").map((el, i) => ({ el, card: $(".svc", el), i, p: place(el) }));
function sticky() { const list = $(".stack"), first = place(list); measure(); let top = first.top; for (const s of slots) { s.start = top; top += s.el.offsetHeight + 26; } const f = $(".folders"); const ft = place(f); measure(); top = ft.top; for (const s of folders) { s.start = top; top += s.el.offsetHeight + 34; } measured.splice(measured.indexOf(first), 1); measured.splice(measured.indexOf(ft), 1); }
const folders = $$(".folder").map((el, i) => ({ el, i, words: $(".words", el), fig: $("figure", el) }));
jobs.push(() => {
  const line = 49 + (vw < 760 ? 12 : 26);
  for (const s of slots) { const next = slots[s.i + 1]; if (s.start === undefined || y + vh * 1.2 < s.start || (next && y > next.start + vh * 0.4)) continue; const inn = cl((s.start - y - line) / (vh * 0.95)), gone = next ? cl(1 - (next.start - y - line) / (vh * 0.95)) : 0, side = s.i % 2 ? -1 : 1, e = inn ** 1.2, b = gone ** 1.4; s.card.style.transform = still ? "none" : `translate3d(0, ${(-b * 26).toFixed(1)}px, 0) rotate(${((e * 9 * side + b * 5.5 * -side) * (vw < 760 ? 0.55 : 1)).toFixed(2)}deg) scale(${(1 - e * 0.1 - b * 0.1).toFixed(3)})`; s.card.style.visibility = gone >= 1 ? "hidden" : ""; }
  for (const f of folders) { const next = folders[f.i + 1]; if (!next || f.start === undefined || y + vh < f.start) continue; const g = cl(1 - (next.start - y - 67) / (vh * 0.9)); f.words.style.opacity = (1 - cl(g * 1.7)).toFixed(2); }
});

/* ---- Tall headlines rise letter by letter ---- */
for (const h of $$(".events > .tall, .contact .top .tall")) { const words = h.textContent.split(" "); h.setAttribute("aria-label", h.textContent); h.textContent = ""; words.forEach((w, k) => { const line = document.createElement("span"); line.className = "cut"; line.setAttribute("aria-hidden", "true"); for (const c of w) { const i = document.createElement("i"); i.textContent = c; line.append(i); } h.append(line, k < words.length - 1 ? " " : ""); }); }
const lines = $$(".cut").map((el) => ({ el, p: null, i: [...el.children] })); 
const sheetCSS = new CSSStyleSheet(); sheetCSS.replaceSync(".cut{display:inline-block;overflow:hidden;padding:.06em .02em 0;margin:-.06em -.02em 0}.cut i{display:inline-block;font-style:normal;transform:translateY(108%);transition:transform 900ms cubic-bezier(.16,1,.3,1)}.cut.is-in i{transform:none}"); document.adoptedStyleSheets = [sheetCSS];
lines.forEach((l) => l.i.forEach((c, i) => (c.style.transitionDelay = `${i * 32}ms`)));
const rises = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) e.target.classList.add("is-in"); }, { threshold: 0.3 }); lines.forEach((l) => rises.observe(l.el));
const says = $$(".big > span");
jobs.push(() => { if (Math.abs(y - work.top) > vh * 1.5) return; const p = (y + vh - work.top) / vh; says.forEach((s, i) => { const k = still ? 1 : out((p - 0.2 - i * 0.16) / 0.75); s.style.transform = `translate3d(${((1 - k) * (i % 2 ? 1 : -1) * vw * 0.42).toFixed(1)}px,0,0)`; }); });

/* ---- Things you can pick up ---- */
for (const el of $$("[data-drag]")) { const d = desk.find((k) => k.el === el), h = { x: 0, y: 0 }; if (d) d.held = h; let at = null; el.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") return; at = [e.clientX - h.x, e.clientY - h.y]; el.setPointerCapture(e.pointerId); el.style.zIndex = 9; e.preventDefault(); }); el.addEventListener("pointermove", (e) => { if (!at) return; h.x = e.clientX - at[0]; h.y = e.clientY - at[1]; if (!d) el.style.transform = `translate(${h.x}px,${h.y}px) scale(1.03)`; }); for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, () => { if (!at) return; at = null; if (!d) el.style.transform = `translate(${h.x}px,${h.y}px)`; }); }

/* ---- The marigold with eyes ---- */
const pal = $(".mascot canvas"), pg = pal.getContext("2d"), palAt = place($(".mascot")); let poke = 0, lx = 0, ly = 0; $(".mascot").addEventListener("click", () => { poke = 1; });
jobs.push((dt, t) => { if (y + vh < palAt.top || y > palAt.top + palAt.h) return; const r = pal.getBoundingClientRect(), dx = mouse.on ? cl((mouse.x - r.left - r.width / 2) / 500, -1, 1) : Math.sin(t * 0.8) * 0.5, dy = mouse.on ? cl((mouse.y - r.top - r.height / 2) / 400, -1, 1) : 0; lx += (dx - lx) * ease(7, dt); ly += (dy - ly) * ease(7, dt); poke = Math.max(0, poke - dt * 1.3); const q = Math.sin(poke * Math.PI * 4) * poke * 0.14; pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, 560, 560); pg.translate(280 + lx * 12, 290 + ly * 8 - Math.abs(Math.sin(t * 1.6)) * (still ? 0 : 10)); pg.rotate(lx * 0.09 + poke * 1.2); pg.scale(1 + q, 1 - q); pg.lineWidth = 4; pg.strokeStyle = C.ink; pg.lineJoin = "round"; scallop(pg, 0, 0, 224, 9, t * 0.12, 0.17); pg.fillStyle = C.gold; pg.fill(); pg.stroke(); scallop(pg, 0, 0, 148, 9, -t * 0.16, 0.15); pg.fillStyle = C.orange; pg.fill(); pg.rotate(-poke * 1.2); const blink = t % 3.4 > 3.25 ? 0.1 : 1; pg.fillStyle = C.ink; for (const s of [-1, 1]) { pg.beginPath(); pg.ellipse(s * 32 + lx * 44, -6 + ly * 34, 17, 42 * blink, 0.06, 0, 7); pg.fill(); } });

/* ---- The two-colour swirl behind the last button ---- */
const swirl = $(".panel canvas"), sg = swirl.getContext("2d"), swAt = place($(".panel")); let turn = 0;
jobs.push((dt, t) => { if (y + vh < swAt.top || y > swAt.top + swAt.h || beat) return; const w = swirl.clientWidth, h = swirl.clientHeight; if (swirl.width !== w || swirl.height !== h) { swirl.width = w; swirl.height = h; } turn += dt * (0.16 + cl(Math.abs(speed) / 6000, 0, 0.8)) * (still ? 0 : 2); sg.fillStyle = C.gold; sg.fillRect(0, 0, w, h); sg.fillStyle = C.pink; const R = Math.hypot(w, h) * 0.6, n = 7; sg.save(); sg.translate(w / 2, h / 2); for (let i = 0; i < n; i++) { sg.beginPath(); const a = (i / n) * 6.2832 + turn; for (let k = 0; k <= 24; k++) { const r = (k / 24) * R, b = a + (k / 24) ** 0.8 * 1.5; sg.lineTo(Math.cos(b) * r, Math.sin(b) * r); } for (let k = 24; k >= 0; k--) { const r = (k / 24) * R, b = a + 3.1416 / n + (k / 24) ** 0.8 * 1.5; sg.lineTo(Math.cos(b) * r, Math.sin(b) * r); } sg.fill(); } sg.restore(); });

/* ---- Writing the message ---- */
const form = $(".ask"), msg = $(".msg"), shout = $(".shout");
function write() { const need = $$("input:checked", form).map((i) => i.value), low = need.map((n, i) => (i ? n.toLowerCase() : n.toLowerCase())), when = form.when.value.trim(), where = form.where.value.trim(); let m = "Hello Tissora, I’d like to plan an event"; if (low.length) m = `Hello Tissora, I’m looking for ${low.length > 1 ? low.slice(0, -1).join(", ") + " and " + low.at(-1) : low[0]}`; if (where) m += ` in ${where}`; if (when) m += `, ${when}`; m += "."; msg.textContent = m; shout.href = `https://wa.me/917096092374?text=${encodeURIComponent(m)}`; }
form.addEventListener("input", write); form.addEventListener("submit", (e) => e.preventDefault()); write();

/* ---- Menu ---- */
const menu = $(".menu"), sheet = $(".sheet"); const flip = (on) => { sheet.hidden = !on; menu.setAttribute("aria-expanded", on); on ? glide?.stop() : glide?.start(); }; menu.addEventListener("click", () => flip(sheet.hidden)); sheet.addEventListener("click", (e) => { if (e.target.closest("a")) flip(false); }); addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { flip(false); menu.focus(); } });
const tabs = $$(".bar nav a").map((a) => ({ a, p: place($(a.getAttribute("href"))) }));
jobs.push(() => { let on = tabs[0]; for (const t of tabs) if (y + vh * 0.4 >= t.p.top) on = t; for (const t of tabs) if ((t === on) !== t.was) { t.was = t === on; t.a.classList.toggle("is-on", t.was); } });

/* ---- Pointer ---- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const dot = document.createElement("div"), tag = document.createElement("div"); dot.className = tag.className = "hand"; dot.innerHTML = "<i></i>"; const word = document.createElement("span"); word.textContent = "You"; tag.append(word); dot.setAttribute("aria-hidden", "true"); tag.setAttribute("aria-hidden", "true"); document.body.append(dot, tag); let tx = 0, ty = 0;
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; if (!mouse.on) { tx = e.clientX; ty = e.clientY; mouse.on = true; root.classList.add("has-hand"); } mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  addEventListener("pointerover", (e) => { const hit = e.target.closest?.("[data-say], a, button, label"); word.textContent = hit ? hit.dataset.say || (hit.matches("label") ? "Pick" : "Open") : "You"; dot.classList.toggle("is-link", !!hit?.matches("a, button, label")); }, { passive: true });
  root.addEventListener("pointerleave", () => { mouse.on = false; root.classList.remove("has-hand"); });
  jobs.push((dt) => { if (!mouse.on) return; const k = still ? 1 : ease(16, dt); tx += (mouse.x - tx) * k; ty += (mouse.y - ty) * k; dot.style.transform = `translate3d(${mouse.x}px,${mouse.y}px,0)`; tag.style.transform = `translate3d(${(mouse.x > vw - 130 ? tx - 90 : tx).toFixed(1)}px,${(ty + 10).toFixed(1)}px,0)`; });
}

/* ---- Loading: counts real work, then the sheet lifts ---- */
const load = $(".load"), num = $("b", load), under = $("i", load); let goal = 0.15, now = 0; const began = performance.now(); glide?.stop();
const settle = () => { measure(); fitReel(); sticky(); dress(); rule(); };
Promise.all([document.fonts.load("40px League"), document.fonts.load("500 20px Inter"), document.fonts.load("20px Mono"), document.fonts.load("20px Pen")]).then(() => { goal = Math.max(goal, 0.6); settle(); });
const ready = () => { goal = 1; }; if (film.readyState > 3) ready(); else film.addEventListener("canplaythrough", ready, { once: true }); setTimeout(ready, 5000);
const count = (dt) => { if (shown) return; now = Math.min(goal, now + dt * (still ? 9 : 0.85)); num.textContent = Math.round(now * 100); under.style.transform = `scaleX(${now})`; if (now >= 1) { settle(); load.classList.add("is-done"); shown = performance.now() + 250; setTimeout(() => load.remove(), 1200); glide?.start(); if (location.hash) glide?.scrollTo(location.hash, { immediate: true }); } };
jobs.push(count);
let wide = vw, high = vh; addEventListener("resize", () => { if (innerWidth === wide && Math.abs(innerHeight - high) < 130) return; wide = innerWidth; high = innerHeight; settle(); }); addEventListener("load", settle);
wake();
