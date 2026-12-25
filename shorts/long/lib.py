"""Shared pieces of the long-film tools: timing constants, the spoken and shown forms of a narration, the flat beat list and the
voice parts. Imported by provisional.py, takes.py and the assembling tools, so they always agree."""
import re
CARD = 2.6    # chapters 1 and up: the chapter card shows from chapter.start to chapter.start + CARD
LEAD = 0.25   # quiet between the card's end (or the film's start) and the first word
GAP = 1.5     # between a chapter's last word and the next chapter.start (the music resolves)
TAIL = 8.0    # after the film's last word: lockup, verdict chip, sources (room for a YouTube end screen)
PART_WORDS = 170   # a voice part: consecutive beats of one chapter, at most this many spoken words
META = ('id', 'code', 'series', 'title', 'yt_title', 'hook', 'claim', 'verdict', 'ledger', 'narrator')
def spoken(say): return re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', say)
def shown(say): return re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', say)
def shown_words(say):
    """[(shown, spoken)] word pairs; a {shown|spoken} group is one shown word (punctuation after the brace stays on it)."""
    out = []
    for m in re.finditer(r"\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)", say):
        out.append((m[1] + m[3], m[2] + m[3]) if m[1] else (m[4], m[4]))
    return out
def nwords(say): return len(spoken(say).split())
def flat_beats(s):
    """Every beat in order: [{"chapter": c, "k": index inside the chapter, "say": ...}]; the list index is the global beat index."""
    return [dict(chapter=c, k=k, say=b['say']) for c, C in enumerate(s['chapters']) for k, b in enumerate(C['beats'])]
def parts(s):
    """Voice parts: [{"id": "<film>-p01", "chapter": c, "beats": [global indices]}]."""
    if s.get('part_sizes'):      # beats in each part, fixed by hand: a small change of words must not move the borders of takes that are already recorded
        fb, out, g = flat_beats(s), [], 0
        for k in s['part_sizes']: out.append(dict(id=f"{s['id']}-p{len(out) + 1:02d}", chapter=fb[g]['chapter'], beats=list(range(g, g + k)))); g += k
        assert g == len(fb) and all(fb[q]['chapter'] == p['chapter'] for p in out for q in p['beats']), 'part_sizes does not fit the chapters'
        return out
    out, cur, n = [], None, 0
    for g, b in enumerate(flat_beats(s)):
        w = nwords(b['say'])
        if cur is None or cur['chapter'] != b['chapter'] or n + w > PART_WORDS:
            cur = dict(id=f"{s['id']}-p{len(out) + 1:02d}", chapter=b['chapter'], beats=[]); out.append(cur); n = 0
        cur['beats'].append(g); n += w
    return out
def meta(s): return {k: s.get(k) for k in META}
