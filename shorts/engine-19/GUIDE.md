# engine-19: the kit for batch 19 (ancient engineering)

A film is `shorts/films/<id>/script.json` with `"engine": "engine-19"`, plus `film.js`. This kit is `shorts/engine/` with more
moves and ready pieces, so a film.js stays short and the pictures stay clear and alive. The look is the same: captions, progress
bar, grain, verdict ladder, lockup. Fonts and maps are loaded from `../engine/`.

The reference is `shorts/films/x19-demo/film.js`: every piece and move below is used there. Copy from it.

## 1. The shape of a film.js

```js
function FILM() {
  const p = PAL.papyrus;                                   // section 7, or your own colours
  return { pal: p, scenes: [
    { b: 0, html: kicker('How it worked') + tx(['Three gears,', 'no slip.'], 60, 180, 170, { k: 'c', at: '+-0.4' }) +
        svg(train(320, 960, 24, [[22, 0, p.m1], [12, -38, p.hot], [16, 30, p.m2]], 26)), ev: [['@gears', 'tap']] },
    { b: 1, tr: 'slab', bg: p.ink, ink: p.bg, html: tx(['The next', 'idea.'], 60, 170, 170, { k: 'c', at: '+-0.4' }) },
    { b: 7, tr: 'push', html: verdict('Plausible', { q: 'Did it really work?' }), ev: [['@plausible', 'verdict']] },
  ] };
}
```

Scene fields: `b` the beat it starts on (first beat is 0). `b1` the last beat, when one scene holds several beats. `at: '@word'`
starts the scene on a word of beat `b` (two scenes in one beat). `tr` how it comes in: `slab`, `push`, `side`, `zoom` (with `zx`,
`zy`), or a cut. `bg`, `ink`, `hot` change the colours for this scene only. `html` is the picture. `ev` is the sounds (section 8).
The verdict scene needs the first word of the verdict said in its beat (`Strong evidence` waits for the word "Strong").

## 2. Frame rules

- The frame is 1080 x 1920. Left margin 60. Keep text left of x 1010.
- Text starts at y 160 or lower. The kicker sits at y 112, so a hook under it starts at y 170 or 180.
- Captions sit at y 1318 to 1450 on the left. Keep every picture and label out of y 1290 to 1470.
- Nothing important below y 1560. Ground, water and sky may run to the bottom as a backdrop.
- So the drawing zone is x 60 to 1020 and y 520 to 1280 under a two line hook (y 400 to 1280 under one line).
- Something is on screen from the first frame of every scene: give the first text `at: '+-0.4'`, and leave fixed parts without a move.
- One idea per scene. Big type is two to four words. Leave air (40 px or more) between a big number and its line.
- A scene holds about 2.5 to 7 seconds. Past that, bind a second move to a later word.
- On screen text: no dashes used as punctuation, no three dots, never "proof". The land around Jerusalem is Palestine.

## 3. Times

Every move starts at a time written one of these ways:

| written | means |
|---|---|
| `+0.4` | 0.4 s after the scene starts |
| `+-0.4` | before the scene starts, so it is already in on the first frame |
| `@water` | when the narrator says "water" in this scene's beats (no punctuation, any case) |
| `@water#2` | the second time the word is said |
| `@water-0.2`, `@water+0.5` | a little before or after the word (most moves look best 0.1 to 0.3 s before) |
| `^-1` | one second before the scene ends |

A number written `{44|forty-four}` in the script is `@44`. A word that is not said in the scene's beats is a miss (section 9).

## 4. Moves

Acts go in a `data-a` string, `kind time length numbers`, several split by `;`. Pieces take them as the argument named `a`.
Example: `C(540, 800, 60, 'var(--hot)', 'pop @stone-0.1 .4; fadeo ^-0.5 .3')`

