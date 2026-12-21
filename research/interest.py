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
    U = (f"https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia.org/all-access/user/{urllib.parse.quote(t.replace(' ', '_'), safe='')}/daily/{a:%Y%m%d}00/{end:%Y%m%d}00"); j = get(U)
    if j.startswith('ERR 429') or 'Too' in j: time.sleep(5); j = get(U)
    if j.startswith('ERR'): print('NOPE', t, j); continue
    v = [x['views'] for x in json.loads(j)['items']]; rows.append((round(sum(v) / len(v)), round(sum(v[-7:]) / 7), t)); time.sleep(.9)
for r in sorted(rows, reverse=True): print('WIKI', *r, sep='|')
if T.get('ch'):
    import subprocess
    for tab in ('shorts', 'videos'):
        o = subprocess.run(['yt-dlp', '--flat-playlist', '--print', '%(view_count)s|%(id)s|%(title)s', f"https://www.youtube.com/channel/{T['ch']}/{tab}"], capture_output=True, text=True)
        for x in o.stdout.splitlines(): print(tab.upper(), x, sep='|')
        print('ERR', o.stderr[-300:])
