"""Public numbers that help choose the next films: Wikipedia page views per topic (12 weeks), and the public view counts of
the project's own long films. Read only, no key. python3 interest.py topics.json"""
import json, re, sys, time, urllib.parse, urllib.request, datetime as D
UA = {'User-Agent': 'film-topic-research/1.0'}
def get(u, h=UA):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=h), timeout=20) as r: return r.read().decode('utf-8', 'replace')
    except Exception as e: return 'ERR ' + str(e)[:80]
T = json.load(open(sys.argv[1]))
end = D.date.today() - D.timedelta(days=1); a = end - D.timedelta(days=84)
rows = []
for t in T['topics']:
    j = get(f"https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia.org/all-access/user/{urllib.parse.quote(t.replace(' ', '_'), safe='')}/daily/{a:%Y%m%d}00/{end:%Y%m%d}00")
    if j.startswith('ERR'): print('NOPE', t, j); continue
    v = [x['views'] for x in json.loads(j)['items']]; rows.append((round(sum(v) / len(v)), round(sum(v[-7:]) / 7), t)); time.sleep(.1)
for r in sorted(rows, reverse=True): print('WIKI', *r, sep='|')
for f, v in T['videos'].items():
    h = get('https://www.youtube.com/watch?v=' + v, {'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-US', 'Cookie': 'SOCS=CAI'})
    m = re.search(r'"viewCount":"(\d+)"', h); c = re.search(r'"channelId":"(UC[\w-]+)"', h); L = re.search(r'like this video along with ([\d,]+)', h)
    print('YT', f, m and m.group(1), L and L.group(1), c and c.group(1), len(h), sep='|', flush=True); time.sleep(.4)
    if c and not T.get('ch'): T['ch'] = c.group(1)
if T.get('ch'):
    for tab in ('shorts', 'videos'):
        h = get(f"https://www.youtube.com/channel/{T['ch']}/{tab}", {'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-US', 'Cookie': 'SOCS=CAI'})
        print('SUBS', re.findall(r'"([\d.,KM]+ subscribers?)"', h)[:2])
        for x in re.findall(r'"accessibilityText":"([^"]{5,160}?views?[^"]{0,40})"', h)[:60]: print(tab.upper(), x, sep='|')
