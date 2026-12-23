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

L11 · 22 Dec 2026 · Three Lost Worlds texts said "this month", "this year" or "last year", which goes wrong in a film posted months later. Rule: a script or caption names the month and year, never a time relative to now.

L12 · 22 Dec 2026 · The free voice models stopped with error 429: the account allows 1,000 free requests a day, shared by every batch, and it resets at 00:00 UTC. Rule: count two takes a film before queueing, spread large batches over days, and cancel waiting runs once the limit is hit.

L13 · 22 Dec 2026 · With stand-in timing every label was readable; with the real voice some appeared under half a second before the cut. Rule: after the voice is in, run late.mjs and look at every film again.

L14 · 23 Dec 2026 · Voice takes failed to upload: a GitHub release holds 1,000 files at most and rc-voices was full. Sessions cannot create or edit releases, nor download run artifacts. Rule: keep takes in the branch (the keep job in kinoforge rc-voices.yml on claude/project-thread-oou3hf, read with shorts/lw/takes_dir.py), upload only the film to rc-shorts, and count files before a big batch.

L15 · 23 Dec 2026 · A scene cue on a common word ('@The') matched an earlier 'the' in the same beat and cut the verdict before its word. Rule: cue scenes on a word that occurs once in the beat, and let late.mjs (NEVER) catch the rest.