| act | what it does | numbers |
|---|---|---|
| `fade`, `fadeo` | fades in, fades out | |
| `up` | a text line rises out of its mask (what `tx` uses) | |
| `rise` | comes up into place while fading in | distance in px (60) |
| `left` | slides in from the right | distance (300; negative comes from the left) |
| `move` | glides to a new place and stays | dx dy |
| `fall` | drops away, speeding up | dx dy degrees |
| `turn`, `unturn` | turns by an angle and stays; starts turned and settles | degrees |
| `pop` | springs up from nothing | |
| `scale` | changes size | from to |
| `grow`, `growx` | grows from zero height, from zero width (set `data-o`, section 10) | |
| `draw`, `undraw` | a line draws itself; a drawn line runs out again | |
| `wr`, `wl`, `wu`, `wd`, `wo` | wipes it in to the right, to the left, upward, downward; `wo` wipes it out | |
| `fill` | changes the fill colour at that time | a colour |
| `hit` | a short sideways shake | |
| `count` | counts a number (what `num` and `bars` use) | from to decimals year |
| `run` | starts turning at that time and keeps turning; write `_` for the length | degrees a second |
| `dim` | fades down to a level and stays there | level, such as .25 |

Loops go in `data-l`, one per element, and run for the whole scene. Example: `G(F('M500,900h80v80h-80z', '#C8962E', ''), '', 'data-l="swing 8 2"')`

| loop | what it does |
|---|---|
| `spin 30` | turns, degrees a second (negative turns the other way) |
| `swing 22 2.6 0` | swings like a pendulum: degrees each way, speed, phase. Use `rot` (section 5) to set the pivot |
| `flow 120` | runs the dashes of a dashed line, px a second (negative runs back). `chan` builds this |
| `stream 0 -260 2.2 0 1.2` | travels by dx dy, fades, starts again: period in s, phase 0 to 1, growth. `spray` builds this |
| `flick 0` | a flame flicker (phase). `flame` builds this |
| `wave 40 120` | slides a wave sideways: px a second, wavelength. `water` builds this |
| `bob 60 0 6` | rocks to and fro: px sideways, px up and down, speed (a saw, a boat, a bellows) |
| `slide 60 2.6 0` | glides left and right in step with `spin` and `swing` of the same scene: px, speed, phase (a saw on a crank) |
| `pulse 3` | breathes in brightness |
| `drift 80 0` | one slow move across the whole scene: dx dy |
| `kb 1.04 1.14 0 0` | slow zoom on a picture |

## 5. Pieces

Two kinds. SVG pieces return a fragment and go inside one `svg(...)`. HTML pieces stand beside it, joined with `+`.
Later pieces are painted over earlier ones. Pieces with `at` take a time; pieces with `a` take a whole act string.

### Base pieces (same as engine/)

- `tx(lines, x, y, size, o)` HTML. Text, one string or a list of lines. `o.k`: `'c'` the big condensed type, `'n'` serif, `'n i'` serif italic. Also `at`, `c` colour, `out` (time it leaves), `r` (px from the right edge, right aligned), `z`. Example: `tx(['Two', 'tonnes.'], 60, 170, 200, { k: 'c', at: '+-0.4' })`
- `num(from, to, x, y, size, o)` HTML. A counting number. `o`: `at`, `d`, `dec`, `suf`, `year: 1` (no comma), `c`. Example: `num(0, 2300, 60, 560, 260, { at: '@2300-0.4', suf: ' t' })`
- `svg(inner, o)` wraps the SVG pieces of a scene. `box(x, y, w, h, colour, a)` HTML, a flat rectangle. Example: `box(0, 1500, 1080, 420, 'var(--ink)', 'wu +0.1 .5')`
- `P(d, colour, width, a)` a line, `F(d, fill, a)` a shape, `C(x, y, r, fill, a)` a circle, `T(text, x, y, size, fill, a, attrs)` SVG text, `G(inner, a, attrs)` a group. Example: `P('M100,900H980', 'var(--ink)', 10, 'draw +0.2 .6')`
- `blob(points)` path data for a rough hand cut outline. Example: `F(blob([[200, 900], [540, 700], [880, 900], [540, 1100]]), '#8A6A4E', '')`
- `verdict(level, o)` HTML, the last scene. `o`: `q` the question, `sub` a line under it. Example: `verdict('Mixed record', { q: 'Could it lift the stone?' })`
- `ph(name, x, y, w, h, o)` HTML, a picture from `pics/`, only when the film has licensed pictures.

