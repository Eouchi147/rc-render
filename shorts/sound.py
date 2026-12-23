"""Music and sound for the New Evidence films. Adapted from KINOFORGE, social/busier-stories/lib/sound.py (same owner):
real recorded instruments only (VSCO-2 CE, CC0), under the narration, mastered to -14 LUFS. Two changes: the closing chord
lands on the lockup just after the last word, and the events come from the film itself (events.json, written by render.mjs).

Usage: python3 sound.py <story dir> <mood: warm|tense|bright, or cine-warm|cine-tense|cine-bright (slow film score, for What Remains)> [--out mix.wav] [--voice voice.wav]

Why (Sam, 7 Dec 2026): the old mix (lib/mix.py) made its music and effects from sine waves and noise; he heard
"midi gameboy sounds, which is not professional, especially the swoosh" and asked for top notch sound design.

MUSIC    played from real recorded instruments, VSCO-2 CE (CC0): upright piano, cello and viola sections, violins,
         contrabass pizzicato, harp, marimba, glockenspiel, a shaker, a soft bass drum, a suspended cymbal roll.
         A steady bar grid (the music never jumps with the cuts), arranged by the story's beats: the hook is piano
         alone, the body adds strings, pizzicato and a quiet shaker, the lesson breathes (piano and strings), the ending
         lifts, and the Busier lockup lands on a resolved chord. Humanised timing and velocity, room reverb.
EFFECTS  played on the same instruments, in the key of the music (Sam, 7 Dec, on the recorded whooshes and page
         turns: "like someone is flipping through newspaper", "not in its place"; he asked for "something simple and not
         hurting the ears", "more pleasant than accurate"). So nothing here imitates a real noise. A scene that moves gets
         a quiet three note harp run up the chord; a stamp, a mark or a verdict gets a soft bass drum with a marimba or
         piano note; a message, a feature or a figure gets one marimba or glockenspiel note. Placed only on events the
         picture makes, never on every cut, and kept under the voice. The recordings in sound/sfx are no longer used.
Event times are read from plan.json (Explain and After hours engines) and timeline.json, always as spoken words.
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VSCO = os.environ.get('VSCO_DIR') or os.path.expanduser('~/.cache/kinoforge/vsco')
a = sys.argv[1:]
d, mood = a[0], a[1]
def opt(k, dflt): return a[a.index(k) + 1] if k in a else dflt
OUT = opt('--out', os.path.join(d, 'mix.wav')); VOICE = opt('--voice', os.path.join(d, 'voice.wav'))
TL = json.load(open(os.path.join(d, 'timeline.json')))
PLAN = json.load(open(os.path.join(d, 'plan.json'))) if os.path.exists(os.path.join(d, 'plan.json')) else {}
DUR = TL['duration'] + 0.0; N = int(DUR * SR) + SR
rng = np.random.default_rng(7)

# ------------------------------------------------------------------ samples
_cache = {}; GAIN = {}   # GAIN: per-file trim so every instrument's reference note peaks at -3 dBFS (VSCO is recorded quiet)
def raw(path):
    x, sr = sf.read(path, always_2d=True)
    x = x[:, :2] if x.shape[1] >= 2 else np.repeat(x, 2, 1)
    if sr != SR: x = resample_poly(x, SR // 100, sr // 100, axis=0)
    return x.astype(np.float32)
def load(path):
    if path not in _cache: _cache[path] = raw(path) * GAIN.get(path, 1.0)
    return _cache[path]
def calibrate(paths, ref):
    g = 10 ** (-3 / 20) / max(1e-6, float(np.abs(raw(ref)).max()))
    for q in paths: GAIN[q] = g
def shift(x, semis):
    if abs(semis) < 1e-3: return x
    r = 2 ** (semis / 12); idx = np.arange(0, len(x) - 1, r)
    return np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1).astype(np.float32)
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def midi_of(name):
    m = re.search(r'(?<![A-Za-z])([A-G])(#|b)?(-?\d)(?!\d)', name)
    if not m: return None
    return 12 * (int(m.group(3)) + 1) + NOTE[m.group(1)] + (1 if m.group(2) == '#' else -1 if m.group(2) == 'b' else 0)
def bank(folder, pat=r'.*\.wav$', key=midi_of):
    p = os.path.join(VSCO, folder); out = {}
    for f in sorted(os.listdir(p)):
        if re.match(pat, f):
            k = key(f)
            if k is not None: out.setdefault(k, []).append(os.path.join(p, f))
    if not out: raise SystemExit(f'no samples in {p}')
    return out
def piano_key(f):
    m = re.match(r'Player_dyn(\d)_rr1_(\d{3})\.wav', f)
    return (int(m.group(1)), 21 + 2 * int(m.group(2))) if m else None
PIANO = {}
for (dyn, k), fs in bank('Keys/Upright Piano', key=piano_key).items(): PIANO.setdefault(dyn, {})[k] = fs[0]
# each piano layer keeps its own timbre (soft is mellow, hard is bright); its level is set by the gains below
CELLO = bank('Strings/Cello Section/susvib', r'.*_v1_.*\.wav$')
VIOLA = bank('Strings/Viola Section/susvib', r'.*_v1_.*\.wav$')
VIOLIN = bank('Strings/Violin Section/susVib', r'.*_v1\.wav$')
PIZZ = bank('Strings/Solo Contrabass/Pizz', r'.*_v1_rr1\.wav$')
HARP = bank('Strings/Harp')
MARIMBA = bank('Percussion/Marimba', r'.*_01\.wav$')
GLOCK = bank('Percussion/Glock')
SHAKER = [os.path.join(VSCO, "VSCO 1 Percussion/varWood/Camo's Shaker", f'shake{i}.wav') for i in range(1, 9)]
BDRUM = os.path.join(VSCO, 'VSCO 1 Percussion/drums/bass/bdrum3_ppp_1.wav')
CYMROLL = os.path.join(VSCO, 'VSCO 1 Percussion/varMetal/Cymbals/susp/susp_hit_softmall_roll5_long_p.wav')
def mid(b): ks = sorted(b); return b[ks[len(ks) // 2]]
for b_ in (CELLO, VIOLA, VIOLIN, PIZZ, HARP, MARIMBA, GLOCK):
    calibrate([q for fs in b_.values() for q in fs], mid(b_)[0])
for dyn in PIANO: calibrate(list(PIANO[dyn].values()), PIANO[dyn][61])
calibrate(SHAKER, SHAKER[0]); calibrate([BDRUM], BDRUM); calibrate([CYMROLL], CYMROLL)
def nearest(b, m):
    k = min(b, key=lambda x: abs(x - m)); return k, b[k]
def note(b, m, pick=0):
    k, fs = nearest(b, m); fs = fs if isinstance(fs, list) else [fs]
    return shift(load(fs[pick % len(fs)]), m - k)

# ------------------------------------------------------------------ buses
music = np.zeros((N, 2), np.float32); sfx = np.zeros((N, 2), np.float32)
def put(bus, x, t, g_db=0.0, pan=0.0, length=None, fi=0.004, fo=0.08):
    s0 = int(t * SR)
    if s0 >= N or len(x) == 0: return
    if s0 < 0: x = x[-s0:]; s0 = 0
    if length is not None: x = x[:int(length * SR)].copy()
    else: x = x.copy()
    n = min(len(x), N - s0)
    if n <= 0: return
    x = x[:n]
    fi_n = min(n, max(1, int(fi * SR))); x[:fi_n] *= np.linspace(0, 1, fi_n)[:, None]
    fo_n = min(n, max(1, int(fo * SR))); x[-fo_n:] *= np.linspace(1, 0, fo_n)[:, None]
    g = 10 ** (g_db / 20); L, R = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    bus[s0:s0 + n, 0] += x[:, 0] * g * L; bus[s0:s0 + n, 1] += x[:, 1] * g * R

# ------------------------------------------------------------------ harmony and grid
KEYS = {  # four chords, each a voicing: bass root, then chord tones low to high (MIDI)
    'bright': [[36, 55, 60, 64, 67, 74], [33, 52, 57, 60, 64, 71], [29, 53, 57, 60, 64, 69], [31, 50, 55, 59, 62, 69]],   # Cadd9 Am7 Fmaj7 G
    'warm':   [[38, 54, 57, 62, 66, 69], [35, 54, 59, 62, 66, 71], [31, 55, 59, 62, 66, 71], [33, 52, 57, 61, 64, 69]],   # D Bm G A
    'tense':  [[33, 52, 57, 60, 64, 71], [29, 53, 57, 60, 64, 67], [36, 52, 55, 60, 64, 67], [31, 50, 55, 59, 62, 67]],   # Am F C G
}
CINE = mood.startswith('cine-'); TREM = {}
KEYS.update({  # the slow film score: one chord a bar, eight bars, and a five note theme (THEME) that opens and closes every film
    'cine-tense':  [[38, 53, 57, 62, 65, 69], [34, 53, 58, 62, 65, 70], [31, 50, 55, 58, 62, 67], [33, 52, 57, 61, 64, 69],
                    [38, 53, 57, 62, 65, 69], [29, 53, 57, 60, 65, 69], [31, 50, 55, 58, 62, 67], [33, 52, 57, 61, 64, 69]],   # Dm Bb Gm A, Dm F Gm A
    'cine-warm':   [[40, 55, 59, 64, 67, 71], [36, 55, 60, 64, 67, 72], [31, 50, 55, 59, 62, 67], [38, 54, 57, 62, 66, 69],
                    [40, 55, 59, 64, 67, 71], [36, 55, 60, 64, 67, 72], [33, 52, 57, 60, 64, 69], [38, 54, 57, 62, 66, 69]],   # Em C G D, Em C Am D
    'cine-bright': [[33, 52, 57, 60, 64, 69], [29, 53, 57, 60, 65, 69], [36, 55, 60, 64, 67, 72], [31, 50, 55, 59, 62, 67],
                    [33, 52, 57, 60, 64, 69], [29, 53, 57, 60, 65, 69], [38, 53, 57, 62, 65, 69], [31, 50, 55, 59, 62, 67]],   # Am F C G, Am F Dm G
})
PROG = KEYS.get(mood, KEYS['warm'])
TONIC = {'cine-tense': [38, 54, 57, 62, 66, 69], 'cine-warm': [31, 55, 59, 62, 67, 71], 'cine-bright': [36, 55, 60, 64, 67, 72]}.get(mood, PROG[0])   # they all end in the major
BPM = {'bright': 94, 'warm': 86, 'tense': 82, 'cine-tense': 62, 'cine-warm': 66, 'cine-bright': 72}.get(mood, 88)
BEAT = 60 / BPM; BAR = 4 * BEAT; BARS = int(np.ceil(DUR / BAR)) + 2
words = TL['words']; beats = TL['beats']
nrm = lambda s: re.sub(r"[^a-z0-9%']", '', s.lower().replace('’', "'"))
T_LOCK = words[-1]['end'] + .6 + json.load(open(os.path.join(d, 'script.json'))).get('hold', 0)   # kit.js, lockT; hold: quiet on the last picture
opens = lambda i: ' '.join(nrm(w['w']) for w in words if w['beat'] == i)
B_REC = next((i for i in range(len(beats)) if opens(i).startswith('the record')), len(beats) - 2)     # cine: where the verdict is said
B_END = next((i for i in range(len(beats)) if opens(i).startswith('what remains')), len(beats) - 1)   # cine: where the photograph comes
T_END = np.ceil(beats[B_END]['start'] / BAR - .35) * BAR                                             # its first full bar: the theme comes back here
def chord_at(t):  # two bars per chord (one in the film score); from the lockup word on, the tonic
    b = int(t // BAR)
    if CINE: return TONIC if t >= T_LOCK - 0.12 else PROG[int(round((t - T_END) // BAR if t >= T_END else b)) % len(PROG)]
    return TONIC if t >= T_LOCK - 0.12 else PROG[(b // 2) % 4]
def section(t):
    nb = len(beats)
    for i, b in enumerate(beats):
        if b['start'] <= t < (beats[i + 1]['start'] if i + 1 < nb else 1e9): k = i
    k = 0 if t < beats[0]['start'] else k
    if t >= T_LOCK - 0.05: return 'lock'
    if k == 0: return 'hook'
    if k == nb - 2: return 'lesson'
    if k == nb - 1: return 'end'
    return 'body'
hum = lambda s=0.008: float(rng.normal(0, s))

# ------------------------------------------------------------------ the arrangement
PAT = [0, 2, 3, 4, 5, 4, 3, 2]   # chord-tone index per eighth (1 is the left-hand octave below)
CUT = T_LOCK - 0.12               # the grid stops starting notes just before the lockup word (notes already playing ring on)
def mput(x, t, *k, **kw):
    if t < CUT: put(music, x, t, *k, **kw)
# the lockup: lands on the spoken "busier.ca" itself, a resolved tonic chord, a harp roll into it, strings, a soft drum
tl = T_LOCK - 0.02; ch = TONIC
for i, m in enumerate([ch[0] + 12, ch[1], ch[2], ch[3], ch[5] + 12]):
    put(music, note(PIANO[2], m), tl + i * 0.018, -4 - i, pan=-0.3 + 0.15 * i, length=DUR - tl + 1, fo=1.5)
for i, m in enumerate([ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[5] + 12]):
    put(music, note(HARP, m), tl - 0.32 + i * 0.07, -11, pan=0.4)
for b_, m, g, pn in ((CELLO, ch[0] + 12, -10, -0.4), (VIOLA, ch[2], -12, 0.2), (VIOLIN, ch[5], -15, 0.45)):
    put(music, note(b_, m), tl, g, pan=pn, fi=0.3, fo=1.8, length=DUR - tl + 1)
put(music, load(BDRUM), tl, -7)
def cine():   # the film score: a theme on the piano, long strings that grow with the story, silence at the verdict, the theme again on strings
    trem = bank('Strings/Violin Section/Trem', r'.*_v1\.wav$'); calibrate([q for fs in trem.values() for q in fs], mid(trem)[0])
    st = lambda b, m: note(b, m - 12)   # the string samples sound an octave above the name in their file
    kind = mood[5:]; TH = {'tense': [69, 74, 72, 69, 65], 'warm': [71, 76, 74, 71, 67], 'bright': [76, 81, 79, 76, 72]}[kind]; TT = [0, 1, 2.5, 3, 4]
    def theme(t0, b, g, pan, tr=0, strings=False):
        for i, (m, u) in enumerate(zip(TH, TT)):
            L = ((TT[i + 1] if i < 4 else 7) - u) * BEAT
            if strings: mput(st(b, m + tr), t0 + u * BEAT - .06, g + (1.5 if i == 1 else 0), pan=pan, fi=.18, fo=.5, length=min(L + .45, CUT - t0 - u * BEAT + .5))
            else: mput(note(b, m + tr), t0 + u * BEAT + hum(.012), g + (1.5 if i == 1 else 0), pan=pan, length=L + 1.4, fo=1.2)
    t_rec, t_end = beats[B_REC]['start'], beats[B_END]['start']; t_body = beats[1]['start']
    theme(.25, PIANO[1], -8, .12)
    if t_rec > t_body + 6 * BAR: theme(np.ceil((t_body + (t_rec - t_body) * .45) / BAR) * BAR, PIANO[1], -13, .3, 12 if kind != 'bright' else 0)
    theme(T_END, VIOLIN, -11, .35, strings=True); theme(T_END, PIANO[2], -11, -.05); theme(T_END, CELLO, -15, -.35, -12, strings=True)
    for bar in range(BARS):
        t0 = bar * BAR
        if t0 >= CUT: break
        ch = chord_at(t0 + .01); mid_ = t0 + BAR * .4; end = t0 >= T_END - .01; rec = not end and mid_ >= t_rec; hook = mid_ < t_body
        I = 1 if end else 0 if hook else cl_((t0 - t_body) / max(8, t_rec - t_body)); low = ch[0] + (12 if ch[0] < 36 else 0); L = min(BAR + 1.0, CUT - t0 + .6)
        if L < .6: continue
        # the floor: cellos, one long note a bar, slow in and out, so it breathes
        mput(st(CELLO, low), t0 - .1, (-17 if hook or rec else -16 + 4 * I), pan=-.4, fi=1.0, fo=1.0, length=L)
        if not hook and not rec and I > .15:
            mput(st(VIOLA, ch[3]), t0, -23 + 5 * I, pan=.15, fi=1.2, fo=1.0, length=L)
            mput(st(VIOLA, ch[1] if ch[1] >= 50 else ch[2]), t0 + .05, -24 + 5 * I, pan=.3, fi=1.2, fo=1.0, length=L)
        # piano: a low note, then two answers, never busy
        mput(note(PIANO[1], ch[0] + (0 if end and ch[0] > 30 else 12)), t0 + hum(), -10 if not rec else -12, pan=-.25, length=BAR + 1.2, fo=1.0)
        if end: mput(note(PIANO[1], ch[0] + 12), t0 + hum(), -12, pan=-.15, length=BAR + 1, fo=1.0)
        if not hook and not rec:
            for u, k in ((1.5, 4), (2.5, 3)) if bar % 2 else ((1, 3), (2, 5), (3, 4)):
                mput(note(PIANO[1], ch[k]), t0 + u * BEAT + hum(.014), -17 + 2 * I + rng.uniform(-1, .5), pan=.05 * k, length=BEAT * 2.4, fo=.6)
        # harp: a slow wave that starts a third of the way in
        if (I > .34 and not rec) or end:
            for e in range(8):
                k = [1, 2, 3, 4, 5, 4, 3, 2][e]; mput(note(HARP, ch[k]), t0 + e * BEAT / 2 + hum(.01), (-25 if kind == 'tense' else -22) + 3 * I + (0 if e % 4 else 1.5), pan=.42, length=BEAT * 1.8, fo=.5)
        if kind == 'tense' and not rec and not end and not hook:
            if I > .3: mput(st(trem, ch[5]), t0, -35 + 9 * I, pan=.5, fi=1.0, fo=.9, length=L)
            mput(load(BDRUM), t0 - .02, -15 + 5 * I); mput(load(BDRUM), t0 + BEAT * .55, -20 + 5 * I)
        if kind == 'bright' and I > .2 and not rec:
            mput(note(GLOCK, ch[5]), t0 + BEAT * (1 if bar % 2 else 3) + hum(.01), -29, pan=.35)
            for bt in (0, 2): mput(note(PIZZ, ch[0] + (12 if ch[0] < 31 else 0)), t0 + bt * BEAT + hum(.006), -12 - bt)
        if kind == 'warm' and I > .5 and not rec and not end: mput(st(VIOLIN, ch[5]), t0, -26 + 4 * I, pan=.45, fi=1.3, fo=1.0, length=L)
        if end:
            mput(load(BDRUM), t0 - .02, -11)
            if t0 >= T_END + 2 * BAR - .01: mput(st(VIOLIN, ch[5]), t0, -14, pan=.4, fi=.8, fo=.9, length=L); mput(st(VIOLIN, ch[4]), t0, -18, pan=.5, fi=.9, fo=.9, length=L)
    # a cymbal breath into the photograph
    x = load(CYMROLL); n = min(len(x), int(3.2 * SR)); mput(x[len(x) - n:] if len(x) > n else x, T_END - n / SR + .08, -23, fi=1.6, fo=.12)
cl_ = lambda x: max(0.0, min(1.0, float(x)))
if CINE: cine()
for bar in range(0 if CINE else BARS):
    t0 = bar * BAR
    if t0 >= CUT: break
    sec = section(t0 + 0.01); ch = chord_at(t0 + 0.01)
    # piano
    if sec == 'hook':
        mput(note(PIANO[1], ch[0] + 12), t0 + hum(), -10, pan=-0.25, length=BAR + 0.6, fo=0.6)
        for i, m in enumerate(ch[2:5]): mput(note(PIANO[1], m), t0 + 0.02 * i + BEAT * (0 if bar % 2 == 0 else 2) + hum(), -14, pan=0.15 * i, length=BAR * 1.2, fo=0.6)
    elif sec == 'lesson':
        for half in (0, 2):
            mput(note(PIANO[1], ch[0] + 12), t0 + half * BEAT + hum(), -11, pan=-0.25, length=2 * BEAT + 0.5, fo=0.5)
            for i, m in enumerate(ch[2:5]): mput(note(PIANO[1], m), t0 + half * BEAT + 0.015 * i + hum(), -15, pan=0.12 * i, length=2 * BEAT + 0.5, fo=0.5)
    else:
        lift = sec == 'end'
        for e in range(8):
            idx = PAT[e]; m = ch[0] + 12 if e == 0 else ch[idx]
            if lift and e in (3, 7): m += 12
            dyn = 2 if e in (0, 4) else 1
            g = (-10 if e == 0 else -15 + (1.5 if e == 4 else 0) + rng.uniform(-1.2, 0.6))
            mput(note(PIANO[dyn], m), t0 + e * BEAT / 2 + hum(0.006), g, pan=-0.3 + 0.08 * idx, length=BEAT * 1.6, fo=0.25)
        # contrabass pizzicato on 1 and 3
        for bt in (0, 2):
            mput(note(PIZZ, ch[0] + (12 if ch[0] < 31 else 0)), t0 + bt * BEAT + hum(0.005), -8 if bt == 0 else -11)
        # shaker on eighths, very low, accent on the off-beats
        if bar % 8 != 7:
            for e in range(8):
                mput(load(SHAKER[(bar * 8 + e) % 8]), t0 + e * BEAT / 2 + hum(0.004), -27 + (3 if e % 2 else 0), pan=0.35)
    # strings: one chord per two bars, slow attack
    if bar % 2 == 0 and sec != 'hook' or (sec == 'hook' and bar % 2 == 0 and bar > 0):
        L = min(2 * BAR + 0.8, T_LOCK - t0 + 0.4)
        if L > 0.5:
            sg = -19 if sec in ('body', 'hook') else -16
            mput(note(CELLO, ch[0] + 12), t0, sg, pan=-0.45, fi=0.5, fo=0.8, length=L)
            mput(note(VIOLA, ch[2]), t0, sg - 2, pan=0.25, fi=0.6, fo=0.8, length=L)
            if sec == 'end': mput(note(VIOLIN, ch[5]), t0, sg - 3, pan=0.5, fi=0.8, fo=0.8, length=L)
# a cymbal roll swells into the lockup
roll = load(CYMROLL); rl = min(len(roll) / SR, 3.0)
put(music, roll[int((len(roll) / SR - rl) * SR) if len(roll) / SR > rl else 0:], T_LOCK - rl + 0.05, -20, fi=1.2, fo=0.05)

# ------------------------------------------------------------------ effects on the picture's events
def resolver():
    def R(ref, beat):
        if not isinstance(ref, str): return None
        s, b, end, n = ref, beat, False, 1
        m = re.match(r'^b(\d+):(.*)$', s)
        if m: b, s = int(m.group(1)), m.group(2)
        if s.endswith('^end'): end, s = True, s[:-4]
        h = re.match(r'^(.*)#(\d+)$', s)
        if h: s, n = h.group(1), int(h.group(2))
        if b >= len(beats): return None
        if s == 'beat': return beats[b]['end' if end else 'start']
        hits = [w for w in words if w['beat'] == b and nrm(w['w']).replace('.', '') == nrm(s).replace('.', '')]
        return (hits[n - 1]['end' if end else 'start']) if len(hits) >= n else None
    return R
R = resolver()
EV = []   # (t, kind)
def ev(t, kind):
    if t is not None and 0 <= t < DUR: EV.append((t, kind))
if os.path.exists(opt('--events', '')):
    EV += [(e[0], e[1]) for e in json.load(open(opt('--events', '')))['events']]
elif PLAN.get('scenes'):            # Explain engine
    theme = PLAN.get('theme'); base = []
    for s in PLAN['scenes']:
        b = s.get('beat', 0); at = lambda v: R(v[1:], b) if isinstance(v, str) and v.startswith('@') else None
        t0 = at(s['at']) if s.get('at') else beats[b]['start']
        if not s.get('over'): base.append((t0, s))
        k = s['kind']
        if k == 'kitchen': ev(at(s.get('search')), 'tap'); ev(at(s.get('nothing')), 'low')
        if k == 'candles':
            for key in ('text', 'insta', 'email'): ev(at(s.get(key)), 'msg_in')
            ev(at(s.get('wait')), 'low')
        if k == 'match':
            ev(at(s.get('none')), 'low')
            for st in s.get('steps', []): ev(at(st.get('at')), 'rise')
        if k == 'profile':
            ev(at(s.get('free')), 'thud')
            for st in s.get('steps', []):
                ev(at(st.get('at')), 'page')
                for key in ('exact', 'hidden', 'search', 'verify', 'same', 'light', 'a1', 'a2', 'a3', 'say'): ev(at(st.get(key)), 'tap')
        if k == 'site':
            for m in s.get('marks', []): ev(at(m.get('at')), 'marker')
            ev(at(s.get('tap')), 'tap'); ev(at(s.get('fixAt')), 'rise')
        if k == 'guess': ev(at(s.get('verdict')), 'verdict')
        if k == 'dots':
            for p in s.get('phases', []): ev(at(p.get('at')), 'figure')
        if k == 'listing': ev(at(s.get('risk')), 'thud'); ev(at(s.get('check')), 'tap')
        if k == 'bars':
            for it in s.get('items', []): ev(at(it.get('at')), 'figure')
        if k == 'sites': ev(at(s.get('mark')), 'low')
        if k == 'trio':
            for it in s.get('items', []): ev(at(it.get('at')), 'tap')
        if k == 'bounce': ev(at(s.get('back')), 'air'); ev(at(s.get('next')), 'tap')
        if k == 'dm':
            for m in s.get('msgs', []): ev(at(m.get('at')), 'msg_out' if m.get('side') == 'out' else 'msg_in')
        if k == 'features':
            for it in s.get('items', []): ev(at(it.get('from')), 'feature')
    for t0, s in sorted(base, key=lambda x: x[0])[1:]:
        if s['kind'] == 'lockup': continue
        ev(t0 - 0.05, {'found': 'page', 'myth': 'flip', 'fix': 'air', 'numbers': 'air', 'asks': None}.get(theme, 'air'))
elif PLAN.get('beats'):            # After hours engine
    for bi, pb in enumerate(PLAN['beats']):
        for si, sh in enumerate(pb.get('shots', [])):
            t0 = R(sh['at'], bi) if sh.get('at') else beats[bi]['start']
            tr = (sh.get('in') or {}).get('type', 'cut')
            if (bi or si) and tr in ('pan', 'whip', 'tilt', 'push', 'rewind'): ev(t0 - 0.1, 'whip' if tr == 'whip' else 'air')
            for st in ([sh['stamp']] if sh.get('stamp') else []) + sh.get('stamps', []): ev(R(st.get('at'), bi), 'stamp')
            if sh.get('label'): ev(R(sh['label'].get('at', 'beat'), bi) if isinstance(sh['label'], dict) else None, 'feature')
else:                              # hand-built true stories: the turns of the story only
    for i in (1, len(beats) - 2, len(beats) - 1):
        if 0 < i < len(beats): ev(beats[i]['start'] - 0.1, 'air')

def hp(x, f):
    return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x, axis=0).astype(np.float32)
def lp(x, f):
    return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x, axis=0).astype(np.float32)
last = {}
def tuned(b, t, high=False, g=-16, pan=0.3):
    ch = chord_at(t); m = ch[5] + (12 if high else 0)
    put(sfx, note(b, m), t, g, pan=pan, fo=0.4)
def strum(t, g=-21, pan=0.25, n=3):   # the picture moves: a quiet harp run up the chord, ending on the move itself
    ch = chord_at(t)
    for j, m in enumerate(ch[5 - n:5]):
        put(sfx, lp(note(HARP, m), 6000), t - 0.06 * (n - 1 - j), g + j, pan=pan, fo=0.6)
def drum(t, g): put(sfx, load(BDRUM), t - 0.02, g)
MOVES = ('air', 'whip', 'page', 'flip')
for i, (t, k) in enumerate(sorted(EV)):
    if k is None or t >= T_LOCK - 0.3 and k not in ('feature',): continue
    gap = 2.5 if k in MOVES else 0.25
    grp = 'move' if k in MOVES else k
    if t - last.get(grp, -9) < gap: continue
    last[grp] = t
    if k in MOVES: strum(t, -19 if k == 'whip' else -21, pan=(0.25 if i % 2 else -0.2), n=4 if k == 'whip' else 3)
    elif k == 'marker': tuned(MARIMBA, t, False, -22, 0.15)
    elif k == 'thud': drum(t, -14); tuned(MARIMBA, t, False, -23, 0.1)
    elif k == 'stamp': drum(t, -18); tuned(MARIMBA, t, False, -21)
    elif k == 'verdict':
        drum(t, -13)
        put(sfx, note(PIANO[2], chord_at(t)[0] + 12), t, -12, fo=1.2)
    elif k == 'low': put(sfx, note(PIANO[1], chord_at(t)[0]), t, -16, fo=1.0)
    elif k == 'tap': tuned(MARIMBA, t, True, -21, 0.35)
    elif k == 'msg_in': tuned(MARIMBA, t, False, -19, -0.3)
    elif k == 'msg_out': tuned(MARIMBA, t, True, -20, 0.35)
    elif k == 'figure': tuned(GLOCK, t, False, -23, 0.2); put(sfx, note(PIANO[2], chord_at(t)[0] + 12), t, -17, fo=0.8)
    elif k == 'feature': tuned(GLOCK if i % 2 else MARIMBA, t, True, -24, 0.3)
    elif k == 'rise': tuned(HARP, t, True, -19, 0.3)

# ------------------------------------------------------------------ room, ducking, master
def ir(len_s=2.2, pre=0.018):
    n = int(len_s * SR); tt = np.arange(n) / SR
    out = np.zeros((n + int(pre * SR), 2), np.float32)
    for c in (0, 1):
        x = np.random.default_rng(11 + c).standard_normal(n) * np.exp(-tt * 6.9 / len_s)
        x = sosfilt(butter(1, 5200, 'lowpass', fs=SR, output='sos'), x)
        out[int(pre * SR):, c] = x
    for dt, gg in ((0.007, 0.5), (0.013, 0.35), (0.021, 0.25)): out[int(dt * SR)] += gg
    return out / np.abs(out).sum(0).max() * 6
IR = ir()
def room(x, wet):
    w = np.stack([fftconvolve(x[:, c], IR[:, c])[:len(x)] for c in (0, 1)], 1).astype(np.float32)
    return x + w * wet
music = hp(music, 45); music = room(music, 0.22); sfx = room(hp(sfx, 60), 0.12)
# a gentle dip where the voice lives (2 to 4 kHz) on the music only
band = sosfilt(butter(2, [1800, 4200], 'bandpass', fs=SR, output='sos'), music, axis=0)
music = music - 0.3 * band
SILENT = '--novoice' in a
v, vsr = (np.zeros((N, 1)), SR) if SILENT else sf.read(VOICE, always_2d=True); v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR // 100, vsr // 100)
v = np.pad(v, (0, max(0, N - len(v))))[:N].astype(np.float32)
v = sosfilt(butter(2, 75, 'highpass', fs=SR, output='sos'), v).astype(np.float32)
def act_rms(x):   # RMS over the parts that sound (50 ms blocks above -50 dBFS)
    m = x if x.ndim == 1 else x.mean(1); n = len(m) // 2400 * 2400
    r = np.sqrt((m[:n].reshape(-1, 2400) ** 2).mean(1)); r = r[r > 10 ** (-50 / 20)]
    return float(np.sqrt((r ** 2).mean())) if len(r) else 1e-6
if not SILENT: v = v * (10 ** (-20 / 20) / act_rms(v))          # the voice sits at -20 dBFS RMS before mastering
music = music * (10 ** (-29 / 20) / act_rms(music))   # the music 9 dB under it, before ducking
env = np.abs(v); k = int(0.03 * SR)
env = np.convolve(env, np.ones(k) / k, 'same')
# attack fast, release slow (0.45 s)
rel = np.exp(-1 / (0.45 * SR)); e2 = np.empty_like(env); acc = 0.0
step = 64
for i in range(0, N, step):
    x = env[i:i + step].max(); acc = x if x > acc else acc * rel ** step; e2[i:i + step] = acc
lvl = np.clip(e2 / ((np.percentile(env[env > 0], 95) if (env > 0).any() else 1) * 0.5 + 1e-9), 0, 1)
duck = (1 - 0.62 * lvl)[:, None]; sduck = (1 - 0.35 * lvl)[:, None]
t = np.arange(N) / SR
fade = np.clip((DUR - t) / 1.2, 0, 1)[:, None] * np.minimum(1, t / 0.3)[:, None]
mix = (np.stack([v, v], 1) * 1.0 + music * duck + sfx * sduck) * np.concatenate([np.ones((int(DUR * SR), 1)), np.zeros((N - int(DUR * SR), 1))])[:N]
mix = (mix * np.where(t[:, None] < DUR, 1, 0))[:int(DUR * SR)]
mix = mix * np.clip((DUR - t[:len(mix), None]) / 0.4, 0, 1)
raw = OUT.replace('.wav', '_raw.wav')
if '--stems' in a:   # for checking: the music and the effects alone, after ducking
    for nm, bus in (('music', music * duck), ('sfx', sfx * sduck)):
        sf.write(OUT.replace('.wav', f'_{nm}.wav'), bus[:int(DUR * SR)].astype(np.float32), SR)
sf.write(raw, (mix / max(1e-6, np.abs(mix).max()) * 0.8).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', OUT], check=True)
print('wrote', OUT, f'({len(EV)} picture events, lockup at {T_LOCK:.2f} s, {BPM} bpm, {mood})')
