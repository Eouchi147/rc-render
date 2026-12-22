"""lint.py <film id>...: the rules of a "What Remains" script (shorts/films/<id>/script.json). Prints every fault; exit code 1 if any.
The series: one true story about people, told in 8 or 9 beats, 170 to 190 spoken words, ending on the object that survives."""
import json, os, re, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established']
def spoken(t): return re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t)
def shown(t): return re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", t)
bad = 0
for i in sys.argv[1:]:
    E = []; p = f'{S}/films/{i}/script.json'
    try: s = json.load(open(p))
    except Exception as e: print(i, 'CANNOT READ', e); bad += 1; continue
    raw = json.dumps(s, ensure_ascii=False)
    for k in ('id', 'code', 'series', 'no', 'title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'engine', 'beats', 'shots', 'remains', 'caption', 'hashtags', 'sources'):
        if k not in s: E.append(f'missing field {k}')
    if s.get('id') != i or not i.startswith('wr-'): E.append('id must equal the folder name and start with wr-')
    if not re.fullmatch(r'24\.\d\d', s.get('code', '')) or int(s.get('code', '24.00')[3:]) != s.get('no'): E.append('code must be 24.NN and no must be NN')
    if s.get('series') != 'What Remains': E.append('series must be "What Remains"')
    if s.get('engine') != 'engine-remains': E.append('engine must be "engine-remains"')
    if s.get('verdict') not in LADDER: E.append('verdict not on the ladder')
    if s.get('narrator') not in ('a', 'd', 'f'): E.append('narrator must be a, d or f')
    if s.get('mood') not in ('cine-warm', 'cine-tense', 'cine-bright'): E.append('mood must be cine-warm, cine-tense or cine-bright')
    B = [b['say'] for b in s.get('beats', [])]; txt = ' '.join(spoken(b) for b in B); n = len(txt.split())
    if not 8 <= len(B) <= 9: E.append(f'{len(B)} beats (8 or 9)')
    if not 170 <= n <= 200: E.append(f'{n} spoken words (170 to 200)')
    if len(s.get('shots', [])) != len(B): E.append('one shot line per beat')
    if re.search('[\u2013\u2014\u2026]|\\.\\.\\.', raw): E.append('em dash, en dash or ... somewhere in the file')
    for b in B:
        if re.search(r'\d', re.sub(r"\{[^}]*\}", '', b)): E.append('a digit outside {shown|spoken}: ' + b[:60])
        for m in re.finditer(r"\{[^|}]*\|([^}]*)\}", b):
            if re.search(r'\d', m[1]): E.append('digits in the spoken half: ' + m[0])
    if s.get('verdict') and s['verdict'].lower() not in txt.lower(): E.append('no beat says the verdict in words: ' + s['verdict'])
    if not any(spoken(b).lower().startswith('what remains') for b in B[-2:]): E.append('one of the last two beats must begin "What remains"')
    if re.search(r'\bproof\b|\bproves?\b|\bproven\b|\bproved\b', txt + ' ' + s.get('caption', ''), re.I): E.append('"proof" language')
    if re.search(r'israel', raw, re.I): E.append('the word Israel appears: check the Palestine wording rule')
    r = s.get('remains', {})
    for k in ('what', 'where', 'date'):
        if not r.get(k): E.append(f'remains.{k} missing')
    if not s.get('hashtags', '').startswith('#WhatRemains ') or not s.get('hashtags', '').endswith(' #WeighItYourself'): E.append('hashtags must start with #WhatRemains and end with #WeighItYourself')
    if not s.get('caption', '').endswith(f"\n\nThe record: {s.get('verdict')}. Weigh it yourself: residualcontinuum.com"): E.append('caption must end with the record line')
    if len(s.get('title', '')) > 34: E.append('title over 34 characters')
    if not os.path.exists(f'{S}/films/{i}/facts.md'): E.append('facts.md missing')
    first = spoken(B[0]) if B else ''
    print(f"{i} {s.get('code')} {s.get('narrator')} {s.get('mood')} {len(B)} beats {n} words | {s.get('verdict')} | {s.get('title')}" + ('' if not E else '\n   FAULT: ' + '\n   FAULT: '.join(E))); bad += bool(E)
sys.exit(1 if bad else 0)