### Machines

- `gear(cx, cy, r, teeth, fill, a, o)` one gear; `r` is where it touches the next one. `o`: `spin`, `rot`, `holes` (0 for none), `stroke`, `sw`. Example: `gear(300, 800, 150, 18, '#C8962E', 'pop +0.1 .4', { spin: 40 })`
- `train(cx, cy, mod, list, speed, o)` gears that mesh and turn together. `mod` is px of diameter per tooth. `list`: `[teeth, direction in degrees from the gear before, fill]`. `speed` is the first gear, degrees a second. `o.at` makes them start on a word. `o`: `rot`, `stroke`, `sw`, `holes`, `a`. Example: `train(320, 960, 24, [[22, 0, '#C8962E'], [12, -38, '#D9482B'], [16, 30, '#F7F0DD']], 26, { at: '@turn-0.2' })`
- `wheel(cx, cy, r, spokes, colour, width, a, o)` a spoked wheel, capstan or water wheel. `o`: `spin`, `paddles` (their length), `fill`. Example: `wheel(620, 980, 150, 8, '#C8962E', 12, 'run @spin-0.3 _ 70', { paddles: 34 })`
- `rot(inner, px, py, R, a, loop)` a group that turns about the point (px, py): a lever, a crane arm, a door, a pendulum. `R` must reach past its farthest part. Example: `rot(P('M880,600V900', '#F7F0DD', 6, '') + C(880, 930, 44, '#D9482B', ''), 880, 600, 380, '', 'swing 22 2.6')`
- `chan(d, colour, width, at, o)` a line that flows: water in a channel, a rope over a pulley, a belt. It draws at `at`, then its dashes run. `o`: `v` px a second (negative runs back), `d`, `c2` dash colour, `op`, `k` dash width, `dash`. Example: `chan('M-20,640L330,720L560,780', '#3E8FA8', 30, '@water-0.2', { d: 1.1 })`. A rope: `chan('M300,700V1100', '#C8A46A', 12, '+0.2', { c2: '#7A5A30', op: 1, k: .5, dash: '6 16', v: 60 })`
- `spray(x, y, n, o)` things that travel and fade again and again: steam, smoke, sparks, drips, grain. `o`: `dx`, `dy`, `period`, `r`, `c`, `spread`, `grow`, `a`, `sd`. Example: `spray(250, 820, 7, { dy: -300, r: 26, c: '#C9D3E8', period: 2.4, grow: 1.2, a: 'fade @steam-0.2 .4' })`
- `flame(x, y, scale, a, o)` a fire that flickers, its base at (x, y). `o`: `c1`, `c2`. Example: `flame(250, 1010, 1.25)`

### Ground, water, walls, sky

- `strata(y, layers, seed)` the ground in section, from y down; the last layer runs off the bottom. Example: `strata(1080, [[130, '#8A6A4E'], [200, '#6E523B'], [400, '#53381F']], 3)`
- `water(x, y, w, h, colour, a, o)` water with a moving surface at y. `a: 'wu @fills-0.2 1.6'` fills it. `o`: `amp`, `len`, `v`, `clip` (path data of a basin that is not a box), `in` (SVG seen inside the water). Example: `water(580, 900, 400, 262, '#3E8FA8', 'wu @fills-0.2 1.6')`
- `blocks(x, y, w, h, rows, cols, fill, at, o)` a masonry wall, laid from the bottom course up from `at` (0: already standing). `fill` is one colour or a list. `o`: `each` seconds between blocks, `gap`, `rx`, `sd`. Example: `blocks(160, 590, 560, 560, 7, 4, ['#CDBB98', '#BFAE8C', '#D8C7A4'], '+0.2', { each: .09 })`
- `hatch(id, colour, width, gap, angle)` a pattern for cut surfaces, then `fill="url(#id)"`. Example: `hatch('cut1', '#6E7680', 6, 16) + F('M80,700H1000V1150H80Z', 'url(#cut1)', '')`
- `grid(colour, step, opacity)` a blueprint grid behind a mechanism. Example: `grid('#F7F0DD', 60, .07)`
- `stars(seed, n, colour, o)` a sky of stars, some twinkling; `o.y0`, `o.y1` the band. `moon(x, y, r, colour, a)`. `sun(x, y, r, colour, a, o)` with slowly turning rays (`o.spin`, `o.rays`). Example: `stars(8, 70, '#F7F0DD', { y1: 900 }) + moon(880, 300, 70) + sun(850, 420, 90, '#F2B53A', 'pop +0.1 .5')`

