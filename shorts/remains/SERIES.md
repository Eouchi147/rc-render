# What Remains: the series bible

Codes 24.01 to 24.40. Film ids start with `wr-`. Look: `shorts/engine-remains/`. Checker: `python3 shorts/remains/lint.py <id>...`.
Started 22 Dec 2026 on the owner's ask for a series "more cinematic, more storytelling driven" inside the 500 shorts.

## The idea
One true story about people, told like a film in about 70 seconds, and every episode ends the same way:
on the one object that survives and where it is today. Residual means what is left over; this series is the brand's name turned into a ritual.
The viewer should feel the story first and get the evidence second. Nothing is invented: no made-up dialogue, no guessed feelings, no guessed weather.

## The script: films/<id>/script.json
Fields: id, code, series ("What Remains"), no (episode number), title (34 characters at most), hook, claim (the question the film answers),
verdict (one step of the ladder), narrator (a, d, f), mood (warm, tense, bright), engine ("engine-remains"), beats [{"say"}], shots [one line per beat],
remains {what, where, date}, caption, hashtags, sources, and optional say_as {"Sceptic": "Skeptic"} (respelling for the voice only).

Beats: 8 or 9, and 170 to 190 spoken words in all.
1. Cold open. Present tense, inside the moment, 22 words at most. The first five words are the hook. No "did you know", no greeting, no question.
2. Where and when: the place, the year, the person. 25 words at most.
3 to 6. The story, one picture per beat. Cause, then effect. The turn comes in beat 5 or 6. Keep a person at the centre of every beat.
   Each film needs one exact number and one physical detail you could touch.
7. The record: what is solid and what is not, in one or two short sentences, saying the ladder word itself ("Established.").
   Say the weakest point out loud ("we only have her word for the butter dish").
8. What remains: this beat always begins with the two words "What remains?" and then names the object, its age and where it is now.
9. The last line: one short sentence that stays with you. Every third film or so, make it a real question people will want to answer.
   Beats 8 and 9 may be one beat.

Words:
- Plain words, short sentences, active verbs. Present tense for the action, past tense for the background. Read it aloud: if you stumble, rewrite.
- `{1879|eighteen seventy-nine}`: shown | spoken, for every number and every year. Never a digit outside the braces. Spell small numbers as words where it reads better.
- No em dash, no en dash, no "...". Never "proof", "proves", "proven". Hedge dates the way the source does.
- A quotation must be word for word from the source (or a published translation), and short. If the words are a later legend, say so.
- Faith matters are never rated. The land around Jerusalem is Palestine, never Israel, in words, captions and maps (owner, 22 Dec 2026).
- Names the voice may trip on go in say_as. Keep shown names in plain Latin letters (Hokule'a, not macrons): the caption font is a Latin subset.
- The ladder: Open question, Awaiting discovery, Mixed record, Plausible, Strong evidence, Established. The verdict rates the claim in `claim`.

shots: one line per beat saying what we see (a place, a time of day, a person doing something, one object, any words on screen).
Think in film shots: wide, close, a light moving, a map with a route. These lines guide the scene builder.

remains: `what` (the object, 60 characters at most), `where` (the museum or place and city, as of today, checked), `date` (its age or date).

caption: two or three sentences that tease the story without giving the ending away, then one question for the comments, then a blank line and
`The record: <verdict>. Weigh it yourself: residualcontinuum.com`. hashtags: `#WhatRemains`, three or four subject tags, `#WeighItYourself`.
sources: two or more, the original study (with `doi:`), the museum, or the ancient text with book and chapter. No Wikipedia, no daily-post links.

## The fact file: films/<id>/facts.md
One line per fact the narration states: the fact, then the source and its address, then how it was checked (page read, search result, DOI record).
Anything that could not be confirmed is cut from the script, not hedged into it. Note where sources disagree and which one the script follows.

## An example (24.01, facts to be confirmed by its writer)
1. The ceiling is covered in animals. Nobody has seen them for thirteen thousand years. The first to look up is a girl of eight.
2. Northern Spain, {1879|eighteen seventy-nine}. Marcelino de Sautuola is digging in the floor of a cave called Altamira. His daughter María wanders deeper in, holding a lamp.
3. Then she calls out. Look, Papa. Oxen.
4. Bison, in red and black, painted across the rock. Marcelino believes they are as old as the Ice Age. He publishes. And the experts laugh.
5. Too fine to be ancient, they say. Some call him a forger. He dies in {1888|eighteen eighty-eight}, his name still under a cloud.
6. Then more painted caves turn up in France. In {1902|nineteen oh two}, his loudest critic prints an apology, and calls it the confession of a sceptic.
7. The record? Established. The oldest marks on that ceiling are at least thirty-five thousand years old.
8. What remains? The bison themselves, in a cave now closed to almost everyone. And one sentence from a child, who was right before any expert.
