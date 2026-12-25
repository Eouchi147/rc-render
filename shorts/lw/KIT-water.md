# KIT-water: WD "Wreck Dive", WS "What Sank It?", DD "What's Under"

File: `engine-lw/fmt-water.js`. Everything hangs off one object: `const w = WATER;`.
Copy the exemplar nearest to your film, then swap pictures and words: `films/titanic-depth` (WD), `films/vasa` (WS), `films/mexico-city-under` (DD).
All pieces in use on one page: `films/_gallery-sea` (`bash shorts/lw/still.sh _gallery-sea`). Ships, divers, cargo: `KIT-motifs-sea.md`. Base pieces (tx, num, svg, stamp, chip, ask, wmap): `KIT-core.md` and HOWTO.md.

## Start of every film
```js
function FILM() {
  const w = WATER, p = w.full('WD', 0);           // p: every colour of the palette by name
  const s0 = w.dive({ b: 0, depth: 3800, stops: [{ at: '+0', m: 0, y: 900 }] });               // dive and dig return a WHOLE scene {b, html, tick, bg}: add tr and ev by spreading
  return { pal: w.pal('WD', 0), scenes: [{ ...s0, ev: [['@1000', 'low']] }, { b: 1, html: svg(shapes) + tx('words', 56, 170, 200) }] };
}
```
Returns a whole scene: `dive`, `dig`. Returns `{html, tick}` (put both in your scene): `scan`, `rocking`. Returns a string to add to `html`: `column`, `suspect`, `board`, `heel`, `choices`, `guessBox`, `guess`, `tag`, `frame`, `layer`. Returns bare SVG for inside `svg()`: `cone`, `cells`, `hullAft`, `town`, `skyline`, `nest`, `drum`, `houses`, `ico.*`; `hull3(o).svg`.

## Palettes (second argument of pal and full; `look: n` in the pieces)
- WD: 0 abyss (night Atlantic, amber), 1 ice (pale polar sky, orange), 2 tropic (turquoise, sand floor, yellow), 3 baltic (grey green water, ochre).
- WS: 0 casefile (cream paper, red), 1 blueprint (navy, amber), 2 chalk (dark green board, coral).
- DD: 0 dusk (red evening sky, brown earth, amber), 1 noon (blue sky, sandy earth, red), 2 night (blue black, grey earth, pink).
- Override any colour: `pal: { water: '#2F6F93' }` in a piece. On looks 1, 2, 3 of WD the sky is light: at the surface give dark letters (`readout: { c: '#0B2A3D' }`).

## WD pieces
- `dive({b, depth, stops, surface, bottom, hud, readout, look, bigMarks, marks, stack, world, px, tapeNumbers})`: one tall water column with a gauge; the camera sinks through it.
  - `stops: [{at, m, y, d}]`: at that moment the depth `m` sits at frame height `y`, reached by a move of `d` seconds. Times are `'@1000'`, `'+0'`, `'^0.1'`. Whole wreck in view: last stop y 1180 to 1230.
  - `surface: p => svg` with the waterline at y 0. `bottom: (bedY, p) => svg` with the sea floor at bedY. `hud`: html that does not scroll (robot, words, answer box).
  - `readout: {x (from the right), y, size, label, c, a}` or `false`. `bigMarks: [500, 1000]` huge ghost numbers going past. `marks: [{m, label, sub, at}]` a line with words at a depth.
  - Shallow wreck (under about 40 m): choose `px` so that surface and floor share the frame and keep the camera still: two stops with `y2 = y1 + depth * px` (vasa, last beat: 32 m, px 26, y 440 and 1272). Only the pointer moves.