### Scale, labels, pointers

- `person(x, y, h, fill, a)` a standing figure, feet at (x, y), `h` px tall. The scale reference: h px is about 1.7 m. Example: `person(830, 1150, 190, 'var(--ink)', 'rise +0 .5 80')`
- `dim(x1, y1, x2, y2, label, at, o)` an engineer's dimension line. `o.side: -1` puts the label on the other side. `o`: `gap`, `size`, `c`, `w`. Example: `dim(310, 926, 310, 1076, '2 m', '@two-0.1')`
- `callout(x, y, lx, ly, label, at, o)` a dot on the part at (x, y), a leader to (lx, ly), a serif label (a string or lines). `o.al`: `'start'` text runs right from (lx, ly), `'end'` runs left. `o`: `c`, `dot`, `size`. Example: `callout(770, 1000, 900, 600, ['the tank', 'fills'], '@tank-0.1', { al: 'end' })`
- `arrow(x1, y1, x2, y2, colour, width, at, o)` an arrow that draws itself. `o.bend` curves it (a fraction of its length, plus or minus), `o.d` seconds. Example: `arrow(440, 300, 440, 560, 'var(--hot)', 14, '@load-0.1', { d: .5 })`
- `lens(cx, cy, r, inner, at, o)` a magnifier with a closer view inside (`inner` is SVG drawn around cx, cy). `o`: `bg`, `c`, `w`. Example: `lens(600, 830, 250, C(560, 800, 60, '#C8962E', '') + C(690, 900, 40, '#D8DCE0', ''), '@lens-0.2', { bg: '#5C1418', c: '#F7F0DD' })`
- `locator(lon, lat, x, y, w, h, at, o)` a small map window centred on a place, with a pin that drops at `at`. East and north are positive. `o.span` is the degrees of latitude shown (40; smaller is closer). `o`: `label`, `lx`, `ly` (a negative `lx` puts the label left of the pin), `round: 1`, `sea`, `land`, `c`, `lc`, `ls`, `dx`, `dy`. Example: `locator(31.13, 29.98, 610, 170, 400, 400, '+0.5', { span: 36, label: 'Giza', round: 1 })`
- `timer(x, y, r, at, seconds, colour, o)` a ring that empties, for "pick one". Example: `timer(900, 330, 96, '@pick-0.2', 1.4, 'var(--ink)')`

### HTML pieces (beside `svg(...)`, not inside)

- `kicker(series, o)` the small format line of the first scene, at y 112. `o`: `c`, `hot`, `x`, `y`. Example: `kicker('How it worked')`
- `opts(items, o)` the answer cards of a quiz. `items`: `{ k: 'A', t: 'A board game', at: '@a-0.1' }`. `o.win` is the index of the right one and `o.rev` the time it is revealed: the others dim. `o`: `x`, `y`, `w`, `h`, `gap`, `size`. Example: `opts([{ k: 'A', t: 'A board game', at: '@a-0.1' }, { k: 'B', t: 'A voting machine', at: '@b-0.1' }, { k: 'C', t: 'A lottery machine', at: '@c-0.1' }], { y: 640, win: 2, rev: '@answer-0.1' })`
- `bars(items, x, y, w, o)` comparison bars that grow, each with a label and a counting value. `items`: `{ l, v, suf, dec, c, at, year }`. `o`: `h`, `gap`, `size`, `max`. Example: `bars([{ l: 'The old ship', v: 44, suf: ' m', c: 'var(--hot)', at: '@44-0.3' }, { l: 'A modern bus', v: 12, suf: ' m', at: '@12-0.3' }], 66, 640, 900)`
- `stamp(text, x, y, size, degrees, colour, at)` an outlined word that lands with a small hit. Example: `stamp('Checked', 500, 1050, 110, -9, 'var(--hot)', '@checked-0.2')`

