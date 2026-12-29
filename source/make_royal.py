"""Writes site-royal/index.html. Words, services, people and promises live here."""
import math
import random
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else '/Users/akashdehingia/Chiru/2026-12-tissora/site-royal/index.html'
WA = 'https://wa.me/917096092374'


def title(words, tag='h2', cls=''):
    """Script capital, then upright serif capitals."""
    inner = ' '.join(f'<span class="w"><b>{w[0]}</b>{w[1:]}</span>' if w[0].isupper() else f'<span class="w">{w}</span>' for w in words.split())
    return f'<{tag} class="title {cls}" aria-label="{words}"><span aria-hidden="true">{inner}</span></{tag}>'


def arch_points(w, h, rise, lobes=4):
    """A cusped palace arch: straight sides, rounded lobes, a pointed top. Both halves are exact mirrors."""
    cx = w / 2
    pts = [(cx - cx * math.cos(math.radians(68 * i / lobes)), rise - rise * 0.8 * math.sin(math.radians(68 * i / lobes))) for i in range(lobes + 1)]
    seg = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = math.hypot(x1 - x0, y1 - y0)
        seg.append(((x0 + x1) / 2 + (y1 - y0) * 0.42, (y0 + y1) / 2 - (x1 - x0) * 0.42, x1, y1))
    lx, ly = pts[-1]
    c1, c2 = (lx + w * 0.03, ly - rise * 0.13), (cx - w * 0.05, rise * 0.1)
    d = f'M0 {h} V{rise:.1f} ' + ''.join(f'Q{q[0]:.1f} {q[1]:.1f} {q[2]:.1f} {q[3]:.1f} ' for q in seg)
    d += f'C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {cx:.1f} 0 '
    d += f'C{w - c2[0]:.1f} {c2[1]:.1f} {w - c1[0]:.1f} {c1[1]:.1f} {w - lx:.1f} {ly:.1f} '
    for i in range(len(seg) - 1, -1, -1):
        d += f'Q{w - seg[i][0]:.1f} {seg[i][1]:.1f} {w - pts[i][0]:.1f} {pts[i][1]:.1f} '
    return d + f'V{h} Z'


def arch(w, h, rise, cls=''):
    """Covers everything outside the arch in the page colour, with two gold lines."""
    a = arch_points(w, h, rise)
    return (f'<svg class="archway {cls}" viewBox="0 0 {w} {h}" preserveAspectRatio="none" aria-hidden="true">'
            f'<path class="cover" fill-rule="evenodd" d="M-4 -4H{w + 4}V{h + 4}H-4Z {a}"/><path class="line" d="{a}"/></svg>')


LOTUS = ('<svg class="lotus" viewBox="0 0 220 24" aria-hidden="true"><path d="M0 17H84M136 17H220" stroke="currentColor" fill="none"/>'
         '<circle cx="90" cy="17" r="2.4"/><circle cx="130" cy="17" r="2.4"/>'
         '<path d="M110 1Q117 10 110 20Q103 10 110 1ZM103 6Q100 15 108 21Q97 20 96 9Q100 8 103 6ZM117 6Q120 15 112 21Q123 20 124 9Q120 8 117 6Z"/></svg>')


def pic(n, alt, eager=False):
    return f'<img src="/img/{n}.webp" alt="{alt}" {"" if eager else "loading=lazy"} decoding="async">'


