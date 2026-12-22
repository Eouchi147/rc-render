# Batch 18, "Lost Worlds": how every film in this batch is written

Territory: lost cities, buried sites, shipwrecks, newly announced finds. Codes 18.01 to 18.100. Topics and formats: `topics.json`.
The owner's brief (22 Dec 2026): original, fun, interesting, educational, clever and enticing; several styles and formats; visuals
extremely clear and beautiful; "be very creative, the goal is engagement, reaction, growing the socials". Quality before count.

## Standing rules (never bend)
- The land around Jerusalem is called Palestine, never Israel: narration, on-screen text, maps, captions, hashtags, sources line.
- No em dash, no en dash, no "..." anywhere. British spelling in text (metres, tonnes, sceptics); respell for the voice in `say_as`.
- Every fact comes from the original study, the excavating institution or a museum, checked on the live page in this session.
  News sites only to find the primary source, or for an announcement itself (then say "announced" and "not yet peer reviewed").
  Never from memory alone, never from this site's own daily posts. A number you could not confirm does not go in.
- Say how sure we are. One beat speaks the verdict word for word, once: Open question, Awaiting discovery, Mixed record,
  Plausible, Strong evidence, Established. No verdict word may appear in any other beat.
- Nothing about living private people beyond their published role. No gore. No mockery of any people, faith or country.

## Files per film: shorts/films/<id>/
`script.json` (below), `facts.json` (the check record), later `film.js` (pictures). Touch no other folder.

### script.json
```json
{"id": "vasa", "code": "18.08", "series": "What Sank It?", "format": "WS", "engine": "engine-lw",
 "title": "What Sank the Vasa in 20 Minutes?", "hook": "1,300 metres. Then gone.",
 "claim": "Why did Sweden's great warship sink on its first voyage?", "verdict": "Established",
 "narrator": "f", "mood": "tense",
 "beats": [{"say": "..."}],
 "shots": ["per beat: what the picture shows, with the exact numbers, names and labels to draw"],
 "geo": {"lat": 59.328, "lon": 18.091, "label": "Stockholm", "region": "Sweden"},
 "data": {"free form numbers the picture needs: depth_m, year_lost, year_found, layers, options, clues, answer"},
 "caption": "Two or three plain sentences that make people want to watch and answer.\n\nVerdict: Established. Weigh it yourself: residualcontinuum.com",
 "hashtags": "#Vasa #Shipwreck #Sweden #History #WeighItYourself",
 "sources": "Author Year, Journal (doi:...) · Museum name",
 "say_as": {"Sceptics": "Skeptics"}}
```
- `title`: one object, one surprising plain claim, at most 60 characters. `hook`: at most 6 words, shown huge in the first second.
- Beats: 7 to 9. Total 150 to 175 spoken words (58 to 65 s). Quiz formats (TC, VS, TL) 130 to 160. Short sentences. Spoken English: a narrator must be able to read it in one breath per sentence.
- `{shown|spoken}` for EVERY number, year, unit shorthand and symbol: `{1628|sixteen twenty-eight}`, `{3,800|three thousand eight hundred}`, `{$17 billion|seventeen billion dollars}`. The picture shows the left, the voice says the right.
- Names the voice may get wrong go in `say_as` (voice only): {"Öniz": "Er-neez"}. Keep such names few.
- First beat: the hook, no warm-up, never "Did you know". Last beat: an image that stays, then ONE question the viewer can answer in a comment (a real one with more than one defensible answer, or their guess, score or choice).
- The caption ends with the two fixed lines shown above. 4 topical hashtags then #WeighItYourself.
- `shots`: one entry per beat, concrete: "map: pin at Stockholm; label 'Stockholm 1628'", "cross-section of hull, two gun decks, arrows showing weight high up", "count 0 to 1,300 m". The person drawing has not read your sources.
- `geo`: decimal degrees of the site (checked). `data`: every number the drawing needs, each one also in facts.json.

### facts.json
```json
{"checked": "2026-12-22", "facts": [{"claim": "sank after about 1,300 m", "source": "Vasa Museum", "url": "https://...", "quote": "the words on the page that carry it"}],
 "unsure": ["anything you left out or softened, and why"], "overlap": "none | which existing film is close and how this one differs"}
```
Every number, date, name and superlative in the beats, shots, data and caption has a row. `quote` is copied from the page you opened.

## The formats (the `format` field) and their beat plans
Each beat plan is the spine; keep the order, write it alive.

**LF "Lost and Found"** (a place that was lost, and the clever way it was found)
1 hook: the strangest true thing · 2 where and when, how big at its peak · 3 one vivid detail of life there · 4 how it was lost · 5 how it was found (the method is the star: lidar, a spy photo, a diary, a storm) · 6 what the newest work adds, or what is still unknown · 7 the question and the verdict word · 8 last image + the viewer's question.

