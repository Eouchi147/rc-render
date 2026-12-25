"""provisional.py <film dir>...: a stand-in timeline for a long film from its script.json alone (about 2.75 words a second,
a breath at each stop, a card before each chapter), to build and check the pictures before the voice exists.
Writes <film dir>/timeline.json in the long format (see LONG.md): words (beat = global index), beats, chapters, duration, meta."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import CARD, LEAD, GAP, TAIL, shown_words, meta
def build(s):
    t, W, B, C, g = 0.0, [], [], [], 0
    for c, ch in enumerate(s['chapters']):
        start = t; t += (CARD if c else 0) + LEAD; first = g
        for b in ch['beats']:
            t0 = t
            for w, sp in shown_words(b['say']):
                d = max(.15, .056 * len(sp) + .055); W.append(dict(w=w, start=round(t, 3), end=round(t + d, 3), beat=g)); t += d + .02
                if re.search(r'[.?!:]["”]?$', w): t += .32
                elif w.endswith((',', ';')): t += .15
            B.append(dict(start=round(t0, 3), end=round(W[-1]['end'], 3), chapter=c)); t = W[-1]['end'] + .45; g += 1
        end = W[-1]['end']; t = end + GAP
        C.append(dict(title=ch['title'], mood=ch.get('mood', s.get('mood', 'warm')), start=round(start, 3), end=round(end, 3), first=first, n=len(ch['beats'])))
    return dict(words=W, beats=B, chapters=C, duration=round(W[-1]['end'] + TAIL, 3), meta=meta(s))
if __name__ == '__main__':
    for d in sys.argv[1:]:
        s = json.load(open(os.path.join(d, 'script.json'), encoding='utf-8')); tl = build(s)
        json.dump(tl, open(os.path.join(d, 'timeline.json'), 'w'), ensure_ascii=False)
        print(d, f"{tl['duration']:.1f} s ({int(tl['duration'] // 60)}:{int(tl['duration'] % 60):02d})", len(tl['beats']), 'beats', len(tl['chapters']), 'chapters')
