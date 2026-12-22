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

## Batch 19, ancient engineering (added 22 Dec 2026)

- 100 films in shorts/films/ with "engine": "engine-19", codes 19.01 to 19.100: How It Worked 31, Myth Check 21, Built to Last 17, What Is It? 17, Lost Recipe 14. 52 to 73 seconds each, drawn in code; a few of the first ones also use openly licensed photographs with the credit on screen.
- The kit and its manual: shorts/engine-19/GUIDE.md. Script sources: shorts/b19/w01.py to w07.py. Render jobs: shorts/jobs/b19-1.json to b19-10.json.
- All 100 rendered and checked on 22 Dec 2026: length, size, loudness, voice in the mix, contact sheet, empty moments (shorts/tools/empty.py). Not approved: drafts in rc-shorts only. A review page for any batch: shorts/tools/review.py.

## Not verified on 17 Nov

- The runner queue and the latest runs.
- Whether the pushtest branch holds work that main lacks.
