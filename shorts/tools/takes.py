"""takes.py <kinoforge checkout> <job name> <film>...: write the voice job for KINOFORGE's lane (two takes per film with the film's narrator).
A film's script.json may carry "say_as": {"Sceptics": "Skeptics"}: respelled for the voice only, in both takes. Then commit and push in that checkout."""
import json, os, sys
K, job, ids = sys.argv[1], sys.argv[2], sys.argv[3:]; here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); B = os.path.join(K, 'social/busier-stories')
os.makedirs(B + '/rc', exist_ok=True); n = os.environ.get('N', '12')
for i in ids:
    s = json.load(open(f'{here}/films/{i}/script.json')); d = f'{B}/stories/rc-{i}'; os.makedirs(d, exist_ok=True)
    json.dump({'id': 'rc-' + i, 'note': 'Voice only, for the Residual Continuum shorts in rc-render.', 'beats': [{'say': b['say']} for b in s['beats']]}, open(d + '/script.json', 'w'), indent=1, ensure_ascii=False)
    r = {'replace': s['say_as']} if s.get('say_as') else {}
    json.dump({'story': 'rc-' + i, 'paid': False, 'cap_usd': 0, 'takes': [dict(narrator=s['narrator'], label=s['narrator'] + k, **r) for k in n]}, open(f'{B}/rc/{i}.json', 'w'), indent=1, ensure_ascii=False)
json.dump(ids, open(f'{B}/rc/jobs/{job}.json', 'w')) if os.path.isdir(B + '/rc/jobs') else (os.makedirs(B + '/rc/jobs'), json.dump(ids, open(f'{B}/rc/jobs/{job}.json', 'w')))
print(len(ids), 'films,', len(n), 'takes each')
