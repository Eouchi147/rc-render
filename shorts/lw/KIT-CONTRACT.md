# The drawing kit for batch 18 (engine-lw): contract for everyone who builds or uses it

Frame 1080 x 1920, 30 fps, drawn by stepping `seek(t)`. The engine is shorts/engine-lw (a copy of shorts/engine: read its kit.js, it is short).
A film is `shorts/films/<id>/film.js` defining `function FILM() { return { pal, scenes } }`; see shorts/HOWTO.md section 3 and the twelve films in shorts/films/ (otzi, oldest-wreck, sahura-chamber are good ones).
Look at a film: `bash shorts/lw/still.sh <id>` (contact sheet /tmp/st/<id>.jpg; open it with the Read tool and really look) and `node shorts/lw/thin.mjs <id>` (miss 0, no errors, no long thin runs). Both exist already.

## Who owns which file (nobody edits another owner's file)
- K1: engine-lw/page.html, kit.js, world.js, fmt-atlas.js (formats LF, AC, CT), lw/KIT-core.md
- K2: engine-lw/fmt-water.js (formats WD, WS, DD), lw/KIT-water.md
- K3: engine-lw/fmt-game.js (formats TC, VS, TL), lw/KIT-game.md
- K4: engine-lw/fmt-desk.js (formats JI, FK, POV), lw/KIT-desk.md
- K5: engine-lw/motifs-sea.js, lw/KIT-motifs-sea.md
- K6: engine-lw/motifs-land.js, lw/KIT-motifs-land.md
page.html already loads all of these in that order (kit, world, motifs, formats). A file that needs CSS adds its own <style> from JS.
Globals: each format file adds to one object named after itself (ATLAS, WATER, GAME, DESK); motifs add to `M` (`window.M = window.M || {}`); world.js defines `wmap`. Use `const`/`function` at top level only for those names, everything else inside an IIFE, so files never collide.

## Fixed interfaces (code against these even before the owner has finished)
- `wmap({lat, lon, span, x, y, w, h, land, sea, edge, rivers, grat, a})` -> `{ svg, pt(lat, lon) -> [x, y] }`. A locator map of the real coastline (Natural Earth, public domain) centred on lat/lon; `span` is the degrees of longitude across the box width (0.3 for a bay to 360 for the world); the box defaults to the full frame; `svg` is a string of SVG elements for use inside `svg(...)`; `pt` projects any place into frame pixels for pins, routes and labels. No country borders or country names are drawn by it, ever; labels are written by the film (and the land around Jerusalem is labelled Palestine).
- Motifs: `M.name(x, y, s, o)` -> SVG string, centred on (x, y), about 400 px across at s = 1, good from s 0.3 to 3. `o`: `{c, c2, c3, a, rot, flip}` main colour, second colour, line colour, data-a for the whole group, rotation in degrees, mirror. Flat graphic shapes with one shadow tone, like the jar in films/oldest-wreck/film.js. No faces with expressions, no cartoon eyes, no emoji.
- Kit additions (K1, in kit.js): `badge(series, code, o)` the small series tag every film shows; `ask(lines, o)` the closing question card (last scene, above the captions); `stamp(text, x, y, o)` a rubber-stamp label that hits on a word; `chip(text, x, y, o)` a small label; `LOOK` palettes. Existing pieces (ph, tx, num, svg, box, P, F, C, T, G, blob, verdict, lockup) and all moves stay exactly as they are.

## Layout law (learned the hard way)
- Safe area for anything that must be read: x 56 to 1024, y 160 to 1290. Captions live at y 1318 to 1450 from the left edge (up to two rows): nothing readable there. Below y 1560 and right of x 960 under y 1100 the apps draw their own buttons: background art only.
- Something is on screen from the first frame of every scene. No scene waits for a word with an empty frame. Run the thin check.
- Words never sit on a busy edge or a face. Big number, then air, then its unit line (y + about 0.99 x size).
- One idea per scene, drawn large. Off-centre compositions, a limited palette per film (bg, ink, hot, plus two material colours), real proportions in diagrams, labels on the things themselves. With the sound off, any still should explain itself.
- Motion follows the voice: things draw, rise or count when their word is said (`@word`), finish within about a second, and nothing moves without a reason. Scenes change at least every 6 to 8 seconds; long beats get two scenes (`at: '@word'`).
- Every film ends with: the verdict scene (`verdict(level, {q, sub})`), then a last scene carrying the viewer's question (`ask`), then the lockup (automatic).
- The first scene: the hook text huge, the series badge, and the single most striking image of the film. It has to work as a thumbnail.

## What a format owner delivers
1. The format's pieces as functions in the owner's file, each small and composable (they return HTML or SVG strings like the kit's own pieces), plus 3 or 4 palettes per format so films of one series are siblings, not twins.
2. One finished exemplar film.js per format (the films named in your task), checked as stills over the whole length, thin check clean, `miss` 0.
3. The format's page in lw/KIT-<name>.md: each function with its arguments in one line and a 5 to 15 line example, the palettes, the scene plan of the exemplar beat by beat, and the mistakes to avoid. A fork that has never seen your code must be able to draw a new film of the format from this page and the exemplar in a few minutes.
