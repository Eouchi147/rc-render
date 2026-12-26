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

## New long films, 25.01 to 25.21 (added 22 Dec 2026)

- shorts/long/: 21 films of about ten minutes, 1920 x 1080 (list: topics.json). films/<id>/ holds script.json (words, facts with sources, YouTube text) and film.js (87 to 124 scenes); engine: shorts/engine-long/; guides: SCRIPT_BRIEF.md, LONG.md, SCENE_BRIEF.md. This lane is separate from shorts/long-wide/ (the remakes).
- Checks: lint.py (words), thin.mjs (layout and missed cues), nan.mjs (dead movements), late.mjs (words that arrive too late to read), count.mjs (every counting number stands on its final value before the scene ends), contrast.mjs (every word against the picture behind it).
- Voices: takes.py writes a KINOFORGE voice job; fetch.py brings the newest take of each part, from the KINOFORGE branch claude/project-thread-7fu5d3 first (social/busier-stories/rc/takes/), then from its release rc-voices, which is full. Music: score.py, a key, figure and texture for every chapter.
- Render: push shorts/long/jobs/<name>.json with mode check, render or preview (workflow long-films.yml). Output (the mp4 only) is saved with shorts/tools/rel.py in the draft release rc-shorts, or rc-shorts-2 now that the first is full (D12), never in films. A film takes 20 to 60 minutes. `python3 shorts/tools/rel.py ls rc-shorts` lists both.
- Thumbnails: thumb.mjs with thumbs.json. Review page: review.py and review.html.
- 23 Dec 2026: all 21 voiced (290 parts, word-checked), looked over on the real timing, rendered and measured. 20 of them were rendered a second time (jobs long-r07 and long-r08, two in a container) after the label fix in LESSONS.md L17. 18 full size files are in rc-shorts; the other three followed on 25 Dec (below). Not approved yet.
- 24 Dec 2026: 25.20 naledi and 25.10 dating have new lines for the rule on Islam (D11): three voice parts recorded again (kinoforge job long-voices-9), naledi rendered in a container, dating by job long-r09, both checked, both replaced on the review pages.
- 25 Dec 2026: dancing-plague (519 MB), doggerland (412 MB) and naledi (431 MB) rendered on the runners into the draft rc-shorts-2 (job long-r10). Downloaded and checked: 1920x1080 at 30 fps, lengths match the timelines, -14.0 LUFS, peaks -0.6, -1.2 and -1.2 dBFS, 99.4 to 99.7% of the words heard as in the voice alone, 44 frames of each the same as the version on the review page. No content-credentials tag: these are the files to post.
- 26 Dec 2026: pyramid-builders, pharaohs-curse, great-year and dating corrected for the owner's rule on the pyramids (D13) on branch claude/project-thread-kzr0ky, which also re-rendered them into rc-shorts under the same names. Scripts, drawings and timelines taken over here; the four files downloaded and checked (1920x1080 at 30 fps, lengths 592.998, 510.721, 555.617 and 579.719 s as in the timelines, -14.2 to -14.0 LUFS, peaks -1.2 to -1.0 dBFS, every scene viewed), review pages 1 and 2 updated. The other 17 were searched for the same rule: nothing to change. pyramid-builders has 1,699 spoken words, 49 over the guide in lint.py, on purpose.
- Review pages, private to the owner: part 1 (25.01 to 25.07) https://claude.ai/artifact/F6goBc9K2nNoMWBmPmBdWA, part 2 (25.08 to 25.14) https://claude.ai/artifact/EAQ3V61e1zcAUunj5B4jec, part 3 (25.15 to 25.21) https://claude.ai/artifact/7d3ERo7DVTxC4ahZVTeTDU.

## Not verified on 17 Nov

- The runner queue and the latest runs.
- Whether the pushtest branch holds work that main lacks.
