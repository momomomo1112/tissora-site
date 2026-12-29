# Tissora Events

Website for Tissora Events, event design and production in Ahmedabad: corporate events, private parties, live evenings, destination events and weddings. Plain HTML, CSS and JS, no build step.
Preview: https://tissora.enroerp.com (hidden from search engines until launch).

- `index.html` is written by `source/make_ivory.py`: change words, events, services and people there.
- `js/ivory.js`: the landing film that follows the scroll, the walk through the arches (one small WebGL picture layer), the six services that stop, open and stack, the WhatsApp message.
- `css/ivory.css`: the look.
- `video/`: all cut from the client's own reel, silent. Landing: `start*.mp4` plays at once, then the whole film follows the scroll, forward and back: `scroll*` (upright) on phones, `wide*` (reframed shot by shot) on laptops, with a key picture every 8 frames. Do not let those play by themselves: Chrome drops to 30 frames a second. `do-*.mp4`: moving clips for the six services, saved at 60 frames a second for the same reason. `film*.mp4`: the film section.
- The event and service pictures are stand-ins made with an image model, recropped. Swap them for real event photos as soon as there are some: same names in `img/` and `img/rooms/`. The founders are real photos.
- The form saves nothing. It writes a WhatsApp message for the visitor to send.
- Before launch: remove `noindex` in `index.html`, `robots.txt` and `.htaccess`.

Fonts: Italiana, Imperial Script, Della Respira (SIL OFL). Lenis (MIT).
