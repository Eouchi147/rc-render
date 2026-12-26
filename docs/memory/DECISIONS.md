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

D10 · 22 Dec 2026 · The new long films use their own lane, shorts/long/ and shorts/engine-long/, and none repeats a topic of the 35 older ones; remakes stay in shorts/long-wide/. Source: the owner's request of 22 Dec 2026 for many more long films.

D11 · 23 Dec 2026 · No film may contradict Islam: earlier species are never called our ancestors or relatives, and nothing the Quran states is rated. Two long films are corrected for it, 25.20 naledi and 25.10 dating. Source: the owner's message of 23 Dec 2026 and the answer "Fix all the clear ones".

D12 · 25 Dec 2026 · When a store of films is full (1,000 files), the lanes may make a second release beside it: rc-shorts-2 as a draft, films-2 public like films (shorts/tools/rel.py). Source: the owner's answer "Yes, create them" of 25 Dec 2026.

D13 · 25 Dec 2026 · No film states as settled fact that the pyramids are 4,500 years old or that pharaohs built them, on screen, in the voice or in the texts. Dates are attributed ("Egyptologists date it to"), and nothing claims as fact that they are older either. Source: the owner's rule of 25 Dec 2026.
