# Batch 22: the fun and clever side of the past

100 shorts, codes 22.01 to 22.100, in quiz and guess formats: daily life, food and drink, animals, games, music, medicine, money.
The goal is engagement: every film asks the viewer something, and ends on a question worth a comment. Read ../HOWTO.md first; this adds to it.

## Files
- `b22/topics.json`: every film (id, code, series, narrator, group) and the reserves. `b22/s_<group>.py`: the scripts of one group, each a `film(...)` call (see `s_00.py`, `lib.py`).
- `films/<id>/film.js`: the pictures, on the look in `engine-quiz/` (the New Evidence engine plus quiz pieces). `films/guess-maikop-straws/` is the model.
- `python3 b22/build.py <id> ...` checks the rules and writes script.json and a stand-in timeline for those ids. `node b22/look.mjs <id> ...` reports missing words, page errors and
  near-empty moments and writes the contact sheet /tmp/look/<id>.jpg (two moments per scene). `T=12.5,13.2 node b22/look.mjs <id>` takes the moments you name instead. Run both from `shorts/`.

## The script
- Facts first. Open the source itself (journal page, museum page, university release, a solid science desk) and read the number before you write it. No fact from memory alone.
  `checks` holds at least three (claim, address, the words that back it), from pages you opened. If the film's main claim does not hold, take a reserve topic instead and say so.
- The verdict is honest: Open question, Awaiting discovery, Mixed record, Plausible, Strong evidence, Established. One beat says it in words. A good story with a weak base gets a low rung, and says why.
- 7 to 9 beats, 150 to 175 spoken words. Short sentences, plain words, British spelling, a light touch. The first beat is the hook: one object, one surprising claim. The last line stays with you and asks for a comment.
- Quiz films (What Is It?, True or False?, Which Came First?, Price Check, and any film with a guess in it): the question, the choices by name ("Is it A, ... B, ... or C, ...?"), then a beat that is exactly
  "Three. Two. One." (the countdown runs on those words), then the answer as the first word of the next beat ("C." or "False."), then how we know.
