# KIT-game: the play-along formats (TC Three Clues, VS Pick One, TL Two Truths, One Lie)

Code: `shorts/engine-lw/fmt-game.js`, one global `GAME`. Read `KIT-core.md` first for the basic pieces (`tx`, `num`, `svg`, `G`, `F`, `P`, `C`, `T`, `verdict`, `wmap`, `pin`, `route`) and moves.
Exemplars, copy the nearest one and change the data: **TC** `films/machu-picchu-clues`, **VS** `films/sudan-pyramids`, **TL** `films/terracotta-lie`.

`const Q = GAME.TC(0)` (or `VS`, `TL`; the number picks a palette, 0 to 3) gives `Q.L` (colours), `Q.pal` (the film palette) and scene pieces. Each piece returns the full `html` of one scene. You write: the words from script.json, one drawing per card, and the two or three scenes that explain the answer.

House look: saturated flat ground, cream cards with a hard shadow, one loud accent (`L.hot`), giant condensed letters, one drawing per card.

## The 10 minute recipe
1. Open script.json, list the beats, choose a palette no sibling film uses (the lead spreads them; else code number mod 4).
2. Fill the skeleton below for your format. Every `@word` must be in that scene's beat (shown side of `{shown|spoken}`: `@1974`, `@2,430`).
3. Draw the three card drawings (or two sides). Use `M.*` motifs when one fits.
4. `bash shorts/lw/still.sh <id>`, read the sheet, then `node shorts/lw/thin.mjs <id>`: miss 0, no errors.

## Skeletons

