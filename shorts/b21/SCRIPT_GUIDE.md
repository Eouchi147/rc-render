# Batch 21 scripts: how to research and write one

Channel: Residual Continuum (residualcontinuum.com), a field guide to the human past. Vertical shorts for Instagram, Facebook, TikTok and YouTube.
Every film takes one object or one claim, says something surprising and true about it, and ends on a graded verdict. The owner wants films
that are original, fun, clever and educational, and that make people react, comment and share. He also wants them to be right.

You write `shorts/films/<id>/script.json` and `shorts/films/<id>/notes.md` for each film you are given. Nothing else. No git commands.
Twelve approved examples of the voice are in `shorts/scripts.py` (read them first; `shorts/films/otzi/script.json` shows the file shape).
The brief for each of your films is in `shorts/b21/topics.json` (find your ids). A brief is a starting angle written from memory: treat every
name, date and number in it as unverified until you have seen it in a source yourself. If the brief is wrong, the film follows the sources.

## 1. Research first (this is the part that must not bend)
- Load the web tools through ToolSearch (`select:WebSearch,WebFetch`). Use them for every film.
- Every name, date, number, quotation and "first / oldest / largest" in the script must be something you read in a source you fetched in this
  session. Prefer the original study (journal page, DOI), then a museum, observatory, space agency, geological survey or university page, then a
  careful history. Wikipedia can point you to sources but is not one. A news story is acceptable only for a recent find, and only if it names its study.
