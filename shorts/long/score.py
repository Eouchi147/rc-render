"""score.py <film dir> <events.json> <out.wav> [--voice voice.wav] [--jobs 4]: the music of a long film.
Every chapter is scored by ../sound.py (real instruments, under the voice) as a piece of its own, so the music resolves at the chapter's end and
rings on under the next card; then the pieces are joined and the whole film is set to -14 LUFS. Ten minutes of one loop would tire anybody, so each
chapter gets its own mood (script.json), key, chord order, piano figure and texture (LOOK below). sound.py is shared and stays as it is: a copy is
changed on the fly, and the script stops if a line it changes is no longer there.."""
import concurrent.futures as cf, json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import CARD
SR = 48000; H = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]; opt = lambda k, d: a[a.index(k) + 1] if k in a else d
d, ev, out = a[:3]; T = json.load(open(d + '/timeline.json')); E = json.load(open(ev))['events']; C = T['chapters']; W = tempfile.mkdtemp(prefix='score-')
UP, WAVE, ROCK, SPARE = [0, 2, 3, 4, 5, 4, 3, 2], [0, 3, 2, 4, 3, 5, 4, 3], [0, 4, 3, 4, 2, 4, 3, 4], [0, None, 3, None, 4, None, 2, None]
#        key  chords        piano  shaker pizzicato strings
LOOK = [(0,  [0, 1, 2, 3], UP,    0, 1, 0), (0,  [0, 2, 1, 3], WAVE,  1, 1, 0), (2, [0, 1, 3, 2], SPARE, 0, 0, 3), (-2, [0, 3, 1, 2], ROCK, 1, 1, 0),
        (0,  [0, 1, 2, 3], SPARE, 0, 1, 3), (3,  [0, 2, 1, 3], UP,    1, 1, 0), (-1, [0, 3, 2, 1], WAVE, 0, 0, 2), (0, [0, 1, 2, 3], UP,   1, 1, 1)]
SRC = open(H + '/../sound.py').read()
def variant(i):
    k, order, pat, shake, pizz, strings = LOOK[i % len(LOOK)]; s = SRC
    def sub(x, y):
        nonlocal s
        if s.count(x) != 1: raise SystemExit(f'score.py: sound.py changed, look again at: {x}')
        s = s.replace(x, y)
    sub("PROG = KEYS.get(mood, KEYS['warm']); TONIC = PROG[0]", f"PROG = [[m + {k} for m in KEYS.get(mood, KEYS['warm'])[j]] for j in {order}]; TONIC = PROG[0]")
    sub("PAT = [0, 2, 3, 4, 5, 4, 3, 2]", f"PAT = {pat}")
    sub("idx = PAT[e]; m =", "idx = PAT[e]\n            if idx is None: continue\n            m =")
    if not shake: sub("if bar % 8 != 7:", "if False:")
    if not pizz: sub("for bt in (0, 2):", "for bt in ():")
    sub("sg = -19 if sec in ('body', 'hook') else -16", f"sg = (-19 if sec in ('body', 'hook') else -16) + {strings}")
    sub("HERE = os.path.dirname(os.path.abspath(__file__))", f"HERE = {os.path.abspath(H + '/..')!r}"); return s
v, vs = sf.read(opt('--voice', d + '/voice.wav')); assert vs == SR; QUIET = ['--novoice'] if np.abs(v).max() < .01 else []   # a preview has no voice: sound.py would raise the silence to a hiss
def chapter(i):
    c = C[i]; t0 = c['start'] + (CARD - .1 if i else 0); t1 = C[i + 1]['start'] + CARD + .6 if i + 1 < len(C) else T['duration']; w = f'{W}/{i}'; os.makedirs(w); n = range(c['first'], c['first'] + c['n'])
    ws = [dict(q, start=q['start'] - t0, end=q['end'] - t0, beat=q['beat'] - c['first']) for q in T['words'] if q['beat'] in n]; bs = [dict(start=b['start'] - t0, end=b['end'] - t0) for b in T['beats'][n[0]:n[-1] + 1]]; bs[0]['start'] = 0
    json.dump(dict(duration=t1 - t0, words=ws, beats=bs), open(w + '/timeline.json', 'w'))
    e, last = [], -99      # a harp run at most every 7 s: with ten scenes a minute more than that is wallpaper
    for t, k in E:
        if not t0 <= t < t1: continue
        if k == 'air':
            if t - last < 7: continue
            last = t
        e.append([t - t0, k])
    json.dump(dict(events=e), open(w + '/ev.json', 'w')); sf.write(w + '/voice.wav', v[int(t0 * SR):int((c['end'] + .5) * SR)], SR); open(w + '/sound.py', 'w').write(variant(i))
    subprocess.run([sys.executable, w + '/sound.py', w, c['mood'], '--events', w + '/ev.json', '--out', w + '/mix.wav', *QUIET], check=True, env=dict(os.environ, OMP_NUM_THREADS='1')); return t0, w + '/mix.wav'
full = np.zeros((int(T['duration'] * SR) + SR, 2), np.float32)
with cf.ThreadPoolExecutor(int(opt('--jobs', '4'))) as ex:
    for t0, f in ex.map(chapter, range(len(C))): x, _ = sf.read(f, dtype='float32'); k = int(t0 * SR); x = x[:len(full) - k]; full[k:k + len(x)] += x
raw = W + '/full.wav'; sf.write(raw, full[:int(T['duration'] * SR)] * .7, SR); F = 'loudnorm=I=-14:TP=-1.5:LRA=11'   # two passes: one steady gain for the whole film
m = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', raw, '-af', F + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; m = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', raw, '-af', f"{F}:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}", '-ar', '48000', out], check=True)
print('wrote', out, len(C), 'chapters, before mastering', m['input_i'], 'LUFS')
