"""facts.py: fact check for the long films, run on a runner (the workspace cannot reach these sites). Prints to the log only.
1. Every DOI in shorts/long/films/*/script.json: title, authors, year from Crossref, set beside our own source line, with OK or LOOK.
2. ask.json: "find" = Crossref searches for papers cited without a DOI; "pages" = a page (wiki:Title, pmc:doi or a URL) with patterns, each hit printed with its context."""
import glob, html, json, os, re, sys, time, urllib.parse, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); UA = {'User-Agent': 'Mozilla/5.0 (compatible; fact-check/1.0)'}
def get(u, tries=3):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode('utf-8', 'replace')
        except Exception as e:
            err = e; time.sleep(3 * (k + 1))
    raise err
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'(?s)<(script|style)\b.*?</\1>', ' ', s))))
def cr(m): return ((m.get('title') or ['?'])[0], [a.get('family', a.get('name', '?')) for a in m.get('author', [])], (m.get('container-title') or [''])[0], (m.get('issued', {}).get('date-parts') or [[None]])[0][0], m.get('volume'), m.get('page'))
ask = json.load(open(H + '/ask.json', encoding='utf-8'))
if ask.get('dois', True):
    for p in sorted(glob.glob(H + '/../films/lf-*/script.json')):
        s = json.load(open(p, encoding='utf-8'))
        for line in s.get('sources', []):
            for d in re.findall(r'doi:([^\s,;]+)', line):
                d = d.rstrip('.)') if d.count('(') < d.count(')') or not d.endswith(')') else d
                try:
                    t, au, j, y, v, pg = cr(json.loads(get('https://api.crossref.org/works/' + urllib.parse.quote(d)))['message'])
                    ok = any(a.split()[-1].lower() in line.lower() for a in au if a) and (str(y) in line or str((y or 0) - 1) in line)
                    print('DOI', 'OK  ' if ok else 'LOOK', s['id'], '|', line, '=>', t, '|', ', '.join(au[:4]), '|', j, v, pg, y)
                except Exception as e: print('DOI FAIL', s['id'], '|', line, '=>', e)
                time.sleep(.3)
for q in ask.get('find', []):
    try:
        for m in json.loads(get('https://api.crossref.org/works?rows=3&query.bibliographic=' + urllib.parse.quote(q)))['message']['items']: print('FIND', q, '=>', m['DOI'], cr(m))
    except Exception as e: print('FIND FAIL', q, e)
    time.sleep(.5)
def text(src):
    k, _, r = src.partition(':')
    if k == 'wiki':
        x = json.loads(get('https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&titles=' + urllib.parse.quote(r)))
        return re.sub(r'\s+', ' ', list(x['query']['pages'].values())[0].get('extract', ''))
    if k == 'pmc':
        x = json.loads(get('https://www.ebi.ac.uk/europepmc/webservices/rest/search?resultType=core&format=json&query=' + urllib.parse.quote('DOI:"%s"' % r)))['resultList']['result']
        if not x: return ''
        x = x[0]; t = clean(x.get('abstractText', ''))
        if x.get('pmcid'):
            try: t += ' FULLTEXT ' + clean(get(f"https://www.ebi.ac.uk/europepmc/webservices/rest/{x['pmcid']}/fullTextXML"))
            except Exception as e: t += f' (no full text: {e})'
        return t
    return clean(get(src))
for film, src, pats in ask.get('pages', []):
    try: t = text(src)
    except Exception as e: print('PAGE FAIL', film, src, e); continue
    print('PAGE', film, src, len(t), 'characters' + (' FULLTEXT' if ' FULLTEXT ' in t else ''))
    if not pats: print('   ', t[:1500])
    for pat in pats:
        hits = list(re.finditer(pat, t, re.I)); last = -999
        if not hits: print('   none for', pat)
        n = 0
        for m in hits:
            if m.start() - last < 250: continue
            last = m.start(); n += 1; print(f'    [{pat}]', t[max(0, m.start() - 170):m.end() + 190])
            if n == 3: break
    time.sleep(.5)
