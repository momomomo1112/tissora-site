"""Writes the ivory site's index.html. Every word, event, service and person lives here."""
import random
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else '/Users/akashdehingia/Chiru/2026-12-tissora/site/index.html'
WA = 'https://wa.me/917096092374'
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=1006%2C%20I%20Square%20Corporate%20Park%2C%20Science%20City%20Road%2C%20Ahmedabad'

# picture, script word, capitals, line
rooms = [
    ('hall', 'Beautifully', 'Hosted', 'Events designed, built and run by Tissora Concepts, Ahmedabad.'),
    ('corporate', 'Polished', 'Corporate events', 'Stage, sound, lighting and LED walls, with our team on site from the first cable to the last guest.'),
    ('private', 'Intimate', 'Private parties', 'Birthdays, anniversaries and family evenings, planned around the people at the table.'),
    ('live', 'Electric', 'Live evenings', 'Artists, DJs and performances, booked, staged and lit.'),
    ('lake', 'Faraway', 'Destination events', 'The venue, the travel and every guest looked after, wherever you want to gather.'),
    ('wedding', 'Timeless', 'Weddings', 'Every function, from the first moodboard to the last goodbye.'),
]
# title, picture, small picture, line, list, is the picture dark
services = [
    ('Planning', 'plan', 'lake-s', 'One plan for the whole event: dates, budget, venue, vendors and the running order.', ['Event and wedding planning', 'Destination planning', 'Vendor management', 'Coordination on the day'], 0),
    ('Décor', 'decor', 'table-s', 'A look drawn for your event alone, then built in the room.', ['Moodboards and themes', 'Flowers and styling', 'Venue transformation'], 0),
    ('Fabrication', 'craft', 'gate-s', 'If it does not exist yet, our workshop makes it.', ['Entrance gates and arches', 'Stage structures', 'CNC panels and custom pieces'], 0),
    ('Production', 'produce', 'stage-s', 'Everything technical, set up and tested before the doors open.', ['Stage and sound', 'Lighting', 'LED walls', 'Management on site'], 1),
    ('Artists', 'artists', 'dance-s', 'The right people on stage, at the right moment.', ['Artist bookings', 'Celebrity performances', 'DJs and live acts'], 1),
    ('Hospitality', 'welcome', 'sherbet-s', 'Guests met by name, moved, housed and looked after.', ['Welcome desk', 'Rooms and transport', 'Guest assistance'], 1),
]
people = [('dhruv', 'Dhruv Modi', 'Co-founder and managing director', 'MBA in business analytics', '+91 70960 92374', '917096092374'),
          ('madhav', 'Madhav Chandak', 'Co-founder', 'BCom Honours', '+91 92652 53130', '919265253130'),
          ('dipak', 'Dipak Chaturvedi', 'Co-founder', 'MBA in event management', '+91 73834 07598', '917383407598')]
nav = [('What we host', '#home'), ('What we do', '#services'), ('One celebration', '#film'), ('Our word', '#word'), ('The founders', '#founders'), ('Plan an event', '#enquire')]
ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']


def head(script, caps, tag='h2', cls=''):
    return f'<{tag} class="head {cls}"><span class="script">{script}</span> <span class="caps">{caps}</span></{tag}>'


def pic(n, alt='', lazy=True):
    return f'<img src="/img/{n}.webp?v=4" alt="{alt}" {"loading=lazy" if lazy else ""} decoding="async">'


ORN = '<svg class="orn" viewBox="0 0 240 14" aria-hidden="true"><path d="M0 7H108M132 7H240" stroke="currentColor" fill="none"/><path d="M120 1L126 7L120 13L114 7Z" fill="currentColor"/></svg>'


def panel(i, s):
    n, im, small, line, items, dark = s
    return f'''<article class="panel{' is-dark' if dark else ''}"><div class="side"><p class="num">{ROMAN[i]}</p><figure class="inset">{pic(small)}</figure><div class="say"><p>{line}</p><ul>{''.join(f'<li>{x}</li>' for x in items)}</ul></div></div>
<div class="photo">{pic(im, n)}<span class="big over" aria-hidden="true">{n}</span></div><h3 class="big">{n}</h3></article>'''


