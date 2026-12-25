# How to make a short, start to finish

Work on your own branch, started from `claude/project-thread-xda1aa` in BOTH repos: rc-render (films) and kinoforge (voices only).
Every film is its own folder, so branches never touch the same file. Do not edit scripts.py, voices.json, pics/credits.json or engine/
(shared): copy engine/ to a folder of your own to change the look. Nothing here publishes: films land in the DRAFT release rc-shorts.

## 0. Once per session
`bash shorts/tools/setup.sh` (recogniser and ImageMagick, about 30 s).

## 1. Script: films/<id>/script.json
Copy films/otzi/script.json. Fields: id, code, series, title, hook, claim, verdict, narrator (a, d, f), mood (warm, tense, bright),
beats [{"say": ...}], caption, hashtags, sources. Optional: `say_as` {"Sceptics": "Skeptics"} respells for the voice only,
`size` [1920, 1080] for another frame, `engine` for another look (see 7).
- Beats: 7 to 9, 150 to 175 words in all gives 58 to 65 s. Short sentences. The first beat is the hook, the last one stays with you.
- `{1837|eighteen thirty-seven}`: shown | spoken. Every number and year needs it. No em dash, no en dash, no "...".
- One beat says the verdict in words: "Strong evidence." The ladder: Open question, Awaiting discovery, Mixed record, Plausible, Strong evidence, Established.
- The land around Jerusalem is Palestine, never Israel, in words, captions and on maps (owner, 22 Dec 2026).
- Facts come from the original study or a museum, not from the site's daily posts. Put DOIs in `sources` and check that each one resolves.

## 2. Pictures (optional; drawn films work well)
Push `assets/jobs/<batch>.json` {"per": 4, "topics": {"titanic": ["RMS Titanic 1912 photograph"]}} (public domain, CC0, CC BY only).
Then `python3 shorts/tools/pick.py --get titanic`, look at /tmp/pics/titanic/sheet_titanic.jpg, and
`python3 shorts/tools/pick.py picks.json` with {"titanic/bow": "titanic/3"}. Credits are written for you; show them with `cr: 1`.

## 3. Pictures in code: films/<id>/film.js
`function FILM() { return { pal: {bg, ink, hot, cap, capink, caphot}, scenes: [...] } }`. One scene per beat or more:
`{ b: 2, at: '@word', tr: 'slab', bg, ink, hot, html: ph(...) + svg(...) + tx(...), ev: [['@word', 'figure']] }`.
- Pieces: `ph(name, x, y, w, h, {clip, kb, f, cr})` photo, `tx(lines, x, y, size, {k: 'c' condensed | 'n i' serif italic, at, c})`, `num(from, to, x, y, size, {at, year: 1})`,
  `svg(...)` with `P` line, `F` shape, `C` circle, `T` text, `G` group, `blob(points)` hand-cut outline, `box`, `verdict(level, {q, sub})`. Maps are in engine/maps.js.
- Moves, in `data-a` or the `a` argument: `"kind time length ..."`; time is `+0.4` from the scene start, `@word` when it is said, `@word#2`, `@word-0.2`, `^-1` before the end, `~0.3` a second offset.
  Kinds: fade, fadeo, up, rise, left, move, fall, turn, unturn, pop, scale, grow, growx, draw, wr wl wu wd wo (wipes), fill, hit, count. Loops in `data-l`: kb, spin, drift, bob, pulse.
- `tr`: slab, push, side, zoom, cut. `ev` places the music's notes: figure, thud, low, verdict.
- Frame 1080 x 1920. Captions sit at y 1318 to 1450 on the left: keep text out of there. Below 1560 the apps draw their own buttons.
- Rules that came from mistakes: something is on screen from the first frame of every scene; words never cover a face or run onto a busy edge;
  leave air between a big number and the line under it (subtitle y = number y + about 0.99 x its size); years count with `year: 1`.

## 4. Look at it before the voice
`python3 shorts/provisional.py shorts/films/<id>` (stand-in timing), then `bash shorts/tools/still.sh <id>` and open /tmp/st/<id>.jpg.
`node shorts/tools/thin.mjs <id>`: `miss` must be 0 (a word or a picture that is not there); long `thin` runs are empty moments.

## 5. Voice (free; about 4 min a batch)
In your kinoforge branch: `python3 <rc-render>/shorts/tools/takes.py . <job name> <id> <id> ...`, commit social/, push. The job name must be new each time.
Up to about 13 films a job. When the run ends: `VOICE_BRANCH=<your kinoforge branch> python3 shorts/tools/check.py <id> ...` word-checks both takes and writes voice.txt and the real timeline.
Read the differences: "54" for "fiftyfour" is fine, a wrong name is not (add `say_as`, voice again). Voices run faster than the stand-in: look at still.sh again.

## 6. Render and check
Commit films/<id> (with voice.txt), and in the same push `shorts/jobs/<new name>.json` {"films": ["id", ...], "voice": true}. One job file per push, in its LAST commit (the runner compares only the last commit; the same goes for voice and picture jobs); about 6 min a film,
all at once on the runners. Then `python3 shorts/tools/final.py <id> ...`: length, size, loudness, contact sheet, voice clear in the mix. Look at every sheet.

## 7. Another style or format
Copy `shorts/engine/` to `shorts/engine-<name>/` and set `"engine": "engine-<name>"` in script.json. The page must offer `boot(FILM, timeline, picsUrl, credits)`
returning {duration, miss, events, scenes} and `seek(t)`, which draws any moment on its own. For 16:9 or 4:5 set `size` and change the sizes in page.html, kit.js (W, H, svg viewBox, verdict, lockup).
Keep the closing lockup at the last word's end + 0.55 s: the music's last chord lands there. thin.mjs knows the vertical look only.

## 8. After the owner approves
Push `shorts/publish/<name>.json` {"films": [...], "approved": "date, by the owner"}: it copies the films to the release `films`. Then add their entries to studio/plan.json in residual-continuum. Never before the approval.

## Room for files
GitHub allows 1,000 files a release. rc-shorts reached it on 23 Dec 2026, so every lane saves through `shorts/tools/rel.py`: when rc-shorts is
full the film goes to rc-shorts-2, a private draft too (owner, 25 Dec 2026). films goes on in films-2, public, only after residual-continuum
PR 15 is live. rc-voices is full as well: the voice lane keeps its takes in your kinoforge branch, so run check.py with VOICE_BRANCH=<that branch>. You keep saying
"rc-shorts": final.py, check.py and the publish lane look in the whole family. `python3 shorts/tools/rel.py room rc-shorts` shows what is used.
In a lane of your own, save with `python3 shorts/tools/rel.py put rc-shorts "out/$ID.mp4"` instead of `gh release upload`. Never delete files to make room.

## Merging another batch's branch
A merge brings that branch's job files with it. Since 22 Dec 2026 the lanes shorts, assets, shorts-publish (here) and rc-voices
(kinoforge) start nothing when the pushed commit is a merge. If your branch still has the older workflows, push the merge together
with a later commit that adds no job file. A job that runs twice is not harmless: a second voice run replaces the takes a film was
checked with. Before you publish a film, run `shorts/tools/final.py <id>` again on the file that is in the release.
