"""bake_world.py [dir with Natural Earth geojson, default /tmp/ne]: writes engine-lw/world.data.js part of world.js.
Natural Earth (public domain): 10m and 50m land, minor islands, lakes, river centre lines. Coordinates are quantised
(10m land 1/2000 degree, the rest coarser), delta coded per ring and packed into printable characters (two alphabets of 45:
one for "more digits follow", one for the last digit). world.js = this data + world.src.js (the drawing code).
Fetch: for f in ne_50m_land ne_10m_land ne_10m_minor_islands ne_50m_lakes ne_10m_lakes ne_50m_rivers_lake_centerlines
ne_10m_rivers_lake_centerlines; do curl -sSLO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson; done"""
import json, os, sys
D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ne'; H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '..', 'engine-lw')
def ch(i): return chr(i + 35 if i + 35 < 92 else i + 36)
FIN = [ch(i) for i in range(45)]; CON = [ch(i + 45) for i in range(45)]
def enc(vals):
    out = []
    for v in vals:
        n = v * 2 if v >= 0 else -v * 2 - 1
        while n >= 45: out.append(CON[n % 45]); n //= 45
        out.append(FIN[n])
    return ''.join(out)
def ring(pts, q, closed):
    P = []
    for x, y in pts:
        p = (round(x * q), round(y * q))
        if not P or p != P[-1]: P.append(p)
    if closed and len(P) > 1 and P[0] == P[-1]: P.pop()
    if len(P) < (3 if closed else 2): return None
    v = [P[0][0], P[0][1]]
    for i in range(1, len(P)): v += [P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]]
    return enc(v)
def polys(name):
    for ft in json.load(open(f'{D}/{name}.geojson'))['features']:
        g = ft['geometry']
        if not g: continue
        c = g['coordinates']; c = [c] if g['type'] in ('Polygon', 'LineString') else c
        yield ft['properties'], c, g['type']
def land(names, q):
    R = []
    for n in names:
        for pr, c, t in polys(n):
            for poly in c:
                for r in poly:
                    e = ring([(p[0], p[1]) for p in r], q, True)
                    if e: R.append(e)
    return R
def lakes(name, q, maxrank):
    R = []
    for pr, c, t in polys(name):
        rk = int(pr.get('scalerank') or 0)
        if rk > maxrank: continue
        for poly in c:
            e = ring([(p[0], p[1]) for p in poly[0]], q, True)   # outer ring only: islands in lakes are dropped
            if e: R.append([rk, e])
    return R
def rivers(name, q, maxrank):
    R = []
    for pr, c, t in polys(name):
        rk = int(pr.get('scalerank') or 0)
        if rk > maxrank or 'Lake Centerline' in (pr.get('featurecla') or ''): continue
        for line in c:
            e = ring([(p[0], p[1]) for p in line], q, False)
            if e: R.append([rk, e])
    return R
W = dict(q=dict(l10=2000, l50=200, k10=1000, k50=200, r10=1000, r50=200),
         l10=land(['ne_10m_land', 'ne_10m_minor_islands'], 2000), l50=land(['ne_50m_land'], 200),
         k10=lakes('ne_10m_lakes', 1000, 7), k50=lakes('ne_50m_lakes', 200, 3),
         r10=rivers('ne_10m_rivers_lake_centerlines', 1000, 7), r50=rivers('ne_50m_rivers_lake_centerlines', 200, 5))
s = '// Coastlines, lakes and rivers of the world: Natural Earth (public domain), baked by shorts/lw/bake_world.py. No borders, no names.\nconst WORLD_DATA=' + json.dumps(W, separators=(',', ':'), ensure_ascii=True) + ';\n'
assert '\\' not in s.replace('\\n', ''), 'a backslash got into the data'
open(os.path.join(OUT, 'world.data.js'), 'w').write(s)
for k in W:
    if k != 'q': print(k, len(W[k]), 'rings', sum(len(r if isinstance(r, str) else r[1]) for r in W[k]) // 1000, 'kB')
print('total', len(s) // 1000, 'kB')
