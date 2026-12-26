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

D21.1 · 23 Dec 2026 · Voice takes of batch 21 from film 49 on are kept as mp3 in the kinoforge branch claude/project-thread-howbsv (social/busier-stories/rc/takes/), not in the release rc-voices, because that release is full (1,000 files is GitHub's maximum). shorts/b21/takes_dir.py checks them and writes voice.txt. Source: the lost worlds batch found and tested the way.

D21.2 · 23 Dec 2026 · Renders upload only the film to rc-shorts, not its timeline.json, for the same limit (step taken from the What Remains batch).

D21.3 · 23 Dec 2026 · Verdicts changed from the topic list after reading the sources: columbus-eclipse to Strong evidence, mermaids-manatees to Strong evidence, pirates-plank to Mixed record. nut-milky-way and betelgeuse-colour got narrower titles. Each film's notes.md has the reason.

D21.4 · 23 Dec 2026 · No film calls an earlier species our ancestors or relatives, and no film contradicts Islam or belittles any faith; the full rule is FAITH_RULE in api/_faith.js on residual-continuum main. All 100 scripts of batch 21 were searched for it: 21.48, 21.06 and a hashtag of 21.58 changed. Source: the owner's answer of 23 Dec 2026, passed on by the thread that did the check.

D21.5 · 26 Dec 2026 · Renders save through shorts/tools/rel.py, which goes on in the draft rc-shorts-2 when rc-shorts is full; it replaces the plain upload of D21.2. The film alone is still what is saved. Source: the owner gave a second store on 24 and 25 Dec 2026.

D21.6 · 26 Dec 2026 · No film of batch 21 states the age or the builders of the pyramids as settled fact; dates are "the textbook date" or "Egyptologists date it to". All 100 scripts were searched: only 21.04, 21.12 and 21.93 speak of it, and all three are corrected. Source: the owner's rule of 25 Dec 2026.
