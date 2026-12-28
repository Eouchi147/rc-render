# LESSONS · rc-render

Every mistake and the rule it earned. Append only, dated (UTC).

Seeded on 17 Nov 2026 from the commit history.

L1 · 23 Oct 2026 · A film's second insert never showed, because inserts were laid by frame count. Rule: lay inserts by time. Source: commit 54c1bb4.

L2 · 22 Oct 2026 · The stills lane loaded the runner queue every project shares. Rule: several frames per runner (per_job, default 4). Source: commit 4169b30 ("to cut queue load").

L3 · 22 Oct 2026 · Playwright 1.56 could not install its dependencies on ubuntu-latest (26.04). Rule: pin the runner image (ubuntu-24.04). Source: commit 4ee664e.

L4 · 21 Dec 2026 · Wikimedia answered 429 after a few hundred requests from one runner, and whole topics came back empty. Rule: one topic per runner, filter by licence in the search itself (haslicense:), and pause between requests.

L5 · 21 Dec 2026 · Several scenes waited for a spoken word before drawing anything and stood empty for up to 3 seconds. Rule: every scene shows something from its first frame; check each film every 0.4 s for near-empty frames before rendering.

L6 · 22 Dec 2026 · The narrator read the British spelling "sceptics" as "septics", in two takes out of two. Rule: run a word check on every take, and respell for the voice only (the caption keeps its spelling).

L7 · 22 Dec 2026 · A film's last word ("guess") lost its soft ending to the trim, heard only in the finished mix. Rule: keep 0.2 s after the last loud sound, and let the recogniser listen to the finished mix, not only the voice.

L8 · 22 Dec 2026 · While applying the Palestine rule, a cited paper's real title (Galili et al. 1993) was reworded in the Atlantis source list. Rule: never reword a citation; keep the title exact, or name only the author, year and journal.

L9 · 22 Dec 2026 · Runs failed in several batches at the install step: a slow mirror, then `timeout sudo sh -c apt-get` stopped the shell and left apt-get holding the lock, so every retry failed. ubuntu-latest also moved to 26.04, which Playwright 1.56 does not know. Rule: install with shorts/tools/apt.sh, pin ubuntu-24.04, and end an install step with a check that the program is there.

L10 · 22 Dec 2026 · Other batches merged this branch, its job files started again there, and the second runs replaced four finished drafts and four voice takes after they had been checked. Rule: a lane starts nothing on a merge commit, and the file in the release is checked again right before it is published.

- 22 Dec 2026. A shell that waits with `pgrep -f name` finds its own command line and waits for ever. Rule: wait on a process id, not on a name.
- 22 Dec 2026. The draft release holds more than 300 files, so a check that reads three pages of assets reports files as missing. Rule: read pages until one comes back empty.

Second Look long films, 22 and 23 Dec 2026:
- A scene cued on a common word ("it", "and", "the") started at the word's first use in the beat, so scenes ran in the wrong order with 0 missed cues. Rule: print the beat's words and count the repeats (`@it#2`); the miss list does not catch this, only looking does.
- A spinning group drawn away from its own origin circled the picture. Rule: place it with at0 and draw it round 0,0. Loops of a moving object go inside the animated group.
- Art in the colour of its background disappeared (a violet shirt on violet, a card on its band). Rule: look at every scene at its middle and its end.
- Labels on maps and busy patterns were unreadable, and labels at the right edge or under the captions were cut. Rule: a dark plate behind the words, and nothing past x 1,860 or under the caption (x under 620, y over 860).
- The free voice models share 1,000 requests a day over all batches, and a job on an empty quota retries for nothing. Rule: count the requests, agree who goes first, start with a two-part test.
- A GitHub release holds at most 1,000 files, and run artifacts cannot be downloaded from a session. Rule: count the files before each render job, and commit voice takes to the branch.
- A paraphrase must never be drawn as a document's own words, and a new release of an old paper is not new evidence. Rule: check each fact again while drawing it.
- 26 Dec 2026: a shorts job without "voice": true renders the film with music only and saves it over the good file. Rule: copy the last job file of a voiced film, and compare the length of the new file with the old one.
- 28 Dec 2026: ubuntu-latest is now 26.04, which Playwright 1.56 does not support, so a render fails at the browser install. Pin runs-on to ubuntu-24.04.
- 28 Dec 2026: a job file that git sees as a rename is skipped by --diff-filter=AM. Compare with --no-renames.
- 28 Dec 2026: the red "ruled out" mark in the Moon film was drawn while the narrator spoke of the sign itself. Read the verdict seconds of a film picture by picture against the words, not only on a contact sheet.
