# KIT-desk: "Just In" (JI), "Your Call" (FK), "Last Day" (POV)

Code: `shorts/engine-lw/fmt-desk.js`, global `DESK` (write `const D = DESK`). Exemplars to copy from: `films/svaelget-cog` (JI), `films/san-jose-galleon` (FK), `films/akrotiri-last-day` (POV).
Fastest way to a new film: open the exemplar of your format, keep its scene list and its text positions, replace the drawings and the words. Then `bash shorts/lw/still.sh <id>` and look, `node shorts/lw/thin.mjs <id>` (miss 0, no errors).

## The three ideas that make these films look good
1. **The subject is drawn, large, in every scene.** The words are one headline of 2 to 5 words at the top (y 170 to 520, size 170 to 270). The picture owns y 520 to 1290 and its ground runs on to 1920 behind the captions. A scene that is only text on a flat colour is not finished.
2. **Every scene has a ground line** near y 1130 to 1260 (sea floor, street, table). Things stand on it. Nothing floats.
3. **A new picture every 3 to 7 seconds.** One beat is usually two scenes, sometimes three: `{ b: 3, at: '@grave-0.35', ... }`. 15 to 21 scenes a film.

## Skeleton
```js
function FILM() {
  const D = DESK, pal = D.look('FK', 2), { bg, ink, hot, deep, s1, s2, s3 } = pal;   // look(format, 0 to 3)
  return { pal, scenes: [
    { b: 0, html: D.water(0, { top: '#14707A', bot: '#03181D', rays: 1 }) + svg(D.bed(1200) + M.wreck(520, 1236, 2.4, { at: 'base' }) + D.coins(610, 1262, 720, 120, { n: 130 }) + D.snow())
        + D.badge('Your Call', '18.04') + tx(['Four claims.', 'One wreck.'], 50, 240, 204, { k: 'c', at: '+-0.5', lh: .86 }), ev: [['@four', 'tap']] },
    { b: 1, tr: 'slab', bg: deep, html: svg(D.crowd(600, { y: 440, kat: '@11', keep: 11, kc: hot })) + tx('600', 46, 168, 270, { k: 'c', at: '+-0.2', out: '@11-0.4' }) + tx('11', 46, 168, 270, { k: 'c', at: '@11', c: hot }) },
  ] };
}
```
Marked (html): place straight in the scene's html. Everything else is an SVG string and must sit inside `svg(...)`. `at` takes the usual times (`@word`, `+0.3`, `+-0.4` = already moving when the scene opens).

## Palettes: `D.look(format, i)`
| | 0 | 1 | 2 | 3 | extra keys |
|---|---|---|---|---|---|
| JI | paper (cream, red) | night (navy, amber) | mint (pale green, orange) | stone (grey, blue) | m1, m2 greys, ok (tick green) |
| FK | court (violet night, gold) | ballot (cream, red) | deep (sea green, gold) | clay (brown, orange) | s1, s2, s3 the sides' colours; deep = letters on those colours |
| POV | aegean (sky blue, red) | tropic (sand, red) | north (grey blue, red) | ember (peach, orange) | sea, land, land2, ash, night |
A scene may change its ground: give the scene `bg`, `ink` and `hot` when it goes dark (`bg: '#12393A', ink: '#EAF4EF'`), otherwise the letters stay dark on dark. Two or three grounds per film, alternating light and dark.

