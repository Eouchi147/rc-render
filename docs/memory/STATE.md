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

## Sky, earth and myths shorts (batch 21, added 23 Dec 2026)

- One hundred films, codes 21.01 to 21.100, ids in shorts/b21/topics.json, each in shorts/films/<id>/ with a source per claim in notes.md. Seven formats: Myth or Not, Night Shift, The Day, Earth's Receipts, Laughed At, Why Is It Like That, Time Twist. Page look: shorts/engine-sky/.
- How they were made: shorts/b21/ (SCRIPT_GUIDE.md, DRAW_GUIDE.md, the two briefs, lint.py for words, check.mjs for pictures, takes_dir.py for voices, review.py for the review page).
- Voices: films 1 to 48 from the release rc-voices, the rest from the kinoforge branch claude/project-thread-howbsv (D21.1). Do not delete that branch: voice.txt points there.
- State 23 Dec 2026, 02:45 UTC: all 100 rendered and measured: 39 to 74 s (99 minutes in all), 22 to 74 MB, -15.2 to -14.3 LUFS, voice clear in the mix by recogniser, a contact sheet of each looked at. On a private review page for the owner.
- 26 Dec 2026: 21.04, 21.12 and 21.93 were voiced and rendered again for the pyramid rule by the branch claude/project-thread-kzr0ky; their files are now here too, measured, looked at, and swapped on the review page. All 95 other films with final voices went through tools/overlap.mjs: no label is hidden by the subtitles beyond things passing by.
- 27 Dec 2026: 21.06 and 21.48 rendered again with corrected lines. No film of the batch is on hold; all 100 wait for the owner's yes.
- Output only in the draft release rc-shorts (and rc-shorts-2 when it is full, by tools/rel.py). NOT approved by the owner: never in films or the studio plan.

## Not verified on 17 Nov

- The runner queue and the latest runs.
- Whether the pushtest branch holds work that main lacks.
