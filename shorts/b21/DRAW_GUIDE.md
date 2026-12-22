# Batch 21: how to draw a film (engine-sky)

You write `shorts/films/<id>/film.js` for a script that is already fact-checked. `script.json` has the words, `notes.md` has the drawing ideas and the exact
numbers and places. The owner's words: "The visuals need to be extremely clear and beautiful." People watch on a phone, often without sound, and decide in
one second whether to stay. Everything here is drawn in code: flat crisp shapes, few colours, very big type. Nothing on screen may claim more than the script says.

Loop: write film.js, then from `/home/user/rc-render/shorts`:
```
python3 provisional.py films/<id>          # stand-in timing from the script (again whenever script.json changes)
bash tools/still.sh <id>                   # contact sheet /tmp/st/<id>.jpg, full frames /tmp/st/<id>/NN.jpg (two a scene)
bash tools/still.sh <id> 1.5,4,9.2 3       # exact times, 3 columns
node b21/check.mjs <id>                    # must end with 0 faults
```
LOOK at the sheet with the Read tool, then at the weakest frames at full size, and fix. Do this at least twice. The checker finds overlaps, it does not find ugly.
Worked examples to read first: `films/x21-example/film.js` (a whole short film with comments), `films/x21-sky`, `x21-geo`, `x21-earth`, `x21-info`, `x21-diag` (every piece once).

## 1. The file
```
function FILM() {
  const M = world({...});                    // build maps and star charts first, so other pieces can ask them for points
  return { tag: 'The Day', pal: { bg, ink, hot, cap, capink, caphot }, scenes: [
    { b: 0, tr: 'slab', bg, ink, hot, html: '...' + '...', ev: [['@word', 'figure']] }, ... ] };
}
```
- `tag`: the series name exactly as in script.json (drawn small at top left through the whole film).
- `pal`: page colours. `cap` is the caption slab, `capink` its words, `caphot` the word being spoken (must read on `cap`).
- `b`: the beat (0 is the first). A scene starts when its beat starts. `at: '@word'` starts it on a word of that beat: use it to give a long beat two or three pictures.
- `bg, ink, hot`: change the colours for this scene. `tr`: `slab` (leaning wipe, the house move), `push` (up), `side`, `zoom` (circle, `zx`, `zy`), `cut`.
- `ev`: notes for the music at a moment: `figure` (a number lands), `thud`, `low`, `verdict`, `tap`. One or two a scene at most, on real moments.
- `html`: strings joined with +. Later or higher `z` is in front. Pieces sit at z 0 (sky), 1 to 4 (pictures), 4 (type), 6 to 8 (pins, labels), 20 (stamp).
- One map or chart can be used in several scenes. Keep `html` pure: no Math.random, no Date. `seed(n)` then `rnd()` gives repeatable chance.

## 2. Time
A time is `+0.4` (seconds after the scene starts), `+-0.4` (already under way when the scene appears), `@word` (when it is spoken), `@word#2` (second time in the beat),
`@word-0.2`, `^-1` (before the scene ends), and `~0.3` after any of them adds an offset. The word must be in that scene's beat, written as SHOWN: `{4,800|...}` is `@4,800`; case,
full stops, commas and a final 's do not matter. A wrong word shows as "missing" in the checker.
Land things a touch early: `@word-0.15`. The first frame of every scene must already have something big on it: give the main picture no delay, or `+-0.4`.

Moves go in the `a` argument (or `data-a="..."`): `'kind time length numbers; kind time length ...'`
fade, fadeo, up (out of a mask), rise [px], left [px, minus from the left], move x y, fall x y turn, turn deg, unturn deg, pop, scale from to, grow (from the ground, needs
`data-o="50% 100%"`), growx, draw (a line draws itself), wr wl wu wd (wipe in from left, right, bottom, top), wo (wipe out), fill colour, hit (shake), count.
Loops in `data-l="..."`: `spin deg/s`, `drift x y`, `bob x y speed`, `pulse speed`, `kb` (slow zoom).
Anything else that must move: `live((node, t, at, dur) => {...})` returns an attribute for an element; it runs every frame with t in seconds since the scene began and `at('@word')` for a cue.
It must depend on t only. Example: `` `<circle r="20" fill="var(--hot)"${live((n, t) => { n.setAttribute('cx', 200 + 60 * Math.sin(t)); })} cy="700"/>` `` inside `svg(...)`.