## Shared art
- `water(y, {top, bot, stop, rays: 1, line: colour, z})` (html) a body of water from y down
- `sky([{top, bot, stop}, {top, bot, at, d}])` (html) sky; later stages fade in on a word
- `bed(y, {c, c2, slope, stones, seedN})` sea floor or ground; `snow({n, c, op, y0, y1})` drifting specks; `glow(x, y, r, colour, opacity, a)` soft light
- `coins(x, y, w, h, {n, r, c, c2, a})` heap standing on y; `cob(x, y, r, {rot, seedN, a})` one hand-struck Spanish coin
- `crowd(n, {x, y, cols, dx, dy, s, c, at, d, keep, kat, kc})` one small figure per person; at `kat` all go dark except `keep`
- `man(x, y, h, {c, a})` standing person for scale (feet on y); `walker(x, y, h, {c, skirt, load: 'sack' | 'jar', lc, flip, a})` person on foot
- `dim(x1, y1, x2, y2, text, {at, c, size, left})` dimension line; `gauge(x, y0, y1, max, {at, d, step, unit, c, hot, size, side: 'l', ticks: 0})` depth scale; with `ticks: 0` no figures (set the number yourself, large)
- `flag(x, y, h, {c, n, at, flip})` a claim planted in the thing; `tick(x, y, s, c, a)`; `vitrine({x, y, w, h, ph})` -> `{back, front, py}` a museum case: `v.back + object + v.front`
- `label(text, x, y, {size, at, c, r})` (html) small spaced capitals; `count({x, y, size, from, to, at, d, pre, suf, year, c})` (html) counter with a prefix (`pre: '$'`)
- `badge, chip, stamp, ask` (html) = the kit's own (KIT-core.md). Motifs `M.galleon`, `M.cog`, `M.wreck`, `M.survey`, `M.rov` and so on: KIT-motifs-sea.md

## JI "Just In"
- `desk({date: '22 Dec 2025', place, tag, still: 1, c, tc})` (html) the strip on top of every scene after the hook (y 164 to 222). Headline from y 246. First time it draws itself; afterwards `still: 1`. On dark grounds pass `c` and `tc`.
- `ledger({y, rowH, split, ok, heads, rows: [{c: text | [2 lines], at, m: 'ok' | 'wait' | 'q' | 'no', note: text | [2 lines], mat}]})` (html) claimed against checked; five rows fit at y 262, rowH 186. Rows shown from the start: `at: '+-1'`
- `sheet(x, y, {w, h, rot, y0, lines, art, dash: 1, a})` a printed page; `dash` = a page that does not exist yet (the missing study)
- `rings(x, y, r, {n, at, d})` tree rings, drawn outwards; `diver(x, y, s, {rot, flip, beam: 1, c, c2, a})`; `barrel / bale(x, y, s, {c, rot, a})`
- `dateline({when: ['January', '2026'], place: [...], kicker, verb})` (html) full opening slab; `source({who: [...], how, y})` (html) press tag; `settle({lines: [{t, at}], y, head})` (html) empty boxes still to be ticked; `caution({text, y, w})` (html) hatched stripe

**svaelget-cog, beat by beat (15 scenes):** 0 hook: freighter on the surface, the cog in the sand below, chip "about 600 years old" · 1 map of the strait, pin on "revealed", stamp with the date / from "Divers": diver going down, counter to 13 m · 2 the living ship under sail, "A cog" / from "About": cut open to scale on a dark grid, dimension lines, a 1.7 m person, cargo fills the hold on "carry", 28 m then 300 tons · 3 tree rings with the year counting to 1410 / from "Oak": two routes on a map · 4 the hull seen end on, one half whole in the sand, one half dashed / from "first": the stern castle turns hot, the old drawing slides in · 5 a press sheet beside a dashed empty page / from "No": the ledger · 6 an open book with the hull plan / from "So": verdict · 7 empty hold, barrels drift off, "Salt?" "Cloth?" / from "What": `ask`

## FK "Your Call"
- `side({n, name: text | [2 lines], line: [...], c}, {still: 1, on: letters colour, nsize, line: null})` (html) the header of a side: huge numeral, name, best case. Give the scene `bg: d.c`; draw from y 540 down. Second scene of the same side: `{still: 1}`, so only the picture changes
- `vote([{n, name, c, at: '@1', art: (x, y) => svg}], {head: ['Whose', 'is she?'], hint})` (html) the last scene: three bands, each flares when its number is said; `art` = a picture about 200 x 130 centred on (x, y)
- `sides([{n, name, line, c, at}])` (html) all three stacked, for a recap; `field([{n, name, c}], {moves: [{to: 1, at: '@word'}, {to: 0, at}]})` a triangle, the prize pulled between the corners; `stands({date: [...], lines: [...], y})` (html) where it stands today

