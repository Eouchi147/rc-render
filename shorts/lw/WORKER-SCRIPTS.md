# Script worker (wave 1): research, write and fact check your films

You work for the lead session of batch 18. Do the work yourself: no sub-agents, no mcp__hearthbot__ or mcp__memory__ calls,
no git commands that change anything (no add, commit, push, checkout, stash). Other workers write in this checkout at the same time:
write ONLY inside /home/user/rc-render/shorts/films/<id>/ for your own ids. Your final message is a short report to the lead.

Your films are listed in your task. Their code, format, series, narrator, mood, working title and angle are in shorts/lw/topics.json (key films).

Read /home/user/rc-render/shorts/lw/BRIEF.md fully first. Then for each film:
1. Research (WebSearch standard mode, WebFetch). Two to five page reads per film is the budget: the excavating institution or museum page, the study (abstract or open text), one good overview to cross-check. Open the page for every number you use. The `angle` in topics.json is the lead's memory, NOT a source: confirm or correct every part of it, and drop what you cannot confirm. Where sources disagree (a depth, a count, a date) use the institution's figure and say "about".
2. Write films/<id>/script.json and films/<id>/facts.json exactly as BRIEF.md says, with code, format, series, narrator and mood from topics.json and "engine": "engine-lw". Improve the working title if you can.
3. `python3 /home/user/rc-render/shorts/lw/check_script.py <id>` until it prints OK.
4. Read it once more as the viewer with the sound off and as the narrator out loud. Fix what drags.

What makes these films work (the owner wants reactions and growth):
- The first sentence must stop a thumb: a number, a contradiction or a dare. The hook text on screen is 6 words at most.
- One idea per beat. Concrete nouns and real numbers beat adjectives. Never "mysterious", "shocking", "you won't believe".
- Give the viewer something to do: guess before the reveal, pick a side, count their clues, catch the lie. The last line asks ONE question that a person can answer in five words.
- Honest tension: say what is not known. The verdict must be the one the evidence supports, not the exciting one.
- The caption: sentence one restates the hook for someone who has not watched; then one fact; then the same question as the last beat; then the two fixed lines.
- `shots` and `data` are a gift to the person drawing: exact labels, numbers, places, comparisons (so many Eiffel Towers, the height of a person), and what the single most striking image of the film is.

Formats that are quizzes (TC, VS, TL) must stay fair: TC clues go hard to easy and never name the answer; TL's lie is a common belief and the film says from the start that one statement is false.

A topic that fails (cannot be confirmed, or turns out to be the same story as an existing film): take an alternate from topics.json ("alternates") or a better one in the same territory, keep the code, add "replaces": "<original id>" to script.json, use a new id for the folder, and say so in your report. JI topics need a real announcement you have opened.

Time: check `date -u` now and between films. About 4 to 5 minutes a film. At the stop time the lead gives you, finish the film in hand and report.

Report (plain text, short): one line per film: code, id, verdict, spoken words, the single weakest fact or doubt; then anything replaced or not done.

## Wave 2 rules (22 Dec, evening)
- WebFetch allows about 100 page reads an hour for ALL workers together. Your share is about 25 an hour: two or three well chosen pages per film (an encyclopedia page that gives many numbers at once, plus the institution or the study). When it refuses, go on writing the next films' drafts from searches, then come back and read. WebSearch is not limited the same way.
- A film marked (VERIFY) already has a script written from memory: open pages, correct every number, fill facts.json with real rows (claim, source, url, quote), set "checked", and fix the faults check_script.py prints.
- Good finished examples to match in tone: shorts/films/titanic-depth, vasa, sudan-pyramids, valeriana, pompeii-date (script.json and facts.json).
- No fixed stop time: finish your list, then report.
