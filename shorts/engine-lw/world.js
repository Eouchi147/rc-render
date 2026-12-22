// world.js (batch 18, Lost Worlds): real locator maps from Natural Earth (public domain; data in world.data.js).
// wmap({lat, lon, span, x, y, w, h, at, land, sea, edge, shelf, river, rivers, lakes, grat, round, smooth (rounds the corners of the coastline; on by itself under 2 degrees), a}) -> { svg, pt(lat, lon), inv(x, y), km(n), bar(x, y, km, o), box, k }
//   span = degrees of longitude across the box width (0.3 = a bay, 360 = the world). Box defaults to the full frame.
//   at: [fx, fy] where in the box the centre lat/lon sits (default [.5, .5]) so the place can sit off-centre.
//   svg is a string of SVG elements (use inside svg(...)); pt projects any lat/lon to frame pixels for pins, routes, labels.
//   It never draws borders or country names. Labels are the film's job (and the land around Jerusalem is labelled Palestine).
// pin(x, y, label, o), route(points, o), locate(o): see below. All return strings except wmap and locate (objects).
const { wmap, pin, route, locate } = (() => {
  const W = WORLD_DATA, cache = {}; let uid = 0;
  const dec = s => { const out = []; let n = 0, sh = 1; for (let i = 0; i < s.length; i++) { let c = s.charCodeAt(i); c = c > 92 ? c - 36 : c - 35; if (c >= 45) { n += (c - 45) * sh; sh *= 45; } else { n += c * sh; out.push(n & 1 ? -(n + 1) / 2 : n / 2); n = 0; sh = 1; } } return out; };
  function rings(key) { // decoded once per page: [{xs, ys, x0, y0, x1, y1, rank}]
    if (cache[key]) return cache[key]; const q = W.q[key];
    return cache[key] = W[key].map(e => { const s = typeof e === 'string' ? e : e[1], v = dec(s), n = v.length / 2, xs = new Float32Array(n), ys = new Float32Array(n); let x = 0, y = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let i = 0; i < n; i++) { x += v[2 * i]; y += v[2 * i + 1]; const lx = x / q, ly = y / q; xs[i] = lx; ys[i] = ly; if (lx < x0) x0 = lx; if (lx > x1) x1 = lx; if (ly < y0) y0 = ly; if (ly > y1) y1 = ly; }
      return { xs, ys, x0, y0, x1, y1, rank: typeof e === 'string' ? 0 : e[0] }; });
  }
  // Sutherland-Hodgman against one edge of the view (in degrees)
  function clipEdge(px, py, n, axis, lim, keepLess) { const ox = [], oy = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = px[i], ay = py[i], bx = px[j], by = py[j], a = axis ? ay : ax, b = axis ? by : bx, ia = keepLess ? a <= lim : a >= lim, ib = keepLess ? b <= lim : b >= lim;
      if (ia) { ox.push(ax); oy.push(ay); } if (ia !== ib) { const t = (lim - a) / (b - a); ox.push(ax + (bx - ax) * t); oy.push(ay + (by - ay) * t); } } return [ox, oy, ox.length]; }
  function wmap(o) {
    const x = o.x ?? 0, y = o.y ?? 0, w = o.w ?? 1080, h = o.h ?? 1920, span = o.span, lat0 = o.lat, lon0 = o.lon, [fx, fy] = o.at || [.5, .5];
    const phi = lat0 * Math.min(1, Math.max(0, (200 - span) / 120)), kx = w / span, ky = kx / Math.cos(phi * Math.PI / 180), cx = x + w * fx, cy = y + h * fy, m = 30;
    const pt = (la, lo) => { let d = ((lo - lon0 + 540) % 360) - 180; return [+(cx + d * kx).toFixed(1), +(cy - (la - lat0) * ky).toFixed(1)]; };
    const lo0 = lon0 - (cx - x + m) / kx, lo1 = lon0 + (x + w + m - cx) / kx, la1 = lat0 + (cy - y + m) / ky, la0 = lat0 - (y + h + m - cy) / ky, hi = span <= 14;
    const poly = (key, maxrank, minpx = 0) => { let d = ''; for (const r of rings(key)) { if (r.rank > maxrank || r.y1 < la0 || r.y0 > la1) continue;
        for (const off of [0, -360, 360]) { if (r.x1 + off < lo0 || r.x0 + off > lo1) continue; if ((r.x1 - r.x0) * kx < Math.max(1.2, minpx) && (r.y1 - r.y0) * ky < Math.max(1.2, minpx)) continue;
          let px = r.xs, py = r.ys, n = px.length; if (off) { px = Array.from(px, v => v + off); }
          if (r.x0 + off < lo0 || r.x1 + off > lo1 || r.y0 < la0 || r.y1 > la1) { [px, py, n] = clipEdge(px, py, n, 0, lo0, false); if (n > 2) [px, py, n] = clipEdge(px, py, n, 0, lo1, true); if (n > 2) [px, py, n] = clipEdge(px, py, n, 1, la0, false); if (n > 2) [px, py, n] = clipEdge(px, py, n, 1, la1, true); }
          if (n < 3) continue; if (o.smooth ?? span < 2) { const q = []; let ax = -1e9, ay = -1e9; for (let i = 0; i < n; i++) { const X = cx + (px[i] - lon0) * kx, Y = cy - (py[i] - lat0) * ky; if (Math.abs(X - ax) + Math.abs(Y - ay) < 3) continue; q.push([X, Y]); ax = X; ay = Y; } if (q.length < 3) continue; // round every corner through the midpoints
            const tow = (p, q2) => { const L = Math.hypot(q2[0] - p[0], q2[1] - p[1]) || 1, k = Math.min(L / 2, 42) / L; return `${(p[0] + (q2[0] - p[0]) * k).toFixed(1)},${(p[1] + (q2[1] - p[1]) * k).toFixed(1)}`; };
            d += q.map((v, i) => `${i ? 'L' : 'M'}${tow(v, q[(i + q.length - 1) % q.length])}Q${v[0].toFixed(1)},${v[1].toFixed(1)} ${tow(v, q[(i + 1) % q.length])}`).join('') + 'Z'; continue; }
          let lx = -1e9, ly = -1e9, s = '', k = 0;
          for (let i = 0; i < n; i++) { const X = cx + (px[i] - lon0) * kx, Y = cy - (py[i] - lat0) * ky; if (Math.abs(X - lx) + Math.abs(Y - ly) < .9 && i < n - 1) continue; s += (k++ ? 'L' : 'M') + X.toFixed(1) + ',' + Y.toFixed(1); lx = X; ly = Y; }
          if (k > 2) d += s + 'Z'; } } return d; };
    const lines = (key, maxrank) => { const out = {}; for (const r of rings(key)) { if (r.rank > maxrank || r.y1 < la0 || r.y0 > la1) continue;
        for (const off of [0, -360, 360]) { if (r.x1 + off < lo0 || r.x0 + off > lo1) continue; let s = '', pen = false, lx = -1e9, ly = -1e9; const n = r.xs.length;
          for (let i = 0; i < n; i++) { const lo = r.xs[i] + off, la = r.ys[i], inside = lo >= lo0 && lo <= lo1 && la >= la0 && la <= la1; if (!inside) { pen = false; continue; }
            const X = cx + (lo - lon0) * kx, Y = cy - (la - lat0) * ky; if (pen && Math.abs(X - lx) + Math.abs(Y - ly) < 1.5 && i < n - 1) continue; s += (pen ? 'L' : 'M') + X.toFixed(1) + ',' + Y.toFixed(1); pen = true; lx = X; ly = Y; }
          if (s) (out[r.rank] ||= []).push(s); } } return out; };
    const land = o.land || '#DCC9A0', sea = o.sea || '#0F5A69', id = 'wm' + (++uid), L = poly(hi ? 'l10' : 'l50', 99);
    const lk = o.lakes === false ? '' : poly(hi ? 'k10' : 'k50', hi ? (span < 3 ? 9 : span < 8 ? 6 : 4) : (span < 60 ? 3 : span < 140 ? 1 : 0));
    let rv = ''; if (o.rivers !== false) { const R = lines(hi ? 'r10' : 'r50', hi ? (span < 2 ? 9 : span < 6 ? 7 : 6) : (span < 40 ? 5 : span < 100 ? 3 : 1)), base = hi ? (span < 3 ? 6 : 4.4) : 3.2;
      for (const k in R) rv += `<path d="${R[k].join('')}" fill="none" stroke="${o.river || sea}" stroke-width="${Math.max(1.3, base - k * (hi ? .5 : .45)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`; }
    let gr = ''; if (o.grat) { const step = [.1, .2, .5, 1, 2, 5, 10, 15, 30, 45].find(s => span / s <= 5) || 45; let d = '';
      for (let g = Math.ceil(lo0 / step) * step; g <= lo1; g += step) d += `M${(cx + (g - lon0) * kx).toFixed(1)},${y}V${y + h}`; for (let g = Math.ceil(la0 / step) * step; g <= la1; g += step) d += `M${x},${(cy - (g - lat0) * ky).toFixed(1)}H${x + w}`;
      gr = `<path d="${d}" fill="none" stroke="${o.grat === true ? '#fff' : o.grat}" stroke-width="1.5" opacity=".14"/>`; }
    const LS = o.shelf === false ? '' : poly(hi ? 'l10' : 'l50', 99, 46), shelf = o.shelf === false ? '' : `<path d="${LS}" fill="none" stroke="${o.shelf || '#fff'}" stroke-width="${o.shelfw || 30}" stroke-linejoin="round" opacity=".07"/><path d="${LS}" fill="none" stroke="${o.shelf || '#fff'}" stroke-width="${(o.shelfw || 30) * .42}" stroke-linejoin="round" opacity=".1"/>`;
    const svg = `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.round || 0}"/></clipPath></defs><g clip-path="url(#${id})"${o.a ? ` data-a="${o.a}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sea}"/>${gr}${shelf}<path d="${L}" fill="${land}" fill-rule="evenodd"${o.edge ? ` stroke="${o.edge}" stroke-width="${o.edgew || 2.5}" stroke-linejoin="round"` : ''}/>${lk ? `<path d="${lk}" fill="${o.lake || sea}"/>` : ''}${rv}</g>`;
    const km = n => n * ky / 111.32, inv = (X, Y) => [lat0 - (Y - cy) / ky, lon0 + (X - cx) / kx];
    // a scale bar: m.bar(x, y, km, {c, size})
    const bar = (bx, by, n, q = {}) => { const len = km(n), c = q.c || '#fff'; return `<g${q.a ? ` data-a="${q.a}"` : ''}><path d="M${bx},${by - 12}V${by}H${(bx + len).toFixed(1)}V${by - 12}" fill="none" stroke="${c}" stroke-width="4"/><text x="${bx}" y="${by + (q.size || 30) + 6}" font-size="${q.size || 30}" fill="${c}">${n.toLocaleString('en-US')} km</text></g>`; };
    return { svg, pt, inv, km, bar, k: kx, box: [x, y, w, h], empty: !L };
  }
  // pin(x, y, label, o): a place mark. o: {c (dot), ink (label), size, side 'r'|'l'|'u'|'d', len (leader length), sub (second line), at ('@word' or '+0.4': when it lands), halo (colour behind the letters), r (dot radius), ring: false}
  function pin(x, y, label, o = {}) {
    const c = o.c || 'var(--hot)', ink = o.ink || 'var(--ink)', size = o.size || 62, side = o.side || 'r', len = o.len ?? 70, r = o.r || 15, at = o.at || '+0.2', halo = o.halo;
    const [dx, dy] = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] }[side], ex = x + dx * (len + r), ey = y + dy * (len + r), anc = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
    const tx0 = ex + dx * 14, ty0 = side === 'u' ? ey - 16 - (o.sub ? size * .62 : 0) : side === 'd' ? ey + size * .86 : ey + size * .34, hs = halo ? ` paint-order="stroke" stroke="${halo}" stroke-width="${Math.round(size * .22)}" stroke-linejoin="round"` : '';
    return `<g>${o.ring === false ? '' : `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="none" stroke="${c}" stroke-width="5" data-a="pop ${at} .5" data-l="pulse 3.2"/>`}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" data-a="pop ${at} .4"/>` +
      (label ? `<path d="M${x + dx * (r + 6)},${y + dy * (r + 6)}L${ex},${ey}" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" data-a="draw ${at}~0.1 .3"/><text x="${tx0}" y="${ty0}" font-size="${size}" fill="${ink}" text-anchor="${anc}"${hs} style="font-stretch:75%;font-weight:800;letter-spacing:-.01em" data-a="fade ${at}~0.2 .3">${label}</text>` +
        (o.sub ? `<text x="${tx0}" y="${ty0 + size * .72}" font-size="${Math.round(size * .56)}" fill="${ink}" text-anchor="${anc}"${hs} class="ni" data-a="fade ${at}~0.35 .3">${o.sub}</text>` : '') : '') + '</g>';
  }
  // route(points, o): a smooth line through [[x, y], ...] drawn when asked. o: {c, w, at, d (seconds), dash, dot (end dot radius), k (curve tension)}
  function route(pts, o = {}) {
    const k = o.k ?? .2, n = pts.length, p = j => pts[Math.min(n - 1, Math.max(0, j))]; let d = `M${pts[0]}`;
    for (let i = 0; i < n - 1; i++) { const [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) * k).toFixed(1)},${(b[1] + (c[1] - a[1]) * k).toFixed(1)} ${(c[0] - (e[0] - b[0]) * k).toFixed(1)},${(c[1] - (e[1] - b[1]) * k).toFixed(1)} ${c[0]},${c[1]}`; }
    const c = o.c || 'var(--hot)', w = o.w || 9, at = o.at || '+0.3', dur = o.d || 1.2, end = pts[n - 1];
    return (o.dash ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${o.dash}" data-a="wr ${at} ${dur}"/>` : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" data-a="draw ${at} ${dur}"/>`) +
      (o.dot ? `<circle cx="${end[0]}" cy="${end[1]}" r="${o.dot}" fill="${c}" data-a="pop ${at}~${(dur * .9).toFixed(2)} .35"/>` : '');
  }
  // locate(o): the classic two-step. o: wmap options for the close map (lat, lon, span, colours, box) + {wide (span of the first map, default span * 9, at least 40), frame (colour of the marker box), at ('@word' when the box is drawn)}
  // -> { wide, close (both wmap results), mark (svg: the close map's extent drawn on the wide map), zx, zy (the place on the wide map: give them to the next scene with tr: 'zoom') }
  function locate(o) {
    const wideSpan = o.wide || Math.min(360, Math.max(40, o.span * 9)), wide = wmap({ ...o, span: wideSpan, a: null }), close = wmap(o), [bx, by, bw, bh] = close.box;
    const [x0, y0] = wide.pt(...close.inv(bx, by)), [x1, y1] = wide.pt(...close.inv(bx + bw, by + bh));
    const mw = Math.max(26, x1 - x0), mh = Math.max(26 * bh / bw, y1 - y0), [zx, zy] = wide.pt(o.lat, o.lon), c = o.frame || 'var(--hot)', at = o.mark || '+0.5';
    const mark = `<rect x="${(zx - mw / 2).toFixed(1)}" y="${(zy - mh / 2).toFixed(1)}" width="${mw.toFixed(1)}" height="${mh.toFixed(1)}" fill="none" stroke="${c}" stroke-width="7" data-a="pop ${at} .45"/><circle cx="${zx}" cy="${zy}" r="9" fill="${c}" data-a="pop ${at} .3"/>`;
    return { wide, close, mark, zx, zy };
  }
  return { wmap, pin, route, locate };
})();
