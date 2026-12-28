# Tissora Concepts

Website for Tissora Concepts, weddings and events in Ahmedabad. Plain HTML, CSS and JS, no build step.
Preview: https://tissora.enroerp.com (hidden from search engines until launch).

- `index.html` is written by `source/make.py`: change words, services, events and people there.
- `js/symbols.js`: the small moving symbols and the pixel name. `js/site.js`: everything that moves, on one clock.
- `video/reel*.mp4`: the client's own reel (1080x1920, 40 s). HEVC where the browser plays it, H.264 elsewhere, a 720 file only for 2G/3G, data saver or a real freeze. The words beside it follow the film: `acts` in `js/site.js`. The first animated film is `source/film.js`, no longer used.
- The form saves nothing. It writes a WhatsApp message for the visitor to send.
- Before launch: remove `noindex` in `index.html`, `robots.txt` and `.htaccess`.

Fonts: League Gothic, Inter, DM Mono, Nanum Pen Script (SIL OFL). Lenis (MIT). Photos and event clips come from the client's old site.
