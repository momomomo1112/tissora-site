"""Writes site/index.html. Words and lists live here."""
R='/Users/akashdehingia/Chiru/2026-12-tissora/site/'
WA='https://wa.me/917096092374'
def s(name,cols,extra=''): return f'<canvas class="s {extra}" data-s="{name}" data-c="{cols}" aria-hidden="true"></canvas>'
def vid(n,alt): return f'<video data-src="/video/{n}-hd.mp4" poster="/video/{n}-hd.jpg" muted loop playsinline preload="none" aria-label="{alt}"></video>'
def pic(n,alt): return f'<img src="/img/{n}.webp" alt="{alt}" loading="lazy">'
box='<i></i><i></i><i></i><i></i>'
nav=[('home','Home','marigold','ink,gold,ink'),('services','Services','leaves','ink,ink'),('events','Events','knot','ink,ink'),('people','People','eye','ink,white,ink')]
services=[
('Wedding planning','The whole wedding, from the first list to the last goodbye.',['Event schedule','Vendor management','Coordination on the day','Celebrations made for you'],vid('wedding','A couple under a flower mandap'),'pink'),
('Wedding décor and design','A look that belongs to you, drawn first and then built.',['Moodboards','Themes and styling','Flowers','Turning a venue around'],pic('arch','A tall arch of white flowers'),'gold'),
('Event production','Everything technical, tested before the doors open.',['Stage','Sound and lighting','LED walls','A team on site'],vid('stage','A corporate stage with a blue screen'),'blue'),
('Destination weddings','You choose the place. We get everyone and everything there.',['Finding the place','Venue coordination','Guest travel and stays','The full event, run by us'],pic('sea','A mandap by the sea'),'green'),
('Fabrication and custom structures','If it does not exist yet, we make it.',['Entrance gates','Arches','Stage structures','CNC pieces'],vid('door','A doorway hung with marigolds'),'blush'),
('Artists and entertainment','The people who get everyone dancing.',['Artist bookings','Celebrity performances','DJs','Live acts'],pic('lights','Stage lights over an empty stage'),'gold'),
('Hospitality and guests','Every guest met, housed and looked after.',['Welcome desk','Rooms','Transport','Help through the event'],vid('dinner','A garden dinner under lanterns'),'green'),
]
events=[
('Twilight Mandap Sanctuary','Wedding décor and design',['Wedding','Décor'],vid('wedding','The mandap at dusk'),'mandap.mp4','blue'),
('Evening Reception Pavilion','Hospitality and guest management',['Reception','Hosting'],vid('dinner','The reception garden'),'pavilion.mp4','ink'),
('Custom Entrance and Lighting','Fabrication and structures',['Gate','Lighting'],vid('door','The marigold entrance'),'entrance.mp4','gold'),
('Large-Scale Corporate Stage','Corporate events',['Corporate','Stage'],vid('stage','The corporate stage'),'stage.mp4','pink'),
]
people=[('dhruv','Dhruv Arvindkumar Modi','Co-founder and managing director','MBA in business analytics','+91 70960 92374','917096092374'),('madhav','Madhav Shivratan Chandak','Co-founder','BCom Honours','+91 92652 53130','919265253130'),('dipak','Dipak Jayesh Chaturvedi','Co-founder','MBA in event management','+91 73834 07598','917383407598')]
values=[('Creativity and innovation','gold','ink','sun','pink,gold','pink'),('Attention to detail','pink','white','eye','white,gold,ink','ink'),('Quality and excellence','green','ink','daisy','white,gold','pink'),('Client first','blue','ink','heart','pink','cream'),('Integrity and transparency','blush','ink','rings','ink,blush','blush'),('Seamless execution','ink','white','hourglass','gold,pink','green')]
def folder(i,e):
    n,c,t,m,f,col=e
    return f'''<article class="folder f-{col}"><div class="tab"><svg viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 56V6Q0 0 6 0H226Q236 0 242 7L286 50Q292 56 300 56Z"/></svg><span>{s('bars','cur,cur')}Event {i+1:02d}</span></div>
<div class="inside"><div class="words"><h3>{n}</h3><p>{c}</p><ul>{''.join(f'<li>{x}</li>' for x in t)}</ul></div><figure class="pick-box">{m}{box}<figcaption>{f}</figcaption></figure></div></article>'''
def service(i,e):
    n,d,l,m,col=e
    return f'''<li class="slot"><article class="svc c-{col}"><div class="txt"><h3>{n}</h3><p>{d}</p><ol>{''.join(f'<li><b>{k+1:02d}</b>{x}</li>' for k,x in enumerate(l))}</ol></div><figure>{m}</figure></article></li>'''
