"""rlint.py <film>...: the rules a script must pass before it is voiced (HOWTO section 1, plus the owner's standing rules).
Prints one line per film and every fault under it; exit code 1 when any film has a fault. A "look" line is for a person to read, not a fault."""
import json, os, re, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established', 'Ruled out']
bad = 0
for i in sys.argv[1:]:
    p = f'{S}/films/{i}/script.json'; F, L = [], []
    try: s = json.load(open(p))
    except Exception as e: print(i, 'CANNOT READ', e); bad += 1; continue
    for k in ('id', 'code', 'series', 'title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'beats', 'caption', 'hashtags', 'sources'):
        if not s.get(k): F.append(f'missing field: {k}')
    if s.get('id') != i: F.append(f"id is {s.get('id')!r}, the folder is {i!r}")
    if s.get('narrator') not in ('a', 'd', 'f'): F.append('narrator must be a, d or f')
    if s.get('mood') not in ('warm', 'tense', 'bright'): F.append('mood must be warm, tense or bright')
    if s.get('verdict') not in LADDER: F.append(f"verdict {s.get('verdict')!r} is not a grade")
    beats = [b.get('say', '') for b in s.get('beats', [])]; say = ' '.join(beats)
    spoken = re.sub(r'\{([^|}]+)\|([^}]+)\}', lambda m: m[2], say); shown = re.sub(r'\{([^|}]+)\|([^}]+)\}', lambda m: m[1], say)
    n = len(spoken.split())
    if not 7 <= len(beats) <= 9: F.append(f'{len(beats)} beats (7 to 9)')
    if not 150 <= n <= 175: F.append(f'{n} spoken words (150 to 175)')
    if re.search(r'\d', re.sub(r'\{[^}]*\}', '', say)): F.append('a digit outside {shown|spoken}: ' + ', '.join(re.findall(r'\S*\d\S*', re.sub(r'\{[^}]*\}', '', say))[:5]))
    if re.search(r'\d', ' '.join(re.findall(r'\{[^|}]+\|([^}]+)\}', say))): F.append('a digit on the spoken side of {shown|spoken}')
    allt = json.dumps(s, ensure_ascii=False)
    for ch, nm in (('\u2014', 'em dash'), ('\u2013', 'en dash'), ('...', 'three dots'), ('\u2026', 'ellipsis')):
        if ch in allt: F.append(nm + ' in the text')
    for w in re.findall(r'\b(proof|proves?|proven|proved|undeniabl\w+|definitely|debunk\w*)\b', allt, re.I): F.append(f'word not used here: {w}')
    if s.get('verdict') and s['verdict'].lower() not in spoken.lower(): F.append(f"no beat says the verdict in words: {s.get('verdict')}")
    if not re.search(r'Verdict: .+\. Weigh it yourself: residualcontinuum\.com\s*$', s.get('caption', '')): F.append('caption must end "Verdict: <grade>. Weigh it yourself: residualcontinuum.com"')
    if not s.get('hashtags', '').strip().endswith('#WeighItYourself'): F.append('hashtags must end with #WeighItYourself')
    if re.search(r'[ʿʾāīūḥṣṭ]', spoken): F.append('a scholarly letter in spoken words (write the name as it is said, or use say_as)')
    for w in re.findall(r'\bIsrael\w*', allt): L.append(f'look: "{w}" (the land around Jerusalem is Palestine; only the ancient people or kingdom, a cited title or an institution keeps the word)')
    if re.search(r'\bsceptic', spoken, re.I) and 'ceptic' not in json.dumps(s.get('say_as', {})): F.append('"sceptic" needs say_as {"Sceptics": "Skeptics"} (the voice reads it as "septics")')
    if len(beats) and len(re.sub(r'\{([^|}]+)\|([^}]+)\}', lambda m: m[2], beats[0]).split()) > 26: L.append('look: the first beat is long for a hook (' + str(len(beats[0].split())) + ' words)')
    cap = s.get('caption', '').split('\n\nVerdict:')[0]
    if len(cap) > 420: L.append(f'look: caption body is {len(cap)} characters')
    print(f"{i}: {n} words, {len(beats)} beats, about {n / 2.72:.0f} s, {s.get('verdict')}, narrator {s.get('narrator')}, {s.get('mood')}" + ('' if not F else f'   <- {len(F)} FAULT(S)'))
    for x in F + L: print('    ' + x)
    bad += bool(F)
sys.exit(1 if bad else 0)
