# STATE · rc-render

Where the project stands now. Rewrite this file so it is true today; do not append to it.

Last rewrite: 17 Nov 2026, from the repo; New Evidence section added 21 Dec 2026. Before the install merged on 17 Nov, main was at f5adee7 (24 Oct 2026, 02:30 UTC).

## What it is

A public render farm on free GitHub runners, shared by several projects (AGENTS.md). The render workflow makes Residual Continuum's films: each run voices, renders, encodes and checks the films whose ids it is given, one runner per film, and publishes them to the films release (README.md). The KINOFORGE lanes (films.yml, stills.yml, remux.yml, chain.yml, tools/getstills.sh; releases kino-films, stills, film-logs) follow the kinoforge repo's AGENTS.md; for the other lanes (render.yml, dark*.yml, voice*.yml, long.yml, clips.yml, sfx.yml, style.yml, diorama.yml), AGENTS.md points to README.md.

## Where it stands

- Last changes, 22 to 24 Oct 2026 (UTC): the KINOFORGE films lane in parallel parts (bd83cb2), check stills (0e9910c), sound-only remux (7ab38cf), inserts laid by time (54c1bb4), a poster per film (4e8266e), spend records per run (66e8b70), the CC0 sound effects bank (7101d89), and music search and fetch from Wikimedia Commons with licence records (81976ae, a856d2f, f5adee7).
- chain.yml checks follow-up renders every 15 minutes, on a schedule.
- dark.yml (the Dark Corners render, 18 parallel parts by default) starts by hand or on a push to main that changes dark/film/jobs/*.go.

## New Evidence shorts (added 21 Dec 2026)

- shorts/: twelve films of about 72 to 81 seconds at the stand-in pace. scripts.py holds the words, sources and captions; films/<id>/film.js the pictures; engine/ the page (scenes, word captions, verdict ladder, lockup); pics/ openly licensed photographs with credits.json; render.mjs steps the frames; align.py and sound.py come from KINOFORGE.
- Push shorts/jobs/<name>.json to render. Output goes to the DRAFT release rc-shorts, never to films, so the studio cannot post it.
- All twelve have real narrations (A, D, F) since 22 Dec 2026: jobs final-1 and final-2, output in rc-shorts. Twelve measured: 58 to 65 s, 32 to 70 MB, -15.0 to -14.3 LUFS, voice clear in the mix by recogniser. Approved by the owner on 22 Dec 2026, copied to the films release (shorts/publish/) and first in the studio's queue. How to make the next ones: shorts/HOWTO.md.
- narrators/: the three narrators the owner picked on 6 Dec 2026 (A, D, F, free OpenRouter models). The secret OPENROUTER_API_KEY is not in this repo, so takes come from KINOFORGE's voice lane (D8).
- assets/ finds pictures on Commons (public domain, CC0, CC BY; no share-alike), research/ reads public view counts.

## Daily life and quizzes, 22.01 to 22.100 (added 22 Dec 2026)

- 100 shorts on branch claude/project-thread-n0vlhp: shorts/films/<id>/, own look in shorts/engine-quiz/, guide shorts/b22/README.md, sources shorts/b22/s_<film>.py. All written, drawn and looked at.
- 23 Dec 2026: all 100 are voiced, rendered and checked (57.4 to 72.6 s, 30 to 54 MB, price-diocles 81 MB, -15.1 to -14.3 LUFS) and on the owner's review page. Output in the draft release rc-shorts. Not approved by the owner: nothing posted.
- 26 Dec 2026: 22.03 and 22.13 corrected for the owner's pyramid rule (dates and builder attributed, not stated), voiced and rendered again on branch claude/project-thread-kzr0ky; the same sources are copied here, and the new files are on the review page. Start further changes to these two from that branch.
- The last 34 voices are not in the release rc-voices (full at 1,000 files) but in the kinoforge branch of the same name, social/busier-stories/rc/takes/; each film's voice.txt points to its file at a fixed commit, so keep that branch. shorts/tools/check.py reads them with KEEP=<kinoforge folder>.
- shorts/tools/review.py builds the review page from the finished films.

## Not verified on 17 Nov

- The runner queue and the latest runs.
- Whether the pushtest branch holds work that main lacks.