services = [
    ('Wedding planning', 'plan', 'A couple choosing fabrics with their planner', 'The whole wedding in one pair of hands, from the first list to the last goodbye.',
     ['The schedule, day by day', 'Vendors found and managed', 'Coordination on the day', 'Celebrations made for you']),
    ('Décor and design', 'mandap', 'A white and gold mandap covered in roses', 'A look that belongs to your family, drawn first and then built around you.',
     ['Moodboards and themes', 'Flowers and fabric', 'Tables and seating', 'A venue made new']),
    ('Event production', 'hall', 'A lit stage seen across a dinner', 'Stage, sound and light, tested long before the doors open.',
     ['Stage', 'Sound and lighting', 'LED walls', 'A team on site']),
    ('Destination weddings', 'palace', 'A palace at night with fireworks', 'Choose the place you dream of. We bring everyone and everything there.',
     ['Finding the place', 'Working with the venue', 'Guest travel and stays', 'Every event, start to end']),
    ('Fabrication', 'gate', 'A palace doorway hung with garlands', 'If it does not exist yet, our workshop makes it for you.',
     ['Entrance gates', 'Arches', 'Stage structures', 'Carved and cut panels']),
    ('Artists and entertainment', 'dance', 'Classical dancers on a stage', 'The people who turn a gathering into a night to talk about.',
     ['Artist bookings', 'Celebrity performances', 'DJs', 'Live acts']),
    ('Hospitality', 'sherbet', 'Sherbet and marigolds on a gold tray', 'Every guest met with folded hands and looked after like family.',
     ['Welcome desk', 'Rooms', 'Transport', 'Help through the event']),
]
ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
frames = [('gate', 'The flower gate', 'Garlands, lanterns and a first look inside'), ('mandap', 'The white mandap', 'Ten thousand petals of quiet'), ('stage', 'The sangeet stage', 'Dancers, drums and golden light'), ('palace', 'The last night', 'A palace, a crowd and the sky on fire')]
frames[1] = ('mandap', 'The white mandap', 'Roses, crystal and candlelight')
people = [('dhruv', 'Dhruv Modi', 'Co-founder and managing director', 'MBA in business analytics', '+91 70960 92374', '917096092374'),
          ('madhav', 'Madhav Chandak', 'Co-founder', 'BCom Honours', '+91 92652 53130', '919265253130'),
          ('dipak', 'Dipak Chaturvedi', 'Co-founder', 'MBA in event management', '+91 73834 07598', '917383407598')]
promise = ['Fresh ideas for every family', 'Care in the smallest detail', 'Quality you can see and touch', 'Your wishes before ours', 'Honest prices and plain words', 'A day that runs without a pause']
acts = [('We Plan', 'Your ideas, the dates, the budget and every name on the list.'), ('We Build', 'Gates, arches and a mandap made for your venue.'), ('We Welcome', 'Folded hands, cool sherbet and a fresh garland for every guest.'),
        ('We Decorate', 'White roses, candles and silk, from the door to the stage.'), ('We Perform', 'Dancers, artists, sound and light, all on time.'), ('You Celebrate', 'The night belongs to you.')]


def book():
    left = [f'<div class="page wine p-first">{title("The Work we do")}{LOTUS}<p>Seven services, one house.<br>Turn the pages.</p></div>']
    right = ['<div class="page ivory p-list"><h3 class="royal">Inside this book</h3>' + LOTUS + '<ol>' + ''.join(f'<li><button type="button" data-go="{i + 1}"><i>{ROMAN[i]}</i>{s[0]}</button></li>' for i, s in enumerate(services)) + '</ol></div>']
    for i, (n, im, alt, d, items) in enumerate(services):
        left.append(f'<div class="page wine p-pic"><figure class="window">{pic(im, alt)}{arch(600, 820, 250)}</figure></div>')
        right.append(f'<div class="page ivory p-text"><figure class="window only-small">{pic(im, "")}{arch(600, 820, 250)}</figure><p class="roman">{ROMAN[i]}</p><h3 class="royal">{n}</h3>{LOTUS}<p>{d}</p><ul>{"".join(f"<li>{x}</li>" for x in items)}</ul></div>')
    leaves = ''.join(f'<div class="leaf" data-k="{k}"><div class="face front">{right[k]}</div><div class="face back">{left[k + 1]}</div></div>' for k in range(7))
    return f'<div class="half left">{left[0]}</div><div class="half right">{right[7]}</div>{leaves}'


def torn():
    random.seed(4)
    pts = []
    n = 34
    for i in range(n + 1): pts.append((100 * i / n, random.uniform(0, 1.1)))
    for i in range(1, n + 8): pts.append((100 - random.uniform(0, 1.3), 100 * i / (n + 8)))
    for i in range(n + 1): pts.append((100 - 100 * i / n, 100 - random.uniform(0, 1.1)))
    for i in range(1, n + 8): pts.append((random.uniform(0, 1.3), 100 - 100 * i / (n + 8)))
    return ','.join(f'{x:.2f}% {y:.2f}%' for x, y in pts)


