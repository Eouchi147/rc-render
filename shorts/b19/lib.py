"""Batch 19 scripts (ancient engineering). film(...) writes films/<id>/script.json and lints the words.
python3 shorts/b19/lint.py checks every film of the batch, whoever wrote it."""
import json, os, re, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established']
spoken = lambda t: re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t)
shown = lambda t: re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", t)
def lint(f):
    e = []; txt = json.dumps(f, ensure_ascii=False); say = [b['say'] for b in f['beats']]; n = sum(len(spoken(b).split()) for b in say)
    if re.search('[\u2013\u2014]|\\.\\.\\.|\u2026', txt): e.append('dash or dots')
    if re.search(r'\bprove[sdn]?\b|\bproof\b|\bproven\b', txt, re.I): e.append('proof language')
    if re.search(r'israel', txt, re.I): e.append('say Palestine')
    if re.search(r'\d', ' '.join(spoken(b) for b in say)): e.append('digit without {shown|spoken}')
    if not 118 <= n <= 182: e.append(f'{n} words')
    if len(f['title']) > 45: e.append(f"title {len(f['title'])}")
    if len(f['hook']) > 40: e.append(f"hook {len(f['hook'])}")
    if f['verdict'] not in LADDER or not any(f['verdict'].lower() in b.lower() for b in say): e.append('verdict not said')
    if not f['caption'].endswith(f"\n\nVerdict: {f['verdict']}. Weigh it yourself: residualcontinuum.com"): e.append('caption end')
    if '?' not in f['caption'].split('\n')[0]: e.append('caption asks nothing')
    if f['hashtags'].count('#') != 5: e.append('hashtags')
    return n, e
def film(n, id, series, title, hook, claim, verdict, mood, beats, caption, tags, sources, say_as=None, narrator=None):
    f = dict(id=id, code=f'19.{n:02d}', series=series, title=title, hook=hook, claim=claim, verdict=verdict, narrator=narrator or 'adf'[(n + 2) % 3] if n > 26 else narrator, mood=mood,
             beats=[{'say': b} for b in beats], caption=f'{caption}\n\nVerdict: {verdict}. Weigh it yourself: residualcontinuum.com', hashtags=tags + ' #WeighItYourself', sources=sources, engine='engine-19')
    if say_as: f['say_as'] = say_as
    d = f'{S}/films/{id}'; os.makedirs(d, exist_ok=True); json.dump(f, open(d + '/script.json', 'w'), indent=1, ensure_ascii=False); w, e = lint(f); print(f['code'], id, f['narrator'], w, 'words', '| ' + '; '.join(e) if e else '')
