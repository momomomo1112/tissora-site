/** Everything that moves, on one clock: the walk from room to room, the pictures, the film, the message. */
import Lenis from "/js/lenis.js";

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const io = (x) => { x = cl(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; }, soft = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const glide = still ? null : new Lenis({ lerp: 0.085, autoRaf: false, anchors: true });
const jobs = [];
let last = 0, raf = 0, y = scrollY, vh = innerHeight, vw = innerWidth;
function frame(t) { raf = requestAnimationFrame(frame); const dt = cl((t - last) / 1000, 0.001, 0.05); last = t; glide?.raf(t); y = Math.max(0, glide ? glide.scroll : scrollY); for (const job of jobs) job(dt, t / 1000); }
const wake = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
document.addEventListener("visibilitychange", wake);
const travel = (to, seconds) => (glide ? glide.scrollTo(to, { duration: seconds, easing: io, force: true }) : scrollTo(0, to));
const spots = [], spot = (el) => { const o = { el, top: 0, h: 1 }; spots.push(o); return o; };
const narrow = () => matchMedia("(max-width: 820px), (max-aspect-ratio: 1/1)").matches;

/* ---- The film: the sharpest file this browser plays; the small one on 2G or 3G, with data saver, or after a real freeze ---- */
const film = $("#film-v"), link = navigator.connection || {};
const slow = link.saveData || /(^|-)[23]g$/.test(link.effectiveType || "");
const best = slow ? "/video/film-720.mp4" : film.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') === "probably" ? "/video/film-hevc.mp4" : "/video/film.mp4";
function mind(v) {
  let stuck = 0; v.muted = true;
  v.addEventListener("error", () => { if (v.src && !v.src.endsWith("/video/film.mp4")) v.src = "/video/film.mp4"; }, { once: true });
  v.addEventListener("waiting", () => { if (v.seeking) return; clearTimeout(stuck); stuck = setTimeout(() => { if (v.src.endsWith("-720.mp4")) return; const at = v.currentTime; v.src = "/video/film-720.mp4"; v.currentTime = at; v.play().catch(() => {}); }, 4000); });
  v.addEventListener("playing", () => clearTimeout(stuck));
}

/* ---- The landing film, upright for phones and wide for laptops. On the welcome it plays; from there the scroll moves it, forward and back.
   A short clip starts at once, the whole film is fetched behind it and takes over without a jump. ---- */
const live = $("#live"), scrub = $("#scrub");
const cutOf = narrow() ? "scroll" : "wide";
const whole = `/video/${cutOf}${slow ? "-720" : scrub.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') === "probably" ? "-hevc" : ""}.mp4`;
const START = 1, END = 39.6; // the clip begins one second into the film
let ready = false, on = false, arming = false, t0 = START, cur = START, asked = -1;
live.muted = scrub.muted = true;
const run = () => { if (live.paused) live.play().catch(() => {}); };
async function fetchFilm(url) {
  const blob = await (await fetch(url)).blob();
  scrub.src = URL.createObjectURL(new Blob([blob], { type: "video/mp4" }));
  await new Promise((ok, no) => { scrub.addEventListener("loadeddata", ok, { once: true }); scrub.addEventListener("error", no, { once: true }); scrub.load(); });
  await scrub.play().then(() => scrub.pause()).catch(() => {}); // phones only show new pictures once a video has played
  ready = true; scrub.dataset.ready = "1";
}
fetchFilm(whole).catch(() => fetchFilm(`/video/${cutOf}.mp4`).catch(() => {}));
addEventListener("touchstart", run, { once: true, passive: true });
// p: how far the scroll is through the film, 0 to 1. Chrome falls to 30 frames a second if the film itself is left playing, so only the clip plays.
function reel(p, dt, seen) {
  if (!seen) { if (!live.paused) live.pause(); return; }
  if (!ready) return run();
  if (!on && !arming) {
    if (p <= 0) return run();
    arming = true; live.pause(); t0 = cur = asked = START + live.currentTime; scrub.currentTime = cur;
    scrub.addEventListener("seeked", () => { arming = false; on = true; scrub.classList.add("is-on"); }, { once: true });
  }
  cur += (mix(t0, END, cl(p)) - cur) * (1 - Math.exp(-dt / 0.08));
  if (!on || scrub.seeking) return;
  if (p <= 0 && Math.abs(cur - t0) < 0.03) { on = false; scrub.classList.remove("is-on"); return run(); }
  if (Math.abs(cur - asked) > 1 / 50) { asked = cur; scrub.currentTime = cur; }
}

/* ---- The house: each picture has an arch, and the next event stands behind it ---- */
const names = ["hall", "corporate", "private", "live", "lake", "wedding"], small = narrow();
const W = small ? 1500 : 2560, H = small ? 1350 : 1440;
const veil = $(".veil"), house = spot($(".rooms")), canvas = $(".stage canvas"), rooms = $$(".room"), shade = $(".shade"), dots = $(".dots"), marks = $$(".dots button"), bar = $(".bar");
const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
const VERT = "#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D A, B; uniform vec2 res, pic, doorA, at; uniform float sa, sb, open, wide, line, hole; out vec4 o;
// Signed distance to a cusped palace arch. Its foot is at 0, half its width is 1.
float arch(vec2 q){
  float spring = 1.28; q.x = abs(q.x);
  if (q.y < spring) return max(q.x - 1., -q.y - .02);
  vec2 d = vec2(q.x, (q.y - spring) / 1.3); float a = atan(d.y, d.x);
  float r = .93 + .075 * abs(cos(a * 4.5 + .0)) + .13 * exp(-pow((a - 1.5708) / .1, 2.));
  return length(d) - r;
}
void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 ua = ((px - at) / sa + doorA) / pic;
  vec3 a = texture(A, clamp(ua, 0., 1.)).rgb;
  if (wide <= 0.) { o = vec4(a + (fract(sin(dot(floor(px), vec2(12.9898, 78.233))) * 43758.5453) - .5) * .045, 1.); return; }
  vec2 q = vec2(px.x - at.x, at.y - px.y) / wide;
  float d = arch(q) * wide;
  vec2 ub = ((px - res * .5) / sb + pic * .5) / pic;
  vec3 b = texture(B, clamp(ub, 0., 1.)).rgb;
  b *= 1. - .28 * smoothstep(-.34 * wide, 0., d) * line;       // the depth of the doorway
  float inside = smoothstep(.75, -.75, d) * open;
  vec3 c = mix(a, b, inside);
  float g = smoothstep(line * 2.2 + .8, line * 2.2 - .8, abs(d)) * line;
  c = mix(c, vec3(.93, .92, .89), g);
  // a little film grain, the same in every picture
  c += (fract(sin(dot(floor(px), vec2(12.9898, 78.233))) * 43758.5453) - .5) * .045;
  // On the landing only the arch itself is drawn: the film plays all around it
  float solid = mix(1., max(smoothstep(.75, -.75, d), g), hole);
  if (hole > .5) c = mix(b, vec3(.93, .92, .89), g);
  o = vec4(c * solid, solid);
}`;
const door = $(".door"), beats = $$(".beat").map((el) => ({ el, a: +el.dataset.a, b: +el.dataset.b }));
mind(film);
let U = null;
const tex = names.map(() => null);
function build() {
  const make = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const p = gl.createProgram(); gl.attachShader(p, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  U = Object.fromEntries(["A", "B", "res", "pic", "doorA", "at", "sa", "sb", "open", "wide", "line", "hole"].map((n) => [n, gl.getUniformLocation(p, n)]));
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform2f(U.pic, W, H);
}
async function load(i) {
  const r = await fetch(`/img/rooms/${names[i]}${small ? "-s" : ""}.webp?v=9`), bmp = await createImageBitmap(await r.blob());
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  tex[i] = t; drawn = ""; bmp.close();
}
let drawn = "", cw = 0, ch = 0;
function sizeCanvas() { const d = Math.min(devicePixelRatio || 1, small ? 2 : 1.75); cw = canvas.width = Math.round(vw * d); ch = canvas.height = Math.round(canvas.clientHeight * d); gl?.viewport(0, 0, cw, ch); drawn = ""; }
const FILM = 4.5, UNIT = 0.95, REST = 0.4;
const place = () => cl((y - house.top - FILM * vh) / (vh * UNIT), 0, 5.8);
const goRoom = (i) => travel(i ? house.top + FILM * vh + (i + 0.12) * UNIT * vh : house.top, 1.6 + Math.abs(i - place()) * 0.35);
marks.forEach((b) => b.addEventListener("click", () => goRoom(+b.dataset.go)));
jobs.push((dt) => {
  const here = y < house.top + house.h;
  if (!here) { bar.classList.add("is-solid"); reel(1, dt, false); return; }
  const p = cl((y - house.top) / vh, 0, FILM), q = place(), i = Math.min(5, Math.floor(q)), f = q - i, k = i < 5 ? cl((f - REST) / (1 - REST)) : 0, e = k * k * (3 - 2 * k);
  if (gl && U && (i === 0 || tex[i])) {
    const base = Math.max(cw / W, ch / H), next = tex[i + 1] && k > 0;
    const stay = 1 + 0.035 * cl(i < 5 ? f + REST : f); // the picture never stands quite still
    const sa = base * stay * (1 + 0.22 * e), line = 1, open = 1, foot = [W / 2, H * 0.72];
    const at = [cw / 2, mix(ch / 2 + (foot[1] - H / 2) * base, ch * 1.3, e ** 1.3)], wide = Math.max(cw, ch * 0.72) * 1.02 * e ** 1.6;
    const sb = base * mix(1.2, 1, e), key = [i, sa, wide, open, cw, ch, next].join();
    if (key !== drawn) {
      drawn = key;
      if (i === 0) { door.style.transform = `scale(${(1 + 0.14 * e).toFixed(4)})`; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      if (i || next) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i] || tex[i + 1]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, next ? tex[i + 1] : tex[i]);
      gl.uniform2f(U.res, cw, ch); gl.uniform2f(U.doorA, ...foot); gl.uniform1f(U.hole, i === 0 ? 1 : 0); gl.uniform2f(U.at, ...at); gl.uniform1f(U.sa, sa); gl.uniform1f(U.sb, sb); gl.uniform1f(U.open, open); gl.uniform1f(U.wide, next ? wide : 0); gl.uniform1f(U.line, line);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    }
  }
  if (door.was !== (i === 0)) { door.was = i === 0; door.style.visibility = i ? "hidden" : "visible"; }
  reel((p - 0.06) / (FILM - 0.36), dt, i === 0 && k < 0.5);
  for (const b of beats) { const v = p > 0.45 && i === 0 ? soft(b.a, b.a + 0.5, cur) * (1 - soft(b.b - 0.5, b.b, cur)) * (1 - soft(0.02, 0.25, k)) * soft(0.45, 0.8, p) : 0; if (b.was !== v) { b.was = v; b.el.style.opacity = v; b.el.style.visibility = v ? "visible" : "hidden"; } }
  // Words leave as the door opens and the next ones come once you are inside
  rooms.forEach((r, n) => { const v = n === 0 ? (i === 0 ? 1 - soft(0.1, 0.42, p) : 0) : n === i ? 1 - soft(0.04, 0.3, k) : n === i + 1 ? soft(0.72, 1, k) : 0; if (r.was === v) return; r.was = v; r.style.opacity = v; r.style.visibility = v ? "visible" : "hidden"; r.style.transform = `translate3d(0, ${((1 - v) * (n === i ? -18 : 26)).toFixed(1)}px, 0)`; });
  if (!shade.was) { shade.was = 1; shade.style.opacity = 1; }
  const now = k > 0.6 ? i + 1 : i; if (dots.was !== now) { dots.was = now; marks.forEach((m, n) => (n === now ? m.setAttribute("aria-current", "true") : m.removeAttribute("aria-current"))); const night = now === 1 || now === 2; bar.classList.toggle("is-light", night); veil.classList.toggle("is-dark", night); }
  const late = i === 0 && cur > 36.8 && k < 0.6; if (veil.late !== late) { veil.late = late; if (dots.was === 0) { bar.classList.toggle("is-light", late); veil.classList.toggle("is-dark", late); } }
  bar.classList.toggle("is-solid", y > house.top + house.h - vh - 60);
});

/* ---- What we do: every service stops, moves, and is covered by the next. All of it follows the scroll, both ways. ---- */
const stack = spot($(".stack")), caps = $(".intro .caps"), intro = spot($(".services .intro"));
caps.setAttribute("aria-label", caps.textContent); caps.innerHTML = [...caps.textContent].map((c) => (c === " " ? " " : `<i aria-hidden="true">${c}</i>`)).join("");
const panels = $$(".panel").map((el) => ({ el, inner: $(".inner", el), photo: $(".photo", el), pic: $(".pic", el), clip: $(".clip", el), film: $("video", el), words: $$(".big", el).map((w) => $$("i", w)), lines: $$(".say p, .say li", el), pw: 1, ph: 1 }));
const ARCH = Array.from({ length: 61 }, (_, n) => { const a = (n / 60) * Math.PI, r = 0.93 + 0.075 * Math.abs(Math.cos(a * 4.5)) + 0.13 * Math.exp(-(((a - Math.PI / 2) / 0.1) ** 2)); return [Math.cos(a) * r, 1.28 + 1.3 * Math.sin(a) * r]; });
const arch = (x, foot, w) => `polygon(${[[1, 0], ...ARCH, [-1, 0]].map(([a, b]) => `${(x + a * w).toFixed(1)}px ${(foot - b * w).toFixed(1)}px`).join()})`;
const rise = (list, from, step, span, u) => list.forEach((l, n) => { const v = soft(from + n * step, from + span + n * step, u); if (l.was !== v) { l.was = v; l.style.transform = v === 1 ? "none" : `translate3d(0, ${((1 - v) * 118).toFixed(1)}%, 0)`; } });
let high = 1, step = 1;
function sizePanels() { high = panels[0].el.offsetHeight; step = high + parseFloat(getComputedStyle(panels[0].el).marginBottom); for (const p of panels) { p.pw = p.photo.clientWidth; p.ph = p.photo.clientHeight; } }
if (!still) jobs.push(() => {
  rise([...caps.children], 0.12, 0.018, 0.22, (y + vh - intro.top) / vh);
  panels.forEach((p, n) => {
    const u = (y - stack.top - n * step) / high, over = n < panels.length - 1 ? cl(u - (step / high - 1)) : 0, seen = u > -1.02 && over < 1 && u < 1.6;
    if (p.seen !== seen) { p.seen = seen; p.inner.style.visibility = seen ? "visible" : "hidden"; }
    if (u > -2.4 && u < 2 && !p.film.src) { p.film.src = p.film.dataset.src; p.film.preload = "auto"; }
    const go = seen && u > -0.75; if (go === p.film.paused && p.film.src) { if (go) p.film.play().catch(() => {}); else p.film.pause(); }
    if (!seen) return;
    p.pic.style.transform = `scale(${mix(1.24, 1.02, soft(-1, 0.3, u)).toFixed(4)})`;
    for (const w of p.words) rise(w, -0.52, 0.035, 0.42, u);
    p.lines.forEach((l, m) => { const v = soft(-0.3 + m * 0.05, 0.02 + m * 0.05, u); if (l.was !== v) { l.was = v; l.style.opacity = v; l.style.transform = v === 1 ? "none" : `translate3d(0, ${((1 - v) * 26).toFixed(1)}px, 0)`; } });
    const r = p.film.readyState > 1 ? io((u + 0.2) / 0.55) : 0; // the still picture opens into the moving one
    if (p.r !== r) { p.r = r; p.clip.style.visibility = r ? "visible" : "hidden"; p.clip.style.clipPath = r === 1 ? "none" : arch(p.pw / 2, mix(p.ph * 0.94, p.ph * 1.2, r), Math.max(p.pw * 0.66, p.ph * 0.62) * r); p.film.style.transform = `scale(${mix(1.25, 1, r).toFixed(4)})`; }
    if (p.over !== over) { p.over = over; p.inner.style.transform = over ? `translate3d(0, ${(-over * 9).toFixed(2)}%, 0) scale(${(1 - over * 0.05).toFixed(4)})` : "none"; p.inner.style.setProperty("--dim", (over * 0.5).toFixed(3)); }
  });
});

new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!film.src) { film.src = best; film.preload = "auto"; } } }, { rootMargin: "1200px" }).observe(film);
new IntersectionObserver(([e]) => { if (e.isIntersecting) film.play().catch(() => {}); else film.pause(); }, { threshold: 0.15 }).observe(film);

/* ---- The message ---- */
const form = $(".ask"), msg = $(".msg"), send = $(".send");
function write() {
  const v = (n) => form.elements[n].value.trim(), what = v("what").toLowerCase();
  let m = `Hello Tissora${v("name") ? `, this is ${v("name")}` : ""}. We would like to plan ${!what || what === "something else" ? "an event" : `${/^[aeiou]/.test(what) ? "an" : "a"} ${what}`}`;
  if (v("where")) m += ` in ${v("where")}`; if (v("when")) m += `, ${v("when")}`; m += ".";
  if (v("more")) m += ` ${v("more")}${/[.!?]$/.test(v("more")) ? "" : "."}`;
  msg.textContent = m; msg.classList.toggle("is-long", m.length > 105); send.href = `https://wa.me/917096092374?text=${encodeURIComponent(m)}`;
}
form.addEventListener("input", write); form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); }); write();