nav = [('Our work', '#work'), ('The letter', '#letter'), ('Celebrations', '#celebrations'), ('The hosts', '#hosts'), ('Our promise', '#promise')]
html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#3a0813">
<title>Tissora Concepts, royal weddings and celebrations from Ahmedabad</title>
<meta name="description" content="Tissora Concepts plans, decorates and hosts weddings and celebrations from Ahmedabad.">
<link rel="icon" href="/img/icon.svg">
<link rel="preload" href="/fonts/RozhaOne.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/LuxuriousScript.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/royal.css">
<script src="/js/first.js"></script>
<script type="module" src="/js/royal.js"></script>
</head>
<body>
<header class="bar"><a class="logo" href="#home"><img src="/img/logo.png" alt="Tissora Concepts" width="784" height="175"></a>
<nav aria-label="Main">{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</nav><a class="btn ivory-btn" href="#invite">Invite us</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="sheet">Menu</button></header>
<div class="sheet" id="sheet" hidden>{''.join(f'<a href="{u}">{n}</a>' for n, u in nav + [('Invite us', '#invite')])}</div>
<main>
<section class="doors" id="home"><div class="stage">
  <div class="hall">
    <div class="room edge"></div>
    <div class="act-l"><p class="act-title" aria-hidden="true"></p></div>
    <div class="reel"><video id="film" poster="/video/reel.jpg" muted loop playsinline preload="auto" aria-label="The Tissora film: planning with a couple, a flower gate, a welcome with folded hands, a white mandap, dancers on a stage and a palace with fireworks"></video>{arch(900, 1600, 420, 'big')}</div>
    <div class="act-r"><p class="act-text" aria-hidden="true"></p><button class="sound" type="button" aria-pressed="false">Play with sound</button></div>
  </div>
  <div class="glow"></div>
  <div class="leafs" aria-hidden="true"><div class="gate gl"><img src="/img/door.webp" srcset="/img/door-s.webp 900w, /img/door.webp 1600w" sizes="(max-width: 760px) 110vw, 56vw" alt=""></div><div class="gate gr"><img src="/img/door.webp" srcset="/img/door-s.webp 900w, /img/door.webp 1600w" sizes="(max-width: 760px) 110vw, 56vw" alt=""></div></div>
  <canvas class="petals" aria-hidden="true"></canvas>
  <div class="card"><div class="card-in"><p class="it">Weddings and celebrations by</p><h1 class="royal">Tissora</h1><p class="script">Concepts</p><p class="place">Ahmedabad, Gujarat</p>
  <button class="seal" type="button"><img src="/img/seal.webp" alt="" width="240" height="240"><span>Open the doors</span></button></div></div>
</div></section>

<section class="book-hold" id="work"><div class="book">
  <div class="spread">{book()}</div>
  <div class="pill"><button type="button" class="prev" aria-label="Page before">{'<svg viewBox="0 0 12 20"><path d="M10 2L2 10L10 18"/></svg>'}</button><span aria-live="polite">Inside this book</span><button type="button" class="next" aria-label="Next page">{'<svg viewBox="0 0 12 20"><path d="M2 2L10 10L2 18"/></svg>'}</button></div>
</div></section>

<section class="letter" id="letter">
  <div class="letter-l">{title('Dear Families')}<p>Dhruv Modi, Madhav Chandak and Dipak Chaturvedi request the pleasure of planning your celebration.</p>
  <p>For more than five years we have brought decorators, builders, artists and hosts together, from small gatherings at home to grand weddings far away.</p>
  <p>Every celebration has a story. We would love to hear yours.</p><p class="sign">Tissora Concepts</p></div>
  <div class="letter-r"><div class="ticket">{pic('couple', 'A bride and groom walking through flower arches')}<h3 class="title" aria-label="You are invited"><span aria-hidden="true"><span class="w"><b>Y</b>ou</span> <span class="w">are</span> <span class="w"><b>I</b>nvited</span></span></h3><p><span>To plan with us</span><span>9 AM to 8 PM</span></p><p><span>Science City Road, Ahmedabad</span></p></div></div>
</section>

<section class="celebrations" id="celebrations">
  <div class="wall"><div class="col"><div class="intro">{title('Celebrations we Dream up')}<p>A few of the rooms we love to build. Yours will look like nobody else’s.</p></div>{{F0}}{{F2}}</div><div class="col">{{F1}}{{F3}}</div></div>
</section>

<section class="hosts edge" id="hosts">
  {title('The Hosts')}{LOTUS}<p class="lead">Three friends of a good party. Call any one of them.</p>
  <ul>{''.join(f'<li class="h-{k}"><figure>{pic(k, n)}</figure><h3 class="royal">{n}</h3><p class="it">{r}</p><p>{d}</p><a href="tel:+{w}">{t}</a></li>' for k, n, r, d, t, w in people)}</ul>
</section>

<section class="promise" id="promise">
  <div class="paper-wrap"><img class="wax" src="/img/seal.webp" alt="" loading="lazy" width="240" height="240"><div class="paper">{title('Our Promise')}<ul>{''.join(f'<li>{x}</li>' for x in promise)}</ul><p class="sign">Dhruv, Madhav and Dipak</p></div></div>
</section>

<section class="invite" id="invite">
  <form class="ask">{title('Will you Invite us?')}<p>Tell us a little about the day. We write the message, you send it on WhatsApp.</p>
    <div class="grid"><label>Your name<input name="name" autocomplete="name" placeholder="Meera Shah"></label>
    <label>The occasion<select name="what"><option value="">Choose one</option>{''.join(f'<option>{x}</option>' for x in ['Wedding', 'Destination wedding', 'Engagement', 'Sangeet or haldi', 'Birthday or anniversary', 'Company event'])}</select></label>
    <label>When<input name="when" autocomplete="off" placeholder="February 2027"></label><label>Where<input name="where" autocomplete="off" placeholder="Udaipur"></label>
    <label class="wide">Anything else<textarea name="more" rows="3" placeholder="About 300 guests, and my mother loves jasmine"></textarea></label></div>
    <a class="btn wine-btn send" href="{WA}" target="_blank" rel="noopener">Send on WhatsApp</a></form>
  <div class="reply"><div class="note"><p class="it">Your message</p><p class="msg">Hello Tissora, we would love your help with a celebration.</p></div></div>
</section>
</main>
<footer class="foot"><p class="giant" aria-hidden="true"><b>T</b>issora</p>{LOTUS}
  <div class="cols"><div><h2>Write or call</h2><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><a href="tel:+917096092374">+91 70960 92374</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></div>
  <div><h2>Visit</h2><a href="https://www.google.com/maps/search/?api=1&amp;query=1006%2C%20I%20Square%20Corporate%20Park%2C%20Science%20City%20Road%2C%20Ahmedabad" target="_blank" rel="noopener">1006, I Square Corporate Park, Science City Road, behind Marengo CIMS Hospital, Ahmedabad</a><p>9 AM to 8 PM</p></div>
  <div><h2>Look around</h2>{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</div></div>
  <img class="foot-logo" src="/img/logo.png" alt="Tissora Concepts" loading="lazy" width="784" height="175"></footer>
</body>
</html>
'''
for i, (v, n, d) in enumerate(frames):
    html = html.replace('{F%d}' % i, f'<article class="hung"><div class="frame"><video data-src="/video/{v}.mp4" poster="/video/{v}.jpg" muted loop playsinline preload="none" aria-label="{n}"></video><img src="/img/frame.webp" alt="" loading="lazy" width="1100" height="1442"></div><h3 class="royal">{n}</h3><p>{d}</p></article>')
html = html.replace('Three friends of a good party. Call any one of them.', 'Three co-founders. Call any one of them.')
open(OUT, 'w').write(html)
open(OUT.replace('index.html', 'css/torn.css'), 'w').write('.paper { clip-path: polygon(' + torn() + '); }\n')
print('written', len(html))
