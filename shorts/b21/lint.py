"""lint.py <id>... (or --all): check batch 21 scripts against SCRIPT_GUIDE.md. Prints one line per film and every problem found."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(H, '..', 'films'); T = {x['id']: x for x in json.load(open(os.path.join(H, 'topics.json')))}
GRADES = ['Established', 'Strong evidence', 'Plausible', 'Mixed record', 'Open question', 'Awaiting discovery', 'Ruled out']
RANGE = {'Night Shift': (140, 178), 'Myth or Not': (105, 152), 'The Day': (140, 178), "Earth's Receipts": (140, 178), 'Laughed At': (140, 178), 'Time Twist': (82, 122), 'Why Is It Like That': (120, 168)}
spoken = lambda t: re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t); shown = lambda t: re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", t)
def check(i):
    P = []; d = os.path.join(F, i); p = os.path.join(d, 'script.json')
    if i not in T: return [f'{i}: not in topics.json']
    if not os.path.exists(p): return [f'{i}: NO script.json']
    try: s = json.load(open(p))
    except Exception as e: return [f'{i}: script.json is not valid JSON: {e}']
    t = T[i]
    for k in ('id', 'code', 'series', 'engine', 'title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'beats', 'caption', 'hashtags', 'sources'):
        if k not in s: P.append(f'missing field {k}')
    if P: return [f'{i}: ' + '; '.join(P)]
    if s['id'] != i or s['code'] != t['code'] or s['series'] != t['series']: P.append(f"id/code/series must be {i} / {t['code']} / {t['series']}")
    if s['engine'] != 'engine-sky': P.append('engine must be engine-sky')
    if s['verdict'] not in GRADES: P.append(f"verdict {s['verdict']!r} is not one of the seven grades")
    if s['narrator'] not in 'adf' or s['mood'] not in ('warm', 'tense', 'bright'): P.append('narrator a/d/f, mood warm/tense/bright')
    says = [b.get('say', '') for b in s['beats']]; sp = ' '.join(spoken(x) for x in says); n = len(sp.split()); lo, hi = RANGE[s['series']]
    if not lo <= n <= hi: P.append(f'{n} spoken words, wanted {lo} to {hi}')
    nb = len(says)
    if not (5 <= nb <= 9): P.append(f'{nb} beats, wanted 5 to 9')
    for k, x in enumerate(says):
        bare = re.sub(r"\{[^}]*\}", '', x)
        if re.search(r'\d', bare): P.append(f'beat {k + 1}: a digit outside {{shown|spoken}}: {re.findall(r"[^ ]*[0-9][^ ]*", bare)[:3]}')
        if re.search(r'\d', spoken(x)): P.append(f'beat {k + 1}: a digit in the spoken half')
        if re.search('[\u2013\u2014;()\\[\\]"\u201c\u201d%\u00b0\u00a3&#*_]|\\.\\.\\.', x): P.append(f'beat {k + 1}: banned character (dash, semicolon, bracket, quote mark, symbol)')
        if len(spoken(x).split()) > 46: P.append(f'beat {k + 1}: {len(spoken(x).split())} words, split it')
    if not any(s['verdict'].lower() in spoken(x).lower() for x in says): P.append(f"no beat says the verdict {s['verdict']!r} in words")
    if s['series'] == 'Myth or Not' and '?' not in says[0][-70:]: P.append('Myth or Not: beat 1 must end with a question and a short nudge')
    blob = json.dumps(s, ensure_ascii=False)
    if re.search('[\u2013\u2014]|\\.\\.\\.', blob): P.append('em dash, en dash or ... somewhere in the file')
    for w in ('proof', 'proves', 'proven', 'proved', 'debunk', 'Israel'):
        if re.search(r'\b' + w, blob, re.I): P.append(f'banned word: {w}')
    if len(s['title']) > 46: P.append(f"title is {len(s['title'])} characters, max 46")
    if len(s['hook']) > 34: P.append(f"hook is {len(s['hook'])} characters, max 34")
    if len(s['sources']) > 230: P.append(f"sources is {len(s['sources'])} characters, max 230")
    if not s['caption'].endswith(f"\n\nVerdict: {s['verdict']}. Weigh it yourself: residualcontinuum.com"): P.append('caption must end with the Verdict line exactly')
    if '?' not in s['caption'].split('\n\n')[0]: P.append('caption needs one specific question')
    tags = s['hashtags'].split()
    if len(tags) != 5 or tags[-1] != '#WeighItYourself' or not all(x.startswith('#') for x in tags): P.append('hashtags: four tags then #WeighItYourself')
    if not os.path.exists(os.path.join(d, 'notes.md')): P.append('NO notes.md')
    est = n / 2.72 + 0.3 * sum(len(re.findall(r'[.?!:]', spoken(x))) for x in says) * 0.55 + 4.2
    return [f"{i}: {s['code']} {s['series']} | {s['verdict']} | {n} words, {nb} beats, about {est:.0f} s | {s['narrator']} {s['mood']}" + ('' if not P else '\n   PROBLEM: ' + '\n   PROBLEM: '.join(P))]
ids = list(T) if sys.argv[1:] == ['--all'] else sys.argv[1:]
bad = 0
for i in ids:
    r = check(i); print('\n'.join(r)); bad += 'PROBLEM' in r[0] or 'NO script' in r[0] or 'not valid' in r[0]
print(f'{len(ids)} films, {bad} with problems')
