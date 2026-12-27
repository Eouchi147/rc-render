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
D10 · 23 Dec 2026 · The remakes follow the shared faith rule (residual-continuum `api/_faith.js`): earlier human species are named, never called our relatives or ancestors, and claims about human origins are reported as the researchers' view. Reason: the owner's standing rule of that date. The present renders of 23.29, 23.39 and 23.49 are superseded.

D11 · 25 Dec 2026 · A second draft release, rc-shorts-2, takes the renders that no longer fit in rc-shorts (1,000 files, GitHub's limit); a public second store is allowed for the store the studio posts from. Both render lanes on this branch save through shorts/tools/rel.py. Source: the owner's answer of 25 Dec 2026 ("Yes, create them").

D12 · 25 Dec 2026 · Remakes 23.39 and 23.59 do not say that early humans mixed with Neanderthals or Denisovans, or that their DNA is in people today. Reason: Muslim scholars differ on the point. The answer covers these two films only. Source: the owner's answer of 25 Dec 2026 ("Cut those lines").

D13 · 27 Dec 2026 · The 500 new shorts and 21 long films (batches 18 to 22, 24, 25) are approved for posting and go to the public stores films and films-2 (shorts/publish/daily-queue-1.json, 509 files; 12 were public already). 19.91 is published as nan-madol-v2, because an older film uses the name nan-madol. Source: the owner's yes of 27 Dec 2026.