## 3. The frame (1080 x 1920)
- Type and everything that matters: x 40 to 1040, y 160 to 1290. The tag sits at y 96 to 146. Captions own y 1318 to 1490. The apps cover everything below 1560 and the right edge below 1000 a little.
- Grounds, seas, maps, trunks and cores run on to y 1920: never stop a picture at 1300 with a bare band under it.
- Type sizes: headline 150 to 260, numbers 200 to 560, labels 48 to 90, nothing under 30. Lines 4 px or more, main lines 8 to 16.

## 4. Kit pieces (all return strings)
- `tx(lines, x, y, size, {k, at, c, each, out, r, rot, lh, z})` type; each line rises from a mask. `k: 'c'` heavy condensed (headlines), `'n i'` serif italic (dates, asides), `'s'` plain. y is the top. A line of `'c'` is about 0.42 x size per letter wide:
  8 letters at 250 is 840 px. `tx(['Then', 'the sea'], 56, 165, 170, { k: 'c', at: '+0' })`
- `num(from, to, x, y, size, {at, d, year: 1, dec, suf})` a counting number. Subtitle under it at y + size x 0.99. `year: 1` drops the comma.
- `svg(...)` wraps shapes: `P(d, stroke, width, a)`, `F(d, fill, a)`, `C(x, y, r, fill, a)`, `G(inner, a, attrs)`, `blob(points, k, closed)` a smooth hand-cut outline. `box(x, y, w, h, colour, a)`.
- `tt(text, x, y, size, {k, al: 'l'|'m'|'r', c, halo, at, rot})` a label INSIDE `svg(...)`; y is the baseline. `label(...)` is the same, ready to stand on its own. `halo: '#0B1026'` lifts it off a busy ground.
- `ph(name, x, y, w, h, {clip, kb: [from, to, dx, dy], pos, f, blend, a, cr: 1})` a photo from pics/; `card(name, x, y, w, h, {rot, at, cr})` the same as a white-bordered print dropped on the page, credit underneath. Always show the credit.
- `verdict(level, {q, sub, sat, size})` the last-but-one scene of every film: the seven-rung ladder. `q` is the question (up to about 34 letters), `sub` a short line under the grade (up to about 26 letters, or two lines). The grade lands when the voice says its first word.

### Series devices
- `stamp(word, x, y, size, {at, c, rot, fill})` a rubber stamp slams in, centred on x, y. Colour follows the grade (green, blue, amber, red). `stamp(['Ruled', 'out'], 560, 840, 260, { at: '@ruled' })`. It may cross other type on purpose. Use it with, not instead of, `verdict`.
- `choice(y, {a: 'True', b: 'Not', at, h, size})` two leaning slabs, green and red, full width, about y 860; `timer(x, y, r, {at, d, mark})` a ring that drains while it counts 3, 2, 1, best over the gap: `choice(900, { at: '@true-0.2' }) + timer(560, 860, 110, { at: '@lock' })`. Answers up to about 7 letters.
- `clock(x, y, r, '10:02', {at, turns})` hands sweep to a time. Colours: ink, face, c.
- `receipt([['Ash fall', '30 cm', '@ash'], ...], {head, x, y, w, total: true})` a till receipt that prints; label up to 14 letters, value up to 9.
- `meter(x, y, w, label, {v, to: [['@cue', 0.9]], c, at})` a bar with no number, for "How sure they sounded" and "Weight of evidence". y is the bar, the label sits 60 px above. Never put a figure on it: it is a picture of a turn, not data.
- `bars([{label, v, text, at, c}], {dir: 'v'|'h', unit, dec, x, y, w, h})` true to scale from zero; the last one is in `hot`. Up to 4 columns or 5 rows; labels up to about 9 letters a line in columns.
- `timeline({from, to, tick, events: [{y, label, sub, at}], gaps: [[0, 1, {at}]], x, y0, y1, unit, fmt})` returns `{html, Y}`. One vertical line, true to scale, oldest at the top; years BCE are negative; gap numbers are worked out from the events (`text` overrides: use it for "about 2,500"). Two events closer than 110 px need `dy` on one. For deep time use millions as the year with `fmt` and `unit: 'million years'`.
- `cutting(paper, date, lines, {x, y, w, size, rot})` a newspaper cutting. Only for a headline that notes.md gives word for word with its source.

