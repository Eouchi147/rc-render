# Long films: the scene author's guide

You draw the pictures of one long film: `shorts/long/films/<id>/film.js`. The script (`script.json`) is finished; every beat has a `draw`
note. The engine is `shorts/engine-long/` (1920 x 1080). It draws by itself: the word-by-word captions, the progress bar with chapter ticks,
the brand and the chapter title at the top, the **title card** (over the last beat of chapter 0), a **chapter card** before every other
chapter, and the closing **lockup** (verdict chip, sources). Working example with every template: `films/lf-demo/film.js`. Copy from it.

## Commands
```
python3 shorts/long/provisional.py shorts/long/films/<id>     # stand-in timing, until the voice exists
bash shorts/long/still.sh <id> --chapter 2                    # contact sheets /tmp/st/<id>_01.jpg ... (two moments a scene, labelled)
bash shorts/long/still.sh <id> 61.5,63,64 --cols 3            # exact moments; every frame at full size is in /tmp/st/<id>/
node shorts/long/thin.mjs <id>                                # must end with "no faults"  (--words: only the fast checks)
```
Work chapter by chapter: write its scenes, look at its sheet with your own eyes, fix, go on. `thin.mjs` finds cue words that are not said,
missing pictures and credits, words outside the frame or over each other at the end of a scene, scenes over 14 s, near-empty moments, dashes
and the word Israel. It cannot see ugliness, a label over a face, or a drawing that is wrong: look.

## The frame
- 1920 x 1080. Words and important drawing stay in **x 96 to 1824, y 90 to 850**. Backgrounds, photographs and slabs may run off every edge.
- Captions sit bottom left, y 878 to 1012, up to about x 950. Brand and chapter title: y 38 to 58. Credits: y 1031, right (left for a left half).
- People watch on phones: labels 40 px and up (never under 30), headlines 90 to 200, a hero number 300 to 440. At most about 6 labels a scene.

## A film
```js
function FILM() {
  const ink = '#0D1F2B', sand = '#E8DDC4';               // your own colours and drawings
  return { pal: { bg: '#DCE8EC', ink, hot: '#E3261C', cap: ink, capink: '#F3F8F9', caphot: '#FF6A5E' },
    title: { ph: 'otzi/similaun', pos: '50% 40%' },      // optional photograph behind the title card (also tint, kb)
    scenes: [
      { b: [0, 0], html: photo('otzi/similaun', { cap: ['Face down', 'in the ice'] }), ev: [['@face', 'thud']] },
      { b: [1, 0], tr: 'slab', bg: sand, html: timeline(...) + note(...) },
      { b: [1, 0], at: '@then', tr: 'zoom', html: ... },   // a second picture inside the same beat, starting on a word
    ] };
}
```
- `pal`: bg, ink (text), hot (one accent), cap / capink / caphot (caption slab, its text, its current word; also the cards and the lockup: a deep
  dark cap looks best). A palette of its own for every film. A scene may override `bg`, `ink`, `hot`; alternate light, dark, photograph, colour.
- `b`: `[chapter, beat]` from 0, or the global beat number. **Do not draw the title beat** (the last beat of chapter 0). A scene lasts until the next
  one begins; its cue words are looked up in all the beats it covers (or set `b1`).
- `at: '@word'`: the scene starts on that word. `tr`: `slab` (the signature wipe), `push`, `side`, `zoom` (`zx`, `zy` centre), `cut`. The first scene
  of a chapter is revealed by the card, its `tr` is ignored.
- `ev`: notes for the music: `[['@word', 'figure' | 'thud' | 'low' | 'verdict' | 'air']]`. `verdict` once, on the headline grade.
- Colours for drawings, computed for every scene from its bg and ink: `var(--ink)`, `var(--hot)`, `var(--bg)`, `var(--soft)` (quiet panel),
  `var(--mute)` (quiet text), `var(--onhot)` (text on hot), `var(--land)`, `var(--sea)`. A full photograph sets its own white text.

