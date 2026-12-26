"""voice.py check <film dir> [part:label ...]: fetch every take of every voice part, word-check it, pick the best and write
<film dir>/voices.json ({part: address}). Read each "script -> heard" line, as in tools/check.py.
voice.py join <film dir>: fetch the picked takes, time their words, and write <film dir>/voice.wav and timeline.json (the
chapters with their cards and gaps). ASR=<model folder>, default /tmp/asr/m."""
import concurrent.futures as cf, json, os, re, shutil, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import CARD, LEAD, GAP, TAIL, BREATH, parts, flat_beats, meta
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = 'https://github.com/Eouchi147/kinoforge/releases/download/rc-voices/'; KINO = os.environ.get('KINO', '/home/user/kinoforge'); TAKES = KINO + '/social/busier-stories/rc/takes'
mode, d = sys.argv[1:3]; s = json.load(open(d + '/script.json')); F = flat_beats(s); PS = parts(s); ASR = os.environ.get('ASR', '/tmp/asr/m')
def align(pid, beats, url, tag):
    w = f'/tmp/lw/{pid}-{tag}'; os.makedirs(w, exist_ok=True); json.dump({'beats': [{'say': F[g]['say']} for g in beats]}, open(w + '/script.json', 'w'))
    f = w + '/take.' + url.rsplit('.', 1)[1]
    if not url.startswith('http'): shutil.copy(url, f)
    elif not os.path.exists(f): subprocess.run(['curl', '-fsSL', '--retry', '8', '--retry-delay', '30', '-o', f, url], check=True)
    r = subprocess.run(['python3', HERE + '/../align.py', w, '--model', ASR, '--audio', f], capture_output=True, text=True); m = re.search(r'(\d+)% of the spoken', r.stdout)
    return w, int(m[1]) if m else 0, [l.strip() for l in r.stdout.split('\n') if 'script:' in l] or ([r.stderr[-300:]] if not m else [])
if mode == 'check':
    names = {}   # newer takes are committed to the kinoforge branch (pull it first), older ones are in the release rc-voices, which is full
    for f in (sorted(os.listdir(TAKES)) if os.path.isdir(TAKES) else []): names[f] = f'{TAKES}/{f}'
    if not any(n.startswith(PS[0]['id'] + '__') for n in names):
        rid = subprocess.run(['gh', 'api', 'repos/Eouchi147/kinoforge/releases/tags/rc-voices', '-q', '.id'], capture_output=True, text=True).stdout.strip()
        for p in range(1, 21):
            t = subprocess.run(['gh', 'api', f'repos/Eouchi147/kinoforge/releases/{rid}/assets?per_page=100&page={p}', '-q', '.[].name'], capture_output=True, text=True).stdout.split(); names.update((n, BASE + n) for n in t)
            if len(t) < 100: break
    force = dict(a.split(':') for a in sys.argv[3:]); jobs = [(p, n) for p in PS for n in sorted(names) if n.startswith(p['id'] + '__')]
    with cf.ThreadPoolExecutor(3) as ex: R = list(ex.map(lambda j: (j[0]['id'], j[1], *align(j[0]['id'], j[0]['beats'], names[j[1]], j[1].rsplit('.', 1)[0].split('__')[1])), jobs))
    pick = {}
    for p in PS:
        rs = [r for r in R if r[0] == p['id']]
        if not rs: print('==', p['id'], 'NO TAKES YET'); continue
        want = force.get(p['id'][-3:]); best = next((r for r in rs if want and f'__{want}.' in r[1]), None) or max(rs, key=lambda r: r[3]); pick[p['id']] = names[best[1]]
        for r in rs: print('==', r[1], f'{r[3]}%', '<- picked' if r is best else ''); [print('    ', x) for x in r[4]]
    sha = subprocess.run(['git', '-C', KINO, 'log', '-1', '--format=%H', '--', TAKES], capture_output=True, text=True).stdout.strip()   # the commit is pushed, so the render lane can read the file there
    for k, u in pick.items():
        if not u.startswith('http'): pick[k] = f'https://raw.githubusercontent.com/Eouchi147/kinoforge/{sha}/social/busier-stories/rc/takes/' + os.path.basename(u)
    json.dump(pick, open(d + '/voices.json', 'w'), indent=1); print(len(pick), 'of', len(PS), 'parts picked')
else:
    SR = 48000; pick = json.load(open(d + '/voices.json')); W, B, C, A, t = [], [None] * len(F), [], [], 0.0
    with cf.ThreadPoolExecutor(3) as ex: T = list(ex.map(lambda p: align(p['id'], p['beats'], pick[p['id']], 'pick')[0], PS))
    for i, (p, w) in enumerate(zip(PS, T)):
        c, new = p['chapter'], not i or PS[i - 1]['chapter'] != p['chapter']
        if new: C.append(dict(title=s['chapters'][c]['title'], mood=s['chapters'][c].get('mood', s['mood']), start=round(t, 3), first=p['beats'][0], n=len(s['chapters'][c]['beats']))); t += (CARD if c else 0)
        tl = json.load(open(w + '/timeline.json')); x, _ = sf.read(w + '/voice.wav'); off = t if new else t - 0.25; end = tl['words'][-1]['end']   # align.py leaves 0.25 s before the first word
        A.append((off, x[:int((end + .25) * SR)]))
        for q in tl['words']: W.append(dict(w=q['w'], start=round(off + q['start'], 3), end=round(off + q['end'], 3), beat=p['beats'][q['beat']]))
        t = off + end + BREATH
        if i + 1 == len(PS) or PS[i + 1]['chapter'] != c: C[-1]['end'] = round(off + end, 3); t = off + end + GAP
    for g in range(len(F)): ws = [q for q in W if q['beat'] == g]; B[g] = dict(start=ws[0]['start'], end=ws[-1]['end'], chapter=F[g]['chapter'])
    dur = round(W[-1]['end'] + TAIL, 3); v = np.zeros(int(dur * SR) + SR, np.float32)
    for off, x in A: x = x.astype(np.float32).copy(); n = min(len(x), 480); x[-n:] *= np.linspace(1, 0, n); k = int(off * SR); v[k:k + len(x)] += x
    sf.write(d + '/voice.wav', v[:int(dur * SR)], SR); json.dump(dict(words=W, beats=B, chapters=C, duration=dur, meta=meta(s)), open(d + '/timeline.json', 'w'), ensure_ascii=False)
    print(f"{dur:.1f} s", [(c['title'], round(c['start'])) for c in C])
