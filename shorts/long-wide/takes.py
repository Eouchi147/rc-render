"""takes.py <kinoforge checkout> <job name> <film dir>: the voice job of a long film for KINOFORGE's rc-voices lane, one entry
for each voice part, two takes each, with the film's narrator. Then commit and push in that checkout."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import parts, flat_beats, nwords
K, job, d = sys.argv[1:4]; B = os.path.join(K, 'social/busier-stories'); s = json.load(open(d + '/script.json')); F = flat_beats(s); ids = []
for p in parts(s):
    o = f"{B}/stories/rc-{p['id']}"; os.makedirs(o, exist_ok=True); ids.append(p['id'])
    json.dump({'id': 'rc-' + p['id'], 'note': 'Voice only, for a Residual Continuum long film in rc-render.', 'beats': [{'say': F[g]['say']} for g in p['beats']]}, open(o + '/script.json', 'w'), indent=1, ensure_ascii=False)
    r = {'replace': s['say_as']} if s.get('say_as') else {}
    json.dump({'story': 'rc-' + p['id'], 'paid': False, 'cap_usd': 0, 'takes': [dict(narrator=s['narrator'], label=s['narrator'] + k, **r) for k in '12']}, open(f"{B}/rc/{p['id']}.json", 'w'), indent=1, ensure_ascii=False)
json.dump(ids, open(f'{B}/rc/jobs/{job}.json', 'w')); print(len(ids), 'parts,', sum(nwords(b['say']) for b in F), 'words')