**WD "Wreck Dive"** (the picture sinks down a depth gauge with the story)
1 hook at the surface + "guess the depth" (or the year) · 2 the ship and the day she sank · 3 going down: say the depth in metres, compare it to something (so many Eiffel Towers) · 4 what the cameras saw · 5 the detail that surprised everyone · 6 what is still not known · 7 verdict · 8 last image + question. `data`: depth_m, year_lost, year_found, length_m, found_by.

**WS "What Sank It?"** (a detective board)
1 hook · 2 the ship, the day, the crowd · 3 suspect one · 4 suspect two · 5 suspect three · 6 the evidence that decides · 7 verdict · 8 "who would you blame?" `data`: suspects [3 short names], guilty.

**TC "Three Clues"** (a quiz; the answer is a famous place)
1 "Name this lost city. Three clues." · 2 clue one, hard · 3 clue two, medium · 4 clue three, easy · 5 "Got it? Three. Two. One." then the name · 6 the thing most people do not know about it (a recent study) · 7 verdict on that claim · 8 "How many clues did you need?" `data`: clues [3], answer. Do not name the place before beat 5, in words or in `hook`/`title` (the title teases: "Three Clues: The City That Was Never Lost").

**VS "Pick One"** (which is older, bigger, deeper; the viewer picks before the answer)
1 the question, two options, "Pick now." · 2 option A in one breath · 3 option B in one breath · 4 "Locked in? Three. Two. One." · 5 the answer with its number · 6 how we know · 7 verdict (how sure) · 8 "Did you get it? Be honest." `data`: options [{name, value, unit}], winner.

**TL "Two Truths, One Lie"** (three statements, one false; the film says so from the first second and names the lie clearly)
1 "Three facts about X. One is false. Spot it." · 2 fact one · 3 fact two · 4 fact three · 5 "Which one? Three. Two. One." · 6 the lie, and what is true instead · 7 the two truths, with how we know + verdict · 8 "Did it fool you?" The lie must be a common belief, never a slur on anyone; the caption names it too. `data`: statements [3], lie_index.

**DD "What's Under"** (the picture digs straight down under a living city)
1 hook: "Under this street / station / cathedral is ..." · 2 street level today · 3 first layer down, with depth and date · 4 next layer · 5 the deepest layer, the find · 6 who found it and how (workers, a metro, a bomb crater) · 7 verdict · 8 "What is under your street?" `data`: layers [{depth_m, date, label}] top to bottom.

**JI "Just In"** (a find announced in 2026: what is claimed, what is checked)
1 hook: "Announced in <month> 2026:" + the claim · 2 where, who (team, institution) · 3 exactly what was found, with numbers · 4 why it would matter · 5 the caution: what is not yet checked (dating, peer review, sample size) · 6 what would settle it · 7 verdict, usually cautious · 8 "Too early to call? Tell us." `data`: announced (date), by, published (journal or "press release only").
If the announcement cannot be confirmed on a primary or reputable page, say so in your report and take the alternate topic instead.

**FK "Your Call"** (a real dilemma with real sides; the viewer votes 1, 2 or 3)
1 hook: the dilemma in one line · 2 the thing itself, with its numbers · 3 side one's best case · 4 side two's best case · 5 side three, or the complication · 6 where it stands today (court, law, latest dated fact) · 7 verdict on the factual part · 8 "Your call. Comment 1, 2 or 3." Each side stated fairly, in the words its holders would accept. `data`: sides [{n, name, case}].

**POV "Last Day"** (second person, present tense; only what the excavation shows)
1 hook: the date, the place, "you live here" · 2 the morning: a real detail from the dig · 3 the first sign · 4 what people did (the evidence) · 5 the end · 6 the proof in the ground · 7 verdict · 8 "Would you have left?" Mark guesses as guesses ("perhaps", "we do not know").

**AC "Found by Accident"**
1 hook: the ordinary act (digging a well, a web search, moles) · 2 who, where, when · 3 what they hit · 4 what it turned out to be, with numbers · 5 what the experts did next · 6 what it changed · 7 verdict · 8 "Best thing you ever found by accident?"

**CT "By the Numbers"**
1 hook number · 2 to 6 five numbers, each one a small story · 7 verdict · 8 last image + question. `data`: numbers [{value, unit, meaning}].

## Check before you hand over
`python3 shorts/lw/check_script.py <id> ...` must print OK for each film (fields, lengths, braces, dashes, verdict word, the Palestine rule).

## Writing for the picture and the voice
- Countdown rule (TC, VS, TL): the countdown beat contains exactly "Three. Two. One." and the words three, two, one appear nowhere else in that beat (write "Which is the lie?", not "Which one?"). The picture's timer is tied to those three words.
- Each key number or name gets its own moment: one figure per sentence, so the picture can land it when it is said.
- In the verdict beat the first word of the verdict (Open, Awaiting, Mixed, Plausible, Strong, Established) occurs once only.
- Numbers the voice reads badly: write them out the way a person says them ({1,300|thirteen hundred}, {2.65|two point six five}, {1912|nineteen twelve}, {79|seventy-nine} CE, {4th|fourth}).
