"""rmap.py NAME lon0 lon1 lat0 lat1 x y w h [name=lon,lat ...]: a coastline for a film, to paste into its film.js.
Prints `const NAME = {land: "M...", pts: {name: [x, y]}, k: [...]}`: the land inside a lon/lat box (Natural Earth 1:50m, public
domain, reels/films/geo/land-50m.json), fitted into the rectangle x, y, w, h of the 1080 x 1920 frame, cut at the box edge
(plus a margin of 320 px, MARGIN=..., so the cut sits outside the picture; TOL=2 px is the detail kept).
Draw it with F(NAME.land, colour); a place is NAME.pts.cairo; more places: P = (lon, lat) => [k0 + (lon - k1) * k2, k3 + (k4 - lat) * k5].
Example: python3 shorts/tools/rmap.py EGY 24 37 21 32.5 60 300 960 1100 giza=31.13,29.98 aswan=32.9,24.09 > /tmp/egy.js"""
import json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def rings():
    t = json.load(open(os.path.join(HERE, '../../reels/films/geo/land-50m.json')))
    sc, tr = t['transform']['scale'], t['transform']['translate']
    arcs = []
    for a in t['arcs']:
        x = y = 0
        pts = []
        for dx, dy in a:
            x += dx
            y += dy
            pts.append((x * sc[0] + tr[0], y * sc[1] + tr[1]))
        arcs.append(pts)

    def ring(ix):
        out = []
        for i in ix:
            seg = arcs[i] if i >= 0 else arcs[~i][::-1]
            out.extend(seg if not out else seg[1:])
        return out
    for g in t['objects']['land']['geometries']:
        polys = [g['arcs']] if g['type'] == 'Polygon' else g['arcs']
        for p in polys:
            yield ring(p[0])     # outer ring only: lakes inside land are left as land


def clip(pts, lon0, lon1, lat0, lat1):
    """Sutherland-Hodgman against the box."""
    def cut(P, inside, cross):
        out = []
        for i, b in enumerate(P):
            a = P[i - 1]
            if inside(b):
                if not inside(a):
                    out.append(cross(a, b))
                out.append(b)
            elif inside(a):
                out.append(cross(a, b))
        return out
    def xat(v):
        return lambda a, b: (v, a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]))
    def yat(v):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]), v)
    for inside, cross in ((lambda p: p[0] >= lon0, xat(lon0)), (lambda p: p[0] <= lon1, xat(lon1)), (lambda p: p[1] >= lat0, yat(lat0)), (lambda p: p[1] <= lat1, yat(lat1))):
        pts = cut(pts, inside, cross)
        if not pts:
            return []
    return pts


def main():
    name = sys.argv[1]
    lon0, lon1, lat0, lat1, x, y, w, h = map(float, sys.argv[2:10])
    k = math.cos(math.radians((lat0 + lat1) / 2))
    s = min(w / ((lon1 - lon0) * k), h / (lat1 - lat0))
    ox, oy = x + (w - (lon1 - lon0) * k * s) / 2, y + (h - (lat1 - lat0) * s) / 2
    proj = lambda lo, la: (ox + (lo - lon0) * k * s, oy + (lat1 - la) * s)
    M, TOL = float(os.environ.get('MARGIN', 320)), float(os.environ.get('TOL', 2.0))   # the cut sits MARGIN px outside the rectangle
    mlon, mlat = M / (k * s), M / s
    d = []
    for r in rings():
        xs = [q[0] for q in r]
        ys = [q[1] for q in r]
        if max(xs) < lon0 - mlon or min(xs) > lon1 + mlon or max(ys) < lat0 - mlat or min(ys) > lat1 + mlat:
            continue
        if max(xs) - min(xs) > 300:               # a ring over the antimeridian: not for these maps
            r = [q for q in r if abs(q[0]) < 179.5]
        c = clip(r, lon0 - mlon, lon1 + mlon, lat0 - mlat, lat1 + mlat)
        if len(c) < 3:
            continue
        out, last = [], None
        for lo, la in c:
            q = proj(lo, la)
            if last and abs(q[0] - last[0]) < TOL and abs(q[1] - last[1]) < TOL:
                continue
            out.append(q)
            last = q
        if len(out) > 3:
            d.append('M' + 'L'.join(f'{a:.1f},{b:.1f}' for a, b in out) + 'Z')
    pts = {}
    for a in sys.argv[10:]:
        n, v = a.split('=')
        lo, la = map(float, v.split(','))
        px, py = proj(lo, la)
        pts[n] = [round(px, 1), round(py, 1)]
    kk = [round(ox, 2), lon0, round(k * s, 4), round(oy, 2), lat1, round(s, 4)]
    print(f'const {name} = {{land: "{"".join(d)}", pts: {json.dumps(pts)}, k: {json.dumps(kk)}, km: {s / 111.32:.4f}}};')
    print(f'// {name}: {lon0}..{lon1} E, {lat0}..{lat1} N in {x:.0f},{y:.0f} {w:.0f}x{h:.0f}; {len("".join(d))} characters; 1 km = {s / 111.32:.3f} px', file=sys.stderr)


if __name__ == '__main__':
    main()
