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

L21.1 · 22 Dec 2026 · Page fetching has a budget of about 100 an hour shared by every helper: four script writers at once ran it out and two films stopped half done. Rule: three script writers at most, each may wait nine minutes and retry.

L21.2 · 22 Dec 2026 · The free voice models allow 1,000 requests a day across all batches (reset 00:00 UTC), and a failed upload still spends them. Rule: one voice job at a time, the next only after the last one's files are seen (shorts/b21/voices.sh does this).

L21.3 · 23 Dec 2026 · A black round demon face with a red mouth on an Egyptian papyrus could be read as a racist caricature; it passed the automatic check. Rule: look at every face at full size and ask how a stranger would read it, then recolour or redraw.

L21.4 · 22 Dec 2026 · Films drawn in one strong material (mosaic, knitting, tiles, stained glass, pottery) came out most distinct from each other. Rule: give each film its own material before drawing (shorts/b21/BRIEF_DRAW.md lists the used ones).

L21.5 · 27 Dec 2026 · The step that saves voice takes hung for 10 minutes and was cancelled: the kinoforge branch had moved while the job waited, and "git pull --rebase" in a shallow checkout fetches the whole history. Rule: save from a runner with social/busier-stories/rc/keep.sh (fetch depth 1, start from the newest tip); if a save fails, push the run id as rc/keep/<name>.txt and rc-keep.yml saves the finished takes, so nothing is recorded twice. Both are on the kinoforge branch claude/project-thread-howbsv.

L21.6 · 27 Dec 2026 · The free voice limit is 1,000 requests a day for all projects together and resets at 00:00 UTC. Rule: when a voice job fails with "free-models-per-day", do not send it again before the reset.