## 6. A mechanism scene, step by step

Narrator, beat 2: "The beam tips, the bucket dips into the river, and the stone weight lifts it out full."

1. Fixed parts first, with no move: they are there from the first frame.
2. Then the moving part as one group, bound to the narrator's words with `@word`.
3. Labels last, each on its own word. Then the sounds, on the same words.

```js
{ b: 2, tr: 'slab', bg: '#D7E3E1', html: tx(['One beam,', 'one stone.'], 60, 170, 150, { k: 'c', at: '+-0.4' }) + svg(
    // 1. fixed: the ground, the river, the post
    strata(1170, [[80, p.m3], [400, '#6E523B']]) + water(0, 1110, 430, 200, '#3E8FA8') + F('M610,1175L650,700L690,1175Z', p.ink, '') +
    // 2. moving: beam, stone, rope and bucket turn about the top of the post (650, 700) on "tips", and back on "lifts"
    rot(P('M330,700H930', p.ink, 24, '') + C(930, 700, 60, p.m3, '') + P('M330,700V960', p.ink, 6, '') + F('M290,960h80l-12,80h-56z', p.hot, ''),
      650, 700, 520, 'turn @tips-0.1 .8 -16; turn @lifts-0.1 1.2 16') +
    // 3. labels
    callout(930, 700, 900, 520, 'the stone', '@stone-0.1', { al: 'end' })),
  ev: [['@tips', 'air'], ['@lifts', 'figure']] },
```

Other machines from the same parts: a rope is a `chan` with rope colours; a pulley is a `wheel` with `run` on the word the rope
starts; a piston or a sledge is a group with `move`; a saw or bellows is `data-l="bob 60 0 6"`; a door or lid is `rot` with `turn`.

## 7. Palettes

`pal: PAL.papyrus` sets the film. Every key becomes a colour variable, so `var(--m1)` works inside a piece, and `p.m1` in code.
Change the mood between scenes with `bg`, `ink`, `hot`, for example a dark scene: `bg: p.ink, ink: p.bg`.
`hot` must differ from both `bg` and `ink`, or badges, dots and the winning card vanish.

| name | bg | ink | hot | cap | capink | caphot | m1 | m2 | m3 |
|---|---|---|---|---|---|---|---|---|---|
| `papyrus` (papyrus and lapis) | #EADFC4 | #1B2A41 | #C8452C | #1B2A41 | #F6EEDC | #FF9A76 | #2B5C8A lapis | #C8962E gold | #8A6A4E wood |
| `basalt` (basalt and brass) | #23262B | #F1E9D8 | #E0A33A | #0F1114 | #F1E9D8 | #F2B84B | #C8962E brass | #6E7680 stone | #B5532F copper |
| `terracotta` (terracotta and teal) | #E7D3BC | #2A1B14 | #C2532F | #2A1B14 | #F6EBDD | #FF8E66 | #1F7A80 teal | #E9B872 sand | #7A4A32 clay |
| `jade` (jade and bone) | #E6E4D4 | #16302B | #D2553A | #16302B | #F3F0E2 | #FF9072 | #3E8E7E jade | #C9B37E bone | #8FB4A4 pale jade |
| `night` (night and ember) | #141B2E | #F4ECD8 | #F0703A | #0A0F1C | #F4ECD8 | #FF9A5C | #F2B53A flame | #3A4A78 dusk | #C9D3E8 moonlight |
| `limestone` (limestone and cinnabar) | #EFEBE1 | #22201C | #B8322A | #22201C | #F7F3EA | #FF7A66 | #CDBB98 stone | #8C8475 shadow | #3E8FA8 water |

Your own: `pal: { ...PAL.jade, hot: '#B8322A' }`, or a full set `{ bg, ink, hot, cap, capink, caphot }`.

## 8. Sounds

`ev: [['@word', 'kind']]`, two to five in a film, each on the word where the picture changes.
`tap` a card or label lands. `figure` a number or the key fact lands. `thud` something heavy lands. `stamp` a stamp.
`low` a dark turn. `verdict` the verdict word. `air` the picture moves (every scene change adds one by itself).

