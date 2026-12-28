#!/usr/bin/env python3
"""publish.py <job.json>: copy approved films from the draft store (rc-shorts, rc-shorts-2, ...) to the public one the studio posts from
(films, then films-2 and so on when it is nearly full). shorts-publish.yml runs it. Both lists are read once, so a batch of several hundred
films stays far below GitHub's limit of 1,000 calls an hour. A name that is already public is left alone: nothing published is ever replaced.
The job stops before the first copy when a film is missing from the draft store. "as": {"nan-madol": "nan-madol-v2"} gives a film another
public name, for a draft whose name an older film already uses. Copies are at least PACE seconds apart: GitHub takes about 500 new files an hour."""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rel

job = json.load(open(sys.argv[1])); assert job.get('approved'), 'no approval noted'
if job.get('thumbs'):      # {"thumbs": [film ids]}: the pictures shorts/publish/thumbs/<id>.thumb.jpg, beside their films while there is room (1,000 files), else in the next store
    fam = rel.family('films'); have = rel.assets('films', fam); n = {r['tag']: len(rel.pages(f"releases/{r['id']}/assets")) for r in fam}; ids = {r['tag']: r['id'] for r in fam}
    for i in job['thumbs']:
        name = f'{i}.thumb.jpg'; film = have.get(f'{i}.mp4'); assert film, f'{i} is not public'
        if name in have: print(name, 'was already there'); continue
        tag = next(t for t in [film['tag'], *ids] if n[t] < (996 if t == film['tag'] else rel.CAP)); s = rel.send(ids[tag], name, f'shorts/publish/thumbs/{name}'); assert s in ('ok', 'exists'), (name, s)
        n[tag] += 1; print(name, tag, s, flush=True); time.sleep(2)
    now = rel.assets('films'); bad = [i for i in job['thumbs'] if f'{i}.thumb.jpg' not in now]; print('checked:', len(job['thumbs']) - len(bad), 'of', len(job['thumbs'])); assert not bad, bad; sys.exit(0)
PACE = float(os.environ.get('PACE', 8)); new_name = job.get('as', {}); src = rel.assets('rc-shorts')
ids = list(dict.fromkeys(new_name.get(i, i) for i in job['films'])); assert set(new_name) <= set(job['films']), '"as" names a film that is not in the list'
for old, new in new_name.items():
    if f'{old}.mp4' in src: src[f'{new}.mp4'] = src[f'{old}.mp4']
fam = rel.family('films'); assert fam and not fam[0]['draft'], 'films must be public'
room = [[r, len(rel.pages(f"releases/{r['id']}/assets"))] for r in fam]; have = rel.assets('films', fam)
todo = [i for i in ids if f'{i}.mp4' not in have]; print(f'{len(ids)} films asked, {len(ids) - len(todo)} already public;', ', '.join(f"{r['tag']} holds {n}" for r, n in room), flush=True)
gone = [i for i in todo if f'{i}.mp4' not in src]; assert not gone, f'not in the draft store: {gone}'
os.makedirs('v', exist_ok=True)
for k, i in enumerate(todo, 1):
    t = time.time(); name = f'{i}.mp4'; f = rel.fetch(src[name], f'v/{name}')
    while True:
        slot = next((s for s in room if s[1] < rel.CAP), None)
        if not slot:       # every release is nearly full: open the next one
            rel.create(f'films-{len(room) + 1}', False); new = []
            for wait in (3, 10, 30, 60):       # GitHub lists a new release a few seconds late
                time.sleep(wait); new = [r for r in rel.family('films') if r['id'] not in {s[0]['id'] for s in room}]
                if new: break
            assert new, 'no new release'
            room += [[r, len(rel.pages(f"releases/{r['id']}/assets"))] for r in new]; continue
        s = rel.send(slot[0]['id'], name, f)
        if s == 'full': slot[1] = rel.CAP; continue
        slot[1] += s == 'ok'; break
    os.remove(f); print(f"{k}/{len(todo)} {name} {src[name]['size'] / 1e6:.1f} MB {'copied to ' + slot[0]['tag'] if s == 'ok' else 'was already there'}", flush=True); time.sleep(max(0, PACE - (time.time() - t)))
now = rel.assets('films'); bad = [i for i in ids if f'{i}.mp4' not in now or (i in todo and now[f'{i}.mp4']['size'] != src[f'{i}.mp4']['size'])]
print('checked:', len(ids) - len(bad), 'of', len(ids), 'are public at full size'); assert not bad, bad
