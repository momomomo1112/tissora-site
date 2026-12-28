# Tissora Concepts

Website for Tissora Concepts, weddings and events in Ahmedabad. Plain HTML, CSS and JS, no build step.
Preview: https://tissora.enroerp.com (hidden from search engines until launch).

- `index.html` is written by `source/make.py`: change words, services, events and people there.
- `js/symbols.js`: the small moving symbols and the pixel name. `js/site.js`: everything that moves, on one clock.
- `video/tissora.mp4`: the opening film, 20 s, no sound. Drawn in code by `source/film.js`; `source/shoot.cjs` films it.
- The form saves nothing. It writes a WhatsApp message for the visitor to send.
- Before launch: remove `noindex` in `index.html`, `robots.txt` and `.htaccess`.

Fonts: League Gothic, Inter, DM Mono, Nanum Pen Script (SIL OFL). Lenis (MIT). Photos and event clips come from the client's old site.
