"""Timing of a long film in chapters (1920x1080, engine-wide). The numbers match shorts/long/SCRIPT_BRIEF.md: a card before
every chapter but the first, a short lead, a gap after each chapter where the music resolves, and a tail for the end screen."""
import re
CARD, LEAD, GAP, TAIL, PART_WORDS = 2.6, 0.25, 1.5, 9.0, 170
BREATH = 0.45      # between two voice parts of one chapter (each part is a take of its own)
def spoken(say): return re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', say)
def nwords(say): return len(spoken(say).split())
def flat_beats(s): return [dict(chapter=c, say=b['say']) for c, C in enumerate(s['chapters']) for b in C['beats']]
def parts(s):
    """Voice parts: consecutive beats of one chapter, at most PART_WORDS spoken words: [{id, chapter, beats: [global indices]}]."""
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
def meta(s): return {k: s.get(k) for k in ('id', 'code', 'series', 'title', 'claim', 'verdict', 'ledger', 'narrator', 'end_q')}
