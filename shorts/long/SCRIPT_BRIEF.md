# Long films, new look: the script brief (one author, one film)

You write the complete script of ONE long film (16:9, about 9 to 10 minutes) for the history channel Residual Continuum
(residualcontinuum.com): research, narration, chapters, sources, captions. Another step draws the pictures and another
records the narrator, so your file must be exact and complete. Your film's assignment is the entry with your id in
`shorts/long/topics.json`.

The owner's ask (22 Dec 2026): many more long films; be very creative; the goal is engagement, reaction and growing the
socials; original, fun, interesting, educational, clever and enticing; "I really want this to be proper".

What the channel's own numbers say (32 long films, 214 videos, read 21 Dec 2026): the best long film by far is "Was There
an Ancient Nuclear War? Five Clues, Weighed" (884 views), then "Is the Sphinx Older Than the Pharaohs? The Evidence" (167).
Films titled as a plain question about one famous thing win; descriptive titles lose ("What Really Happened to the
Library of Alexandria?" 0, "The Sea Peoples" 0). The median long film has 12 views, so the first 30 seconds and the title
decide everything.

## Identity (non-negotiable)
- A curious friend who has read everything and still says "we don't know" like it is the best part. Ask the child's
  question first, then answer like the grown-up who checked. Wonder before verdict. One dry joke per chapter at most,
  never at anyone's expense. Numbers land like punchlines. Every challenger presented at their strongest, then weighed.
  End on what would change our minds.
- No proof language ("proves", "undeniable", "definitely", "debunked"). Use "suggests", "the evidence points to",
  "we can't rule out".
- No em dash, no en dash, no "..." anywhere (narration, titles, captions, description). Use commas and full stops.
- British spelling. Dates hedged where they are estimates (about, around). BCE and CE.
- Religion: treated with respect, faith is never rated (only stones, dates, layers, texts as objects are weighed), and
  nothing may contradict the Quran. Human remains with care and dignity.
- **Earlier species are never our ancestors or relatives** (the owner's rule, 23 Dec 2026): name the species, or say "early toolmakers"
  or "another kind of human"; claims about human origins are the researchers' view; the crucifixion is never stated as fact. lint.py checks the common wordings.
- **The pyramids: never a settled date or builder** (the owner's rule, 25 Dec 2026): "Egyptologists date it to about 4,500 years ago" is fine, "4,500 years old", "pharaohs built them" and "older than the pyramids" are not. Nor may a film claim as fact that they are older.
- **The land around Jerusalem is Palestine, never Israel** (the owner's standing rule, 22 Dec 2026): in narration,
  captions, descriptions, picture notes and map labels. Names of institutions and the wording of ancient inscriptions
  keep their own form. If your subject does not touch that land, nothing to do.
- Never an email address. No links except DOIs and residualcontinuum.com.
- Claims about a real living person (a retraction, an accusation, a dispute) must come from a primary source, stated
  neutrally.

## Shape (1,450 to 1,650 spoken words in all; count the spoken form of numbers)
1. **Cold open** (chapter 0, title "Cold open", 60 to 110 words): the single most astonishing TRUE image and the child's
   question. Hook in the first sentence, 12 words at most, no "in this video", no greeting. Its LAST beat is the title
   beat: it says the film's title once and the promise of the film in one line.
2. **4 to 6 story chapters** (each 180 to 320 words): each a small story with the house arc: where and when (one vivid
   picture), the claim at its strongest, how we know (one everyday analogy per method), the twist, a one-line landing.
   The FIRST sentence of every chapter must stand on its own (name the place, the object or the person; never "as we
   saw" or "this one"), because each chapter is also cut into a vertical clip. End each chapter on a line that lands and
   makes the next chapter irresistible (an open loop).
3. **The weighing** (last chapter, title "The weighing", 180 to 280 words): what is established, what is open, what is
   ruled out, said plainly, each with its grade in the exact words; then the film's headline verdict in the exact words;
   then **what would change our minds** (the dig, the scan, the date, the document that would settle it); then one
   question to the viewer that people will want to answer in the comments; and the LAST sentence of the film is exactly:
   "Weigh it yourself."

Grades, exact words only: Established, Strong evidence, Plausible, Mixed record, Open question, Awaiting discovery, Ruled out.

Retention craft (use it, honestly): open loops ("but one thing in that room should not be there"), concrete numbers with
a human comparison, a reversal in every chapter, the strongest version of the popular claim before the evidence, short
sentences, present tense for discoveries. No filler, no recap of what was just said, no "let's dive in".

## Narration format
- Plain text, the way it is spoken. A beat is 1 to 4 short sentences, 15 to 60 spoken words. About 45 to 60 beats in all.
- Every number and year: `{shown|spoken}`, e.g. `{1837|eighteen thirty-seven}`, `{4,500|four and a half thousand}`,
  `{2.3|two point three} million`, `{80|eighty} tonnes`, `{5%|five per cent}`. No bare digits anywhere in `say`.
  Small numbers may simply be written as words ("nine hikers").
- No brackets, no stage directions, no markup other than `{shown|spoken}`. No abbreviations the voice could misread
  (write "about", not "c."; "kilometres", not "km"; "Saint", not "St").
- Hard names: prefer the common English form. Put every unusual name in `names` with how it is said, and when the plain
  spelling would be misread, add a respelling for the voice only in `say_as` (e.g. {"Sceptics": "Skeptics"}; the caption
  keeps its spelling). The British spelling "sceptic" is read wrong: always add that `say_as` if you use the word.
- Write sentences that read well as on-screen captions (they are shown word by word).

## Facts and research (maximum effort here)
- Use web search. Facts come from the original study, excavation report, museum or archive, not from news summaries or
  this project's own posts. Find the primary paper for every key claim and read enough of it to get numbers, dates and
  names right. Where good sources disagree, say so in the film.
- Check every "who found, wrote, dated or said what, and when" against the primary source. Check that every DOI you cite
  resolves to the paper you mean (open https://doi.org/<doi> or search it). Never invent numbers, quotes, names or DOIs.
  If you cannot confirm a detail, leave it out or say it is uncertain.
- Record every fact that carries a number, a date, a name or a quote in `facts`, with its source.
- If the assignment lists related shorts already on the channel (`related`), read them
  (`reels/films/rewrite/<id>.json`, or the short's text in `shorts/scripts.py`) so the film agrees with them. Where a
  short and a primary source disagree, follow the source and say so in your notes.
- New finds matter: look for studies from 2023 to 2026 on your subject and use the best of them.

## What to deliver: `shorts/long/films/<id>/script.json` (valid JSON, UTF-8)
```
{
 "id": "<id>", "code": "<code from topics.json>", "series": "Deep Dive", "format": "long",
 "size": [1920, 1080], "engine": "engine-long",
 "title": "<on-screen title, 40 characters at most>",
 "yt_title": "<YouTube title, 60 characters at most, a plain question or a plain surprising claim, no lies>",
 "hook": "<the cold-open words on screen, 8 words at most>",
 "claim": "<the film's question in one sentence>",
 "verdict": "<the headline grade, exact words>",
 "narrator": "<d or f, from topics.json>",
 "mood": "<warm | tense | bright: the film's default music mood>",
 "chapters": [
   {"title": "Cold open", "mood": "tense",
    "beats": [
      {"say": "<narration>", "draw": "<what is on screen while this is said: the object, map, cross-section, number,
                 timeline or photograph, and how it builds; true to the numbers said; 1 to 3 sentences>"},
      ...
    ]},
   {"title": "<chapter title, 32 characters at most>", "mood": "warm", "beats": [...]},
   ...
   {"title": "The weighing", "mood": "warm", "beats": [...]}
 ],
 "ledger": [ {"claim": "<a claim weighed in the film, 6 words at most>", "grade": "<exact grade words>"}, ... 3 to 5 rows ],
 "comment_prompt": "<the one question for the pinned comment>",
 "description": "<YouTube description: 2 short paragraphs, then a line 'Chapters', then the line '{chapters}', then
                 'Sources' with one line per source (author, year, journal or publisher, doi). Under 3,500 characters.>",
 "caption": "<social caption for the film, 2 or 3 sentences, ends with: Verdict: <grade>. Weigh it yourself: residualcontinuum.com>",
 "hashtags": "<5 to 7 hashtags, the last one #WeighItYourself>",
 "sources": ["Author Year, Journal or publisher, doi:...", "..."],
 "facts": [ {"fact": "...", "source": "..."}, ... ],
 "names": [ {"name": "...", "say": "..."}, ... ],
 "say_as": { },
 "pictures": ["<6 to 12 short Wikimedia Commons search phrases for photographs this film needs, most wanted first>"],
 "clips": [ {"chapter": <index>, "question": "<the question shown above the vertical clip of that chapter, 9 words at most>"}, ... one per story chapter ],
 "words": <spoken word count>
}
```
`draw` notes are for the picture author: prefer drawings, maps, cross-sections, numbers that count, timelines that build
and real photographs over text. One clear idea per beat. Say what must be exact (heights, counts, dates, places with
their coordinates if you have them).

Also write `shorts/long/films/<id>/notes.md`: what you were unsure of, any place where sources disagree, any short that
needs correcting, and the 8 most important facts with their sources.

## Check before you finish
Run `python3 shorts/long/lint.py <id>` from the repository root and fix everything it reports until it prints OK. It checks
the word counts, the dashes, bare digits, the grade words, the Palestine rule, the last sentence and the field lengths.
Then read your narration aloud in your head once, start to finish, as a viewer who has never heard of the subject.

## Rules
- Write ONLY inside `shorts/long/films/<id>/`. Do not edit any other file. Do not run git commands (no commit, no push).
- Do not start renders, voices or workflows.
- Reply in under 150 words: id, spoken words, chapter titles, verdict, yt_title, hook, and anything you were unsure of.