- Every number and year is {shown|spoken}. No em dash, no en dash, no "...". No "Israel": the land around Jerusalem is Palestine (owner's rule), in words, captions and maps.
- The voice reads what is written: avoid odd abbreviations; a name it may misread gets `say_as={"Maikop": "My kop"}`.
- Caption: two or three sentences and a question to answer in the comments. Hashtags: 3 to 5. Sources: author, year, journal, DOI where there is one.

## The film
- 1080 x 1920. Safe area for words: y 150 to 1290. Captions sit at y 1318 to 1490 on the left. Below 1560 the apps draw their buttons: pictures may run there, words may not.
- One scene per beat or more; something is on screen from the first frame of every scene; one idea per scene; the drawn subject is BIG (at least a third of the frame) and built from flat shapes
  in the film's own palette of five or six colours with one hot accent. No emoji, no cartoon faces. Words are at least 44 px, condensed heads 110 px and up. Nothing overlaps words; nothing is cut by the frame by accident.
- Quiz pieces (engine-quiz/kit.js): `badge(series)`, `opts([{t, at}], {y, h, gap, size, ok, rev, okink})`, `timer(x, y, r, {to, track, ink})`, `stamp(text, x, y, {at, size, c, rot})`,
  `tline(items, {y0, y1, spans})`, `bubble(x, y, w, h, {tail})`, and `R El Ln Pg hatch dots`. New moves: dim, stampin, undraw, bump, flip, swing, drop, show, hide, tint, ink.
  A move may end at a second reference: `"undraw @three @c#2"`. A scene that holds the choices, the countdown and the answer spans the beats: `{ b: 2, b1: 4, ... }`, and the next scene starts inside the beat: `{ b: 4, at: '@man' }`.
- Words as time: `@word` is the first time the word is said in the scene's beats, `@word#2` the second. Single letters match the article too ("A" and "a"): use the words of the choice (`@sceptre-0.5`).
- Music notes (`ev`): tap, thud, low, figure, stamp, verdict, air. A tap on each choice and each count, a figure on the answer, verdict on the verdict word.
- The closing card rises 0.55 s after the last word from the bottom right and covers everything below a line from (0, 950) to (1080, 570): keep the last scene's words above it.
- Look at every sheet. Fix, render again, look again, until: miss 0, no page error, every word readable, nothing collides, the choices, countdown and answer all show.
- Light and bodies (second half of kit.js): `lg rg` gradients, `glow`, `rays`, `shade` (a soft ground shadow), `pot(profile, x, y, s, {c, bands, inner})` for anything turned or thrown (pots, jars, cups, bottles, bells), `person(x, y, s, {...})` jointed flat people,
  `landmap({lon, lat, x, y, w})` + `pin` true coastlines (let the map bleed off the frame, or crop it in a box: its top and bottom edges are straight), `mixc(a, b, p)` to darken or lighten a colour of the palette.
- Playful formats, each with moving parts: `chat([...])` an old letter as a phone chat, `bill(title, rows)` a receipt, menu or price list, `front(name, headline)` a newspaper front page, `tag('8 denarii', x, y)` a price tag, `meter(label, value, x, y, w)` a bar with its number.
  Use one where it fits the story, not everywhere. Invent others in your own film.js: a shop sign, a wanted poster, a score board, a test result, a school report, a recipe card, a museum drawer, a game board, a split screen then and now.

## One look per film
A viewer who sees three of these in a row must see three different films. Choose for each: a palette of its own (not teal and gold, not navy and orange again), a leading format, a light (night lamp, noon, dusk, studio), and a way to show scale (a hand, a person, a coin).
Depth: a background, a subject and something in front; ground shadows; two or three tones on every shape (lit side, body, dark side); small true details of the real object, looked up before drawing. The subject moves for a reason: it is poured, opened, turned, lit, put together, cut away.
Empty lower thirds look unfinished: let the ground, the table, the water or the subject run down to y 1920 behind and below the captions.

## Lessons from the first 26
- The countdown words have their own times: `%3`, `%2`, `%1` (in `ev`, in moves, and `timer` uses them by itself), so a "one" or "two" earlier in the scene does no harm.
- Two small times add with `~`: `@word-0.1~0.14`, never `@word-0.1+0.14`. A moving part that also has its own `transform` needs a `<g>` round it. `tx` and `num` inside a `.full` div lose their place. Ids of `dots`, `hatch`, `lg`, `rg` are unique per scene. The tick of `opts` sits at the right end of the card.
- Lend and borrow: a crowd, an arched corridor, a Colosseum (tf-vomitorium); cats, a hand with a sleeve, a ploughed field (animals-cat-mummies-fertiliser); a cow, an eye, garlic, a petri dish (cure-bald-eyesalve); ducks, rooster, dog, a counter, bones, snail (menu-thermopolium); palms, sea, raft, fish, phone (price-yap-stones);
  scorpion, brewing vat, absence sheet (words-sick-notes); solid dice (play-roman-dice); hand-drawn shaking lines (words-onfim); skulls, mountains, llama country (cure-trepanation); helmets, ships (tf-viking-horns). Copy the function into your film.js and give it your palette.
- Claims that failed on checking, so check hard: "the first", "the oldest", "still today", "not from X", exact counts, and anything a news story adds to its paper. Say "one of the oldest", or give the margin.
- WebFetch runs through a small reader: quote only words it shows as quotes. If doi.org is blocked use the journal page, PubMed or the university release.

## Your steps, film by film
1. Read this file, ../HOWTO.md, engine-quiz/kit.js, films/guess-maikop-straws/film.js and films/first-mammoths-pyramids/film.js. Existing script: check it with fresh eyes (is the hook strong, is the claim true as said, does any word go further than its source?) and fix it in its s_ file. No script yet: research and write it in `b22/s_<film id>.py`, one film a file.
2. `python3 b22/build.py <id>`: no error with your id. 3. Look at how the real object looks (museum page, article), then draw film.js. 4. `node b22/look.mjs <id>`, read /tmp/look/<id>.jpg, fix, again: at least two rounds, then a third with T= at the countdown, the reveal and the fastest moves.
5. Commit only your own files (`git add` by name, `git commit -m ... -- <paths>`; if the index is locked, wait and retry). Do not push, do not touch shared files; tell the coordinator what the kit lacks.
