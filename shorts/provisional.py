"""A stand-in timeline from the script alone (about 2.55 words a second, a breath at each stop), to build pictures before the voice."""
import json, re, sys
def words(say):
    out = []
    for m in re.finditer(r"\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)", say):
        out.append((m[1] + m[3], m[2]) if m[1] else (m[4], m[4]))
    return out
def build(s):
    t, W, B = .25, [], []
    for i, b in enumerate(s['beats']):
        t0 = t
        for w, spoken in words(b['say']):
            d = max(.16, .062 * len(spoken) + .06); W.append(dict(w=w, start=round(t, 3), end=round(t + d, 3), beat=i)); t += d + .02
            if re.search(r'[.?!:]$', w): t += .34
            elif w.endswith(','): t += .16
        B.append(dict(start=round(t0, 3), end=round(W[-1]['end'], 3))); t += .22
    return dict(words=W, beats=B, duration=round(W[-1]['end'] + 3.6 + s.get('hold', 0), 3))
if __name__ == '__main__':
    for d in sys.argv[1:]:
        s = json.load(open(d + '/script.json')); tl = build(s); json.dump(tl, open(d + '/timeline.json', 'w')); print(d, tl['duration'])