**san-jose-galleon, beat by beat (17 scenes):** 0 the wreck with its gold, four flags planted on "Four" · 1 the battle, she tips on "sank" / "off": map, 1708 / "About": 600 people, then 11 · 2 side 1: navy ship, robot, depth scale, stamp 2015 / "By": the wreck in a museum case · 3 side 2: the ship large / "grave": the same place below water, lights falling · 4 side 3: silver route on a map / "Their": the mountain and its miners · 5 the complication, no number: sonar trace circled, "1981?" / "wants": gold rising, $10 billion · 6 the objects come up one by one / "research": one coin with a scale bar · 7 verdict on the factual part · 8 the wreck alone in the dark / "Whose": `vote`

Fairness: same size, same time and same quality of picture for each side; the side's own words; the complication gets no numeral.

## POV "Last Day"
- `you(['You leave', 'the food.'], x, y, size, {k: 'c', at, hc})` (html) headline with you / your in the hot colour (`hc` on dark grounds)
- `town({y, k, kind: 'flat' | 'gable', floors: [2, 3, 1], c, c2, back: colour | false, back2, win, band, roof, glow, x0, x1, seedN, a})` a street with a pale back row. Pass a day, dusk or grey set of colours; the same `seedN` and `floors` give the same street again. One storey = 104 px at k 1
- `volcano(x, y, w, h, {c, c2, c3, fire})` foot at y; `plume(x, y, h, w, {at, d, n, lean, c: colour | [colours], c2, k})` smoke (n 18 to 26) or an eruption (n 40, w 1500); already standing: `at: '+-3'`
- `jar(x, y, h, {c, cut: colour of the contents, a})`; `boat(x, y, s, {sail: colour | false, n, flip, a})`; `monkey(x, y, s, {rot, flip, a})` the Akrotiri painting
- `plan({x, y, w, h, nx, ny, c, op, skip: [[i, j]], each})` town plan; draw it twice to light up part of it; `here(x, y, {label, at, side: 'l'})` (html) you are here
- `ashfall({at, d, ground, c})` (html) ash falls, the light goes, the ground rises; `proof({items: [{t, at}], tag, y})` (html) ash layer with finds; `sun({x, y, moves: [{at, deg}], moon})` (html); `clock({x, y, r, start: [8, 0], moves: [{at, to: [14, 30]}]})` (html, only where a time is really recorded); `hour([{t, at, c}])` (html) Morning, Noon

**akrotiri-last-day, beat by beat (21 scenes):** 0 the dark town under the ash / "You": map / "ground": the living town shakes, a crack runs down · 1 your house cut open, storeys 1 2 3 / "walls": the monkeys / "Drains": under the street · 2 smoke / "pack": necklace into the bag / "leave": jars cut open · 3 boats / "When": back with ladder and jars / "Then": dusk, everyone walks out · 4 the eruption / "Ash": 60 m of ash over houses at the same scale · 5 the trench, 1967 / "So": three finds / "Almost": jewellery, then a giant 0 · 6 verdict / "But": the plan, one tenth lit · 7 the empty street / "Would": `ask`

No bodies and no fear for show: people are small flat figures, and what is not known is marked (perhaps, in places).

## Mistakes to avoid
- `@$17` does not exist: a word in braces is ONE word with spaces and signs removed. `{$17 billion|...}` is `@17billion`, `{3,600|...}` is `@3600`. Accents drop out: Potosí = `@potos` (or `@potosí`).
- Two texts in the same place: the first needs `out: '@word-0.4'`, the second comes at `@word-0.1`. With less than 0.3 s between them they show through each other.
- `at: '@british+0.3~0.1'` works, `'@british+0.3+0.1'` does not. Inside helper functions add delays with `~`.
- A place that matters on a map must sit above y 1290: choose `at: [fx, fy]` in `wmap` so the pin is at y 600 to 1200, and check that no label crosses a coast.
- Light grey or hot letters on sand, coins or smoke are unreadable. Put the number in the sky or the water.
- A `rise`, `left` or `move` on an element that also needs a loop (`bob`): put the loop on an inner `<g data-l="...">`.
- Verdict scenes and single-colour scenes come out as "thin" (about 21 to 25) in thin.mjs: normal. Anything under 15 for more than one step is an empty frame.
- Real scale is worth the trouble: write the pixels per metre in a comment and keep to it.
