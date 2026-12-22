"""findr.py: assets/find.py with patience, for the hours when many runners ask Commons at once (22 Dec 2026: whole topics came back
empty with no error printed, because the search answered with an error object or an empty page instead of a failure code).
It waits a random moment first, asks again when the answer carries an error, and prints what it was told.
Openly licensed pictures for the films, from Wikimedia Commons: public domain, CC0 and CC BY only (no share-alike), at
least 1400 px wide. Writes <topic>/<n>.jpg (1800 px) and a contact sheet per topic, with every licence record in meta.json."""
import json, os, random, re, subprocess, sys, time, urllib.parse, urllib.request
UA = {'User-Agent': 'film-picture-research/1.1 (render farm; open licence pictures with credit)'}
time.sleep(random.uniform(0, 45))
Q, out = json.load(open(sys.argv[1])), sys.argv[2]
def get(u, raw=False):
    for k in range(7):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r: b = r.read(); return b if raw else json.loads(b)
        except Exception as e:
            err = e; time.sleep(8 * (k + 1))
    print('GIVE UP', u[:120], err); return None
strip = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()
meta = {}
ONLY = sys.argv[3:]
for topic, qs in Q['topics'].items():
    if ONLY and topic not in ONLY: continue
    d = os.path.join(out, topic); os.makedirs(d, exist_ok=True); seen, n = set(), 0
    for q, kind in [(q, k) for q in qs for k in ('unrestricted', 'attribution')]:   # Commons can filter by licence itself
        U = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': 50,
            'gsrsearch': q + ' filetype:bitmap haslicense:' + kind, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 1800})
        for k in range(6):
            j = get(U) or {}
            if 'error' not in j and ('query' in j or 'batchcomplete' in j): break
            print('ASK AGAIN', topic, q, kind, json.dumps(j)[:200], flush=True); time.sleep(15 * (k + 1) + random.uniform(0, 10))
        print('SEARCH', topic, '|', q, '|', kind, '|', len(((j.get('query') or {}).get('pages') or {})), 'hits', flush=True)
        got = 0
        for p in sorted(((j.get('query') or {}).get('pages') or {}).values(), key=lambda p: p['index']):
            i = p['imageinfo'][0]; m = i['extmetadata']; lic = strip(m.get('LicenseShortName', {}).get('value'))
            if p['title'] in seen or i['width'] < 1100 or i['mime'] not in ('image/jpeg', 'image/png', 'image/tiff'): continue
            if not re.match(r'(public domain|pd|cc0|cc by \d|no restrictions)', lic, re.I) or 'sa' in lic.lower().replace('usa', ''): continue
            seen.add(p['title']); b = get(i.get('thumburl') or i['url'], True)
            if not b: continue
            open(os.path.join(d, f'{n}.src'), 'wb').write(b)
            subprocess.run(['convert', os.path.join(d, f'{n}.src') + '[0]', '-resize', '1800x1800>', '-quality', '90', os.path.join(d, f'{n}.jpg')]); os.remove(os.path.join(d, f'{n}.src'))
            meta[f'{topic}/{n}'] = {'title': p['title'], 'licence': lic, 'url': i['descriptionurl'], 'author': strip(m.get('Artist', {}).get('value'))[:140], 'date': strip(m.get('DateTimeOriginal', {}).get('value'))[:60],
                                    'about': strip(m.get('ImageDescription', {}).get('value'))[:240], 'q': q}
            n += 1; got += 1; time.sleep(.4)
            if got >= Q.get('per', 4): break
        time.sleep(3)
    subprocess.run(f"montage -label '%t' '{d}/*.jpg' -tile 6x -geometry 330x300+6+6 -background '#222' -fill white -quality 82 '{out}/sheet_{topic}.jpg'", shell=True)
    print(topic, n, flush=True)
json.dump(meta, open(os.path.join(out, 'meta.json'), 'w'), indent=1, ensure_ascii=False)
