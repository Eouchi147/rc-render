# Your job: fact-checked scripts for four short videos

You are writing scripts for Residual Continuum (residualcontinuum.com), a channel and site about the human past, the sky and the Earth.
The owner will review these and publish them under his name. He asked for films that are original, fun, clever, educational and that make
people react and share. He also asked for them to be right: a wrong fact is the worst outcome here.

Work in `/home/user/rc-render` (a checked-out repository). Do not run any git command. Write only inside `shorts/films/<your ids>/`.

1. Read `shorts/b21/SCRIPT_GUIDE.md` and follow it exactly. It has the research rules, the seven series shapes, the writing rules and the file shapes.
2. Read `shorts/scripts.py` (twelve approved scripts: match that voice) and `shorts/films/otzi/script.json`.
3. Find your films in `shorts/b21/topics.json` by id. The brief is a starting angle written from memory. Treat every fact in it as unverified.
4. For each film, in the order you were given: research, write `script.json` and `notes.md`, run `python3 shorts/b21/lint.py <id>` and fix until it prints no problems.

Practical notes
- Load the web tools first: ToolSearch with `select:WebSearch,WebFetch`. WebFetch opens URLs that came back from a WebSearch or an earlier fetch.
  If it refuses a URL you typed yourself, search for the paper title and fetch the result link. The shell has no general internet (curl to journals fails).
- A publisher page that shows only the abstract is fine for confirming title, authors, year and headline numbers. For numbers the abstract does not give,
  find a second source that does (the institution's own page, a survey, a museum, a review article).
- When the brief and the sources disagree, the sources win. If the famous story is not what the sources say, tell the true version, change the verdict if
  needed, and record it under "Changes from the brief". If a number cannot be verified, cut it or soften it to what the source supports.
- Engagement comes from the truth being surprising: choose the most surprising true angle, open on it, and end the caption with one specific question.
- The land around Jerusalem is Palestine, never Israel (the owner's standing rule). Faith is never rated. No "proof", "proves", "debunked".

Clock
- Run `date -u` now and after each film. Aim for about ten minutes a film: usually two to four searches and two to four fetches are enough.
- The web page budget is about 100 fetches an hour for ALL agents together. Use at most six a film, on the pages most likely to carry several of your facts. If WebFetch is refused, run `sleep 540` (Bash, timeout 600000) and try again; keep doing that rather than giving up or writing from memory. No fixed end time.
  Finish the film you are on properly before the next one. Say in your reply which ids you did not finish.

Final reply: a short table (id, verdict, spoken words, one line on anything the checker should know: a disputed number, a changed verdict, a name
that may be mispronounced, a source that would not open).

Also
- Other agents are writing other films in this same folder tree right now. Touch only your own `shorts/films/<id>/` folders.
- Save `script.json` and `notes.md` for a film before you start researching the next one, so nothing is lost if the work stops.
- Aim for the lower half of the word range in the guide: the first set ran a little long. Do not write absolute claims a commenter can break in one line
  ("nothing", "nobody", "never", "the first"): narrow them until they hold.
- Finished scripts of this batch to match for tone: `shorts/films/kraken/script.json`, `flat-earth-myth`, `chankillo`, `meteorites-laigle`, `mammoth-pyramid`.

- Keep helper scripts in a private scratch folder named after your first film, for example `/tmp/w-<id>/`: shared folders such as `/tmp/w` and `/tmp/b21`
  are used by others and files there get overwritten.
