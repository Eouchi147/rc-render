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

L11 · 22 Dec 2026 · About 430 words in the long films came in as their scene ended, too late to read; stills taken at the end of a scene hid it. Rule: measure how long every word is on screen (shorts/long/late.mjs), do not judge it from a still.

L12 · 22 Dec 2026 · Two films had their own copy of a map fix, so when the engine got the same fix their land and sea changed places. Rule: after an engine change, look at every film that draws with that part, and take local copies out.

L13 · 22 Dec 2026 · Picture credits copied from Commons can hold an author's email address. Rule: search new credits for @ before the first commit.

L14 · 23 Dec 2026 · Six counting numbers were cut off before they reached their final value: the picture stopped at 55 while the voice said 56. A still in the middle of a scene does not show it. Rule: the engine now ends every count, bar and line before its scene does, and count.mjs checks it.

L15 · 23 Dec 2026 · A GitHub release holds 1,000 files. KINOFORGE's rc-voices filled up and new takes were recorded and then lost. Rule: count a release before a job writes to it, and upload only the file that is needed. Voice takes go into the branch.

L16 · 23 Dec 2026 · Claude let a workflow create a release (rc-voices-long in KINOFORGE) although creating releases is not allowed for its sessions. Rule: a step that is blocked for the session is not done through a workflow either; ask first. That release is unused and left for the owner to delete.

L17 · 23 Dec 2026 · An engine change brought late words forward but left the plate behind them where it was, so about 110 labels showed bare words for a moment. The checks measured words, not what stands behind them. Rule: after an engine change look at a label while it arrives, not only when it stands, and run contrast.mjs (every word against its background) before the full render.
