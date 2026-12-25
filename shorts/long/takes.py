"""takes.py <kinoforge checkout> <job name> <film id>...: the voice job of long films for KINOFORGE's lane, by PARTS (lib.parts: consecutive
beats of one chapter, about 170 spoken words at most, so a bad take costs one part). As shorts/tools/takes.py, two takes a part (env N=12;
N=1 for one). "say_as" in script.json respells for the voice only. Then commit social/ and push in that checkout; the job name must be new.
Also writes films/<id>/parts.json, the list assemble.py works from. Voice files come back as <part id>__<label>.mp3 in the release rc-voices."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import flat_beats, parts, spoken, nwords
if len(sys.argv) < 4: raise SystemExit(__doc__)
K, job, ids = sys.argv[1], sys.argv[2], sys.argv[3:]; here = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(K, 'social/busier-stories'); n = os.environ.get('N', '12')
J = f'{B}/rc/jobs/{job}.json'
if os.path.exists(J): raise SystemExit(f'{J} exists: a job name must be new')
os.makedirs(os.path.dirname(J), exist_ok=True)
def put(path, x): os.makedirs(os.path.dirname(path), exist_ok=True); json.dump(x, open(path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
names, longest = [], ('', 0)
for i in ids:
    d = i if os.path.exists(i + '/script.json') else f'{here}/films/{i}'; s = json.load(open(d + '/script.json', encoding='utf-8')); fb, ps, r = flat_beats(s), parts(s), {'replace': s['say_as']} if s.get('say_as') else {}
    for p in ps:
        says = [fb[g]['say'] for g in p['beats']]; c = len(' '.join(map(spoken, says))); names.append(p['id'])
        if c > longest[1]: longest = (p['id'], c)
        put(f"{B}/stories/rc-{p['id']}/script.json", {'id': 'rc-' + p['id'], 'note': 'Voice only, a part of a Residual Continuum long film in rc-render.', 'beats': [{'say': x} for x in says]})
        put(f"{B}/rc/{p['id']}.json", {'story': 'rc-' + p['id'], 'paid': False, 'cap_usd': 0, 'takes': [dict(narrator=s['narrator'], label=s['narrator'] + k, **r) for k in n]})
    put(d + '/parts.json', ps); print(s['id'], len(ps), 'parts,', sum(nwords(b['say']) for b in fb), 'spoken words, narrator', s['narrator'])
put(J, names); print(len(ids), 'films,', len(names), 'parts,', len(n), 'takes each; longest', longest[0], longest[1], 'characters;', J)