- If good sources disagree on a number, use the range, round it, or leave it out. If something is disputed, say so in plain words.
- Check that every DOI you cite opens (WebFetch `https://doi.org/<doi>`; a publisher login wall still counts if the title matches).
- Never use the words proof, proves, proven, debunked. Say what the evidence shows. Hedge Giza dates ("about 4,500 years ago").
- Faith is never rated. Where a topic touches scripture or belief, describe the physical evidence only and leave belief alone.
- The land around Jerusalem is Palestine, never Israel, in words, captions and anything meant for a map (owner's standing rule, 22 Dec 2026).
- Be respectful and specific with living traditions (name the people, do not say "primitive", do not say "myth" for a living tradition; say story or tradition).

## 2. The seven series (the `series` field is fixed by topics.json)
Each has its own shape. Word counts are spoken words. The voice runs at about 2.7 words a second.

**Night Shift** (150 to 170 words, 7 to 9 beats, 58 to 65 s). How people read the sky without instruments, or with the first ones.
1 hook: what they pulled off, with one number. 2 who, where, when. 3 to 5 how they did it, one drawable step per beat (a diagram builds).
6 how close they got or what it changed. 7 the verdict beat. 8 a last line that stays with you.

**Myth or Not** (115 to 145 words, 6 to 8 beats, 42 to 55 s). A thing everyone knows, weighed.
1 the claim, stated the way people say it, then the beat ENDS with a short question and a nudge of two to four words, such as "True, or not? Lock in your answer." or "Real, or not? Take a guess." (the picture runs a decide-now timer over the nudge; vary the nudge from film to film).
2 to 4 the evidence, most surprising first. 5 where the story came from: who, when. 6 the verdict beat. 7 a closing twist.
Do not sneer at people who believed it. Many of these are fun because the real story is better.

**The Day** (150 to 170 words, 7 to 9 beats). A day the Earth or the sky did something sudden.
1 hook: the date, the hour if known, and the one staggering fact. 2 the place and the first minutes. 3 to 5 the effects moving outward, each with a number
(distance, height, hours). 6 how we know (ice, trees, tide gauges, eyewitness logs). 7 the verdict beat. 8 the long shadow, or when it could happen again if a source gives an interval.

**Earth's Receipts** (150 to 170 words, 7 to 9 beats). The planet keeps records: a layer, a ring, a scar, a story.
1 hook: the receipt and what it records. 2 the event. 3 to 5 how the record was read. 6 what is still argued. 7 the verdict beat. 8 close.

**Laughed At** (150 to 170 words, 7 to 9 beats). Somebody reported something true and the experts were sure it was nonsense.
1 hook: the confident dismissal (a real quotation only if you verified its wording and source). 2 who said they saw it, and what. 3 why the experts were sure.
4 the turn: the day, the instrument, the number that changed it. 5 what we know now. 6 the verdict beat. 7 close, without preaching.

**Time Twist** (90 to 115 words, 5 to 6 beats, 33 to 43 s). Two things on one timeline, further apart or closer than anyone expects.
1 the twist, said flat. 2 date A with one image. 3 date B with one image. 4 the two gaps in years, compared. 5 why it feels wrong. 6 the verdict in one word and a last line.

**Why Is It Like That** (130 to 160 words, 6 to 8 beats). An everyday thing that comes from ancient sky watching.
1 the everyday thing, and that nature gives no reason for it. 2 to 5 the chain back, step by step, with names and dates. 6 who tried to replace it, and how that went. 7 the verdict beat. 8 close.

## 3. Writing rules
- Plain words, short sentences, one idea each. Concrete nouns you could draw. British spelling. No rhetorical padding, no "imagine", no "what if I told you".
- The first sentence must work with the sound off as on-screen text and must make a stranger stop scrolling. It states something, it does not tease.
- One turn in the middle ("But...", "Then...", "Here is the odd part."). One line with a little dry humour is welcome if the subject allows.
- The verdict beat names the grade in words, exactly one of: Established, Strong evidence, Plausible, Mixed record, Open question, Awaiting discovery, Ruled out.
  Form: a short question, then the grade as its own sentence, then what stays open. Example: "So, did they butcher it? Strong evidence. Did they hunt it? Nothing here shows that."
  "Awaiting discovery" means the claim has no evidence behind it yet. "Ruled out" means the evidence contradicts it. If your research changes the grade in topics.json, change it and say why in notes.md.
- The last beat is one or two sentences that leave an image or a question. No "follow for more", no "link in bio".
- Numbers and years: write `{1883|eighteen eighty-three}`, `{4,800|four thousand eight hundred}`, `{25.6|twenty-five point six}`, `{7:14|seven fourteen}`. Shown | spoken. EVERY digit needs it.
  Small numbers may be words in both ("three", "seven"). Units are spelled out ("kilometres", "degrees"). No symbols (%, °, £, &) in the text: write "per cent", "degrees", "pounds".
- Hard names: if the voice could stumble, respell with the same form, e.g. `{Chankillo|Chan-kee-yo}`, `{Hōkūle‘a|Hoh-koo-lay-ah}`. Keep it to names that need it.
  The voice read "sceptics" as "septics": write `{sceptics|skeptics}`. Avoid tongue twisters and avoid abbreviations (write "N-A-S-A" only as `{NASA|nassa}`).
- No em dash, no en dash, no "...", no semicolons, no brackets, no quotation marks inside `say` (the voice cannot read them; rephrase as reported speech or set the quote off with a colon).
- At least four beats should each contain a concrete thing to draw and, where it exists, a number that can sit big on screen.
- `title`: at most 46 characters, a plain claim or question, title case as in the examples. `hook`: at most 34 characters, the on-screen cover line.
- `claim`: the question the film answers, one sentence ending in a question mark.
- `caption` (the post text): two or three sentences in the same voice, the strongest fact first, then ONE specific question that invites a comment
  (not "what do you think?"; ask for a guess, a memory, a side, a number). Then a blank line and exactly: `Verdict: <grade>. Weigh it yourself: residualcontinuum.com`
- `hashtags`: four specific tags plus `#WeighItYourself`, e.g. `#Krakatoa #Volcano #History #Indonesia #WeighItYourself`.
- `sources`: one line, the two to four main sources as `Author Year, Journal (doi:...) · Institution, page title`. It is shown on the end card, so keep it under 230 characters.

## 4. script.json (exact shape)
```
{
 "id": "<id from topics.json>", "code": "<code from topics.json>", "series": "<series>", "engine": "engine-sky",
 "title": "...", "hook": "...", "claim": "...?", "verdict": "<one of the seven grades>",
 "narrator": "<a, d or f from topics.json>", "mood": "<warm, tense or bright from topics.json; change it if the subject clearly needs another>",
 "beats": [ {"say": "..."}, {"say": "..."} ],
 "caption": "...\n\nVerdict: <grade>. Weigh it yourself: residualcontinuum.com",
 "hashtags": "#A #B #C #D #WeighItYourself",
 "sources": "..."
}
```
Write it with `json.dump(obj, f, indent=1, ensure_ascii=False)` so the file is valid. Then run the checker and fix what it reports:
`python3 shorts/b21/lint.py <id> <id> ...` (word count for the series, digits outside braces, banned characters and words, field lengths, the verdict beat).

## 5. notes.md (for the person who checks you and the person who draws the film)
```
# <id>: <title>
## Claims
| # | Claim as said in the script | Source (URL or DOI) | What the source says (short quote or figure) |
## Disputed or uncertain
- ...
## Changes from the brief
- ...
## Drawing ideas, beat by beat
1. <what should be on screen: the object, the map area, the diagram, the big number and its label>
```
One row for every checkable claim. If you could not verify something, it must not be in the script: cut it.
Drawing ideas should be specific and physical (what the object looks like, real colours, what moves), with the exact numbers and place names (and rough latitude and longitude for map points).

## 6. When you finish
Reply with a short table: id, verdict, spoken word count, and anything the checker should know (a disputed number, a changed verdict, a name that may be mispronounced).
