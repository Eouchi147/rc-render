# KIT-core: engine-lw, the maps and the ATLAS pieces (formats LF, AC, CT)

Draw a film: write `shorts/films/<id>/film.js`, then `bash shorts/lw/still.sh <id>` (read /tmp/st/<id>.jpg and look), then
`node shorts/lw/thin.mjs <id>` (miss 0, no ERRORS, longest scene under 8 s). One moment: `still.sh <id> 3.2,9,14.5 3` (times, columns).
Copy from the three exemplars: `valeriana` (AC), `pompeii-date` (LF), `thonis-heracleion` (LF). Work out times with the words in timeline.json.

## The film file
```js
function FILM() {
  const pal = look('LF', 1), { bg, ink, hot } = pal, A = ATLAS;            // palette n of the format; look('LF', 1, { hot: '#F00' }) overrides
  return { pal, scenes: [
    { b: 0, html: badge('Lost and Found', '18.12', { at: '+-0.5' }) + tx(['A city, 6.5 km', 'offshore.'], 48, 236, 186, { k: 'c', at: '+-0.6' }) + svg(...) },
    { b: 1, at: '@pliny', tr: 'slab', bg: '#7E2318', ink: '#fff', html: ..., ev: [['@thirty', 'figure']] },   // second scene of a beat starts on a word
  ] };
}
```
`b` beat (0 first) · `at` scene starts on a word of that beat · `bg ink hot` override per scene (use strong colour changes between scenes) ·
`tr` cut, slab, push, side, zoom (`zx, zy` centre) · `ev` music notes: figure (a number or name lands), thud, tap, low, verdict.

**Times** (every `at` and `data-a`): `+0.4` from the scene start (`+-0.5` = already there in frame 1: use it for the hook), `@word`, `@word-0.2`, `@word#2` second time it is said,
`^-1` before the end, `~0.3` added on top (several add up). Words match without punctuation or 's: "minutes'" is `@minutes`, "6,764" is `@6,764`, "5.4" is `@5.4`.

**Moves** `data-a="kind time seconds values; ..."`: fade, fadeo, up, rise [px], left [px], move dx dy, fall dx dy deg, turn deg, unturn deg, pop, scale from to, grow (up from its foot), growx,
draw (a line draws itself), wr wl wu wd (wipe in), wo (wipe out to the right), fill colour, hit (shake), count, **slam** (stamp hits).
**Loops** `data-l`: kb, spin deg/s, drift dx dy, bob dx dy speed, pulse speed, **sway** deg speed phase, **flicker** speed, **dash** px/s (marching dashes), **blink** per second.
A move on an SVG group turns or scales about its own centre; `data-o="50% 100%"` changes that. Put a static `transform` on an inner or outer `<g>`, never on the same element as a move.

## Kit pieces
- html: `tx(lines, x, y, size, {k: 'c' condensed | 'n i' serif italic, at, c, out, lh, z})` · `num(from, to, x, y, size, {at, d, year: 1, dec, suf, c, r})` · `box(x, y, w, h, colour, move, {clip, z})` · `ph(photo, ...)` · `svg(...)`.
- svg: `P(d, colour, width, move)` line · `F(d, colour, move)` shape · `C(x, y, r, colour, move)` · `T(text, x, y, size, colour, move, attrs)` · `G(svg, move)` · `blob(points)` hand-cut path.
- `badge(series, code, {c, ink, at})` first scene, y 160 · `chip(text, x, y, {c, ink, size, at, line: 1, r})` label · `stamp(text, x, y, {at: '@word', size, c, rot})` ·
  `ask(['Best thing', 'you ever found?'], {y, size, c, tag, tagink, dot})` last scene: it needs y + 78 + lines x size + 170 under 1290 · `verdict('Plausible', {q, sub: [..], sat: '@word'})` ·
  `paper(kind, {op, step, x, y, c})` quiet ground: grid, dots, hatch, rule, contour, rhumb, rings (html, not inside svg()).

## Maps (real coast, no borders, no country names; the land around Jerusalem is Palestine)
```js
const m = wmap({ lat: 31.31, lon: 30.13, span: 7.4, at: [.42, .52], land: pal.land, sea: pal.sea, edge: '#8F7D55' }), [x, y] = m.pt(31.31, 30.13);
svg(m.svg + pin(x, y, 'Pompeii', { size: 96, side: 'r', at: '@pompeii', ink, halo: pal.land, sub: 'Italy' }) + m.bar(700, 1250, 10, { c: '#fff' }))   // m.km(6.5) = 6.5 km in pixels
```
`span` = degrees across the box: 0.5 bay, 7 region, 14 country, 60 continent, 360 world. `at` puts the place off-centre: keep it between y 560 and 1200, clear of the title. `x y w h` for a small map. `rivers: false`, `lakes: false`, `grat: true`.
`pin` with label '' = only the mark (then use `chip`). `route([[x, y], ...], {at, d, c, w, dash, dot})` a line that draws itself.
`const L = locate({lat, lon, span: 9, wide: 70})`: scene 1 `svg(L.wide.svg + L.mark)`, scene 2 `tr: 'zoom', zx: L.zx, zy: L.zy`, `svg(L.close.svg + pin(...))`.
The coast is accurate to about 1 km: under 0.4 degrees it looks simplified. Say so or stay wider.

