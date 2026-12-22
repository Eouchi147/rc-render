# Drawing the long films: what "proper" means

The owner's words: "very creative", "engagement, reaction", "original, fun, interesting, educational, clever and enticing", visuals "extremely clear
and beautiful", "I really want this to be proper". Read `LONG.md` first (how), then this (how good). The script is finished: do not change its words.
If a sentence looks wrong to you, tell your coordinator; do not edit.

## Each film must have
1. **An idea of its own.** Before drawing, write at the top of film.js, in one comment, the film's visual idea: palette, the one image that comes back
   (a shape, an object, a map that fills up, a cutaway that opens further in every chapter) and how it pays off at the end. No two films may share a palette.
2. **At least 25 drawings made for the sentence** (not templates, not photographs): cutaways, machines that move, bodies of water that rise, a tent cut open, a
   lattice that splits, a room seen from above with people in it, scale against a `person`. At least 8 of them must *do* something while the voice
   explains it: rise, fill, split, open, cross, light up, on the word that says it. Build shared pieces as functions inside `FILM()` so that a set returns with changes.
3. **15 or more photographs or old pictures** where good ones exist, large: full frame or leaning half, never a small framed box floating on a page.
   Fewer is fine when the pack is poor; never use a picture that does not show what is being said (say "reconstruction", "replica", "a similar ship" on screen).
4. **A hook that moves.** Chapter 0 has a new picture every 3 to 5 seconds and the most striking image of the film in the first two seconds.
5. **Rhythm.** Light, dark, photograph, colour, in turn. A big number or one huge word now and then, alone on its colour. A joke in the picture when the
   script makes one. After every hard explanation, a wide calm picture.
6. **60 to 90 scenes**, none over about 12 s without something new happening in it.
7. **The weighing** (last chapter): the verdict scene, the ledger, what would change our minds, the last line. Give the last line its own special picture.

## Never
- Text-only slides in a row; a generic icon row; a picture that only repeats the spoken sentence as words; clip-art faces; cartoon eyes; emoji.
- Blood, gore, corpses drawn. The dead with dignity. For the scriptures and sacred places: respectful, plain, no faces of prophets or of God, no jokes.
- A map label "Israel": the land is **Palestine**. No em dash, no en dash, no "...".
- Invented data. Every number, date and place on screen comes from the script, its sources or notes.md. A drawing that guesses says "Artist's guess" or "Not to scale".

## Working order
1. Read script.json and notes.md of the film; look at the picture sheets `/tmp/pics/<topic>/sheet_<topic>.jpg` (also `<id>-b` where there is one) and choose.
   `picks.json` like `{"<id>/bow": "<topic>/3"}` with the pick.py tool puts them in `shorts/pics/<id>/` with their credits. Keep only free licences (public domain, CC0, CC BY,
   CC BY-SA). Look at every chosen picture itself: right subject? sharp enough for full frame (about 1200 px wide or more)? An older picture folder in shorts/pics/ may be used too.
2. Chapter by chapter: write, `still.sh <id> --chapter k`, open the sheet, fix, go on. **Open every sheet with your own eyes.** Look at single frames at full size
   for the complicated drawings.
3. `thin.mjs <id>` until "no faults". Then one last look at the whole film's sheets with this question for each scene: would someone scrolling stop here?
   Redo the weakest five.
4. Commit after every finished film: only `shorts/long/films/<id>/` and `shorts/pics/<id>/`. Do not push; the coordinator does.
The timing is a stand-in until the voice is recorded: tie everything to words (`@word`), never to seconds counted from the start of the film.
