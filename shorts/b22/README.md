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
