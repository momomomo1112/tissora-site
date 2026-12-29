"""Writes the ivory site's index.html. Every word, event, service and person lives here."""
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else '/Users/akashdehingia/Chiru/2026-12-tissora/site/index.html'
WA = 'https://wa.me/917096092374'
HI = WA + '?text=Hello%20Tissora.%20I%20would%20like%20to%20plan%20an%20event.'
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=1006%2C%20I%20Square%20Corporate%20Park%2C%20Science%20City%20Road%2C%20Ahmedabad'

# picture, script word (only the welcome has one), name, line
rooms = [
    ('hall', 'Beautifully', 'Hosted', 'Tissora Events plans, builds and runs events from Ahmedabad.'),
    ('corporate', '', 'Corporate events', 'Stage, sound, lights and LED walls, with our own team on site.'),
    ('private', '', 'Private parties', 'Birthdays, anniversaries and family dinners.'),
    ('live', '', 'Live evenings', 'We book the artist or DJ, build the stage and light it.'),
    ('lake', '', 'Destination events', 'Venue, travel and rooms, arranged for every guest.'),
    ('wedding', '', 'Weddings', 'All the functions, planned by one team.'),
]
# from, to (seconds in the film), words that stand beside the doorway
beats = [(1.4, 5.0, 'Planning', 'The concept, the moodboard and the schedule.'),
         (5.4, 9.9, 'Fabrication', 'Entrance gates, arches and custom structures.'),
         (10.3, 16.2, 'Hospitality', 'Your guests, welcomed and looked after.'),
         (21.6, 29.8, 'Décor', 'Flowers, styling and the whole room transformed.'),
         (30.2, 36.6, 'Artists', 'Performers, stage, sound and light.')]
# title, picture, line, list
services = [
    ('Planning', 'plan', 'We keep the dates, the budget, the vendors and the running order in one place.', ['Event and wedding planning', 'Destination planning', 'Vendor management', 'Coordination on the day']),
    ('Décor', 'decor', 'You see the moodboard first. Then we build it at the venue.', ['Moodboards and themes', 'Flowers and styling', 'Venue transformation']),
    ('Fabrication', 'craft', 'Gates, stages and panels, made to size for your venue.', ['Entrance gates and arches', 'Stage structures', 'CNC panels and custom pieces']),
    ('Production', 'produce', 'We set up the sound, lights and screens, and stay to run them.', ['Stage and sound', 'Lighting', 'LED walls', 'Management on site']),
    ('Artists', 'artists', 'Tell us who you would like to hear. We handle the booking.', ['Artist bookings', 'Celebrity performances', 'DJs and live acts']),
    ('Hospitality', 'welcome', 'We receive your guests, arrange their rooms and cars, and help them through the event.', ['Welcome desk', 'Rooms and transport', 'Guest assistance']),
]
people = [('dhruv', 'Dhruv Modi', 'Co-founder and managing director', 'MBA in business analytics', '+91 70960 92374', '917096092374'),
          ('madhav', 'Madhav Chandak', 'Co-founder', 'BCom Honours', '+91 92652 53130', '919265253130'),
          ('dipak', 'Dipak Chaturvedi', 'Co-founder', 'MBA in event management', '+91 73834 07598', '917383407598')]
nav = [('Events', '#events'), ('What we do', '#services'), ('The film', '#film'), ('The founders', '#founders'), ('Plan an event', '#enquire')]


def head(script, caps, tag='h2'):
    top = f'<span class="script">{script}</span> ' if script else ''
    return f'<{tag} class="head">{top}<span class="caps">{caps}</span></{tag}>'


def pic(n, alt='', lazy=True):
    return f'<img src="/img/{n}.webp?v=9" alt="{alt}" {"loading=lazy" if lazy else ""} decoding="async">'


def letters(w):
    return ''.join(f'<i>{c}</i>' for c in w)


def panel(i, s):
    n, im, line, items = s
    return f'''<article class="panel{' flip' if i % 2 else ''}"><div class="inner"><div class="side"><div class="say"><p>{line}</p><ul>{''.join(f'<li>{x}</li>' for x in items)}</ul></div></div>
<div class="photo"><div class="pic">{pic(im)}</div><div class="clip"><video muted loop playsinline preload="none" data-src="/video/do-{im}.mp4" aria-hidden="true"></video></div><span class="big over" aria-hidden="true">{letters(n)}</span></div><h3 class="big" aria-label="{n}"><span aria-hidden="true">{letters(n)}</span></h3></div></article>'''


