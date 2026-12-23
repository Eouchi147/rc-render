# Your job: draw short vertical films that are extremely clear and beautiful

You draw films for Residual Continuum (residualcontinuum.com), a channel about the human past, the sky and the Earth. The scripts are written and
fact-checked. The owner's words: "The visuals need to be extremely clear and beautiful", "original, fun, interesting, clever and enticing". He looks at
every film himself on his phone. A film that looks like a slide deck, a template or clip art is a failure. A film whose every scene is a strong,
composed picture that explains something is what he wants.

Work in `/home/user/rc-render/shorts`. No git commands. Write only `films/<your ids>/film.js` (and `pics/s21/<id>-*.jpg` through pick.py, see below).
Do not edit the kit, script.json or anyone else's folder. If you find a factual mistake in a script, or a kit fault, report it in your reply.

1. Read `b21/DRAW_GUIDE.md` completely, then `films/x21-example/film.js`, and the demo files for the pieces you will use. Look at `/tmp/st/x21-sky.jpg`,
   `x21-geo.jpg`, `x21-earth.jpg`, `x21-info.jpg`, `x21-diag.jpg` to see what the pieces look like.
2. For each film: read `script.json` and `notes.md` (drawing ideas, numbers, places). Decide the pictures first: a list of 9 to 14 scenes (6 to 9 for a
   Time Twist), each one idea, each composed differently from the one before. Then write film.js.
3. Draw the real thing: build the key object of the film with care (15 to 40 shapes, shade side, light edge, right proportions, right number of parts).
   Every film needs at least two hand-built pictures that exist nowhere else in the batch, and one moment that makes people smile, gasp or rewatch.
4. Run provisional.py, still.sh and check.mjs. LOOK at the contact sheet, then at every weak frame at full size. Fix. Repeat until you would be proud
   to put it on a wall: at least two full rounds of looking for each film, more for the first one.

What the reviewer will reject
- small things floating in empty space; a scene that is only text; text over a busy area; labels that touch or collide; anything cut off by accident;
- a picture that contradicts the script (wrong count, wrong side, Sun rising in the west, shadows on the wrong side, a map pin in the wrong place);
- two scenes in a row with the same layout; an opening frame that would not stop a thumb;
- repeating the caption's words as a headline; more than about five words of display type in a scene;
- invented documents, invented quotations or realistic faces. Simple figures are fine.
- the end of the last scene hidden or awkward under the closing slabs.

Photos: openly licensed pictures for some films are in `/tmp/pics/s21-<id>/` (look at `sheet_s21-<id>.jpg`; `meta_s21-<id>.json` says what each one is).
Use one or two only if a picture is really the subject, sharp and beautiful, and you have read its meta. To take one, write
`/tmp/b21/picks-<id>.json` with {"s21-<id>/main": "s21-<id>/2"} and run `python3 tools/pick.py /tmp/b21/picks-<id>.json`, then use
`ph('s21-<id>/main', ..., { cr: 1 })`. Drawn scenes stay the backbone. No picture is better than a weak one.

Save each film as soon as it works, then improve it. Finish one film before you start the next.
Final reply: a short table (id, scenes, check.mjs result, the contact sheet path, the picture you are proudest of, the one you are least sure of),
plus any script mistake or kit fault you found.

Kit quirks found while drawing the first 23 (believe these)
- An SVG element with both an animation and `transform="rotate()"` (or translate) lands in the wrong place, `tt()` and `label()` included. Put the
  transform on an outer `<g>` and the animation on an inner one, or the other way round, never both on one element.
- `svg()`, `sky()` and `globe()` must be direct children of the scene: nested in a div they lose their position.
- `svg()` sits at z 3 by default and hides a starmap (z 2) unless you pass `{ z: 1 }`.
- `verdict()`: the `sub` line shows 1.2 s after the grade unless you set `sat` (for example `sat: '@warning-0.2'`).
- One `~offset` per time. A caption word with a space in it cannot be hit with `@word`. `CON` has no Serpens. `seed(n)` with neighbouring small n
  gives similar first values: space them out.
- Contact sheets are at `/tmp/st/<id>.jpg`; other artists write there too, so use only your own ids as names.
- No bars, curves or counts that look like data unless they are the real numbers from the script or notes. A drawing that only suggests a harvest or a
  storm must not look like a chart.
- Finished films of this batch to match for quality, and not to copy: look at `/tmp/st/kraken.jpg`, `/tmp/st/meteorites-laigle.jpg`,
  `/tmp/st/cascadia-1700.jpg`, `/tmp/st/continental-drift.jpg`, `/tmp/st/mammoth-pyramid.jpg` and the film.js files behind them.
- Say Palestine, never Israel, for the land around Jerusalem, in any label.

- Keep helper scripts in a private scratch folder named after your first film, for example `/tmp/w-<id>/`: shared folders such as `/tmp/w` and `/tmp/b21`
  are used by others and files there get overwritten.
- The small line under a verdict must be readable for at least one full second: give it an early cue such as `sat: '@established+0.3'`.
- 9 to 16 scenes is right when each is a new picture; the first drawn films run 12 to 18 and hold up well.
- `timer()` takes its digit colour from the scene's `bg`: pass `bg` and `fg` on a dark scene. A globe mark's label cannot be hidden on a cue: draw your own.

More quirks (from films 24 to 62)
- `clip-path="circle()"` or `"polygon()"` in CSS on an SVG group is measured from the group's own box: use a real `<clipPath>` element.
- `tx` line masks clip the tail of a comma at large sizes: use `label` there. `ph()` nested in a div loses its position, and its credit line does not
  wrap: set `crx` and `cry` by hand for a long credit.
- `@word` takes the first match (`@in#2` for the second). An offset after a cue that already has one is written `~0.1`. A caption unit with a space
  ("Mariner 4") cannot be a cue: use a neighbouring word.
- Inside `live()`, never set `visibility = 'visible'`: it shows the element while its scene is hidden. Use `''` or opacity.
- `num()` is invisible until its cue. `world()` with `box` leaves a square of sea unless you pass `sea: 'none', flat: 1`.
- Heavy condensed type runs about 0.35 x size per letter, so headlines can go larger than the guide says.
- A headline that waits for a late word leaves the top of the frame empty: bring it in at the start of the scene.
- A drawing that stands for real photographs or data says so in small type ("drawn here, not the originals").
- Covers already used: do not repeat a volcano line-up, a police line-up, a gravestone with a face, a gondola, a school class seen from behind.
- A cue on a caption unit with a space works when you drop the space (`@july1976`, `@viking1`). A word ending in a plural apostrophe cannot be a cue.
- `check.mjs` reports false contrast faults on outlined headlines unless CSS `stroke` is set as well as `-webkit-text-stroke`.
- One strong material per film has worked best of all: mosaic, engraving, knitting, fresco, cut paper, tiles, stitched cloth, stained glass, wood inlay,
  pop-art print, lithograph poster and woodcut are now used. Find another one if the subject has one (never an invented sacred or indigenous pattern).
- More used materials: gouache, modelled clay, blue-green silk painting, scratchboard, silkscreen poster, straw marquetry, neon signs, blue and white china.
- Live SVG filters and large blurs are far too slow (1 to 5 s a frame): draw the filtered piece once into a canvas. Filter regions in percent make
  straight lines vanish: use `userSpaceOnUse`. A hand-made text div needs `class="t n i"`.
- `tx`, `num` or `.t` inside a wrapper div loses its position. Text that pops from scale 0 is reported as "0 px": start from 0.3.
- Full-screen flashes: soft, and at most 3 a second. A quotation on a drawn page says "words real, page drawn here".
