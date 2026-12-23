# What Remains: how the pictures are made

Every film is `films/<id>/film.js`, drawn in code by `engine-remains/` (canvas, no photographs until the last card).
One rule holds the series together: **the only real photograph in the film is the thing that remains, at the end.**

## Check a film
- `bash tools/sheet40.sh <id>...` (from shorts/): one still a scene, 70 percent in, sheet at /tmp/st/<id>.jpg. It also prints `MISSING` for a word, a prop or a held object that does not exist. Must be silent.
- `python3 remains/lint.py <id>...`: the words (length, numbers, dashes, ladder, mood).
- Stand-in timing runs about a quarter longer than the real voice. The limit is 90 s.

## The file
`const FILM = () => ({ photo: {src, note, pos, zoom, fit}, scenes: [...] })`. A scene:
`{ b: beat, at: '@word', set, grade, cam, focus: [x, y], slug: [place, date], items: [['prop', {x, y, h, ...}]], text: [{s, x, y, size, k, at, c}], glow, back, mid, front, fx }`
- Times: `@word` (said in this beat), `@word#2`, `@word-0.3`, `+1.2` (after the scene starts), `^-1` (before it ends). A year or number is found by its digits: `@1948`, `@17000`.
- Sets: land (kind: hills mountains dunes moor plain cliffs rocks ice forest city adobe mesas), sea, under, cave, room (deco: shelves cases columns arches boxes bars panel plain), desk, stage, black, map, record, remains.
- Grades: dusk dawn night day desert storm polar ember moor deep cave lamp cold. Moves: in out left right up down still push. Weather: snow rain dust embers bubbles ash spray.
- `d` is depth, 0 far to 1 near; under .5 fades into haze. Feet stand at y 1160 to 1210. Captions sit at y 1318 to 1450, so nothing that matters goes below 1240.
- People: `man`, `woman`, `kid` with p (pose), p2 and on (change of pose on a word), hold, wear, hat, c1, skin, beard. Crowds: `...folk(n, x0, x1, y, h, {each})`. A person writing by lamplight: `...writer(x, y, h, {lamp, m})`.
- Counters: `front: count('@word', beat, 4200, {y, size, pre, post})`. Two fronts: `both(a, b)`. Footprints: `trail`.
- The verdict beat is `{ b, set: 'record', grade, bg: {a scene} }`, then one more scene on the weak point. The last scene is `finish(8, grade, {at})`; the photograph needs at least 5 seconds.
- Reference films: wr-altamira, wr-white-sands, wr-luzia, wr-lascaux.

## Mistakes already made
- `pth()` fills. For a line use `L(c, colour, 'M...', width)`.
- A string in `bg` is read as a scene. `rise` takes numbers only.
- `@The` finds the first "The" of the beat: pick a rarer word.
- White words on a pale sky vanish: use dawn or dusk behind a place name.
- Never show a real person's face in close view. Human remains are drawn, never photographed, except where the museum shows them.

## The music
`mood` is cine-warm, cine-tense or cine-bright (sound.py, real recorded instruments): 62 to 72 beats a minute, one theme of five notes on the piano at the
start, strings that grow with the story, almost nothing under the verdict, and the theme on strings when the photograph comes.

## Facts to look at again on the day a film is posted
wr-luzia (reopening year), wr-hokulea (still sailing), wr-timbuktu (the city's safety), wr-archimedes (two more leaves are still missing), wr-silphium (the count of plants).

## The edit
Scenes longer than about 6.4 seconds get closer shots by themselves, cut on the start of a phrase (shotsOf in core.js). `near: 0` on a scene keeps it wide,
`near: [[x, zoom], [x, zoom]]` chooses what the closer shots look at. A scene whose `front` writes words is left alone, so its words are never cropped.

## The quiet on the photograph (hold)

The real voices are faster than the stand-in timing, and in 15 of 40 films the last words left the photograph on screen for less than 4.6 seconds. After check.py, run `node remains/hold.mjs $PWD <ids>` (needs PW): it writes `"hold"` into script.json, seconds of music without words before the lockup. align.py, sound.py and the engine read it; films without it are unchanged.
`remains/stills.mjs` makes the opening and the ending picture of each film for the review page.
