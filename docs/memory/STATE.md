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
- Previews without narration rendered 21 Dec 2026 (jobs preview-1 to preview-3). Eight files of preview-1 measured (cave-dna, karahan-face, oldest-wreck, otzi, roanoke, roman-concrete, sanxingdui, sahura-chamber): 72.0 to 80.7 s, 37 to 64 MB, -14.2 to -13.5 LUFS. Lengths will move with the real voices.
- narrators/: the three narrators the owner picked on 6 Dec 2026 (A, D, F, free OpenRouter models). They need the secret OPENROUTER_API_KEY here, or KINOFORGE's voice lane; on 21 Dec the secret was not set in this repo.
- assets/ finds pictures on Commons (public domain, CC0, CC BY; no share-alike), research/ reads public view counts.

## Not verified on 17 Nov

- The runner queue and the latest runs.
- Whether the pushtest branch holds work that main lacks.