## ATLAS pieces (`const A = ATLAS`)
Surfaces and reveals
- `A.wipe(beforeHtml, afterHtml, {at, d, bar})` html: one picture wiped off another by a bright bar. `A.fadeTo(aHtml, bHtml, at, d)` html.
- `A.canopy(x, y, w, h, {size, seed, clear: [[x, y, r]]})` svg: forest from above. `A.forest(y, {h, size, ridge: x => px, x, w, seed, a})` svg: forest from the side; `ridge` makes hills, or a hill that hides something.
- `A.lidar(x, y, w, h, {seed, n, rot, rough, feat: [...], base, light, dark, glow})` svg: true laser relief. feat `k`: pyramid, plaza, court, platform {w, h, ht}, mound {s}, causeway {x2, y2}, wall {pts, w, ht} (ht < 0 = canal), circle {r}, ditch {r}, reservoir {c}; all with x, y, s, rot.
  `A.sites` right after a call = [[x, y, scale, rot], ...] of the scattered houses, to mark them.
- `A.magnet(x, y, w, h, {feat: [{pts, w, v}, {x, y, r, v}], lanes, at, d, boat, still, ramp})` svg: magnetic or radar map drawn lane by lane (v < 0 = ditch, river).
- `A.ground(kind, x, y, w, h, {c, seed, cracks, k})` svg: plaster, sand, parchment, rock, soil, seabed, asphalt.
Things
- `A.volcano(x, y, w, h, {c, c2, rim, crater})` base centre · `A.plume(x, y, w, h, {lean, c, seed, a})` from the crater at (x, y) up.
- `A.colossus(x, y, h, {c, c2, crown: 'papyrus' | 'tall' | 'none', rot, broken})` · `A.pylon(x, y, w, {c, c2, flag, rot, masts: false})` Egyptian gate; both stand on (x, y).
- `A.figure(x, y, h, colour, {a})` person for scale (h = 1.7 m) · `A.crowd(x, y, w, n, h, {c: [..]})` · `A.steps(points, {at, d, s, gap, c})` footprints.
- `A.plane(x, y, s, {fan: [length, half width, colour], a, l})` · `A.laptop(x, y, w, inner)` with `A.laptopBox(x, y, w)` · `A.screen(x, y, w, h, inner, {url, bar})` browser · `A.results(x, y, w, n, {step, hit, at})`.
- `A.scrawl(text, x, y, 0, {fit: width, at, d, w, c, seed, still})` handwriting, stroke by stroke (A to Z, 0 to 9, ? . -) · `A.page(x, y, w, h, {scroll, rot, n, hot: [line, colour], text, ts, dash})` manuscript, `dash` = lost · `A.leaf(x, y, w, 'AUGUST', '24', {rot, c, sub, a, cross})` calendar.
Labels and numbers
- `A.callout(x, y, 'plaza', {dx, dy, at, tag: dark, ink, size: 78})` svg: ring, leader, label (always `tag` on relief or photos). `A.measure(x0, y0, x1, y1, '6.5 km', {at, side, halo, size})` svg. `A.compass(x, y, s, {c, hot})`. `A.plate(x, y, w, h, {cap})` atlas frame (y + h under 1230 if it has a caption).
- `A.big(from, to, 'metres long', 'longer than a football pitch', {idx: '2 of 5', at, size, dec})` html: the CT number. `A.dots(n, {x, y, w, r, gap, cols, at, c})` svg: one dot = so many.
- `A.lostFound(1362, 1920, {at1: '@..', at2: '@..'})` html: two years and the gap. `A.rail([{y: '1362', t: 'The storm', at: '@..', hot: 1}], {h: 700})` html: dated line. `A.method(['A spy', 'satellite'], 'one line', {y, at, icon, h})` html: the "found by" card; draw the icon round (221, y + h / 2).
- `A.note('Schematic plan, not to scale')` svg: the honest line under every plan, relief, survey or text we drew ourselves. Always add it.
Motifs: KIT-motifs-sea.md and KIT-motifs-land.md (`M.survey(x, y, s, {at: 'wl'})`, `M.diver`, `M.temple` ...).