## Cues
`@word` when the word is said, as it is SHOWN (`{1,305|...}` is `@1305` or `@1,305`; `{$40|...}` is `@$40` or `@40`; `{92%|...}` is `@92`; `@otzi` finds
Ötzi; 's is ignored) · `@word#2` its second time in the scene's beats · `@word-0.2` earlier, `@word+0.5` later · `+0.4` after the scene starts (`+-0.3`
is already done as it opens) · `^-1` before it ends · `~0.3` one more offset, e.g. `@five-0.1~0.3`. A cue has no spaces.

## Templates (every one is on screen from the first frame; `cue`, `at` take any cue)
| Call | What |
|---|---|
| `head(lines, {at, sub, subat, c, x, y, w, h, size})` | Condensed headline, top left (96, 110). A string breaks itself, an array keeps its lines; the size fills `w` (1300) and `h` (420), 200 at most. `headBottom(lines, o)` gives the y under it. |
| `note(text, x, y, {at, size, w, c, r})` | Serif italic aside, wraps at `w` (640). `r: 96` aligns it right. |
| `photo('topic/name', {side, cap, sub, scrim, pos, kb, tint, cr, at, x})` | `side`: `'full'`, `'left'`, `'right'` (a leaning half; the words go in the other half). `scrim` for full: `'left'`, `'right'`, `'top'`, `'all'`, `'none'`: put the dark side where the words are, away from the face. The credit is automatic (`cr: 'text'` to write it, `cr: 0` for none). `x` moves the edge (bottom end; the top leans 236 px right). |
| `big(1991, {from, pre, suf, label, sub, at, subat, x, y, w, size, year, dec})` | One number that counts, with its label. Years: `year: 1`. |
| `map([lon0, lon1, lat0, lat1], {side, rect, pins, routes, areas, labels, scale, land, sea})` | Full frame by default; `side: 'right'` leaves the left for a `head` (`w: 760`). The view always fits the clear zone and the map runs on to the edges. `pins: [{at: [lon, lat], label, sub, cue, side: 'r','l','t','b', hot}]`, `routes: [{pts, cue, dash, c, d, arrow: 0}]`, `areas: [{pts, fill, cue, label}]`, `labels: [{at, text, italic: 0, size, rot, cue}]`, `scale` in km. Past the date line use 180 to 360. The coast is good down to a view about 4 degrees wide. |
| `timeline([{t, label, sub, cue, hot}], {from, to, title, step, fmt})` | Years, negative = BCE. Up to about 9 flags; they place themselves. |
| `bars([{label, v, sub, cue, hot, show}], {max, unit, title, rh})` | Horizontal bars, 2 to 5. `show` replaces the number, e.g. `'92%'`. |
| `ledger([{claim, grade, cue}], {title})` | Claims with grade chips. `ledger(null, {title})` takes the rows from script.json. |
| `list(['line', {text, sub, cue}], {title, x, y, w})` | 2 to 4 big numbered lines. |
| `quote(lines, 'Who, where', {at, cues, size, y})` | A real quotation, exact words, with its source. |
| `compare({title, lines, ph, cue, bg}, {...}, {x})` | Two panels and a leaning divider, colours or photographs. |
| `strata([{h, label, sub, fill, cue, hot}], {x, y0, y1, scale: {total, unit, step}})` | Cross-section, first layer deepest, heights in proportion; it fills the right half. |
| `verdict('Strong evidence', {q, sub, at, sat})` | The ladder and the answer; lands on the grade's first word. |
| `arrow(x1, y1, x2, y2, {at, c, w, bend})` · `callout(text, x, y, {to: [x, y], at, bg, size})` · `ring(x, y, r, {at, c})` · `person(x, y feet, height, {at, c})` · `gchip(grade, x, y, {at, r})` | Marks to lay over anything. |

One-line examples, all from the demo:
```js
photo('otzi/body', { side: 'right', pos: '60% 50%' }) + big(1991, { from: 1900, year: 1, at: '@1991-0.6', size: 330, y: 130, w: 780, label: ['Two hikers', 'look down'] })
map([5, 19, 41.6, 48.6], { pins: [{ at: [10.84, 46.78], label: 'Ötzi', sub: '3,210 metres up', cue: '@ötzi', hot: 1 }], routes: [{ pts: [[11.05, 43.2], [11.7, 44.6], [10.9, 46.6]], cue: '@copper', dash: 1 }], scale: 200 })
timeline([{ t: -3300, label: 'Ötzi', sub: 'dies in the ice', cue: '+0.1', hot: 1 }, { t: -2560, label: 'Great Pyramid', cue: '@pyramid-0.2' }], { from: -3500, to: -2400, title: 'Older than Stonehenge' })
bars([{ label: 'Early farmers', sub: 'from Anatolia', v: 92, cue: '@92-0.3', hot: 1, show: '92%' }, { label: 'Hunter-gatherers', v: 8, cue: '@8-0.2', show: '8%' }], { max: 100, title: 'Whose blood?', rh: 230 })
strata([{ h: 1.2, label: 'Rock', cue: '@rock' }, { h: 3, label: 'Old ice', sub: 'and the body, sealed in it', cue: '@ice-0.1' }], { x: 1000, y0: 200, y1: 900 }) + head(['A gully in', 'the rock'], { w: 700 })
compare({ title: 'An accident', lines: ['A fall', 'A storm'], bg: '#BFD6DE' }, { title: 'A killing', lines: ['No witness'], cue: '@killing-0.2' })
photo('otzi/ibex', { side: 'left', cr: 'Penny Magazine, 1836' }) + list([{ text: 'Ibex', cue: '@ibex-0.1' }, { text: 'Deer', cue: '@deer-0.1' }], { x: 1110, w: 700, y: 210 })
verdict('Established', { q: 'Killed by an arrow?', sub: 'Who, and why? Open.', sat: '@motive-0.1' })
```

## Your own drawings
The best pictures are the ones made for the sentence: a cross-section of the real object, a machine that moves, a scale comparison with `person`. Build them
from `svg(...)` with `P(d, colour, width, a)` line, `F(d, fill, a)` shape, `C(x, y, r, fill, a)`, `T(text, x, y, size, fill, a)`, `G(inner, a, 'transform="..."')`,
`blob(points)` hand-cut outline, `tx(lines, x, y, size, {k: 'c' condensed | 'n i' serif italic, at, c})`, `num(from, to, x, y, size, {at})`,
`ph(name, x, y, w, h, {clip, kb, a, cr})`, `box(x, y, w, h, colour, a)`. `a` is `"kind time length ..."`; several joined with `;`:
`fade fadeo up rise left move fall turn unturn pop scale grow growx draw wr wl wu wd wo fill hit count`; loops in `data-l`: `kb spin drift bob pulse ping`.
`left` takes a distance (negative comes from the left), `move` takes dx dy, `draw` draws a line, `wr` wipes to the right. `meas(text, size, 'c')` gives a width in px,
`wrap(text, size, width)` lines. `proj(view, rect)` turns [lon, lat] into [x, y] for drawing on a map (rect of the full map: `ZONE`).

## Rules
1. Something is on screen from the first frame of every scene. Use `+-0.3` or `+0` for the first thing, cues for the rest.
2. A new picture every 6 to 12 seconds; 60 to 90 scenes in a film. No template three times in a row; no two scenes alike side by side.
3. Pictures say what the words do not: numbers, places, sizes, cutaways. Never repeat the sentence on screen; 2 to 6 words are enough.
4. Words never cover a face or a busy edge, and never sit under the captions.
5. True to the numbers said: heights in proportion, dates in place, a person next to a wall at the right scale. If it is not to scale, write "Not to scale".
6. No em dash, no en dash, no "..." on screen. British spelling, as in the script. No proof words ("proves", "debunked").
7. The land around Jerusalem is labelled **Palestine**, never Israel: on maps and in every word on screen.
8. Photographs only from `shorts/pics/` (licensed, with a credit). Real people and human remains with dignity. A reconstruction or a replica is labelled as one.
9. Write only in your film's folder. Need another template? Write it inside your `FILM()`.

## Voice (after the pictures work; not the scene author's job)
`python3 shorts/long/takes.py <kinoforge checkout> <new job name> <id>...` writes the voice job by parts and `films/<id>/parts.json`. When the takes are back:
`python3 shorts/long/assemble.py shorts/long/films/<id> --model /tmp/asr/m --takes <folder>` makes voice.wav and the real timeline.json; read every
"script -> heard" line, then run still.sh and thin.mjs again, because the real voice moves every cue.

timeline.json: `{"words": [{w, start, end, beat}], "beats": [{start, end, chapter}], "chapters": [{title, mood, start, end, first, n}], "duration", "meta"}`; `beat` is global,
`chapter.start` is when its card appears (lib.py: CARD 2.6, LEAD 0.25, GAP 1.5, TAIL 8). Then `shorts/render.mjs <film dir> shorts/pics video out.mp4 3`.
