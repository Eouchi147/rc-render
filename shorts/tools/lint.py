"""lint.py <film>...: check a script.json against the house rules before it goes to the voice lane. Prints every fault; exit 1 if any.
Rules: fields, 7 to 9 beats, 150 to 175 spoken words, every number as {shown|spoken}, no dashes or "...", the verdict said in words,
the caption's closing line, the wording rule for Palestine, no "proof"."""
import json, os, re, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established']
NEED = ['id', 'code', 'series', 'title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'beats', 'caption', 'hashtags', 'sources']
bad = 0
for i in sys.argv[1:]:
    E = []; p = f'{S}/films/{i}/script.json'
    try: s = json.load(open(p))
    except Exception as e: print(i, 'UNREADABLE', e); bad += 1; continue
    E += [f'missing field {k}' for k in NEED if not s.get(k)]
    if E: print(i, E); bad += 1; continue
    raw = json.dumps(s, ensure_ascii=False); say = ' '.join(b['say'] for b in s['beats'])
    spoken = re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', say); shown = re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', say); n = len(spoken.split())
    if s['id'] != i: E.append('id differs from the folder')
    if not re.fullmatch(r'20\.\d\d', s['code']): E.append('code')
    if not 7 <= len(s['beats']) <= 9: E.append(f"{len(s['beats'])} beats")
    if not 150 <= n <= 175: E.append(f'{n} words')
    if re.search('[\u2013\u2014]|\\.\\.\\.|\u2026', raw): E.append('dash or dots')
    if re.search(r'\d', re.sub(r'\{[^}]*\}', '', say)): E.append('a number outside {shown|spoken}: ' + ' '.join(re.findall(r'\S*\d\S*', re.sub(r'\{[^}]*\}', '', say))))
    if re.search(r'\d', spoken): E.append('digits in the spoken side')
    if s['verdict'] not in LADDER: E.append('verdict is not on the ladder')
    elif s['verdict'].lower() not in spoken.lower(): E.append('the verdict is not said in a beat')
    if s['narrator'] not in 'adf' or s['mood'] not in ('warm', 'tense', 'bright'): E.append('narrator or mood')
    if re.search(r'\bIsrael', raw): E.append('wording rule: says Israel')
    if re.search(r'\bproof\b|\bproves?\b|\bproved\b|\bproven\b', raw, re.I): E.append('proof language')
    if len(s['title']) > 45: E.append(f"title {len(s['title'])} characters")
    if len(s['hook'].split()) > 6: E.append('hook over 6 words')
    if not s['caption'].endswith(f"\n\nVerdict: {s['verdict']}. Weigh it yourself: residualcontinuum.com"): E.append('caption ending')
    if not s['hashtags'].endswith(' #WeighItYourself') or len(s['hashtags'].split()) != 5: E.append('hashtags')
    if 'ask' in s and (not isinstance(s['ask'], list) or len(s['ask']) > 2 or any(len(a) > 16 for a in s['ask'])): E.append('ask: 1 or 2 lines of at most 16 characters')
    if max(len(b['say'].split()) for b in s['beats']) > 42: E.append('a beat over 42 words')
    print(i, s['code'], s['narrator'], f'{n} words', len(s['beats']), 'beats', s['verdict'], '| OK' if not E else '| FAULTS: ' + '; '.join(E)); bad += bool(E)
sys.exit(1 if bad else 0)