/* ---- The WhatsApp button steps aside while the form with its own button is on the screen ---- */
new IntersectionObserver(([e]) => $(".wa").classList.toggle("is-away", e.isIntersecting), { threshold: 0.2 }).observe(form);

/* ---- Menu ---- */
const menu = $(".menu"), sheet = $(".sheet");
const flip = (on) => { sheet.hidden = !on; menu.setAttribute("aria-expanded", on); $("span", menu).textContent = on ? "Close" : "Menu"; bar.classList.toggle("is-menu", on); if (on) glide?.stop(); else glide?.start(); };
menu.addEventListener("click", () => flip(sheet.hidden));
sheet.addEventListener("click", (e) => { if (e.target.closest("a")) flip(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { flip(false); menu.focus(); } });

function settle() { vh = innerHeight; vw = innerWidth; for (const o of spots) { o.top = o.el.getBoundingClientRect().top + scrollY; o.h = o.el.offsetHeight; } sizePanels(); if (gl) sizeCanvas(); }
if (gl) { build(); (async () => { for (let i = 1; i < 6; i++) await load(i).catch(() => {}); })(); } else canvas.remove();
settle(); addEventListener("load", settle); document.fonts.ready.then(settle);
let wide0 = vw, high0 = vh;
addEventListener("resize", () => { if (innerWidth === wide0 && Math.abs(innerHeight - high0) < 130) return; wide0 = innerWidth; high0 = innerHeight; settle(); });
wake();