### Maps (`geo.js`, coastlines only)
- `world({view: [west, east, south, north], land, sea, grid, box, fit})` returns `{html, pt(lon, lat), km(n)}`. Fills the frame; the view is centred in y 170 to 1270. The frame is tall, so choose a view about as tall as it is wide, or taller. For the Pacific count past 180: `[140, 252, -45, 30]`. `km(300)` is 300 km in px (true at the middle of the map).
- `pin(M.pt(lon, lat), 'Name', {side: 'r'|'l'|'t'|'b', sub, at, c, size})` a dot with a name on a slab. `rings(pt, [M.km(150), M.km(300)], {labels: ['150 km', '300 km'], at, each, fill})` opening rings. `route([pt, pt, ...], {at, d, ghost: 1, head: 'dot'})` a path that draws itself.
- `veil(y0, y1, colour)` fades the top of a map to a colour so a headline reads: `veil(0, 500, '#0E3347')`. Use the sea colour. Caption slab and land must differ in tone.
- `globe(lon, lat, r, {cx, cy, spin, to: [lon, lat, '@cue', secs], land, ocean, light: 'r', marks: [{lon, lat, label, side, at}], arcs: [{from, to, at}], wave: {lon, lat, at, d}})` a shaded globe. `wave` runs a ring right round the world. At r 600 half off the frame it looks best.
- Any label near Jerusalem reads Palestine, never Israel. Modern country names only if the script says them.

### Sky (`sky.js`, real stars to magnitude 6)
- `sky('night'|'deep'|'dusk'|'dawn'|'day'|'storm'|'ash', {y1})` colour ground; `horizon('hills'|'desert'|'sea'|'forest'|'city'|'stones'|'pyramids', y, {c, c2})` ground in front, fills to the bottom. `stars(n, {box, seed})` decoration only.
- `constellation('Orion', {w, h, x, y, names: {Rigel: {side: 'r'}}, rot, lineAt, c})` real positions, lines drawn. Also `'Pleiades'` (no lines). `starmap(ra, dec, {deg, lines: ['Crux'], names, milkyway: true, mwk, ecliptic: true, year: -2560, mag, rot, star})` any patch of sky, `deg` across the width;
  `year` turns the sky back for precession (the drift of the pole). Both return `{html, pt('Rigel') or pt(ra, dec)}`. Star names are spelled as in the IAU list (Betelgeuse, Aldebaran, Alnitak, Dubhe, Thuban); a wrong one is reported. On a light paper ground set `star: '#1A2142'`, `c` and `halo: '#F1E7CF'`.
  North is up and east is LEFT, as in the real sky. `rot` turns it (Orion rises on its side). `names: { x: { ra: 83.6, dec: 22, text: 'New star' } }` labels an empty place.
- `moon(x, y, r, {phase, to: [phase, '@cue', secs], red})` 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter. `sun(x, y, r, {rays: false})`. `eclipse(x, y, r, {at, d})` total solar with corona after d seconds; `{kind: 'lunar'}` for a blood moon.
- `orbit({x, y, a, flat, e, tilt, turns, from, r})` Earth going round the Sun with its lit half; `tilt: 23.4` draws the axis. Sizes are never to scale: say "not to scale" in a small line if the scene could mislead.

### Earth (`earth.js`)
- `sea(y, {h, c: [4 colours back to front], level: [['@falls', 300, 2]], swell: {h: 600, from, to, d, w}})` moving water to the bottom of the frame. `level` moves the surface (plus is down). `swell` is one giant breaking wave.
- `boat('ship'|'canoe'|'steamer'|'longship', x, y, length, {c, sail, flip})` rides at y. On a night sea give it a lighter `c`.
- `volcano(x, y, width, {plume, at, wind, lava, ash: [3 colours]})` base at y; `plume: 0` for a quiet one; `at: '+-2'` starts it already erupting.
- `strata([{h, c, label, sub, tex: 'dots'|'stones'|'lines', hi: true, at}], {x, y, w, h})` layers from the top down, names on the right (up to about 9 letters), the `hi` one slides out in colour.
- `treerings(cx, cy, r, n, {hi: [15], thin: [16, 17], at})` returns `{html, pt(ring, angle)}`; big and half off the frame is best. `icecore({x, y, w, marks: [{f, label, sub, at, c}]})` returns `{html, Y(f)}`; f 0 is the top, the youngest ice.
- `person(x, y, height, {c, flip, point: 1, at})` feet at y, for scale: use true proportions.

