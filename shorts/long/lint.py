"""lint.py <id>...: check a long film's script.json against shorts/long/SCRIPT_BRIEF.md. Prints every problem; OK when none.
python3 shorts/long/lint.py lf-tutankhamun      (from the repository root; with no id, every film in shorts/long/films)"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILMS = os.path.join(HERE, 'films')
GRADES = ['Established', 'Strong evidence', 'Plausible', 'Mixed record', 'Open question', 'Awaiting discovery', 'Ruled out']
PROOF = re.compile(r'\b(proves?|proved|proven|undeniabl[ey]|definitely|debunk\w*|without a doubt|beyond doubt)\b', re.I)
# the owner's rule of 23 Dec 2026: nothing contradicts Islam, so no earlier species is called our ancestor or relative (same list as FAITH_BAD, api/_faith.js, residual-continuum)
FAITH = re.compile(r'\b(?:human|our (?:own |closest |early |ancient |distant |extinct )*) ?(?:relatives?|cousins?|lineage)\b|\brelatives? of (?:modern )?humans\b|\bhuman (?:ancestors?|evolution|story|family tree|line)\b|\bancestral to (?:us|modern humans|homo sapiens)\b|\bour (?:own )?(?:genus|family)\b|\bmissing link\b|#HumanEvolution', re.I)
def spoken(say): return re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', say)
def shown(say): return re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', say)
def nwords(t): return len(re.findall(r"[A-Za-z0-9À-ÿ][A-Za-z0-9À-ÿ'’.-]*", t))
def strings(o, path=''):
    if isinstance(o, str): yield path, o
    elif isinstance(o, dict):
        for k, v in o.items(): yield from strings(v, f'{path}.{k}' if path else k)
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from strings(v, f'{path}[{i}]')
def lint(i):
    p = os.path.join(FILMS, i, 'script.json'); E = []
    try: s = json.load(open(p, encoding='utf-8'))
    except Exception as e: return [f'cannot read {p}: {e}'], 0
    need = ['id', 'code', 'series', 'format', 'size', 'engine', 'title', 'yt_title', 'hook', 'claim', 'verdict', 'narrator', 'mood', 'chapters', 'ledger',
            'comment_prompt', 'description', 'caption', 'hashtags', 'sources', 'facts', 'names', 'say_as', 'pictures', 'clips', 'words']
    E += [f'missing field: {k}' for k in need if k not in s]
    if E: return E, 0
    if s['id'] != i: E.append(f'id is {s["id"]}, folder is {i}')
    if s['verdict'] not in GRADES: E.append(f'verdict "{s["verdict"]}" is not one of the exact grade words')
    if s['narrator'] not in ('a', 'd', 'f'): E.append('narrator must be a, d or f')
    if s['mood'] not in ('warm', 'tense', 'bright'): E.append('mood must be warm, tense or bright')
    if len(s['title']) > 40: E.append(f'title is {len(s["title"])} characters (40 at most)')
    if len(s['yt_title']) > 60: E.append(f'yt_title is {len(s["yt_title"])} characters (60 at most)')
    if nwords(s['hook']) > 8: E.append('hook is over 8 words')
    if len(s['description']) > 3500: E.append(f'description is {len(s["description"])} characters (3,500 at most)')
    if '{chapters}' not in s['description']: E.append('description lacks the line {chapters}')
    if not s['hashtags'].strip().endswith('#WeighItYourself'): E.append('hashtags must end with #WeighItYourself')
    if 'Weigh it yourself: residualcontinuum.com' not in s['caption']: E.append('caption must end with "Verdict: <grade>. Weigh it yourself: residualcontinuum.com"')
    if not 3 <= len(s['ledger']) <= 5: E.append('ledger needs 3 to 5 rows')
    for r in s['ledger']:
        if r.get('grade') not in GRADES: E.append(f'ledger grade "{r.get("grade")}" is not an exact grade')
        if nwords(r.get('claim', '')) > 6: E.append(f'ledger claim over 6 words: {r.get("claim")}')
    ch = s['chapters']; total = 0; nb = 0
    if not 6 <= len(ch) <= 8: E.append(f'{len(ch)} chapters: want the cold open, 4 to 6 story chapters and the weighing')
    if ch and ch[0]['title'] != 'Cold open': E.append('chapter 0 must be titled "Cold open"')
    if ch and ch[-1]['title'] != 'The weighing': E.append('the last chapter must be titled "The weighing"')
    for c, C in enumerate(ch):
        if len(C['title']) > 32: E.append(f'chapter {c} title is {len(C["title"])} characters (32 at most)')
        if C.get('mood') not in ('warm', 'tense', 'bright'): E.append(f'chapter {c}: mood must be warm, tense or bright')
        w = 0
        for b, B in enumerate(C['beats']):
            say = B.get('say', ''); sp = spoken(say); n = nwords(sp); w += n; nb += 1; at = f'chapter {c} beat {b}'
            if not B.get('draw'): E.append(f'{at}: no draw note')
            if not 5 <= n <= 62: E.append(f'{at}: {n} spoken words (15 to 60 wanted, 62 at most)')
            if re.search(r'\d', re.sub(r'\{[^}]*\}', '', say)): E.append(f'{at}: bare digits outside {{shown|spoken}}: {re.sub(chr(123) + "[^}]*" + chr(125), "", say)[:70]}')
            if re.search(r'\d', sp): E.append(f'{at}: digits in the spoken form: {sp[:80]}')
            if re.search(r'[\[\]<>*^_#@]', say): E.append(f'{at}: markup characters in say')
            if say.count('{') != say.count('}') or say.count('{') != say.count('|'): E.append(f'{at}: unbalanced {{shown|spoken}}')
            if PROOF.search(sp): E.append(f'{at}: proof language "{PROOF.search(sp)[0]}"')
            if re.search(r'\b(km|kg|cm|mm|St|c|ca|approx|vs|etc|Dr|Mt)\.', sp): E.append(f'{at}: abbreviation the voice may misread')
            if re.search(r'[Ss]ceptic', sp) and not any('ceptic' in k for k in s['say_as']): E.append(f'{at}: "sceptic" needs a say_as respelling (Skeptic)')
        lo, hi = (60, 110) if c == 0 else (180, 280) if c == len(ch) - 1 else (180, 320)
        if not lo - 15 <= w <= hi + 20: E.append(f'chapter {c} "{C["title"]}": {w} spoken words (want {lo} to {hi})')
        total += w
    if not 1450 <= total <= 1650: E.append(f'{total} spoken words in all (want 1,450 to 1,650)')
    if not 40 <= nb <= 66: E.append(f'{nb} beats (want about 45 to 60)')
    last = spoken(ch[-1]['beats'][-1]['say']).strip() if ch and ch[-1]['beats'] else ''
    if not last.endswith('Weigh it yourself.'): E.append('the last sentence of the film must be exactly "Weigh it yourself."')
    said = ' '.join(spoken(B['say']) for C in ch for B in C['beats'])
    if s['verdict'] not in said and s['verdict'].lower() not in said.lower(): E.append(f'the headline verdict "{s["verdict"]}" is never said in the narration')
    story = [c for c in range(1, len(ch) - 1)]
    if sorted(k.get('chapter') for k in s['clips']) != story: E.append(f'clips: want one per story chapter {story}')
    for path, t in strings(s):
        if '—' in t or '–' in t: E.append(f'{path}: em or en dash')
        if '...' in t or '…' in t: E.append(f'{path}: ellipsis')
        if re.search(r'\bIsrael', t) and not path.startswith(('facts', 'sources', 'notes')): E.append(f'{path}: says Israel (the land is Palestine; only institution names and ancient inscriptions keep their wording, and those need a note)')
        if (m := FAITH.search(t.replace('Journal of Human Evolution', ''))) and not path.startswith(('facts', 'sources', 'notes')): E.append(f'{path}: "{m[0]}" (name the species, or say "early toolmakers"; never our ancestors or relatives)')
        if re.search(r'[\w.+-]+@[\w-]+\.[\w.]+', t): E.append(f'{path}: an email address')
        if re.search(r'https?://', t) and not re.search(r'https?://(doi\.org|residualcontinuum\.com)', t) and not path.startswith('facts'): E.append(f'{path}: a link that is not a DOI')
    for d in s['sources']:
        if not isinstance(d, str): E.append('sources must be strings')
    if abs(s['words'] - total) > 25: E.append(f'"words" says {s["words"]}, counted {total}')
    return E, total
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(d for d in os.listdir(FILMS) if os.path.exists(os.path.join(FILMS, d, 'script.json'))); bad = 0
    for i in ids:
        E, n = lint(i); bad += bool(E)
        print(f'{i}: ' + (f'OK, {n} spoken words' if not E else f'{len(E)} problems, {n} spoken words')); [print('   -', e) for e in E]
    sys.exit(1 if bad else 0)
