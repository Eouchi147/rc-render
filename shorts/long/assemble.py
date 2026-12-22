"""assemble.py <film dir> --model DIR --takes DIR [--out DIR] [--min-match 0.7]: one audio file per voice part becomes the film's voice.wav
(48 kHz mono) and timeline.json (the long format, LONG.md).
<takes>/<part id>.wav or .mp3 (or .../<part id>__d1.mp3: the first by name). Every part goes through shorts/align.py in a folder of its own: it trims the
quiet, sets -18 LUFS and finds the word times. align.py puts 0.25 s before the first word and 0.34 + 3.3 s after the last: both are cut off again
here, then the parts go on the film's clock: chapter card CARD + LEAD before a chapter's first word, JOIN between two parts of a chapter, GAP after a
chapter, TAIL after the film's last word (lib.py). Pauses are measured from the last sound, not from the end of the file.
Prints the match of every part and every place where the voice and the script differ: read them all. Exit code 2 when a part is under --min-match."""
import glob, json, os, re, shutil, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import CARD, LEAD, GAP, TAIL, flat_beats, parts, meta
JOIN = 0.45; SR = 48000; A_LEAD, A_END = 0.25, 0.34 + 3.3     # A_*: align.py's own lead-in and tail
HERE = os.path.dirname(os.path.abspath(__file__))
def rd(f):
    with wave.open(f) as w: assert (w.getframerate(), w.getsampwidth(), w.getnchannels()) == (SR, 2, 1), f; return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768
def wr(f, v):
    with wave.open(f, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v, -1, 1) * 32767).astype('<i2').tobytes())
def place(s, P):
    """P: one {"audio": float array at 48 kHz starting at the part's first sound, "words": [{w, start, end, beat (local)}] on that clock} per part.
    Returns (voice, timeline). Pure arithmetic, no recogniser."""
    ps, fb = parts(s), flat_beats(s); W, C, at, t, prev = [], [], [], 0.0, None
    for p, x in zip(ps, P):
        a = x['audio']; e = np.convolve(np.abs(a), np.ones(480) / 480, 'same'); loud = np.nonzero(e > 0.008)[0]; snd = (loud[-1] + 1) / SR if len(loud) else len(a) / SR
        if p['chapter'] != prev:
            if prev is not None: C[-1]['end'] = round(t, 3); t += GAP
            c = s['chapters'][p['chapter']]; C.append(dict(title=c['title'], mood=c.get('mood', s.get('mood', 'warm')), start=round(t, 3), end=0, first=p['beats'][0], n=len(c['beats']))); t += (CARD if p['chapter'] else 0) + LEAD; prev = p['chapter']
        else: t += JOIN
        at.append(t)
        for w in x['words']: W.append(dict(w=w['w'], start=round(t + w['start'], 3), end=round(t + min(w['end'], max(snd, w['start'] + .1)), 3), beat=p['beats'][w['beat']]))
        t += snd
    C[-1]['end'] = round(t, 3); dur = round(t + TAIL, 3); v = np.zeros(int(round(dur * SR)), np.float32)
    for t0, x in zip(at, P): i = int(round(t0 * SR)); a = x['audio'][:len(v) - i].astype(np.float32); f = min(240, len(a)); a = a.copy(); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f); v[i:i + len(a)] += a
    B = []
    for g, b in enumerate(fb):
        ws = [w for w in W if w['beat'] == g]; B.append(dict(start=ws[0]['start'], end=ws[-1]['end'], chapter=b['chapter']))
    return v, dict(words=W, beats=B, chapters=C, duration=dur, meta=meta(s))
def main():
    a = sys.argv[1:]; opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    d, M, T, out, mn = a[0], opt('--model'), opt('--takes'), opt('--out'), float(opt('--min-match', .7)); out = out or d; os.makedirs(out, exist_ok=True)
    s = json.load(open(d + '/script.json', encoding='utf-8')); fb, ps, P, bad, missing = flat_beats(s), parts(s), [], [], []
    src = {p['id']: next(iter(sorted(f for q in (p['id'], p['id'] + '__*') for x in ('wav', 'mp3') for f in glob.glob(f'{T}/{q}.{x}'))), None) for p in ps}; missing = [k for k, v in src.items() if not v]
    if missing: raise SystemExit('no audio for ' + ', '.join(missing))
    for p in ps:
        w = tempfile.mkdtemp(prefix='part-'); json.dump({'beats': [{'say': fb[g]['say']} for g in p['beats']]}, open(w + '/script.json', 'w', encoding='utf-8'), ensure_ascii=False)
        r = subprocess.run([sys.executable, HERE + '/../align.py', w, '--model', M, '--audio', src[p['id']], '--min-match', '0'], capture_output=True, text=True)
        if r.returncode: raise SystemExit(f"{p['id']}: align.py failed\n{r.stdout[-600:]}{r.stderr[-1500:]}")
        m = int(re.search(r'(\d+)% of the spoken', r.stdout)[1]); tl = json.load(open(w + '/timeline.json')); x = rd(w + '/voice.wav')
        x = x[int(A_LEAD * SR):int(round((tl['duration'] - A_END) * SR))]
        P.append(dict(audio=x, words=[{**q, 'start': max(0, q['start'] - A_LEAD), 'end': q['end'] - A_LEAD} for q in tl['words']])); print(f"{p['id']}  {m}%  {len(x) / SR:.1f} s  {os.path.basename(src[p['id']])}" + ('  <-- TOO LOW' if m < mn * 100 else ''))
        for l in r.stdout.split('\n'):
            if 'script:' in l: print('    ' + l.strip())
        if m < mn * 100: bad.append(p['id'])
        shutil.rmtree(w)
    v, tl = place(s, P); wr(out + '/voice.wav', v); json.dump(tl, open(out + '/timeline.json', 'w', encoding='utf-8'), ensure_ascii=False)
    assert len(tl['beats']) == len(fb) and all(b['start'] <= c['start'] for b, c in zip(tl['words'], tl['words'][1:])), 'words out of order'
    D = tl['duration']; print(f"{s['id']}: {int(D // 60)}:{D % 60:04.1f}, {len(ps)} parts, {len(tl['words'])} words, {len(tl['chapters'])} chapters -> {out}/voice.wav, timeline.json")
    for c in tl['chapters']: print(f"  {int(c['start'] // 60)}:{c['start'] % 60:04.1f}  {c['title']}")
    if bad: print('voice these parts again:', ' '.join(bad)); sys.exit(2)
if __name__ == '__main__': main()
