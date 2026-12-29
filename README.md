# Tissora Concepts

Website for Tissora Concepts, event design and production in Ahmedabad: corporate events, private parties, live evenings, destination events and weddings. Plain HTML, CSS and JS, no build step.
Preview: https://tissora.enroerp.com (hidden from search engines until launch).

- `index.html` is written by `source/make_ivory.py`: change words, events, services and people there.
- `js/ivory.js`: the walk through the palace arches (one small WebGL picture layer), the drifting pictures, the film, the message on the card.
- `css/ivory.css`: the look. `css/torn.css` is written by `make_ivory.py` (the torn paper edge).
- `video/film*.mp4`: the client's own reel, silent, 972x1728. HEVC where it plays, H.264 elsewhere, 720 only for 2G/3G, data saver or a real freeze.
- The event and service pictures, the gold frame, the seal and the gloved hand were made with an image model. Swap them for real event photos as soon as there are some: same names in `img/` and `img/rooms/`.
- The form saves nothing. It writes a WhatsApp message for the visitor to send.
- Before launch: remove `noindex` in `index.html`, `robots.txt` and `.htaccess`.

Fonts: Italiana, Imperial Script, Della Respira (SIL OFL). Lenis (MIT).