- `column({depth, unit, n, icon, x, half, y0, y1, at, each, top: (p, k) => svg, bottom: (y, p, k) => svg})`: the whole depth in ONE frame, true to scale, with n things of `unit` metres stacked from the floor. icon: 'eiffel', 'tower' or `(x, y, h, colour, opacity) => svg`. `k` is pixels per metre: draw the ship to scale with it.
- `guessBox({x, y, w, unit, digits, label, out: '@watch'})`: empty answer field with a blinking cursor. `guess(['A', 'B', 'C'], {x, y, hit, hitAt, title})`: three answers, the right one lights up.
- `hull3({L, B, D, sheer, sheerA, rake, ent, run, yaw, pitch, dist, mid, x, y, s, c, c2, house: [[x0, x1, h, halfwidth]], masts: [{x, h, lean, w}], broken, ports, rail, rust, seams})`: a real hull in three dimensions, in metres. `.svg` to draw, `.pt(u, h)` for a point on its side. `s` pixels per metre, (x, y) where the keel lands. `run: 0` broken off square (Titanic), `run: 14, tr: .5` a whole ship with a stern. yaw 66 to 74 is the famous view of a bow from ahead, 30 to 45 a side view. pitch 3 to 8. Cover the keel with mud.
- `scan({same shape as hull3, x, y, s, yaw, turn, pitch, n, at, d, c, hot, r})`: the same hull as a cloud of points that builds itself and turns `turn` degrees a second. Keep yaw + turn * scene length under 70.
- `cone(x, y, angle, length, spread, {c, op})`: a lamp beam; 90 points down. `cells(n, x, y, {cols, size, at, each})`: numbered calendar squares popping in. `tag(x, y, big, small)`: a plate with a year. `frame(x, y, w, h, inner, {label})`: a camera window, inner drawn from 0,0.

```js
const wood = { L: 30, B: 4.2, D: 5, sheer: 1.6, sheerA: 2.4, rake: 4, ent: 13, run: 14, tr: .5, ports: false, rail: false, rust: false, masts: [{ x: 9, h: 15, w: .5 }] };
w.dive({ b: 2, depth: 2124, stops: [{ at: '+0', m: 200, y: 640 }, { at: '@2124', m: 2124, y: 1230, d: 2 }], bigMarks: [500, 1000, 1500, 2000],
  bottom: y => w.hull3({ ...wood, x: 560, y: y + 20, s: 24, yaw: 52, pitch: 5, c: '#8A6B4A' }).svg,
  hud: w.layer(w.cone(500, 700, 112, 620, 150) + M.rov(560, 640, 1.15)) })
```

## WS pieces
- `suspect({n, of, name, who, size, art: (W, H, p) => svg in 880 x 370, artbg, notes: [{text, at, c, size, x, y}], look})`: one suspect's page filling the frame. Name on one line up to about 13 letters at size 190. Two notes, each at most 26 letters, slapped down on their words.
- `heel({x, y, s, deg, heelAt, heelD, sinkAt, sink, sinkDeg, skin, sails, mast, labels: {cg, ballast, ports}, at: {cg, ballast, ports}, cgy, bay, poy, lsize, pal, waterop})`: the ship seen from astern on the water at y. `skin: true` painted stern (hook, disaster); without it, cut open with centre of weight and ballast (evidence). Negative deg = to port (left). A tilt is a turn round the keel, so always show it from astern, never by turning a side view.
- `rocking({b, x, y, s, n, at, stopAt, deg, grow})`: n men run across the deck, the ship rolls further each pass, then freezes. `{html, tick}`.
- `board({ship: (x, y) => svg, shipLabel, suspects: [{name: [..], line, icon, at}], guilty, stampAt, stamp, stamps: [{text, at}], still, look})`: the whole board with strings. `guilty: 1, stampAt: '@wind'` stamps one card and dims the others; `stamps` marks several cards; `still: 1` when it is already up at the start of the scene.
- `choices([{icon, text}], y, {at, each, h})`: three numbered voting cards for the last scene. `town(y, {c, seed, spires: [[x, h]]})`: quiet harbour skyline.
- Icons for board and choices: wind, weight, ports, crown, wave, fire, reef, blast, turn, cannon, air, ice, clock (or your own `(x, y, colour) => svg`, about 220 x 150).

```js
{ b: 3, html: w.suspect({ n: 2, name: 'The wind', who: 'a sudden gust', art: (W, H) => M.carrack(440, 330, 1.05, { at: 'wl', rot: 8 }), notes: [{ text: 'Seen by one survivor', at: '@survivor' }] }) }
```