### TC
```js
function FILM() {
  const Q = GAME.TC(1), L = Q.L, navy = L.cink;
  const CL = [ // lines: on the big card. short: when filed (max 34 letters). art(B): svg string inside B = {x:56, y:800, w:968, h:470}, clipped to the card
    { short: 'A city cut from pink rock', lines: ['A city cut', 'from pink rock'], tag: 'hard', art: B => M.stoneWall(540, 1040, 2) },
    { short: 'Rich from camel caravans', lines: ['Rich from', 'camel caravans'], tag: 'medium', art: B => 'TEXT_OR_SVG' },
    { short: 'Known since 1812', lines: ['Shown to a Swiss', 'traveller in 1812'], tag: 'easy', art: B => 'TEXT_OR_SVG' } ];
  return { pal: Q.pal, scenes: [
    { b: 0, html: Q.open({ code: '18.xx', hook: ['Three clues.', 'One lost city.'], art: svg('TEXT_OR_SVG', { z: 2 }) }) },
    { b: 1, tr: 'cut', html: Q.clue(CL, 1) }, { b: 2, tr: 'cut', html: Q.clue(CL, 2) }, { b: 3, tr: 'cut', html: Q.clue(CL, 3) },
    { b: 4, tr: 'cut', html: Q.count(CL), ev: [['@three', 'tick'], ['@two', 'tick'], ['@one', 'tick']] },
    { b: 4, at: '@petra', tr: 'zoom', ...Q.flash, html: Q.reveal({ name: 'Petra', map: { lat: 30.32, lon: 35.44, span: 50, label: 'Jordan' }, art: svg('TEXT_OR_SVG', { z: 2 }) }), ev: [['@petra', 'verdict']] },
    // your two or three scenes on what most people do not know
    { b: 6, tr: 'slab', ...L.v, html: verdict('Strong evidence', { q: 'TEXT_OR_SVG', sub: 'TEXT_OR_SVG' }), ev: [['@strong', 'verdict']] },
    { b: 7, at: '@how', tr: 'slab', html: Q.score({ note: 'Comment 1, 2 or 3.', h: 470, y: 640, pics: [(w, h) => 'TEXT_OR_SVG', (w, h) => 'TEXT_OR_SVG', (w, h) => 'TEXT_OR_SVG'] }) },
  ] };
}
```
### VS
```js
  const Q = GAME.VS(1), L = Q.L; const aArt = 'svg string drawn around x 600 to 1080, y 330 to 640', bArt = 'svg string drawn around x 600 to 1080, y 840 to 1270';
  { b: 0, html: Q.duel({ code: '18.xx', q: 'Which wreck lies deeper?', A: { name: 'Titanic', art: aArt }, B: { name: 'Endurance', art: bArt } }), ev: [['@pick', 'stamp']] },
  { b: 1, tr: 'zoom', ...Q.side('A'), html: Q.focus('A', { name: 'Titanic', lines: ['Sank in 1912'], art: svg('TEXT_OR_SVG') }) },
  { b: 2, tr: 'slab', ...Q.side('B'), html: Q.focus('B', { name: 'Endurance', art: svg('TEXT_OR_SVG') }) },
  { b: 3, tr: 'push', html: Q.lock({ A: { name: 'Titanic', art: aArt }, B: { name: 'Endurance', art: bArt } }), ev: [['@three', 'tick'], ['@two', 'tick'], ['@one', 'tick']] },
  { b: 4, tr: 'cut', html: Q.answer({ winner: 'A', A: { name: 'Titanic', value: 3800, unit: 'metres down', at: '@3,800-0.1' }, B: { name: 'Endurance', value: 3008, at: '+0.6' } }) },
  { b: 7, at: '@did', tr: 'slab', html: Q.close({ q: ['Did you pick', 'Titanic?'], sub: 'Be honest.', labels: ['Titanic', 'Endurance'], note: 'Comment A or B.' }) },
```
### TL
```js
  const Q = GAME.TL(2), L = Q.L; const ST = [{ short: 'TEXT_OR_SVG', lines: ['TEXT_OR_SVG', 'TEXT_OR_SVG'], art: B => 'TEXT_OR_SVG' }, { /* same */ }, { /* same */ }]; // same shape as CL
  { b: 0, html: Q.open({ code: '18.xx', hook: ['One of these', 'is false.'], sub: 'The Vasa. Three facts.', flag: false, art: svg('TEXT_OR_SVG', { z: 2 }) }) },
  { b: 1, tr: 'cut', html: Q.say(ST, 1) }, { b: 2, tr: 'cut', html: Q.say(ST, 2) }, { b: 3, tr: 'cut', html: Q.say(ST, 3) },
  { b: 4, tr: 'cut', html: Q.count(ST), ev: [['@three', 'tick'], ['@two', 'tick'], ['@one', 'tick']] },
  { b: 5, tr: 'cut', html: Q.lie(ST, 2, { at: '@storm-0.05', truth: ['A light breeze.', 'Too little ballast.'], tat: '@breeze-0.1' }), ev: [['@storm', 'stamp']] }, // 2 = index from 0 = data.lie_index
  { b: 6, tr: 'slab', html: Q.truths([{ n: 1, lines: ['TEXT_OR_SVG'], at: '@first', proof: 'one short line' }, { n: 2, lines: ['TEXT_OR_SVG'], at: '@raised', proof: 'TEXT_OR_SVG' }], { title: 'So these two are true' }) },
  { b: 7, at: '@which', tr: 'slab', html: Q.close({ sub: 'Did it fool you?', note: 'Comment 1, 2 or 3.' }) },
```

## Every function

**TC** (`Q = GAME.TC(i)`)
- `Q.open({code, hook, sub, art, cx, cy, size, y})` hook huge, three numbered cards at the lower left. `art`: an `svg(ART, {z: 2})` behind the cards; its focal point goes right of x 700, y 720 to 1100. `cx`, `cy`: card positions, three numbers each.
- `Q.clue(CL, k, {still, task, label})` clue k (1 to 3) on the big card, earlier ones filed above. `still: 1` = no entrance, for a second scene of the same clue. `task` = the line at the top (default "Name this lost city"; "Name this wreck").
- a clue item: `{short, lines, tag, art, size, extra}`; `extra` = more html on top of the card (a `num`, a `tx`, always `z: 6`). `lines: ['']` leaves the text area for your own number.
- `Q.count(CL, {text, ring})` the countdown beat. `Q.flash` spread into the reveal scene (accent ground).
- `Q.reveal({name, size, map: {lat, lon, span, label, box: {x, y, w, h}}, art, kicker})` the answer. Name: one string or two lines; map card default lower right.
- `Q.score({sub, note, pics, h, y})` "How many clues did you need?" with tiles 1, 2, 3.