def person(i,p):
    k,n,r,d,t,w=p
    return f'''<li><figure class="polaroid" data-drag data-say="Drag me">{pic(k,n)}<figcaption>{k}</figcaption></figure><h3>{n}</h3><p>{r}<br>{d}</p><a href="tel:+{w}">{t}</a></li>'''
wave='M0 100 V60 '+' '.join(f'Q{x+w*0.04:.1f} {60-h:.0f} {x+w/2:.1f} {60-h:.0f} Q{x+w*0.96:.1f} {60-h:.0f} {x+w:.1f} 60' for x,w,h in [(0,120,44),(120,170,60),(290,110,40),(400,180,60),(580,130,46),(710,170,60),(880,120,42)])+' V100Z'
pill='M46 6 Q78 -3 100 7 Q122 -3 150 6 Q194 6 194 50 Q194 94 150 94 Q122 103 100 93 Q78 103 46 94 Q6 94 6 50 Q6 6 46 6Z'
pills=[('Home','#home','blue'),('Services','#services','gold'),('Events','#events','green'),('People','#people','pink'),('Contact','#contact','blush'),('WhatsApp',WA,'cream')]
html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#ffffff">
<title>Tissora Concepts, weddings and events in Ahmedabad</title>
<meta name="description" content="Tissora Concepts plans, decorates and runs weddings and events from Ahmedabad.">
<link rel="icon" href="/img/icon.svg">
<link rel="preload" href="/fonts/LeagueGothic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script src="/js/first.js"></script>
<script type="module" src="/js/site.js"></script>
</head>
<body>
<div class="load" aria-hidden="true"><span>Tis</span><b>0</b><span>sora</span><i></i></div>
<header class="bar"><a class="logo" href="#home" aria-label="Tissora, home">{s('marigold','gold,orange,pink')}</a>
<nav aria-label="Main">{''.join(f'<a href="#{i}" data-c="{c}">{s(sy,"cur,cur,cur")}{n}</a>' for i,n,sy,c in nav)}</nav>
<div class="right">{''.join(f'<a class="face" href="#people" data-say="{p[0]}" aria-label="{p[1]}"><img src="/img/{p[0]}.webp" alt=""></a>' for p in people)}<a class="cta" href="#contact" data-say="Say hello">{s('heart','cur')}Contact</a><button class="menu" type="button" aria-expanded="false">Menu<i></i></button></div></header>
<div class="sheet" hidden>{''.join(f'<a class="pill c-{c}" href="{u}"><svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="{pill}"/></svg><span>{n}</span></a>' for n,u,c in pills)}</div>
<main>
<section class="open" id="home"><div class="stage">
  <canvas class="ruler" aria-hidden="true"></canvas>
  <div class="desk">
    <p class="clock" data-m="0,-1.1">Ahmedabad <time></time></p>
    <p class="hello" data-m="0,-1.35">we are<svg viewBox="0 0 90 14" aria-hidden="true"><path d="M4 5Q40 0 86 4M10 9Q44 5 78 8M20 13Q46 10 70 12"/></svg></p>
    <p class="note n1" data-m="-.55,-1.5" data-drag data-say="Drag me">Weddings, big and small</p>
    <p class="note n2" data-m=".55,-1.7" data-drag data-say="Drag me">Company events too</p>
    <h1 class="pick-box word" data-m="0,-1.2"><span class="sr">Tissora</span><svg aria-hidden="true"></svg>{box}</h1>
    <p class="open-now" data-m="0,-1.1"><i></i><span>Open 9 AM to 8 PM</span></p>
    <p class="line" data-m="0,-1">We plan {s('marigold','gold,orange,pink')} celebrations<br>and run the whole {s('diya','pink,gold,cream')} day.</p>
    <a class="go" href="#contact" data-m="0,-.9" data-say="Say hello">{s('fan','ink,pink','tile t-blue')}Plan an event</a>
    <div class="name p1" data-m="-.9,-.8"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M32 3L3 12L16 17L20 31Z"/></svg><span>5+ years</span></div>
    <div class="name p2" data-m=".9,-1"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 3L31 13L17 17L12 31Z"/></svg><span>Ahmedabad</span></div>
    <a class="bubble b1" href="#people" data-m="-1,-1.5" data-say="Dhruv"><img src="/img/dhruv.webp" alt="Dhruv"></a>
    <a class="bubble b2" href="#people" data-m="1,-1.3" data-say="Dipak"><img src="/img/dipak.webp" alt="Dipak"></a>
  </div>
  <div class="side words" aria-hidden="true"><span class="tall"><i>We</i></span><span class="tall"><i class="act">plan</i></span></div>
  <div class="side wall" aria-hidden="true"><canvas></canvas></div>
  <div class="reel" data-say="Scroll"><video id="film" poster="/video/reel.jpg" muted loop playsinline preload="auto" aria-label="The Tissora film: planning with a couple, a flower-lined venue, a welcome with folded hands, a white mandap, dancers on a stage and fireworks"></video><p class="reel-bar"><span>tissora.mp4</span><span>Scroll to play</span><span><i></i>Rec</span></p></div>
  <button class="sound" type="button" aria-pressed="false" data-say="Listen">Sound on</button>