## DD pieces
- `dig({b, layers: [{depth_m, date, label: [..], find: (x, y, W, H, p) => svg, col, tex, at, lsize}], stops: [{at, i, y, d}], landmark, lx, ls, hs, top: p => svg, hud, band, look, note})`: one section, one camera. `i: -1` is the street. A layer is 1190 px tall and fills the frame: depth and names at the top, the find under them; `find` gets x = 540 (centre), y = top of the free area, about 790 px high. `band: 640` shows two layers at once with the words left and the find right (x = left edge there).
  - Give the SAME layers and `top` to every dig scene of the film, start each scene where the last one ended. Hide the words of the next layer with `at: '^1'` until the camera goes there. tex: dots, stones, bricks, hatch, shells, ash, water, none. No published depth: leave depth_m out and write the date.
- `skyline({p, landmark, lx, ls, hs, win, seed})`: today's city standing on y 0; wrap it in `<g transform="translate(0,860)">`. landmark: cathedral, mosque, glass, basilica, pyramid, mound, brick, null. Under words use `hs: .3, ls: .3, win: .75` so that letters stand on plain sky.
- `nest({n, x, y, w, h, inner, at, each, dashed, dashfill, twin, nums, tiers, cols})`: stepped pyramids one inside another, drawn from the smallest out. `twin: false` for a single plain top.
- `drum(x, y, w, h, {c, c2})`: round wall set with pale ovals. `houses(n, x, y, {cols, w, h, gap, at, each})`: small blocks lifted away one by one. `ico.person(x, y, h, c)` for scale, `ico.runner(x, y, h, c, d, dig)`: d 1 or -1, dig 1 for a spade (y is the top of the head).

```js
w.dig({ b: 3, layers, landmark: 'glass', lx: 700, stops: [{ at: '+0', i: -1, y: 760 }, { at: '@seven', i: 0, d: 1.2 }] })
```

## Scene plans of the exemplars
**titanic-depth (WD, 13 scenes)**: 0 surface at night, hook, answer box, gauge starts on "watch" · 1 real map, date, distance line; `@For` 73 counts up over a searching ship · 2 `dive` with robot, 1,000, 3,000, 3,800, bow in the lamp light; `@More` `column` with 11 towers · 3 1985, stamp, two submarines; `@He` 12 calendar squares · 4 "Not the ship. Its trail." seen from above; `@Just` the sled and the boiler · 5 `scan` with 715,000; `@Two` the railing falls · 6 verdict · 7 the bow, 3,800 m, the question.
**vasa (WS, 15 scenes)**: 0 stern view, 1,300 metres, she rolls and sinks · 1 map; `@Vasa` side view, 64 guns; `@gust` heel and flood; `@About` quiet water, the dead · 2, 3, 4 `suspect` pages · 5 `rocking`, stamp "Test stopped" · 6 cut-open `heel` "Top heavy"; `@Established` verdict; `@Nobody` board, two cards stamped PROMOTED · 7 `dive` still camera, 32 m, 333 years; `@Today` 98%; `@So` question and `choices`.
**mexico-city-under (DD, 11 scenes)**: 0 trench at night, ruler, disc · 1 today, dashed pyramid under the street · 2 `dig` to 2 m, the disc beside a person; `@It` the temple, 1521, shrines fall · 3 `dig` to 3.5 m, 603 counts · 4 `nest`, seven temples · 5 the first one, water rises · 6 13 `houses` lifted; `@Even` temple in the metro · 7 verdict · 8 the whole section, the question.

## Mistakes to avoid (each one happened)
- An SVG group with `data-a` or `data-l` loses its own `transform` attribute. Put the transform on an outer group, the move on an inner one.
- Cues with several `~` offsets add up since K1's fix in kit.js, so `ask([two lines], { at: '@how' })` and `at: '@word'` in nest, houses, choices and cells all work.
- Numbers in cues have no comma: `'@1000'`, `'@715000'`. A word said twice: `'@metres#2'`.
- Light letters over lit windows, sails or a mast are unreadable: lower the skyline, `sails: false, mast: false`, or put the words in a `chip`.
- Big number beside its word: 320 px digits run about 130 px each; start the word after them, and let it end above the masts (warship height is 298 x s above the waterline).
- The last scene: words at the top (y 160 to 620), bubble under them, picture from y 750 down. Pass `tagink` and `dot` a dark colour when `--bg` is not dark enough on the hot tag.
- Draw losses quietly: no bodies, plain words on calm water.
- `thin.mjs` lists flat scenes with few details (night sea, verdict): look at the still; it is only wrong if the frame is really empty.