**VS** (`Q = GAME.VS(i)`)
- `Q.duel({code, q, A: {name, art}, B: {name, art}, pick, or})` split screen. `art` is an svg STRING (not `svg()`), clipped to its half. Dividing line: y 790 at the left, 650 at the right. `pick`: the word that stamps "Pick now" (default `@pick`; false = none).
- `Q.side('A'|'B')` spread into a scene: that side's ground. `Q.focus(side, {name, lines, art, vs, ly, lsize})` name at the top, 1 to 3 lines under it, your art (html).
- `Q.lock({A, B, text, ring})` "Locked in?" with the dial on the line; give it the same `art` as the duel.
- `Q.answer({winner: 'A'|'B'|'tie', A, B, at, suf, dec, year, win, note, noteAt, cols, dy})` the line slides to give the winner the frame, the loser dims, numbers count, bars grow to ONE scale. Side: `{name, value, unit, at, uat, mark}`. `unit` may be 1 to 3 short lines beside the number. `mark: (x, y) => svg` draws one small mark per thing instead of a bar (counts up to about 260; foot of the mark at x, y; cell 30 x 31). `year: 1` = no thousands comma. `suf: ' m'`. `win: 'Older'` changes the "Winner" stamp, `win: false` removes it.
- `Q.close({q, sub, labels | pics, note})` tiles A and B.

For years, a longer bar must mean older: pass ages in years (`11500`, unit 'years old'), not dates.

**TL** (`Q = GAME.TL(i)`)
- `Q.open({code, hook, sub, art, flag})` hook and your teaser (`flag: false` when the hook itself says one is false). Bring your own numbered cards with `GAME.card` if wanted.
- `Q.say(ST, k, {still})` statement k; the red tag stays up. `Q.count(ST)` the countdown.
- `Q.lie(ST, index0, {at, big, truth, tat, tlabel, tcol, card, size})` strikes the lie on both cards, stamps FALSE at `at`, writes `truth` (1 to 2 lines) at `tat`. `card`: svg string on the lower part of the big card (y 1080 to 1250).
- `Q.truths([{n, lines, proof, at}], {title})` two ticked cards. `Q.flag({text})` the red tag with other words. `Q.close({sub, note, pics})`.

**Loose parts** (any format)
- `GAME.marks(n, {x, y, cols, dx, dy, at, d, draw, up})` a unit chart: n marks in rows, arriving row by row. svg string.
- `GAME.card(x, y, w, h, {c, r, rot, deck, a, inner, z})` card with a hard shadow; `inner` html is relative to the card.
- `GAME.disc(label, x, y, d, {c, ink, rot})` round tag. `GAME.lab(text, x, y, size, {c, bg, rot, r})` small capitals, `bg` makes it a pill.
- `GAME.stamp(text, x, y, size, {at, c, bg, rot})` stamp that lands on a word.
- `GAME.ring({x, y, r, plate, trk, c, ink})` the dial: empties by thirds on @three @two @one.
- `GAME.half(side, y, svgString)` clip to one half of the split. `GAME.fit(lines, width, max, 'c'|'n')` biggest font size that fits (measured widths). `GAME.cw(text, 'c'|'n')` width in ems.
- tile `pics: [(w, h) => svg]` small drawings under the figure; leave the top 45 % free. Tiles are 303 wide for three, 469 for two.

## Palettes (`GAME.LOOKS.TC[i]`: bg, ink, hot, hink (ink on hot), card, cink (ink on card), deep, dim, v (verdict scene))
| i | TC | VS (A over B) | TL |
|---|---|---|---|
| 0 | ultramarine, yellow (Machu Picchu) | sun yellow / cobalt, red (Sudan) | royal blue, yellow (Terracotta) |
| 1 | tomato, yellow | coral / teal, yellow | marigold, crimson |
| 2 | forest, orange | lime / plum, pink | teal, yellow |
| 3 | plum, mint | bone / crimson, yellow | coral, lemon |

