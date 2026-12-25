"""sound.py <film dir> <events.json> <out.wav>: the music of a long film. Every chapter is scored by ../sound.py as a piece of
its own, in its own mood, so the music resolves at each chapter's end and rings on under the next card; then the pieces are
joined and the whole is set to -14 LUFS."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
d, ev, out = sys.argv[1:4]; SR = 48000; H = os.path.dirname(os.path.abspath(__file__)); T = json.load(open(d + '/timeline.json')); E = json.load(open(ev))['events']; C = T['chapters']
v, _ = sf.read(d + '/voice.wav'); full = np.zeros((int(T['duration'] * SR) + SR, 2), np.float32); from lib import CARD
for i, c in enumerate(C):
    a = c['start'] + (CARD - .1 if i else 0); z = (C[i + 1]['start'] + CARD + .6) if i + 1 < len(C) else T['duration']; w = f'/tmp/lw/ch{i}'; os.makedirs(w, exist_ok=True)
    ws = [dict(q, start=q['start'] - a, end=q['end'] - a, beat=q['beat'] - c['first']) for q in T['words'] if c['first'] <= q['beat'] < c['first'] + c['n']]
    bs = [dict(start=b['start'] - a, end=b['end'] - a) for b in T['beats'][c['first']:c['first'] + c['n']]]; bs[0]['start'] = 0
    json.dump(dict(duration=z - a, words=ws, beats=bs), open(w + '/timeline.json', 'w')); json.dump(dict(events=[[t - a, k] for t, k in E if a <= t < z]), open(w + '/ev.json', 'w'))
    sf.write(w + '/voice.wav', v[int(a * SR):int((c['end'] + .5) * SR)], SR)
    subprocess.run(['python3', H + '/../sound.py', w, c['mood'], '--events', w + '/ev.json', '--out', w + '/mix.wav'], check=True)
    x, _ = sf.read(w + '/mix.wav'); k = int(a * SR); full[k:k + len(x)] += x[:len(full) - k].astype(np.float32)
sf.write(out + '.raw.wav', full[:int(T['duration'] * SR)] * .7, SR)
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', out + '.raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=192000,alimiter=limit=0.84:level=false:attack=2:release=40', '-ar', '48000', out], check=True); print('wrote', out, len(C), 'chapters')
