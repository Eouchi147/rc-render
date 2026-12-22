# DECISIONS · rc-render

Every decision, with its date and reason. Append only: new decisions go at the bottom. To change one, add the new decision and mark the old one "SUPERSEDED on <date> by D<n>".

Seeded on 17 Nov 2026 from AGENTS.md and the commit history.

D1 · standing · The repo and its releases are public: no secrets, no client material, nothing personal; agents never handle API keys. Source: AGENTS.md.

D2 · standing · Dispatch through the REST API with ref as a branch or a full commit hash; one stills run in flight per builder, because the runner queue is shared. Source: AGENTS.md.

D3 · 23 Oct 2026 · AGENTS.md is the entry point for agents, and the KINOFORGE lanes point to the kinoforge repo's rules and playbooks. Source: commit 1ed26ca.

D4 · 23 Oct 2026 · Music comes from Wikimedia Commons with its licence record; sound effects come from the CC0 BigSoundBank, each licence checked on its page. Source: commits 81976ae, 7101d89 and 55558e1.

D5 · 17 Nov 2026 · The owner's standing instruction, in its public version, is installed as CLAUDE.md, and project memory now lives in docs/memory/. Source: the owner's message of 17 Nov 2026.

D6 · 21 Dec 2026 · New shorts render to a draft release (rc-shorts), not to films, because the studio posts from films and nothing goes out without the owner's approval. Source: the standing instruction, permission tiers.

D7 · 21 Dec 2026 · Pictures are public domain, CC0 or CC BY only, with the credit on screen; no share-alike. Source: picture lane, assets/find.py.

D8 · 22 Dec 2026 · The narrations for the New Evidence shorts are recorded in KINOFORGE's voice lane (its branch claude/project-thread-xda1aa, stories rc-*); no key is added here. The picked take of each film is listed in shorts/voices.json. Source: the owner's answer on 22 Dec 2026.

D9 · 22 Dec 2026 · The land around Jerusalem is called Palestine, not Israel, in every film, caption and note. The names of institutions and ancient inscriptions keep their own wording. Source: the owner's message of 22 Dec 2026 (the second sentence is Claude's reading, for the owner to correct).

D-wr1 · 22 Dec 2026 · A cinematic story series, "What Remains" (24.01 to 24.40), inside the 500 shorts: each film ends on the object that survives, and that is the only real photograph in it. Reason: the owner asked for a series "more cinematic, more storytelling driven". The name and the end ritual are Claude's choice, for the owner to correct.

D-wr2 · 22 Dec 2026 · The series has its own slow score (sound.py, moods cine-warm, cine-tense, cine-bright), added beside the three older moods, which are unchanged. Still real recorded instruments only.