Add two material colours of your subject (stone, bronze, leaf) and use them in every drawing of the film. Explaining scenes may leave the ground colour: one darker or warmer ground per idea.

## The exemplars, beat by beat
**machu-picchu-clues (TC)** 0 hook, three cards, a "?" in the saddle of a cloudy ridge · 1a card 1 with a stone wall and a door that narrows upwards (a hint only experts read) · 1b `still`: 0 to 200 and 200 blocks (`marks`) · 2a 0 to 2,430, ruler and mountains · 2b helmet, red cross, "as far as we know" · 3 newspaper 1911, plate camera slides in on "Bingham" · 4a dial · 4b zoom to the reveal; it holds through the first sentence of beat 5 · 5a "It was never lost." terraces, two houses on "families" · 5b the boy leads · 6a sign "Machu Picchu", struck on "wrong" · 6b 2021, three papers, the old name pops up on each · 7a "Huayna Picchu", arrow from peak to town · 7b verdict at `@right` · 8a town back in cloud · 8b tiles 1, 2, 3 with the three clue drawings.

**sudan-pyramids (VS)** 0 duel · 1a Giza large · 1b 118 marks, 118 counts on its word · 2a Nile drawn from Giza up to Meroe · 2b red route down the Nile into Egypt on "conquered" · 3 lock · 4 answer: 118 against 255 marks at one scale · 5a the two profiles at one height, angles labelled · 5b 6 m and 30 m with a person · 6 field of 210 pyramids, 200 counts · 7a verdict · 7b ruins on "many" · 8a the Giza postcard drops off the frame on "not" · 8b tiles A, B.

**terracotta-lie (TL)** 0 hook, grey army, three cards · 1 well section, spade, head, 1974 · 2 one soldier split grey and painted; a colour dot on each colour word · 3 sword, glints on "chrome" · 4 dial · 5 lie struck and stamped on "chrome", "For decades, a widely held belief" · 6a 464 marks, 37 turn gold · 6b hilt close up, lacquer drips · 6c sword shining in the soil · 7a two ticked cards · 7b verdict · 7c paint falls off the face in pieces, "4 minutes" · 8a grey army painted on "paint" · 8b tiles 1, 2, 3.

## Mistakes to avoid
- Giving the answer away: no place name, famous outline or country before the reveal in TC; no painted soldier in the TL hook. In the hook, tease with a "?" or numbers.
- Clue text and drawing overlap: with a drawing at B, card 1 has room for 3 lines, card 2 for 3, card 3 for 2. Text that shares height with a tall drawing: set `size` so it stays left of it.
- Reusing one `wmap()` result in two scenes: the map vanishes (its clip id is hidden with the first scene). Call `wmap()` once per scene. The same goes for any `<clipPath id>`: ids are per film, so never repeat one.
- Clue scenes need `tr: 'cut'`, or the filed cards slide with the scene.
- Unspoken timing words: `@three` exists only in the countdown beat. In "Clue three", use another word.
- Scene waits empty for a word: show the drawing at `+0`, let only the number wait.
- `verdict` looks for its word in the scene's beat; start the scene a few words earlier (`at: '@right'`).
- A subject too small on the card. If a drawing uses under half of B, scale it up; crop it off the card edge rather than shrink it (soldier, hilt).
- Unlabelled scale: two things compared share one ground line and one scale; say so with a bar, marks or a person.
- `art` in `duel`, `lock`, cards and `lie.card` is a plain svg string; `art` in `open`, `focus`, `reveal` is html: wrap it in `svg(ART)`.
- Labels on a map around Jerusalem say Palestine.
- `fall`, `move` and friends take the time first: `fall @not+0.1 1 -300 1700 -40` = at, seconds, dx, dy, degrees.