html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#fbfaf7">
<title>Tissora Events, event design and production in Ahmedabad</title>
<meta name="description" content="Tissora Events designs, builds and hosts corporate events, private parties, live evenings, destination events and weddings from Ahmedabad.">
<link rel="icon" href="/img/icon.svg">
<link rel="preload" href="/fonts/Italiana.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ImperialScript.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/ivory.css">
<script src="/js/first.js"></script>
<script type="module" src="/js/ivory.js"></script>
</head>
<body>
<header class="bar"><button class="menu" type="button" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>
<a class="logo" href="#home"><img src="/img/wordmark.png" alt="Tissora Events" width="784" height="98"></a>
<div class="right"><a class="tel" href="tel:+917096092374">+91 70960 92374</a><a href="#enquire">Plan<span class="long"> an event</span></a></div></header>
<div class="sheet" id="sheet" hidden><nav aria-label="Main">{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</nav><p><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><br><a href="tel:+917096092374">+91 70960 92374</a></p></div>
<main>
<section class="rooms" id="home"><div class="stage">
  <div class="door"><video id="live" muted loop autoplay playsinline preload="auto" aria-label="The Tissora film: planning, a flower gate, a welcome, a white mandap, dancers and a palace at night. It moves forward and back as you scroll."><source media="(max-width: 820px), (max-aspect-ratio: 1/1)" src="/video/start.mp4" type="video/mp4"><source src="/video/start-wide.mp4" type="video/mp4"></video><video id="scrub" muted playsinline preload="auto" aria-hidden="true"></video></div>
  <canvas aria-hidden="true"></canvas>
  <div class="shade"></div><div class="veil"></div>
  {''.join(f"""<div class="room{' first' if i == 0 else ''}" data-i="{i}">{head(a, b, 'h1' if i == 0 else 'h2')}<p>{c}</p></div>""" for i, (_, a, b, c) in enumerate(rooms))}
  {''.join(f'<div class="beat" data-a="{a}" data-b="{b}"><p class="caps">{n}</p><p>{t}</p></div>' for a, b, n, t in beats)}
  <ol class="dots" aria-label="Kinds of events">{''.join(f'<li><button type="button" data-go="{i}"><span>{b if i else "Welcome"}</span></button></li>' for i, (_, _, b, _) in enumerate(rooms))}</ol>
</div><span class="mark" id="events"></span></section>

<section class="hello" id="hello"><p class="big-say">We are an event company in Ahmedabad. We plan the event, build the set, run the stage and look after your guests.</p></section>

<section class="services" id="services">
  <div class="intro">{head('', 'What we do')}<p>Book us for all six, or only the one you need.</p></div>
  <div class="stack">{''.join(panel(i, s) for i, s in enumerate(services))}</div>
</section>

<section class="film" id="film">
  <div class="film-say">{head('', 'The film')}<p>Forty seconds of one celebration: the planning, the gate, the welcome, the décor and the dancers.</p></div>
  <div class="reel"><video id="film-v" poster="/video/film.jpg" muted loop playsinline preload="none" aria-label="A film: planning with a couple, a flower gate, a welcome, a white mandap, dancers on a stage and a palace at night"></video></div>
</section>

<section class="founders" id="founders">
  <div class="intro">{head('', 'The founders')}<p>Call any of us directly.</p></div>
  <ul>{''.join(f'<li><div class="face f-{k}">{pic(k, n)}</div><h3>{n}</h3><p>{r}<br>{d}</p><a href="tel:+{w}">{t}</a></li>' for k, n, r, d, t, w in people)}</ul>
</section>

<section class="enquire" id="enquire">
  <form class="ask">{head('', 'Plan an event')}<p>Fill in what you know so far. We write the message on the card, you send it on WhatsApp.</p>
    <div class="grid"><label>Your name<input name="name" autocomplete="name" placeholder="Meera Shah"></label>
    <label>The event<select name="what"><option value="">Choose one</option>{''.join(f'<option>{x}</option>' for x in ['Corporate event', 'Birthday or anniversary', 'Private party', 'Live show', 'Destination event', 'Wedding', 'Something else'])}</select></label>
    <label>When<input name="when" autocomplete="off" placeholder="February 2027"></label><label>Where<input name="where" autocomplete="off" placeholder="Ahmedabad"></label>
    <label class="wide">Anything else<input name="more" autocomplete="off" placeholder="About 200 guests, evening, outdoors"></label></div>
    <a class="btn send" href="{WA}" target="_blank" rel="noopener">Send on WhatsApp</a></form>
  <div class="hand">{pic('hand', 'A gloved hand holding a card with your message')}<p class="msg">Hello Tissora. We would like to plan an event.</p></div>
</section>
</main>
<footer class="foot"><img src="/img/wordmark.png" alt="Tissora Events" width="784" height="98" loading="lazy">
  <div class="cols"><div><h2>Write or call</h2><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><a href="tel:+917096092374">+91 70960 92374</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></div>
  <div><h2>Visit</h2><a href="{MAP}" target="_blank" rel="noopener">1006, I Square Corporate Park, Science City Road, behind Marengo CIMS Hospital, Ahmedabad</a><p>9 AM to 8 PM</p></div>
  <div><h2>On this page</h2>{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</div></div></footer>
<a class="wa" href="{HI}" target="_blank" rel="noopener" aria-label="Chat with Tissora on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg><span>Chat on WhatsApp</span></a>
</body>
</html>
'''
open(OUT, 'w').write(html)
print('written', len(html))
