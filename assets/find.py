"""Openly licensed pictures for the films, from Wikimedia Commons: public domain, CC0 and CC BY only (no share-alike), at
least 1400 px wide. Writes <topic>/<n>.jpg (1800 px) and a contact sheet per topic, with every licence record in meta.json."""
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request
UA = {'User-Agent': 'film-picture-research/1.0'}
Q, out = json.load(open(sys.argv[1])), sys.argv[2]
def get(u, raw=False):
    for k in range(7):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r: b = r.read()
            if raw: return b
            j = json.loads(b)
            if 'error' in j: raise RuntimeError(str(j['error'])[:200])   # Commons can say no with a 200
            return j
        except Exception as e:
            err = e; time.sleep(8 * (k + 1))
    print('GIVE UP', u[:300], err, flush=True); return None
strip = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()
meta = {}
ONLY = sys.argv[3:]
for topic, qs in Q['topics'].items():
    if ONLY and topic not in ONLY: continue
    d = os.path.join(out, topic); os.makedirs(d, exist_ok=True); seen, n = set(), 0
    for q, kind in [(q, k) for q in qs for k in ('unrestricted', 'attribution')]:   # Commons can filter by licence itself
        j = get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': 30,
            'gsrsearch': q + ' filetype:bitmap haslicense:' + kind, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 1800})) or {}
        got = 0; print(q, kind, len((j.get('query') or {}).get('pages') or {}), 'found', '' if j.get('query') else str(j)[:300], flush=True)
        for p in sorted(((j.get('query') or {}).get('pages') or {}).values(), key=lambda p: p['index']):
            i = p['imageinfo'][0]; m = i['extmetadata']; lic = strip(m.get('LicenseShortName', {}).get('value'))
            if p['title'] in seen or i['width'] < 1400 or i['mime'] not in ('image/jpeg', 'image/png', 'image/tiff'): continue
            if not re.match(r'(public domain|pd|cc0|cc by \d|no restrictions)', lic, re.I) or 'sa' in lic.lower().replace('usa', ''): continue
            seen.add(p['title']); b = get(i.get('thumburl') or i['url'], True)
            if not b: continue
            open(os.path.join(d, f'{n}.src'), 'wb').write(b)
            subprocess.run(['convert', os.path.join(d, f'{n}.src') + '[0]', '-resize', '1800x1800>', '-quality', '90', os.path.join(d, f'{n}.jpg')]); os.remove(os.path.join(d, f'{n}.src'))
            meta[f'{topic}/{n}'] = {'title': p['title'], 'licence': lic, 'url': i['descriptionurl'], 'author': strip(m.get('Artist', {}).get('value'))[:140], 'date': strip(m.get('DateTimeOriginal', {}).get('value'))[:60],
                                    'about': strip(m.get('ImageDescription', {}).get('value'))[:240], 'q': q}
            n += 1; got += 1; time.sleep(.4)
            if got >= Q.get('per', 4): break
        print('   kept', got, flush=True); time.sleep(3)
    subprocess.run(f"montage -label '%t' '{d}/*.jpg' -tile 6x -geometry 330x300+6+6 -background '#222' -fill white -quality 82 '{out}/sheet_{topic}.jpg'", shell=True)
    print(topic, n, flush=True)
json.dump(meta, open(os.path.join(out, 'meta.json'), 'w'), indent=1, ensure_ascii=False)
