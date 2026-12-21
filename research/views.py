import json, re, urllib.request, concurrent.futures as C
V = json.load(open('research/videos.json'))
def one(v):
    try:
        h = urllib.request.urlopen(urllib.request.Request('https://www.youtube.com/watch?v=' + v, headers={'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-US', 'Cookie': 'SOCS=CAI'}), timeout=25).read().decode('utf-8', 'replace')
        g = lambda p: (re.search(p, h) or [None, ''])[1]
        return [v, g(r'"viewCount":"(\d+)"'), g(r'"lengthSeconds":"(\d+)"'), g(r'"publishDate":"([\d-]+)')]
    except Exception as e: return [v, '', '', str(e)[:40]]
with C.ThreadPoolExecutor(4) as p:
    for r in p.map(one, V): print('VV', *r, *V[r[0]], sep='|', flush=True)
