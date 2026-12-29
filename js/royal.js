/** Everything that moves, on one clock: the doors, the film behind them, the book, the petals. */
import Lenis from "/js/lenis.js";

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (s, dt) => 1 - Math.exp(-s * dt);
const io = (x) => { x = cl(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
const soft = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---- One clock, and a glide for wheel mice ---- */
const glide = still ? null : new Lenis({ lerp: 0.09, autoRaf: false, anchors: true });
const jobs = [];
let last = 0, raf = 0, y = scrollY, vh = innerHeight, vw = innerWidth;
function frame(t) {
  raf = requestAnimationFrame(frame);
  const dt = cl((t - last) / 1000, 0.001, 0.05);
  last = t;
  glide?.raf(t);
  y = Math.max(0, glide ? glide.scroll : scrollY);
  for (const job of jobs) job(dt, t / 1000);
}
const wake = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
document.addEventListener("visibilitychange", wake);
const travel = (to, seconds) => glide ? glide.scrollTo(to, { duration: seconds, easing: io, force: true }) : scrollTo(0, to);

/** Measured on resize, never while scrolling. */
const spots = [];
const spot = (el) => { const o = { el, top: 0, h: 1 }; spots.push(o); return o; };
function measure() { vh = innerHeight; vw = innerWidth; for (const o of spots) { o.top = o.el.getBoundingClientRect().top + scrollY; o.h = o.el.offsetHeight; } }
const narrow = () => matchMedia("(max-width: 860px), (max-aspect-ratio: 1/1)").matches;

/* ---- The film: the sharpest file this browser plays; the small one only on 2G or 3G, data saver, or a real freeze ---- */
const film = $("#film"), link = navigator.connection || {};
const slow = link.saveData || /(^|-)[23]g$/.test(link.effectiveType || "");
film.muted = true;
film.addEventListener("error", () => { if (!film.src.endsWith("/video/reel.mp4")) film.src = "/video/reel.mp4"; }, { once: true });
film.src = slow ? "/video/reel-720.mp4" : film.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') === "probably" ? "/video/reel-hevc.mp4" : "/video/reel.mp4";
let stuck = 0;
film.addEventListener("waiting", () => { if (film.seeking) return; clearTimeout(stuck); stuck = setTimeout(() => { if (film.src.endsWith("/video/reel-720.mp4")) return; const at = film.currentTime; film.src = "/video/reel-720.mp4"; film.currentTime = at; film.play().catch(() => {}); }, 4000); });
film.addEventListener("playing", () => clearTimeout(stuck));
const run = (on) => { if (on === film.paused) { if (on) film.play().catch(() => {}); else film.pause(); } };
const sound = $(".sound");
sound.addEventListener("click", () => { film.muted = !film.muted; sound.setAttribute("aria-pressed", !film.muted); sound.textContent = film.muted ? "Play with sound" : "Turn sound off"; });

/* ---- What the film is showing, in words beside it ---- */
const acts = [[0, "We", "Plan", "Your ideas, the dates, the budget and every name on the list."], [5, "We", "Build", "Gates, arches and a mandap made for your venue."], [11, "We", "Welcome", "Folded hands, cool sherbet and a fresh garland for every guest."], [22, "We", "Decorate", "White roses, candles and silk, from the door to the stage."], [30, "We", "Perform", "Dancers, artists, sound and light, all on time."], [36, "You", "Celebrate", "The night belongs to you."]];
const actTitle = $(".act-title"), actText = $(".act-text");
let act = -1;
function tell(n) {
  act = n;
  const [, a, b, text] = acts[n];
  actTitle.replaceChildren(...[a, b].map((w) => { const s = document.createElement("span"), cap = document.createElement("b"); cap.textContent = w[0]; s.append(cap, w.slice(1)); return s; }));
  actText.textContent = text;
  if (!still) [actTitle, actText].forEach((e, i) => e.animate([{ opacity: 0, filter: "blur(8px)", transform: "translateY(12px)" }, { opacity: 1, filter: "blur(0)", transform: "none" }], { duration: 1000, delay: i * 140, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
}

/* ---- The doors ---- */
const doors = spot($(".doors")), hall = $(".hall"), glow = $(".glow"), gl = $(".gl"), gr = $(".gr"), card = $(".card"), bar = $(".bar"), leafs = $(".leafs"), side = $$(".act-l, .act-r");
const reach = () => vh * 4.6;
let begun = false;
$(".seal").addEventListener("click", () => travel(doors.top + reach() * 0.335, 3.4));
bar.classList.add("is-away");
jobs.push((dt, t) => {
  const p = cl((y - doors.top) / reach()), here = y < doors.top + doors.h;
  bar.classList.toggle("is-away", p < 0.27);
  if (!here) return run(false);
  const lift = soft(0.02, 0.1, p), wide = io((p - 0.07) / 0.24);
  card.style.transform = `translate3d(0, ${(-lift * 9).toFixed(2)}vh, 0) scale(${(1 - lift * 0.05).toFixed(4)})`;
  card.style.opacity = 1 - lift; card.style.visibility = lift >= 1 ? "hidden" : "";
  const shut = wide >= 1;
  leafs.style.visibility = shut ? "hidden" : "";
  if (!shut && (wide !== gl.was || lift > 0)) {
    gl.was = wide;
    const breathe = still ? 0 : Math.sin(t * 0.9) * 0.25 * (1 - wide) * lift;
    gl.style.transform = `rotateY(${(-(wide * 108) + breathe).toFixed(3)}deg) scale(${(1 + wide * 0.12).toFixed(4)})`;
    gr.style.transform = `rotateY(${(wide * 108 - breathe).toFixed(3)}deg) scale(${(1 + wide * 0.12).toFixed(4)})`;
    gl.style.setProperty("--dark", (wide * 0.55).toFixed(3)); gr.style.setProperty("--dark", (wide * 0.55).toFixed(3));
  }
  const light = 1 - soft(0.16, 0.33, p);
  if (light !== glow.was) glow.style.opacity = light.toFixed(3);
  glow.was = light; glow.style.visibility = light <= 0 || wide <= 0.001 ? "hidden" : "";
  hall.style.visibility = wide > 0.001 ? "" : "hidden"; // asleep until the doors move
  for (const s of side) s.style.opacity = soft(0.27, 0.35, p).toFixed(3);
  if (p > 0.1 && !begun) { begun = true; film.currentTime = 0.4; }
  run(p > 0.1 && p < 1);
  let n = acts.length - 1;
  while (n && acts[n][0] > film.currentTime) n--;
  if (n !== act) tell(n);
});

/* ---- Rose and marigold petals, thrown when the doors open ---- */
const pc = $(".petals"), pg = pc.getContext("2d"), tones = ["#b3122f", "#d2324a", "#e88f1c", "#f3b33c", "#e9a3ac"];
let petals = [], pw = 0, ph = 0;
function sizePetals() { const d = 1; pw = vw; ph = vh; pc.width = Math.round(vw * d); pc.height = Math.round(vh * d); pg.setTransform(d, 0, 0, d, 0, 0); }
jobs.push((dt, t) => {
  const p = (y - doors.top) / reach();
  if (still || y > doors.top + doors.h) return;
  const want = p > 0.1 && p < 0.97 ? (vw < 760 ? 22 : 46) : 0;
  if (petals.length < want && Math.random() < 0.5) petals.push({ x: p < 0.36 ? pw * (0.3 + Math.random() * 0.4) : Math.random() * pw, y: -20 - Math.random() * ph * 0.3, s: 5 + Math.random() * 7, v: 34 + Math.random() * 46, a: Math.random() * 6, w: 0.6 + Math.random() * 1.4, c: tones[Math.floor(Math.random() * tones.length)] });
  if (!petals.length && !pc.dirty) return;
  pg.clearRect(0, 0, pw, ph); pc.dirty = petals.length > 0;
  petals = petals.filter((k) => k.y < ph + 30);
  for (const k of petals) {
    k.y += k.v * dt; k.x += Math.sin(t * k.w + k.a) * 26 * dt;
    pg.save(); pg.translate(k.x, k.y); pg.rotate(k.a + t * k.w * 0.7); pg.scale(1, 0.45 + 0.5 * Math.abs(Math.sin(t * k.w + k.a)));
    pg.fillStyle = k.c; pg.beginPath(); pg.moveTo(0, -k.s); pg.bezierCurveTo(k.s, -k.s * 0.7, k.s * 0.75, k.s * 0.8, 0, k.s); pg.bezierCurveTo(-k.s * 0.75, k.s * 0.8, -k.s, -k.s * 0.7, 0, -k.s); pg.fill(); pg.restore();
  }
});

/* ---- The book: each page turns over the spine as you scroll ---- */
const hold = spot($(".book-hold")), leaves = $$(".leaf").map((el, k) => ({ el, k, front: $(".front", el), back: $(".back", el) }));
const names = ["Inside this book", ...$$(".p-list button").map((b) => b.lastChild.textContent)], label = $(".pill span"), prev = $(".prev"), next = $(".next");
const each = () => (hold.h - vh * 2) / 7;
let small = narrow(), open = -1;
const goTo = (n) => travel(hold.top + vh + cl(n, 0, 7) * each() + each() * 0.12 * (n < 7 ? 1 : 0), 1.7);
prev.addEventListener("click", () => goTo(open - 1)); next.addEventListener("click", () => goTo(open + 1));
$$(".p-list button").forEach((b) => b.addEventListener("click", () => goTo(+b.dataset.go)));
jobs.push(() => {
  if (y + vh < hold.top || y > hold.top + hold.h) return;
  const q = cl((y - hold.top - vh) / each(), 0, 7), base = Math.floor(q);
  for (const l of leaves) {
    const e = io((q - l.k - 0.4) / 0.6), far = l.k < base - 1 || l.k > base + 1;
    l.el.style.visibility = far || (small && e >= 1) ? "hidden" : "";
    if (far) continue;
    l.el.style.zIndex = e < 0.5 ? 20 - l.k : 20 + l.k;
    l.el.style.transform = small ? `rotateY(${(-e * 104).toFixed(2)}deg)` : `rotateY(${(-e * 180).toFixed(2)}deg)`;
    const shade = (Math.sin(e * Math.PI) * 0.34).toFixed(3);
    l.front.style.setProperty("--shade", shade); l.back.style.setProperty("--shade", shade);
  }
  const now = Math.round(cl(q - 0.2, 0, 7));
  if (now !== open) { open = now; label.textContent = names[now]; prev.disabled = now === 0; next.disabled = now === 7; }
});

/* ---- Moving pictures in the gold frames play only while seen ---- */
const plays = new IntersectionObserver((list) => { for (const { target: v, isIntersecting } of list) { if (isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); } }, { rootMargin: "200px" });
$$("video[data-src]").forEach((v) => { v.muted = true; plays.observe(v); });

/* ---- Titles arrive softly ---- */
const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.remove("wait"); seen.unobserve(e.target); } }, { threshold: 0.4 });
if (!still) $$("section:not(.book-hold) .title").forEach((h) => { h.classList.add("wait"); seen.observe(h); });

/* ---- Writing the message ---- */
const form = $(".ask"), msg = $(".msg"), send = $(".send");
function write() {
  const v = (n) => form.elements[n].value.trim(), what = v("what").toLowerCase(), an = /^[aeiou]/.test(what) ? "an" : "a";
  let m = `Hello Tissora${v("name") ? `, this is ${v("name")}` : ""}. We would love your help with ${what ? `${an} ${what}` : "a celebration"}`;
  if (v("where")) m += ` in ${v("where")}`;
  if (v("when")) m += `, ${v("when")}`;
  m += ".";
  if (v("more")) m += ` ${v("more")}${/[.!?]$/.test(v("more")) ? "" : "."}`;
  msg.textContent = m; send.href = `https://wa.me/917096092374?text=${encodeURIComponent(m)}`;
}
form.addEventListener("input", write); form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); }); write();

/* ---- Menu ---- */
const menu = $(".menu"), sheet = $(".sheet");
const flip = (on) => { sheet.hidden = !on; menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu"; if (on) glide?.stop(); else glide?.start(); };
menu.addEventListener("click", () => flip(sheet.hidden));
sheet.addEventListener("click", (e) => { if (e.target.closest("a")) flip(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { flip(false); menu.focus(); } });

/* The book starts one screen late, because it slides up over the film first */
for (const a of $$('a[href="#work"]')) a.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (!sheet.hidden) flip(false); goTo(0); });

function settle() { measure(); sizePetals(); small = narrow(); open = -1; }
settle(); addEventListener("load", settle); document.fonts.ready.then(settle);
let wide = vw, high = vh;
addEventListener("resize", () => { if (innerWidth === wide && Math.abs(innerHeight - high) < 130) return; wide = innerWidth; high = innerHeight; settle(); });
wake();