### Diagrams
- `arrow([x, y], [x, y], {bend, at, c, w})`, `dim([x, y], [x, y], '30 m', {side, at})` a measured line, `angle(x, y, r, a0, a1, '7.2 degrees', {at})` a filled wedge (0 is right, 90 is up).

## 5. Colours by series (take these; one accent a scene, change `bg` between scenes so the film breathes)
| Series | bg | ink | hot | cap / capink / caphot | also | opens with |
|---|---|---|---|---|---|---|
| Night Shift | #0B1026 | #F7F3E8 | #F5B942 | #F7F3E8 / #0B1026 / #B26A00 | #17306B, #8FB6FF, paper scenes on #F1E7CF with ink #1A2142 | the real sky or a person under it |
| Myth or Not | #F4EEDF | #17130F | #E4572E | #17130F / #F4EEDF / #FF7A4F | #1C8C57, #F2B632, #2A6FB5 grounds | the claim huge, then `choice` + `timer` |
| The Day | #16181D | #F6EFE4 | #FF5A1F | #F6EFE4 / #16181D / #D63A05 | sea #0E3347, ash #6B5F60 | date and hour in type over the place, or `clock` |
| Earth's Receipts | #EDE6D6 | #1F2A2A | #C2451E | #0E5F5E / #F6F1E4 / #FFC27A | #0E7C7B, #12303F, sand #E8D29A | the record itself: core, trunk or layers; `receipt` once |
| Laughed At | #FCE9C8 | #1B2A4A | #FF3D5A | #1B2A4A / #FFF6E4 / #FF8FA0 | #1B2A4A grounds with ink #FCE9C8, #3FA7A0 | the dismissal in big type; the two `meter`s before and after the turn |
| Time Twist | #101820 | #F5F7F2 | #F2FF49 | #F2FF49 / #101820 / #C2321F | #FF6B4A, #3E5C76 | the two things side by side, then `timeline` |
| Why Is It Like That | #E8F0F2 | #14213D | #F26419 | #14213D / #F7FAFA / #FFB366 | #C9B27C, #0B1430 for sky | the everyday thing, drawn very big |

## 6. Layout rules
1. One idea a scene. If a child of ten could not say what the picture shows with the sound off, redraw it.
2. A new picture every 3 to 7 seconds: 9 to 14 scenes for a 60 second film, 6 to 9 for a Time Twist. Inside a scene something should still arrive or move after the first second.
3. Never two scenes in a row with the same layout. Alternate: type top left with a big form low right; full map; one giant number; diagram; close-up that bleeds off two edges; a light ground after two dark ones.
4. Big forms, off centre, cut by the frame. If the main thing is smaller than half the width, scale it up. No empty half screens, no row of small icons.
5. Draw the actual object from notes.md (its real shape, colour and number of parts), not a symbol of it. Build it from 5 to 20 good shapes with `blob` and straight cuts: a flat side colour, one shade side, one bright edge.
6. A number gets its own moment: very big, its unit under it, and something at true scale next to it.
7. On-screen words add to the voice, never repeat the caption. Two to five words. Labels name things.
8. The first scene is the cover: the hook's idea in one picture with the biggest type in the film, readable at thumbnail size.
9. The last scene leaves one image, calm, with little type; the closing slabs rise over its lower half, so keep the subject above y 800.
10. No em dash, en dash or three dots on screen. No emoji, no flags, no invented quotations, documents or faces of real people.

## 7. Pitfalls
- `tt(...)` outside `svg(...)` shows as tiny text in the corner. Use `label`.
- `starmap`, `constellation`, `world`, `timeline`, `treerings` and `icecore` return an object: use `.html`.
- An `@word` from another beat does not exist for the scene. `b1: 3` lets a scene see words up to beat 3.
- A scene that starts with everything on delay is an empty screen: the checker calls it "nearly empty".
- Pins hide what is under them: choose `side` so names point to open sea.
- `draw` replaces any stroke-dasharray, so a dashed line needs `fade`.
- The real voice is a little faster than provisional.py. Leave 0.5 s of air after the last thing lands in a scene.
