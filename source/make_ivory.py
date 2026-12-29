"""Writes the ivory site's index.html. Every word, event, service and person lives here."""
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else '/Users/akashdehingia/Chiru/2026-12-tissora/site/index.html'
WA = 'https://wa.me/917096092374'
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=1006%2C%20I%20Square%20Corporate%20Park%2C%20Science%20City%20Road%2C%20Ahmedabad'

# picture, script word (only the welcome has one), name, line
rooms = [
    ('hall', 'Creating', 'Experiences', 'Luxury weddings, social and corporate events from Ahmedabad.'),
    ('corporate', '', 'Corporate events', 'Conferences, brand launches, gala dinners and business celebrations.'),
    ('private', '', 'Private parties', 'Birthdays, anniversaries, engagements and intimate gatherings.'),
    ('live', '', 'Live evenings', 'Artists, celebrity performances and DJs.'),
    ('lake', '', 'Destination weddings', 'We help you choose the place, then plan the venue, the travel and the wedding.'),
    ('wedding', '', 'Weddings', 'Planning, décor, production and every function in between.'),
]
# from, to (seconds in the film), words that stand beside the doorway
beats = [(1.4, 5.0, 'Planning', 'The concept, the moodboard and the schedule.'),
         (5.4, 9.9, 'Fabrication', 'Entrance gates, arches and custom structures.'),
         (10.3, 16.2, 'Hospitality', 'Your guests, welcomed and looked after.'),
         (21.6, 29.8, 'Décor', 'Flowers, styling and the whole room transformed.'),
         (30.2, 36.2, 'Entertainment', 'Artists, stage, sound and light.')]
# big word, picture, full name, line, list
services = [
    ('Planning', 'plan', 'Wedding planning', 'Your whole wedding, planned around you.', ['Event scheduling', 'Coordination', 'Vendor management', 'Customised celebrations']),
    ('Décor', 'decor', 'Wedding décor and design', 'You see the moodboard first. Then we build it at the venue.', ['Décor concepts and themes', 'Moodboards', 'Floral arrangements', 'Venue transformation']),
    ('Production', 'produce', 'Event production', 'We set up the sound, lights and screens, and stay to run them.', ['Technical production', 'Stage execution', 'Sound and lighting', 'LED installations', 'Management on site']),
    ('Destination', 'destination', 'Destination wedding planning', 'From choosing the place to the last farewell.', ['Destination selection', 'Venue coordination', 'Guest logistics', 'Complete wedding execution']),
    ('Fabrication', 'craft', 'Fabrication and custom structures', 'Made to size for your venue.', ['Entrance gates and arches', 'Stage structures', 'CNC elements', 'Customised installations']),
    ('Artists', 'artists', 'Artist and entertainment management', 'Tell us who you would like to hear. We handle the booking.', ['Artist bookings', 'Celebrity performances', 'DJs', 'Live entertainment']),
    ('Hospitality', 'welcome', 'Hospitality and guest management', 'We receive your guests and help them through the event.', ['Guest welcoming', 'Accommodation', 'Transportation', 'Guest assistance']),
]
about = [
    ('Our story', '<p>Tissora Events was established in 2026 by three people who share a passion for events, design and experiences. We want to bring a fresh perspective to the luxury event industry.</p><p>We believe an event is more than a gathering. It is an experience made of countless details, emotions and carefully chosen moments. Our story is just beginning, and every event is another opportunity to create something extraordinary.</p>'),
    ('Our mission', '<p>To create exceptional celebrations through innovative concepts, personalised planning, sophisticated design and flawless execution, while delivering an extraordinary experience to every client.</p>'),
    ('Our vision', '<p>To establish Tissora Events as a recognised name in the luxury wedding and event industry, known for its distinctive creativity, uncompromising quality and memorable experiences.</p>'),
    ('Our values', '<ul><li>Creativity and innovation</li><li>Attention to detail</li><li>Quality and excellence</li><li>A client-centric approach</li><li>Integrity and transparency</li><li>Seamless execution</li></ul>'),
    ('Who we work with', '<ul><li>Luxury wedding clients</li><li>Destination wedding families</li><li>Corporate organisations and brands</li><li>Private clients hosting premium celebrations</li><li>Anyone who wants a personalised event</li></ul>'),
]
LOGO = 98
people = [('dipak', 'Dipak Jayesh Chaturvedi', 'Founder', 'MBA in event management', '+91 73834 07598', '917383407598'),
          ('madhav', 'Madhav Shivratan Chandak', 'Founder', 'BCom Honours', '+91 92652 53130', '919265253130'),
          ('dhruv', 'Dhruv Arvindkumar Modi', 'Founder', 'MBA in business analytics', '+91 70960 92374', '917096092374')]
nav = [('Home', '#home'), ('Events', '#events'), ('About us', '#about'), ('Services', '#services'), ('Our team', '#team'), ('Contact us', '#contact')]


def head(script, caps, tag='h2'):
    top = f'<span class="script">{script}</span> ' if script else ''
    return f'<{tag} class="head">{top}<span class="caps">{caps}</span></{tag}>'


def pic(n, alt='', lazy=True):
    return f'<img src="/img/{n}.webp?v=8" alt="{alt}" {"loading=lazy" if lazy else ""} decoding="async">'


def panel(i, s):
    n, im, full, line, items = s
    return f'''<article class="panel{' flip' if i % 2 else ''}"><div class="side"><div class="say"><div><h4>{full}</h4><p>{line}</p></div><ul>{''.join(f'<li>{x}</li>' for x in items)}</ul></div></div>
<div class="photo">{pic(im)}<span class="big over" aria-hidden="true">{n}</span></div><h3 class="big">{n}</h3></article>'''


