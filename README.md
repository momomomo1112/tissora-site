# Tissora Concepts

Website for Tissora Concepts, event design and production in Ahmedabad: corporate events, private parties, live evenings, destination events and weddings. Plain HTML, CSS and JS, no build step.
Preview: https://tissora.enroerp.com (hidden from search engines until launch).

- `index.html` is written by `source/make_ivory.py`: change words, events, services and people there.
- `js/ivory.js`: the film that follows the scroll, the walk through the palace arches (one small WebGL picture layer), the drifting pictures, the WhatsApp message.
- `css/ivory.css`: the look.
- `video/`: the client's own reel, silent, 972x1728. Landing: `start.mp4` plays at once, then `scroll-hevc.mp4`, `scroll.mp4` (H.264) or `scroll-720.mp4` (slow connections) follow the scroll, forward and back; they have a key picture every 8 frames. Do not let those play by themselves: Chrome drops to 30 frames a second. `film*.mp4` play in the film section.
- The event and service pictures are stand-ins made with an image model, recropped. Swap them for real event photos as soon as there are some: same names in `img/` and `img/rooms/`. The founders are real photos.
- The form saves nothing. It writes a WhatsApp message for the visitor to send.
- Before launch: remove `noindex` in `index.html`, `robots.txt` and `.htaccess`.

Fonts: Italiana, Imperial Script, Della Respira (SIL OFL). Lenis (MIT).