## Palettes (look(format, n))
LF 0 parchment and sea green · 1 night atlas, amber · 2 terracotta, verdigris · 3 forest, orange · 4 Pompeian red and ochre. AC 0 mustard paper · 1 blueprint navy · 2 field green · 3 clay pink, blue. CT 0 black and amber · 1 ledger paper · 2 deep teal, gold.
Keys: bg, ink, hot, cap, capink, caphot, m1, m2 (materials), land, sea. Two films of one series next to each other: different n. Give scenes `bg: m1`, `bg: m2`, `bg: ink` so that the film changes colour every few seconds.

## Scene plans of the exemplars
**valeriana (AC 0), 15 scenes.** 0 yellow, "Found on page 16", counter runs, browser with a relief thumbnail on a stack of 15 pages · 1a laptop and mug, name; the jungle rises, crossed out · 1b search page fills the frame, words typed · 2a side view, plane with laser fan over forest, 2013 · 2b real map, pin, 122 sq km ·
3a canopy wiped off the relief, then 6,764 with every house ringed · 3b zoom: pyramid, plaza, ballcourt named on the word · 4a ink plan on squared paper, 2 km · 4b 500 dots, one = 100 people · 5a road, truck, footprints, the hill turns into a pyramid, 15 · 5b the study's title as a quote over forest · 6a verdict · 6b footprints stop before the ruins: not yet checked on foot · 7a crowd at page 1, one person at page 16 · 7b ask.
**pompeii-date (LF 4), 16 scenes.** 0a volcano, broken plaster wall, the charcoal note · 0b calendar leaf 24 August, a charcoal "?" drawn over it · 1a map of the bay · 1b the letter: one witness, 30 years later · 2a chestnuts, pomegranates · 2b brazier, wool cloak, "Autumn" · 3 the letter fades to a dashed outline, copies of copies, one with a gap · 4a 2018, the note written stroke by stroke · 4b 17 October, charcoal crumbles · 5a second note under the first · 5b ten months, two swatches alike · 5c 79 or 78? · 6a verdict · 6b level scales, fruit against letter · 7a dusk · 7b two leaves and the bet.
**thonis-heracleion (LF 1), 16 scenes.** 0a sky, survey boat, sunken god and gate · 0b bay map, red crosses all on land, then 6.5 km to the pin · 1 coast map, ships converge · 2a temple and Hapy · 2b the statue 5.4 m beside a person · 3a section: buildings sink into wet clay · 3b water climbs over them · 4a diggers on the beach, city behind them in the sea · 4b magnetic map drawn lane by lane by a boat · 4c 2000, diver, 10 m · 5a black stele · 5b close on the signs · 5c two bands: Heracleion, Thonis, one city · 6 verdict · 7a grid with 5% lit · 7b ask among anchors.

**CT plan (no exemplar yet).** 0 the hook number at size 330 with the subject drawn beside it · 1 to 5 one `A.big(..., {idx: 'n of 5'})` each, upper left, with ONE picture that makes the number felt below or right of it: `measure` + `figure`, `dots`, `crowd`, a map with `m.km()`, a motif at true scale; new bg each scene · 6 verdict · 7 ask.
```js
{ b: 2, tr: 'slab', bg: m2, html: A.big(0, 5.4, 'metres tall', 'three people, standing on each other', { idx: '2 of 5', dec: 1, at: '@5.4-0.1', size: 260 }) + svg(A.colossus(840, 1240, 900) + A.figure(560, 1240, 283, ink)) }
```

## Mistakes to avoid
- Title at y 165 to 460, picture from about y 480 to 1290, captions own y 1318 to 1450. Number 300 high: its line starts at y + 300. Two lines of 'c' text need 0.94 x size each.
- Condensed text is about 0.42 x size per letter: "looked on land" at 146 is 860 px. Nothing readable right of x 1024.
- Do not wait for the word with an empty frame: give the title or the ground `+-0.1`, and let the detail arrive on the word.
- Words over relief, forest or a photo need a `chip`, a `tag` or a dark slab (`F('M0,0H1080V400L0,470Z', dark)`) under them.
- A fading old title and a new number in the same place: end the old one 0.3 s before (`out: '@word-0.4'`).
- Scale is a promise: a person beside a 5.4 m statue is 1.7 / 5.4 of its height; a distance on a map uses `m.km()`.
- No invented quotes, readings or data in a picture. What we drew is labelled with `A.note`.
- `canopy, lidar, ground, magnet, plume, forest` are painted once when the page loads (0.1 to 0.5 s each): make them once as a `const` and reuse; keep under about 12 per film. Same seed = same picture.
- They return svg, so they go inside `svg(...)`; `paper`, `wipe`, `fadeTo`, `big`, `rail`, `method`, `lostFound`, `chip`, `badge`, `ask` are html and stay outside it.