def torn():
    random.seed(9)
    n, m = 40, 52
    p = [(100 * i / n, random.uniform(0, 0.8)) for i in range(n + 1)] + [(100 - random.uniform(0, 1), 100 * i / m) for i in range(1, m)]
    p += [(100 - 100 * i / n, 100 - random.uniform(0, 0.8)) for i in range(n + 1)] + [(random.uniform(0, 1), 100 - 100 * i / m) for i in range(1, m)]
    return ','.join(f'{x:.2f}% {y:.2f}%' for x, y in p)


names = [s[0] for s in services] + ['Corporate events', 'Private parties', 'Live evenings', 'Destination events', 'Weddings']
strip = ''.join(f'<span>{n}</span><i></i>' for n in names)
html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#fbfaf7">
<title>Tissora Concepts, event design and production in Ahmedabad</title>
<meta name="description" content="Tissora Concepts designs, builds and hosts corporate events, private parties, live evenings, destination events and weddings from Ahmedabad.">
<link rel="icon" href="/img/icon.svg">
<link rel="preload" href="/fonts/Italiana.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ImperialScript.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/img/rooms/hall.webp" as="image">
<link rel="stylesheet" href="/css/ivory.css">
<script src="/js/first.js"></script>
<script type="module" src="/js/ivory.js"></script>
</head>
<body>
<header class="bar"><button class="menu" type="button" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>
<a class="logo" href="#home"><img src="/img/logo.png" alt="Tissora Concepts" width="784" height="175"></a>
<div class="right"><a class="tel" href="tel:+917096092374">+91 70960 92374</a><a href="#enquire">Plan<span class="long"> an event</span></a></div></header>
<div class="sheet" id="sheet" hidden><nav aria-label="Main">{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</nav><p><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><br><a href="tel:+917096092374">+91 70960 92374</a></p></div>
<main>
<section class="rooms" id="home"><div class="stage">
  <div class="door"><video id="live" muted loop autoplay playsinline preload="auto" aria-label="The Tissora film, playing silently: planning, a flower gate, a welcome, a white mandap, dancers and a palace at night"></video></div>
  <canvas aria-hidden="true"></canvas>
  <div class="shade"></div><div class="veil"></div>
  {''.join(f"""<div class="room{' first' if i == 0 else ''}" data-i="{i}">{head(a, b, 'h1' if i == 0 else 'h2')}<p>{c}</p></div>""" for i, (_, a, b, c) in enumerate(rooms))}
  <ol class="dots" aria-label="Kinds of events">{''.join(f'<li><button type="button" data-go="{i}"><span>{b if i else "Welcome"}</span></button></li>' for i, (_, _, b, _) in enumerate(rooms))}</ol>
</div></section>

<section class="hello" id="hello">
  <svg class="crown" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 121V92H470C530 92 540 60 590 44C630 31 672 28 720 0C768 28 810 31 850 44C900 60 910 92 970 92H1440V121Z"/></svg>
  <figure class="float f1">{pic('plan-s', 'Fabric samples and a floor plan on marble')}</figure><figure class="float f2">{pic('decor-s', 'A florist finishing an installation')}</figure>
  {ORN}
  <p class="big-say">One house for every kind of event. A company evening, a birthday for twelve, a wedding across three days. We design it, build it and stay until the last guest leaves.</p>
  <a class="btn" href="#enquire">Plan an event</a>
</section>

<div class="strip" aria-hidden="true"><div>{strip}{strip}</div></div>

<section class="services" id="services">
  <div class="intro">{head('With care', 'What we do')}{ORN}<p>Six crafts under one roof, so nothing is lost between people. Take all of them, or only the one you need.</p></div>
  {''.join(panel(i, s) for i, s in enumerate(services))}
</section>

<section class="film" id="film">
  <div class="film-say">{head('One', 'Celebration, start to finish')}<p>Planning, building, welcoming, decorating and performing. This short film follows a single celebration through every part of our work.</p><a class="btn line" href="#enquire">Tell us about yours</a></div>
  <div class="arch"><video id="film-v" poster="/video/film.jpg" muted loop playsinline preload="none" aria-label="A film: planning with a couple, a flower gate, a welcome, a white mandap, dancers on a stage and a palace at night"></video>
  <svg viewBox="0 0 900 1600" preserveAspectRatio="none" aria-hidden="true">{{ARCH}}</svg></div>
</section>

<section class="word" id="word">{pic('rooms/lake', '')}
  <div class="paper-wrap"><img class="wax" src="/img/seal.webp" alt="" loading="lazy" width="240" height="240"><div class="paper">{head('Our', 'Word')}
  <p>For more than five years we have treated every event as another chance to make something extraordinary.</p>
  <ul><li>Fresh ideas, never a template</li><li>Care in the smallest detail</li><li>Quality you can see and touch</li><li>Your wishes before ours</li><li>Honest prices and plain words</li><li>A day that runs without a pause</li></ul>
  <p class="sign">Dhruv, Madhav and Dipak</p></div></div>
</section>

<section class="founders" id="founders">
  <div class="intro">{head('Meet', 'The founders')}{ORN}<p>Three people answer for every event. Call any one of them.</p></div>
  <ul>{''.join(f'<li><div class="frame"><div class="face f-{k}">{pic(k, n)}</div><img class="gold" src="/img/frame.webp" alt="" loading="lazy" width="1100" height="1442"></div><h3>{n}</h3><p>{r}<br>{d}</p><a href="tel:+{w}">{t}</a></li>' for k, n, r, d, t, w in people)}</ul>
</section>

<section class="enquire" id="enquire">
  <form class="ask">{head('Shall we', 'Plan an event')}<p>Tell us a little. We write the message on the card, you send it on WhatsApp.</p>
    <div class="grid"><label>Your name<input name="name" autocomplete="name" placeholder="Meera Shah"></label>
    <label>The event<select name="what"><option value="">Choose one</option>{''.join(f'<option>{x}</option>' for x in ['Corporate event', 'Birthday or anniversary', 'Private party', 'Live show', 'Destination event', 'Wedding', 'Something else'])}</select></label>
    <label>When<input name="when" autocomplete="off" placeholder="February 2027"></label><label>Where<input name="where" autocomplete="off" placeholder="Ahmedabad"></label>
    <label class="wide">Anything else<input name="more" autocomplete="off" placeholder="About 200 guests, evening, outdoors"></label></div>
    <a class="btn send" href="{WA}" target="_blank" rel="noopener">Send on WhatsApp</a></form>
  <div class="hand">{pic('hand', 'A gloved hand holding a card with your message')}<p class="msg">Hello Tissora, we would like to plan an event.</p></div>
</section>
</main>
<footer class="foot"><p class="giant" aria-hidden="true">Tissora</p>{ORN}
  <div class="cols"><div><h2>Write or call</h2><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><a href="tel:+917096092374">+91 70960 92374</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></div>
  <div><h2>Visit</h2><a href="{MAP}" target="_blank" rel="noopener">1006, I Square Corporate Park, Science City Road, behind Marengo CIMS Hospital, Ahmedabad</a><p>9 AM to 8 PM</p></div>
  <div><h2>Look around</h2>{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</div></div></footer>
</body>
</html>
'''
sys.path.insert(0, '/Users/akashdehingia/Chiru/2026-12-tissora/WORK')
src = open('/Users/akashdehingia/Chiru/2026-12-tissora/WORK/make_royal.py').read()
box = {}
exec('import math\n' + src[src.index('def arch_points('):src.index('def arch(w, h, rise')], box)
a = box['arch_points'](900, 1600, 420)
html = html.replace('{ARCH}', f'<path class="cover" fill-rule="evenodd" d="M-6 -6H906V1606H-6Z {a}"/><path class="line" d="{a}"/>')
open(OUT, 'w').write(html)
open(OUT.replace('index.html', 'css/torn.css'), 'w').write('.paper { clip-path: polygon(' + torn() + '); }\n')
print('written', len(html))