</div></section>

<section class="work" id="services">
  <svg class="wave" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="{wave}"/></svg>
  <h2 class="tall big"><span>This is</span> <span>the work</span> <span>we <em>{vid('wedding','')}</em> do</span></h2>
  <ol class="stack">{''.join(service(i,e) for i,e in enumerate(services))}</ol>
</section>

<section class="events" id="events">
  <p class="hello">take a look<svg viewBox="0 0 90 14" aria-hidden="true"><path d="M4 5Q40 0 86 4M10 9Q44 5 78 8M20 13Q46 10 70 12"/></svg></p>
  <h2 class="tall">Selected celebrations</h2>
  <p class="note n3" data-drag data-say="Drag me">Keep scrolling. Each folder opens over the last one.</p>
  <div class="folders">{''.join(folder(i,e) for i,e in enumerate(events))}</div>
</section>

<section class="people" id="people">
  <p class="pick-box tag-box"><span>hello</span>{box}</p>
  <p class="talk">Tissora is <span class="nb">Dhruv {pic('dhruv','').replace('<img','<img class="in"')},</span> <span class="nb">Madhav {pic('madhav','').replace('<img','<img class="in"')}</span> and <span class="nb">Dipak {pic('dipak','').replace('<img','<img class="in"')}.</span> We bring over <span class="nb">five years {s('sun','gold,pink')}</span> of events, and we care about the <span class="nb">small things {s('eye','ink,gold,ink')}</span> as much as the <span class="nb">big day {s('heart','pink')}.</span></p>
  <ul class="faces">{''.join(person(i,p) for i,p in enumerate(people))}</ul>
  <ul class="tags" aria-label="What we care about">{''.join(f'<li><span class="c-{c} i-{i}">{n}</span>{s(sy,co,"tile t-"+bg)}</li>' for n,c,i,sy,co,bg in values)}</ul>
</section>

<section class="contact" id="contact">
  <div class="top"><button class="mascot" type="button" data-say="Poke me" aria-label="A marigold with eyes"><canvas width="560" height="560" aria-hidden="true"></canvas></button>
  <div><h2 class="tall">Let’s celebrate</h2><p>Tap what you need. We’ll write the message, you press send.</p>
  <form class="ask"><fieldset><legend class="sr">What do you need?</legend>{''.join(f'<label><input type="checkbox" value="{e[0].replace('Hospitality and guests','Guest hospitality')}"><span>{e[0]}</span></label>' for e in services)}</fieldset>
  <div class="row"><label>When<input name="when" type="text" placeholder="February 2027" autocomplete="off"></label><label>Where<input name="where" type="text" placeholder="Udaipur" autocomplete="off"></label></div></form></div></div>
  <div class="panel"><canvas aria-hidden="true"></canvas>
    <div class="comment"><img src="/img/dhruv.webp" alt=""><div><b>Dhruv</b><p class="msg">Hello Tissora, I’d like to plan an event.</p></div></div>
    <a class="shout" href="{WA}" target="_blank" rel="noopener" data-say="WhatsApp">{s('knot','gold,pink','tile t-pink')}<span class="tall">Say hello</span>{s('knot','gold,pink','tile t-pink')}</a>
  </div>
</section>
</main>
<footer class="foot">
  <svg class="foot-name" aria-hidden="true"></svg><h2 class="sr">Tissora Concepts</h2>
  <p><a href="mailto:tissoraconcepts@gmail.com">tissoraconcepts@gmail.com</a><br><a href="tel:+917096092374">+91 70960 92374</a><br>Every day, 9 AM to 8 PM</p>
  <p><a href="https://www.google.com/maps/search/?api=1&amp;query=1006%2C%20I%20Square%20Corporate%20Park%2C%20Science%20City%20Road%2C%20Ahmedabad" target="_blank" rel="noopener">1006, I Square Corporate Park, Science City Road, behind Marengo CIMS Hospital, Ahmedabad</a></p>
  <div class="pills">{''.join(f'<a class="pill c-{c}" href="{u}"><svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="{pill}"/></svg><span>{n}</span></a>' for n,u,c in pills)}</div>
</footer>
</body>
</html>
'''
html=html.replace('Every day, 9 AM to 8 PM','9 AM to 8 PM')
open(R+'index.html','w').write(html)