## 9. Checking a film

```bash
cd /home/user/rc-render
python3 shorts/provisional.py shorts/films/<id>        # stand-in timing from the script alone (timeline.json)
bash shorts/tools/still.sh <id>                         # contact sheet /tmp/st/<id>.jpg: two frames a scene, plus the end
bash shorts/tools/still.sh <id> 3.0,3.3,12.5 3          # chosen times in 3 columns: two close times show whether a loop moves
PW=$(npm root -g)/playwright node shorts/engine-19/thin19.mjs <id>     # miss must be 0
```

Open the sheet and read every frame: something on screen from the first frame of each scene, nothing in the caption band, nothing
important below y 1560, every label inside the frame and off the other parts. `thin19` must say `miss 0`; a miss names the beat
and the `@word` that is never said there. Its `thin:` list is the moments with almost nothing on screen: fill them.

## 10. Traps

- Never put a `transform` attribute on an element that has a move (`a`, `data-a`, `data-l`): the move replaces it. Put the move on a `G` around it.
- A move turns and scales about the centre of the element's own box. For another point use `rot`, or `data-o="50% 100%"` (percent of its box) as the `attrs` of `G`, `P`, `F`, `C`.
- One loop per element. For two loops, nest two groups. Acts can be many.
- A line that flows must not also `draw`: use `chan`, which does both with two lines.
- `hatch` ids must differ within a film.
- Set `al` on a `callout` near an edge so the label runs into the frame, and `side: -1` on a `dim` whose label lands on a part.
- `strata`, `blocks`, `spray` and `stars` reset the random seed. Call `seed(n)` before your own `rnd()`.
- A word bound with `@` must be in that scene's beats. Bind to plain words, not to names the voice may say differently.

## 11. Pieces added while making the 100 films (props.js) and what they taught us

People and animals: `man(x, y, h, { p, robe, cloth, belt, skin, hair, hat, tool, noshade })` (feet at x, y; poses in `POSE`),
`team` (a row pulling a rope), `ox`, `horse`, `beast` (lion or wolf), `hand`. Things: `amphora(x, y, height in px, c, d)`, `coin`,
`scroll`, `galley`, `temple`, `hall`, `pyr`, `steps`, `palm`, `plinth`, `crank` (a wheel that drives a rod), `spark`, `puff`.
Settings: `sky(top, bottom)`, `glow`, `peaks`, `dune`, `cloud`, `locator` (a round map with one place). Words in the picture:
`label`, `tag(text, x, y, size, ground, ink, at)`, `callout(dotx, doty, labelx, labely, text, at)`, `line` (a time line).

- `move` steps ADD UP: `move A 0 -100; move B 0 40` ends at -60, and `0 0` changes nothing. To bring a thing in from the side use `left @x .8 420` (from the right; a negative number comes from the left), from above `rise @x .4 -160`.
- There is no `right`, `tilt` or `bounce` move. `fall` needs dx and dy, and the piece leaves the screen.
- An `arrow` needs a time: `'+-0.4'`, never an empty string.
- A number spelled in the script is several words: bind to one that is really said (`@hundred` in "a hundred and thirteen").
- After `fadeo`, a second `fade` never brings a piece back: draw it twice.
- `stamp` and `bars` are page elements: put them outside `svg()`.
- A tag is about `letters x size x .46 + size x 1.1` wide. A label at size 90 that starts right of x 600 runs off the frame.
- Titles end near y 540. Anything taller (a flame, a rope from the ceiling, a statue) crosses them: hang ropes from a beam at y 556.
- Avoid "this month" and "this year" in the voice: a film may be posted months later. Say the month and the year.
- `b19/look.sh <id>` builds the sheet and runs the checks; look again after the real voice is in, since the timing moves.
- Before a render: `node shorts/engine-19/look19.mjs <id>` then `python3 shorts/tools/empty.py /tmp/look/<id>` lists every moment of 1.6 s or more with no picture. `thin19` misses them, because it counts the title.