html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#fbfaf7">
<title>Tissora Events, luxury event planning, design and production in Ahmedabad</title>
<meta name="description" content="Tissora Events plans, designs and produces luxury weddings, destination weddings, private parties and corporate events from Ahmedabad, Gujarat.">
<link rel="icon" href="/img/icon.svg">
<link rel="preload" href="/fonts/Italiana.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ImperialScript.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/img/rooms/hall.webp?v=8" as="image">
<link rel="stylesheet" href="/css/ivory.css">
<script src="/js/first.js"></script>
<script type="module" src="/js/ivory.js"></script>
</head>
<body>
<header class="bar"><button class="menu" type="button" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>
<a class="logo" href="#home"><img src="/img/wordmark.png" alt="Tissora Events" width="784" height="{LOGO}"></a>
<div class="right"><a class="tel" href="tel:+917096092374">+91 70960 92374</a><a href="#contact">Plan<span class="long"> an event</span></a></div></header>
<div class="sheet" id="sheet" hidden><nav aria-label="Main">{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</nav><p><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><br><a href="tel:+917096092374">+91 70960 92374</a></p></div>
<main>
<section class="rooms" id="home"><div class="stage">
  <div class="door"><video id="live" muted loop autoplay playsinline preload="auto" poster="/video/start.jpg" src="/video/start.mp4" aria-label="The Tissora film: planning, a flower gate, a welcome, a white mandap, dancers and a palace at night. It moves forward and back as you scroll."></video><video id="scrub" muted playsinline preload="auto" aria-hidden="true"></video></div>
  <canvas aria-hidden="true"></canvas>
  <div class="shade"></div><div class="veil"></div>
  {''.join(f"""<div class="room{' first' if i == 0 else ''}" data-i="{i}">{head(a, b, 'h1' if i == 0 else 'h2')}<p>{c}</p></div>""" for i, (_, a, b, c) in enumerate(rooms))}
  {''.join(f'<div class="beat" data-a="{a}" data-b="{b}"><p class="caps">{n}</p><p>{t}</p></div>' for a, b, n, t in beats)}
  <div class="beat last" data-a="37" data-b="99"><p class="head"><span class="script">Crafting</span> <span class="caps">Memories</span></p><p>Every celebration has a story. We create the experience that brings it to life.</p></div>
  <ol class="dots" aria-label="Kinds of events">{''.join(f'<li><button type="button" data-go="{i}"><span>{b if i else "Welcome"}</span></button></li>' for i, (_, _, b, _) in enumerate(rooms))}</ol>
</div><span class="mark" id="events"></span></section>

<section class="hello" id="about">
  <p class="big-say">Tissora Events is a luxury event planning, design and production company based in Ahmedabad, Gujarat.</p>
  <p class="more">From intimate gatherings to grand destination weddings and large corporate celebrations, we believe every event should tell its own story. We bring creativity, precision and attention to detail to each one, with a concept made for you.</p>
  <dl>{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in about)}</dl>
</section>

<section class="services" id="services">
  <div class="intro">{head('', 'Services')}<p>From the first creative concept to the final execution. Book all seven, or only what you need.</p></div>
  {''.join(panel(i, s) for i, s in enumerate(services))}
</section>

<section class="founders" id="team">
  <div class="intro">{head('', 'Our team')}<p>Three founders. Call any of us directly.</p></div>
  <ul>{''.join(f'<li><div class="face f-{k}">{pic(k, n)}</div><h3>{n}</h3><p>{r}<br>{d}</p><a href="tel:+{w}">{t}</a></li>' for k, n, r, d, t, w in people)}</ul>
</section>

<section class="enquire" id="contact">
  <form class="ask">{head('', 'Contact us')}<p>Fill in what you know so far. It becomes a WhatsApp message you can check and send.</p>
    <div class="grid"><label>Your name<input name="name" autocomplete="name" placeholder="Meera Shah"></label>
    <label>The event<select name="what"><option value="">Choose one</option>{''.join(f'<option>{x}</option>' for x in ['Corporate event', 'Birthday or anniversary', 'Private party', 'Live show', 'Wedding', 'Destination wedding', 'Engagement', 'Something else'])}</select></label>
    <label>When<input name="when" autocomplete="off" placeholder="February 2027"></label><label>Where<input name="where" autocomplete="off" placeholder="Ahmedabad"></label>
    <label class="wide">Anything else<input name="more" autocomplete="off" placeholder="About 200 guests, evening, outdoors"></label></div>
    <a class="btn send" href="{WA}" target="_blank" rel="noopener">Send on WhatsApp</a></form>
  <div class="note"><h3>Your message</h3><p class="msg">Hello Tissora. We would like to plan an event.</p></div>
</section>
</main>
<footer class="foot"><img src="/img/wordmark.png" alt="Tissora Events" width="784" height="{LOGO}" loading="lazy"><p class="motto">Where imagination meets celebration.</p>
  <div class="cols"><div><h2>Write or call</h2><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><a href="tel:+917096092374">+91 70960 92374</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></div>
  <div><h2>Visit</h2><a href="{MAP}" target="_blank" rel="noopener">1006, I Square Corporate Park, Science City Road, behind Marengo CIMS Hospital, Ahmedabad</a><p>9 AM to 8 PM</p></div>
  <div><h2>On this page</h2>{''.join(f'<a href="{u}">{n}</a>' for n, u in nav)}</div></div></footer>
</body>
</html>
'''
open(OUT, 'w').write(html)
print('written', len(html))
