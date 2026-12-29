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
  if (wide <= 0.) { o = vec4(a, 1.); return; }
  vec2 q = vec2(px.x - at.x, at.y - px.y) / wide;
  float d = arch(q) * wide;
  vec2 ub = ((px - res * .5) / sb + pic * .5) / pic;
  vec3 b = texture(B, clamp(ub, 0., 1.)).rgb;
  b *= 1. - .28 * smoothstep(-.34 * wide, 0., d) * line;       // the depth of the doorway
  float inside = smoothstep(.75, -.75, d) * open;
  vec3 c = mix(a, b, inside);
  float g = smoothstep(line * 2.2 + .8, line * 2.2 - .8, abs(d)) * line;
  c = mix(c, vec3(.80, .66, .42), g);
  // In the hall the doorway is really open: the film plays behind the picture until the next room takes over
  float solid = 1. - hole * smoothstep(.75, -.75, d) * (1. - open) * (1. - g);
  o = vec4(c * solid, solid);
}`;
const door = $(".door"), live = $("#live");
mind(film); mind(live);
live.src = best; live.addEventListener("loadedmetadata", () => { if (live.currentTime < 1) live.currentTime = 1.2; }, { once: true });
live.addEventListener("playing", () => door.classList.add("is-live"), { once: true });
const play = (on) => { if (on === live.paused) { if (on) live.play().catch(() => {}); else live.pause(); } };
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
  const r = await fetch(`/img/rooms/${names[i]}${small ? "-s" : ""}.webp`), bmp = await createImageBitmap(await r.blob());
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  tex[i] = t; drawn = ""; bmp.close();
}
let drawn = "", cw = 0, ch = 0;
function sizeCanvas() { const d = Math.min(devicePixelRatio || 1, small ? 2 : 1.75); cw = canvas.width = Math.round(vw * d); ch = canvas.height = Math.round(canvas.clientHeight * d); gl?.viewport(0, 0, cw, ch); drawn = ""; }
// In the hall the arch is real: where its foot stands and half its width, in the picture's own pixels
const real = small ? { x: 745, y: 864, w: 196 } : { x: 1275, y: 922, w: 209 };
const UNIT = 1.12, REST = 0.4, NEAR = 1.3, ARCH = 2.68;
const place = () => cl((y - house.top) / (vh * UNIT), 0, 5.8);
const goRoom = (i) => travel(house.top + (i + (i ? 0.12 : 0)) * UNIT * vh, 1.6 + Math.abs(i - place()) * 0.35);
marks.forEach((b) => b.addEventListener("click", () => goRoom(+b.dataset.go)));
jobs.push(() => {
  const here = y < house.top + house.h;
  if (!here) { bar.classList.add("is-solid"); play(false); return; }
  const q = place(), i = Math.min(5, Math.floor(q)), f = q - i, k = i < 5 ? cl((f - REST) / (1 - REST)) : 0, e = k * k * (3 - 2 * k);
  if (gl && U && tex[i]) {
    const base = Math.max(cw / W, ch / H), next = tex[i + 1] && k > 0;
    const stay = 1 + 0.035 * cl(i < 5 ? f + REST : f); // the picture never stands quite still
    let sa = base * stay, wide = 0, open = 1, line = 1, foot, at;
    if (i === 0) {
      sa = base * NEAR * Math.exp(Math.log(7.4) * e); foot = [real.x, real.y];
      const from = [cw / 2 + (real.x - W / 2) * base, ch / 2 + (real.y - H / 2) * base];
      at = [mix(from[0], cw / 2, e), mix(from[1], ch * 1.35, e ** 1.5)]; wide = real.w * sa; open = soft(0.02, 0.4, k); line = soft(0.02, 0.3, k);
    } else {
      sa *= 1 + 0.22 * e; foot = [W / 2, H * 0.72];
      at = [cw / 2, mix(ch / 2 + (foot[1] - H / 2) * base, ch * 1.3, e ** 1.3)]; wide = Math.max(cw, ch * 0.72) * 1.02 * e ** 1.6;
    }
    const sb = base * mix(1.2, 1, e), key = [i, sa, wide, open, cw, ch, next].join();
    if (key !== drawn) {
      drawn = key;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, next ? tex[i + 1] : tex[i]);
      gl.uniform2f(U.res, cw, ch); gl.uniform2f(U.doorA, ...foot); gl.uniform1f(U.hole, i === 0 ? 1 : 0); gl.uniform2f(U.at, ...at); gl.uniform1f(U.sa, sa); gl.uniform1f(U.sb, sb); gl.uniform1f(U.open, open); gl.uniform1f(U.wide, next || i === 0 ? wide : 0); gl.uniform1f(U.line, line);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (i === 0) { const d = cw / vw, half = wide / d; door.style.transform = `translate3d(${(at[0] / d - half * 1.03).toFixed(2)}px, ${(at[1] / d - half * ARCH).toFixed(2)}px, 0) scale(${((half * 2.06) / 100).toFixed(4)})`; }
    }
  }
  play(i === 0 && k < 0.5);
  // Words leave as the door opens and the next ones come once you are inside
  rooms.forEach((r, n) => { const v = n === i ? 1 - soft(0.04, 0.3, k) : n === i + 1 ? soft(0.72, 1, k) : 0; if (r.was === v) return; r.was = v; r.style.opacity = v; r.style.visibility = v ? "visible" : "hidden"; r.style.transform = `translate3d(0, ${((1 - v) * (n === i ? -18 : 26)).toFixed(1)}px, 0)`; });
  const dark = i === 0 ? soft(0.55, 0.95, k) : 1; if (shade.was !== dark) { shade.was = dark; shade.style.opacity = dark; }
  const now = k > 0.6 ? i + 1 : i; if (dots.was !== now) { dots.was = now; marks.forEach((m, n) => (n === now ? m.setAttribute("aria-current", "true") : m.removeAttribute("aria-current"))); dots.classList.toggle("is-ink", now === 0); const night = now === 1 || now === 2 || now === 3; bar.classList.toggle("is-light", night); veil.classList.toggle("is-dark", night); }
  bar.classList.toggle("is-solid", y > house.top + house.h - vh - 60);
});

/* ---- Pictures in the six panels drift a little slower than the page ---- */
const drift = $$(".panel .photo").map((el) => ({ img: $("img", el), p: spot(el) }));
if (!still) jobs.push(() => { for (const d of drift) { const k = (y + vh - d.p.top) / (vh + d.p.h); if (k > -0.05 && k < 1.05) d.img.style.transform = `translate3d(0, ${(-cl(k) * 7.4).toFixed(2)}%, 0)`; } });

new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!film.src) { film.src = best; film.preload = "auto"; } } }, { rootMargin: "1200px" }).observe(film);
new IntersectionObserver(([e]) => { if (e.isIntersecting) film.play().catch(() => {}); else film.pause(); }, { threshold: 0.15 }).observe(film);

/* ---- Heads arrive once ---- */
const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.remove("wait"); seen.unobserve(e.target); } }, { threshold: 0.35 });
if (!still) $$("section:not(.rooms) .head").forEach((h) => { h.classList.add("wait"); seen.observe(h); });

/* ---- The message on the card ---- */
const form = $(".ask"), msg = $(".msg"), send = $(".send");
function write() {
  const v = (n) => form.elements[n].value.trim(), what = v("what").toLowerCase();
  let m = `Hello Tissora${v("name") ? `, this is ${v("name")}` : ""}. We would like to plan ${!what || what === "something else" ? "an event" : `${/^[aeiou]/.test(what) ? "an" : "a"} ${what}`}`;
  if (v("where")) m += ` in ${v("where")}`; if (v("when")) m += `, ${v("when")}`; m += ".";
  if (v("more")) m += ` ${v("more")}${/[.!?]$/.test(v("more")) ? "" : "."}`;
  msg.textContent = m; msg.classList.toggle("is-long", m.length > 105); send.href = `https://wa.me/917096092374?text=${encodeURIComponent(m)}`;
}
form.addEventListener("input", write); form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); }); write();

/* ---- Menu ---- */
const menu = $(".menu"), sheet = $(".sheet");
const flip = (on) => { sheet.hidden = !on; menu.setAttribute("aria-expanded", on); $("span", menu).textContent = on ? "Close" : "Menu"; bar.classList.toggle("is-menu", on); if (on) glide?.stop(); else glide?.start(); };
menu.addEventListener("click", () => flip(sheet.hidden));
sheet.addEventListener("click", (e) => { if (e.target.closest("a")) flip(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { flip(false); menu.focus(); } });

function settle() { vh = innerHeight; vw = innerWidth; for (const o of spots) { o.top = o.el.getBoundingClientRect().top + scrollY; o.h = o.el.offsetHeight; } if (gl) sizeCanvas(); }
if (gl) { build(); (async () => { await load(0); for (let i = 1; i < 6; i++) await load(i).catch(() => {}); })(); } else canvas.remove();
settle(); addEventListener("load", settle); document.fonts.ready.then(settle);
let wide0 = vw, high0 = vh;
addEventListener("resize", () => { if (innerWidth === wide0 && Math.abs(innerHeight - high0) < 130) return; wide0 = innerWidth; high0 = innerHeight; settle(); });
wake();
