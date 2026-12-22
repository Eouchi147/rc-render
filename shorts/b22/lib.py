"""Batch 22: the fun side of the past (daily life, food, animals, games, music, medicine, money), in quiz and guess formats.
One s_<group>.py file per group of films; each calls film(...). `python3 build.py` runs them all, checks every rule and writes
films/<id>/script.json. Films use the look in engine-quiz/. Codes 22.01 to 22.100."""
import json, os, re
SITE = "residualcontinuum.com"
HERE = os.path.dirname(os.path.abspath(__file__)); FILMS = os.path.join(HERE, "..", "films")
LADDER = ["Open question", "Awaiting discovery", "Mixed record", "Plausible", "Strong evidence", "Established"]
SERIES = ["What Is It?", "True or False?", "Which Came First?", "Would It Work?", "On the Menu", "In Their Own Words", "Price Check", "Animals", "Play It", "Press Play", "Daily Life"]
F, ERR = {}, []
def spoken(t): return re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t)
def shown(t): return re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", t)

def film(id, n, series, title, hook, claim, verdict, narrator, mood, beats, caption, tags, sources, checks, say_as=None, ask=None):
    """checks: [(claim, source address, the words in the source that back it)], at least three, each read by the writer."""
    e = lambda m: ERR.append(f"{id}: {m}")
    code = f"22.{n:02d}" if n < 100 else "22.100"
    f = dict(id=id, code=code, series=series, engine="engine-quiz", title=title, hook=hook, claim=claim, verdict=verdict, narrator=narrator, mood=mood,
             beats=[{"say": b} for b in beats], caption=f"{caption}\n\nVerdict: {verdict}. Weigh it yourself: {SITE}", hashtags=tags + " #WeighItYourself", sources=sources,
             checks=[dict(claim=c[0], source=c[1], quote=c[2]) for c in checks])
    if say_as: f["say_as"] = say_as
    if ask: f["ask"] = ask
    blob = json.dumps(f, ensure_ascii=False)
    if id in F or any(x["code"] == code for x in F.values()): e("id or code used twice")
    if not 1 <= n <= 100: e("code out of 22.01 to 22.100")
    if re.search("[\u2013\u2014\u2026]|\\.\\.\\.", blob): e("em dash, en dash or ... in the text")
    if re.search(r"israel", blob, re.I): e("the land around Jerusalem is Palestine (owner's rule): reword")
    if series not in SERIES: e(f"series {series!r} not in {SERIES}")
    if verdict not in LADDER: e("verdict not on the ladder")
    if narrator not in "adf" or len(narrator) != 1: e("narrator must be a, d or f")
    if mood not in ("warm", "tense", "bright"): e("mood must be warm, tense or bright")
    say = " ".join(spoken(b) for b in beats); words = len(say.split())
    if not 6 <= len(beats) <= 10: e(f"{len(beats)} beats (6 to 10)")
    if not 125 <= words <= 180: e(f"{words} spoken words (125 to 180; 150 to 175 is about a minute)")
    for i, b in enumerate(beats):
        if re.search(r"\d", re.sub(r"\{[^}]*\}", "", b)): e(f"beat {i}: a number without {{shown|spoken}}")
        if re.search(r"\d", spoken(b)): e(f"beat {i}: digits in the spoken side")
        if re.search(r"[{}|]", shown(b)): e(f"beat {i}: broken {{shown|spoken}}")
    if verdict.lower() not in say.lower(): e(f"no beat says the verdict in words ({verdict})")
    if len(caption) > 330: e(f"caption {len(caption)} characters (330 at most)")
    if not 3 <= len(tags.split()) <= 5 or not all(t.startswith("#") for t in tags.split()): e("3 to 5 hashtags")
    if len(checks) < 3 or any(len(c) != 3 or not str(c[1]).startswith("http") or len(c[2]) < 15 for c in checks): e("at least 3 checks: (claim, source address, words from the source)")
    if len(title) > 48: e(f"title {len(title)} characters (48 at most)")
    F[id] = f; f["_words"] = words
    return f
