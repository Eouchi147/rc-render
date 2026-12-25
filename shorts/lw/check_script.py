"""check_script.py <id>... | --all : every rule of BRIEF.md that a machine can check. Prints OK or the faults per film."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); FILMS = os.path.join(H, '..', 'films'); TOP = {t['id']: t for t in json.load(open(os.path.join(H, 'topics.json')))['films']}
LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established']
QUIZ = {'TC', 'VS', 'TL'}
def spoken(say): return re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', say)
def shown(say): return re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', say)
def check(i):
    E = []; d = os.path.join(FILMS, i)
    try: s = json.load(open(os.path.join(d, 'script.json')))
    except Exception as e: return [f'script.json: {e}']
    for k in ['id', 'code', 'series', 'format', 'engine', 'title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'beats', 'shots', 'geo', 'caption', 'hashtags', 'sources']:
        if k not in s: E.append('missing field ' + k)
    if E: return E
    t = TOP.get(i) or TOP.get(s.get('replaces'))
    if not t: E.append('id not in topics.json: for an alternate topic add "replaces": "<the id it stands in for>"')
    else:
        for k in (['code'] if s.get('replaces') else ['code', 'format', 'series']):
            if s[k] != t[k]: E.append(f'{k} should be {t[k]!r}')
    if s['id'] != i: E.append('id does not match the folder')
    if s['engine'] != 'engine-lw': E.append('engine must be engine-lw')
    if s['verdict'] not in LADDER: E.append('verdict not on the ladder')
    if s['narrator'] not in 'adf' or s['mood'] not in ('warm', 'tense', 'bright'): E.append('narrator a/d/f, mood warm/tense/bright')
    B = [b['say'] for b in s['beats']]; n = sum(len(spoken(b).split()) for b in B); lo, hi = (125, 165) if s['format'] in QUIZ else (145, 180)
    if not 7 <= len(B) <= 9: E.append(f'{len(B)} beats (7 to 9)')
    if not lo <= n <= hi: E.append(f'{n} spoken words ({lo} to {hi})')
    if len(s['shots']) != len(B): E.append(f"{len(s['shots'])} shots for {len(B)} beats")
    if len(s['title']) > 62: E.append(f"title {len(s['title'])} chars (62 at most)")
    if len(s['hook'].split()) > 7: E.append('hook over 7 words')
    allt = json.dumps(s, ensure_ascii=False)
    for bad, why in [('—', 'em dash'), ('–', 'en dash'), ('...', 'three dots'), ('…', 'ellipsis')]:
        if bad in allt: E.append(why + ' somewhere in script.json')
    if re.search(r'\bIsrael', allt): E.append('the wording rule: say Palestine, never Israel')
    for j, b in enumerate(B):
        out = re.sub(r'\{[^}]*\}', '', b)
        m = re.search(r'\d', out)
        if m: E.append(f'beat {j + 1}: a digit outside {{shown|spoken}}: ...{out[max(0, m.start() - 20):m.start() + 12]}...')
        for sp in re.findall(r'\{[^|}]*\|([^}]*)\}', b):
            if re.search(r'\d', sp): E.append(f'beat {j + 1}: digits in the spoken half: {sp}')
        if re.search(r'[$%£€&+=/]', out): E.append(f'beat {j + 1}: a symbol outside braces')
        if len(spoken(b).split()) > 34: E.append(f'beat {j + 1}: {len(spoken(b).split())} words (34 at most, split it)')
        for sent in re.split(r'(?<=[.?!])\s+', spoken(b)):
            if len(sent.split()) > 26: E.append(f'beat {j + 1}: a sentence of {len(sent.split())} words')
    v = s['verdict']; hits = [j for j, b in enumerate(B) if v.lower() in spoken(b).lower()]
    if len(hits) != 1: E.append(f'the verdict {v!r} must be spoken in exactly one beat (found in {len(hits)})')
    w0 = v.split()[0].lower(); c = sum(len(re.findall(r'\b' + w0 + r'\b', spoken(b).lower())) for b in B[:hits[0] + 1]) if hits else 0
    if hits and len(re.findall(r'\b' + w0 + r'\b', spoken(B[hits[0]]).lower())) != 1: E.append(f'the word {w0!r} must occur exactly once in the verdict beat')
    for o in LADDER:
        if o != v and any(o.lower() in spoken(b).lower() for j, b in enumerate(B) if j not in hits): E.append(f'another verdict word in the script: {o}')
    if not s['caption'].rstrip().endswith(f'Verdict: {v}. Weigh it yourself: residualcontinuum.com'): E.append('caption must end with the two fixed lines')
    if not s['hashtags'].endswith('#WeighItYourself') or len(s['hashtags'].split()) != 5: E.append('hashtags: 4 topical + #WeighItYourself')
    if not ('?' in B[-1]): E.append('the last beat should ask the viewer one question')
    g = s['geo']
    if not (isinstance(g.get('lat'), (int, float)) and isinstance(g.get('lon'), (int, float)) and -90 <= g['lat'] <= 90 and -180 <= g['lon'] <= 180): E.append('geo lat/lon')
    try:
        f = json.load(open(os.path.join(d, 'facts.json'))); 
        if len(f.get('facts', [])) < 6: E.append('facts.json: fewer than 6 checked facts')
        for r in f.get('facts', []):
            if not (r.get('claim') and r.get('url', '').startswith('http') and r.get('quote')): E.append('facts.json: a row without claim, url or quote'); break
    except Exception as e: E.append(f'facts.json: {e}')
    if s['format'] == 'TC':
        ans = (s.get('data') or {}).get('answer', '')
        for j, b in enumerate(B[:4]):
            if ans and ans.lower() in spoken(b).lower(): E.append(f'beat {j + 1} names the answer too early')
    return E, n, len(B)
ids = sorted(os.listdir(FILMS)) if sys.argv[1:] == ['--all'] else sys.argv[1:]; bad = 0
for i in ids:
    if not os.path.exists(os.path.join(FILMS, i, 'script.json')) : continue
    r = check(i)
    E, n, b = r if isinstance(r, tuple) else (r, 0, 0)
    print(('OK   ' if not E else 'FAULT'), i, f'{n} words, {b} beats, about {n / 2.75 + 4:.0f} s' if n else ''); [print('      -', e) for e in E]; bad += bool(E)
sys.exit(1 if bad else 0)
