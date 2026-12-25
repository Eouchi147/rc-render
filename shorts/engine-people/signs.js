// signs.js: writing nobody can read, and codes that were cracked. Pieces for the "Unread" format, all for use inside svg(...).
// Signs are stylised drawings grown from a seed, never copies of real signs: where a film needs true shapes, draw them by hand.
// Timing: `at` is a kit time ('+0.3', '@word'); `each` the step between signs; `words` a list of spoken words, one per sign.
// sign(kind, seed, s, c)        one sign around 0,0, about s tall. kind: 'lin' strokes (Aegean look), 'pic' small pictures
//                               (seal look), 'wedge' wedges pressed in clay
// signRow(kind, n, x, y, {s: 90, gap, seed, c, dim: .3, lit: [2, 5], hot, litAt, at, each: .06, words, back})
//                               n signs in a row from x,y (y is the middle). lit signs wake in `hot` at litAt (or at once);
//                               the others stay in c at opacity dim (1 when nothing is lit). back: 1 lays them right to left
// signBlock(kind, rows, cols, x, y, {...same, lead, lit: [[row, col]] or (r, c) => true})   rows of signs, a text
// spiral(n, cx, cy, r, {kind: 'pic', seed, c, hot, lit, litAt, at, dur: 2, turns: 3.2, s: 60, line, disc: '#C98B52', edge})   signs along a spiral, on a clay disc if disc is set
// tablet(x, y, w, h, {c, edge, rule, lines: 5, rot, seed, a, crack, inner})   a clay tablet with ruled lines (top left at x,y);
//                               inner: markup in the tablet's own coordinates (0,0 is its top left), so signs turn with it
// seal(x, y, s, {c, ink, seed, n: 5, print, a})   a square seal: signs over an animal; print: 1 gives its impression in clay
// khipu(x, y, w, h, {n: 14, seed, c, cols, at, each})   a main cord with knotted hanging cords
// cipher(text, x, y, {cols: 12, cell: 70, c, hot, lit: [3, 4] or i => true, litAt, at, each, dim})   a grid of letters
// leaf(x, y, w, h, {c, ink, lines: 9, rot, seed, kind: 'wave' | 'lin' | 'pic', lit: (line, i) => true, a, fold, inner})   a letter or a manuscript leaf
// lens(x, y, r, {c, glass, a})  a magnifier; move it with a: 'move @word 1.2 300 80'
// codeKey(x, y, s, {c, rot, a}) · padlock(x, y, s, {c, bar, hole, openAt, a})   a key; a padlock whose bar lifts at openAt
// readMeter(x, y, w, part, {h: 46, c, hot, at, labels: ['read', 'not read'], size})   how much of it we can read, part from 0 to 1
// tally(n, x, y, {s: 60, c, at, each})   a number the Aegean way: rings for hundreds, bars for tens, strokes for ones
// soundwave(x, y, s, {c, at, n: 3})      three arcs: a sign said aloud
const SG = s0 => { let s = (Math.abs(Math.round(s0)) * 48271 + 11) % 2147483646 + 1; const f = () => (s = (s * 16807) % 2147483647) / 2147483647; f(); f(); f(); return f; };
const sgA = (at, plus) => at == null ? '' : (plus ? `${at}~${plus.toFixed(2)}` : at);
function sign(kind, sd, s = 90, c = 'var(--ink)') {
  const r = SG(sd * 7919 + 13), pick = a => a[Math.floor(r() * a.length)], h = s / 2, w = s * .34, sw = Math.max(3, s * (kind === 'pic' ? .075 : .085)), f = v => v.toFixed(1);
  const L = (d, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(sw)}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`, D = (d) => `<path d="${d}" fill="${c}"/>`;
  let o = '';
  if (kind === 'wedge') { // heads to the left or the top, tails tapering away; corner wedges as hooks. About 0.9 s wide
    const wd = (x, y, a, l) => `<g transform="translate(${f(x)},${f(y)}) rotate(${a})">${D(`M0,${f(-s * .15)}L${f(s * .21)},0L0,${f(s * .15)}Z`)}${D(`M${f(s * .08)},${f(-s * .06)}L${f(l)},0L${f(s * .08)},${f(s * .06)}Z`)}</g>`, hook = (x, y) => `<g transform="translate(${f(x)},${f(y)})">${D(`M${f(-s * .16)},0L${f(s * .12)},${f(-s * .2)}L${f(s * .02)},0L${f(s * .12)},${f(s * .2)}Z`)}</g>`;
    const lay = Math.floor(r() * 4), nh = 2 + Math.floor(r() * 2), nv = 1 + Math.floor(r() * 2);
    if (lay === 0) { for (let i = 0; i < nh; i++) o += wd(-s * .42, (i - (nh - 1) / 2) * s * .36, 0, s * .52); for (let i = 0; i < nv; i++) o += wd(s * .2 + i * s * .24, -s * .46, 90, s * .88); }
    if (lay === 1) { for (let i = 0; i < nv + 1; i++) o += wd(-s * .3 + i * s * .3, -s * .46, 90, s * .5); for (let i = 0; i < 2; i++) o += wd(-s * .42, s * .14 + i * s * .3, 0, s * .84); }
    if (lay === 2) { o += hook(-s * .28, -s * .2) + hook(-s * .28, s * .24); for (let i = 0; i < nv; i++) o += wd(s * .05 + i * s * .28, -s * .46, 90, s * .9); o += wd(-s * .1, 0, 0, s * .55); }
    if (lay === 3) { o += wd(-s * .44, -s * .3, 0, s * .88) + wd(-s * .44, s * .3, 0, s * .88); for (let i = 0; i < nh; i++) o += wd(-s * .24 + i * s * .28, -s * .12, 90, s * .3); o += hook(s * .3, 0); }
    return o;
  }
  if (kind === 'pic') { // small pictures: fish, jar, figure, rake, wheel, lozenge, arrow, roof, strokes, comb, leaf, hill
    const t = Math.floor(r() * 12), q = s * .36;
    if (t === 0) o = L(`M${f(-q * .7)},${f(-h * .1)}Q0,${f(-h * .95)} ${f(q * .7)},${f(-h * .1)}Q0,${f(h * .75)} ${f(-q * .7)},${f(-h * .1)}M${f(-q * .5)},${f(h * .5)}L0,${f(h * .28)}L${f(q * .5)},${f(h * .5)}M0,${f(h * .28)}V${f(h * .9)}`) + (r() > .5 ? L(`M${f(-q * .5)},${f(-h * .95)}L0,${f(-h * .7)}L${f(q * .5)},${f(-h * .95)}`) : '');
    if (t === 1) o = L(`M${f(-q * .55)},${f(-h * .8)}H${f(q * .55)}M${f(-q * .3)},${f(-h * .8)}V${f(-h * .5)}C${f(-q * 1.3)},${f(-h * .2)} ${f(-q)},${f(h * .8)} 0,${f(h * .85)}C${f(q)},${f(h * .8)} ${f(q * 1.3)},${f(-h * .2)} ${f(q * .3)},${f(-h * .5)}V${f(-h * .8)}`) + (r() > .5 ? L(`M${f(-q * .7)},${f(h * .1)}H${f(q * .7)}`) : '');
    if (t === 2) o = L(`M0,${f(-h * .35)}V${f(h * .3)}M0,${f(h * .3)}L${f(-q * .7)},${f(h * .9)}M0,${f(h * .3)}L${f(q * .7)},${f(h * .9)}M${f(-q * .9)},${f(-h * .1)}L0,${f(-h * .25)}L${f(q * .9)},${f(r() > .5 ? -h * .55 : -h * .1)}`) + `<circle cx="0" cy="${f(-h * .64)}" r="${f(s * .12)}" fill="none" stroke="${c}" stroke-width="${f(sw)}"/>`;
    if (t === 3) { const k = 3 + Math.floor(r() * 3); o = L(`M${f(-q)},${f(-h * .55)}H${f(q)}` + Array.from({ length: k }, (_, i) => `M${f(-q + i * 2 * q / (k - 1))},${f(-h * .55)}V${f(h * .8)}`).join('')); }
    if (t === 4) o = `<circle cx="0" cy="0" r="${f(q)}" fill="none" stroke="${c}" stroke-width="${f(sw)}"/>` + L(`M${f(-q)},0H${f(q)}M0,${f(-q)}V${f(q)}` + (r() > .5 ? `M${f(-q * .7)},${f(-q * .7)}L${f(q * .7)},${f(q * .7)}M${f(-q * .7)},${f(q * .7)}L${f(q * .7)},${f(-q * .7)}` : ''));
    if (t === 5) o = L(`M0,${f(-h * .85)}L${f(q * .85)},0L0,${f(h * .85)}L${f(-q * .85)},0Z` + (r() > .4 ? `M0,${f(-h * .4)}V${f(h * .4)}` : `M${f(-q * .4)},0H${f(q * .4)}`));
    if (t === 6) o = L(`M0,${f(h * .9)}V${f(-h * .85)}M${f(-q * .7)},${f(-h * .3)}L0,${f(-h * .85)}L${f(q * .7)},${f(-h * .3)}` + (r() > .5 ? `M${f(-q * .6)},${f(h * .45)}H${f(q * .6)}` : ''));
    if (t === 7) o = L(`M${f(-q)},${f(h * .85)}V${f(-h * .2)}L0,${f(-h * .85)}L${f(q)},${f(-h * .2)}V${f(h * .85)}` + (r() > .5 ? `M0,${f(h * .1)}V${f(h * .85)}` : `M${f(-q * .45)},${f(h * .3)}H${f(q * .45)}`));
    if (t === 8) { const k = 2 + Math.floor(r() * 4); o = L(Array.from({ length: k }, (_, i) => `M${f((i - (k - 1) / 2) * s * .17)},${f(-h * .55)}V${f(h * .55)}`).join('')); }
    if (t === 9) o = L(`M${f(-q)},${f(h * .7)}Q${f(-q)},${f(-h * .9)} 0,${f(-h * .9)}Q${f(q)},${f(-h * .9)} ${f(q)},${f(h * .7)}M${f(-q * .45)},${f(h * .7)}V${f(-h * .15)}M0,${f(h * .7)}V${f(-h * .35)}M${f(q * .45)},${f(h * .7)}V${f(-h * .15)}`);
    if (t === 10) o = L(`M0,${f(h * .9)}V${f(-h * .1)}M0,${f(-h * .9)}C${f(q * 1.3)},${f(-h * .5)} ${f(q * .9)},${f(h * .1)} 0,${f(h * .25)}C${f(-q * .9)},${f(h * .1)} ${f(-q * 1.3)},${f(-h * .5)} 0,${f(-h * .9)}`);
    if (t === 11) o = L(`M${f(-q * 1.1)},${f(h * .6)}L${f(-q * .35)},${f(-h * .6)}L${f(q * .2)},${f(h * .15)}L${f(q * .6)},${f(-h * .3)}L${f(q * 1.1)},${f(h * .6)}Z`) + (r() > .5 ? `<circle cx="${f(q * .6)}" cy="${f(-h * .72)}" r="${f(s * .06)}" fill="${c}"/>` : '');
    return o;
  }
  // 'lin': a skeleton and one to three additions on a 3 by 4 grid
  const X = [-w, 0, w], Y = [-h * .88, -h * .3, h * .3, h * .88], sk = Math.floor(r() * 8); let d = '';
  if (sk === 0) d = `M0,${f(Y[0])}V${f(Y[3])}`;
  if (sk === 1) d = `M${f(X[0])},${f(Y[3])}L0,${f(Y[0])}L${f(X[2])},${f(Y[3])}`;
  if (sk === 2) d = `M${f(X[0])},${f(Y[0])}L0,${f(Y[1])}L${f(X[2])},${f(Y[0])}M0,${f(Y[1])}V${f(Y[3])}`;
  if (sk === 3) d = `M0,${f(Y[0])}V${f(Y[2])}M${f(X[0])},${f(Y[3])}L0,${f(Y[2])}L${f(X[2])},${f(Y[3])}`;
  if (sk === 4) d = `M${f(X[0])},${f(Y[0])}V${f(Y[3])}M${f(X[2])},${f(Y[0])}V${f(Y[3])}`;
  if (sk === 5) d = `M${f(X[0])},${f(Y[0])}H${f(X[2])}M0,${f(Y[0])}V${f(Y[3])}`;
  if (sk === 6) d = `M0,${f(Y[1])}V${f(Y[3])}`;
  if (sk === 7) d = `M${f(X[0])},${f(Y[0])}L${f(X[2])},${f(Y[3])}M${f(X[2])},${f(Y[0])}L${f(X[0])},${f(Y[3])}`;
  let ex = sk === 6 ? `<circle cx="0" cy="${f((Y[0] + Y[1]) / 2 - s * .02)}" r="${f(s * .17)}" fill="none" stroke="${c}" stroke-width="${f(sw)}"/>` : '';
  const used = new Set(), n = 1 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { let m = Math.floor(r() * 9); while (used.has(m)) m = (m + 1) % 9; used.add(m);
    if (m === 0) d += `M${f(X[0])},${f(Y[1])}H${f(X[2])}`;
    if (m === 1) d += `M${f(X[0])},${f(Y[2])}H${f(X[2])}`;
    if (m === 2) d += `M${f(X[0] * .6)},${f(Y[2] - s * .14)}H${f(X[2] * .6)}M${f(X[0] * .6)},${f(Y[2] + s * .04)}H${f(X[2] * .6)}`;
    if (m === 3) d += `M${f(X[0])},${f(Y[3])}H${f(X[2])}`;
    if (m === 4) d += `M${f(X[0])},${f(Y[0])}Q0,${f(Y[1] + s * .12)} ${f(X[2])},${f(Y[0])}`;
    if (m === 5) d += `M${f(X[0])},${f(Y[2])}L${f(X[0] * .3)},${f(Y[1])}M${f(X[2])},${f(Y[2])}L${f(X[2] * .3)},${f(Y[1])}`;
    if (m === 6) ex += `<circle cx="${f(pick([X[0], X[2]]) * .9)}" cy="${f(pick([Y[1], Y[2]]))}" r="${f(s * .055)}" fill="${c}"/>`;
    if (m === 7) d += `M${f(X[2] * .1)},${f(Y[2])}L${f(X[2])},${f(Y[1] + s * .05)}`;
    if (m === 8) d += `M${f(X[0])},${f(Y[0])}H${f(X[2])}`; }
  return L(d) + ex;
}
function signRow(kind, n, x, y, o = {}) {
  const s = o.s || 90, gap = o.gap || s * (kind === 'wedge' ? 1.25 : .92), c = o.c || 'var(--ink)', hot = o.hot || 'var(--hot)', lit = o.lit || [], isLit = typeof lit === 'function' ? lit : i => lit.includes(i), dim = o.dim ?? (o.lit ? .3 : 1); let out = '';
  for (let i = 0; i < n; i++) { const sd = (o.seed || 1) * 131 + i * 17, px = x + (o.back ? -i : i) * gap + gap / 2, a = o.words ? (o.words[i] ? `fade ${o.words[i]} .18` : '') : o.at != null ? `fade ${sgA(o.at, i * (o.each ?? .06))} .2` : '';
    out += `<g transform="translate(${px.toFixed(1)},${y})"><g ${A(a)}><g opacity="${isLit(i) && !o.litAt ? 0 : dim}">${sign(kind, sd, s, c)}</g>${isLit(i) ? `<g ${A(o.litAt ? `fade ${sgA(o.litAt, (o.litEach ?? 0) * i)} .25` : '')}>${sign(kind, sd, s, hot)}</g>` : ''}</g></g>`; }
  return out;
}
function signBlock(kind, rows, cols, x, y, o = {}) {
  const s = o.s || 90, lead = o.lead || s * 1.42, lit = o.lit, f = typeof lit === 'function' ? lit : lit ? (r, c) => lit.some(p => p[0] === r && p[1] === c) : null; let out = '';
  for (let r = 0; r < rows; r++) out += signRow(kind, typeof cols === 'function' ? cols(r) : cols, x, y + r * lead, { ...o, seed: (o.seed || 1) + r * 29, lit: f ? (c => f(r, c)) : undefined, dim: o.dim ?? (f ? .3 : 1), at: o.at != null ? sgA(o.at, r * (o.rowEach ?? .12)) : undefined });
  return out;
}
function spiral(n, cx, cy, R, o = {}) {
  const turns = o.turns || 3.2, s = o.s || 60, c = o.c || 'var(--ink)', hot = o.hot || 'var(--hot)', lit = o.lit || [], isLit = typeof lit === 'function' ? lit : i => lit.includes(i), kind = o.kind || 'pic', dur = o.dur ?? 2;
  const rad = t => R - s * .72 - t * (R - s * 1.05), ang = t => -Math.PI / 2 + t * turns * 2 * Math.PI; // t from 0 (rim) to 1 (centre)
  // equal steps along the line: walk the curve
  const N = 900, pts = [], len = [0]; for (let i = 0; i <= N; i++) { const t = i / N; pts.push([cx + Math.cos(ang(t)) * rad(t), cy + Math.sin(ang(t)) * rad(t)]); if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); }
  let out = o.disc ? `<circle cx="${cx + (o.dx ?? 14)}" cy="${cy + (o.dy ?? 20)}" r="${R}" fill="${o.edge || '#8E5A30'}"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${o.disc}"/>` : '', line = ''; if (o.line !== 0) { const rl = t => rad(t) + s * .68; line = 'M' + Array.from({ length: 220 }, (_, i) => { const t = i / 219; return `${(cx + Math.cos(ang(t)) * rl(t)).toFixed(1)},${(cy + Math.sin(ang(t)) * rl(t)).toFixed(1)}`; }).join('L'); out += `<path d="${line}" fill="none" stroke="${c}" stroke-width="${Math.max(2.5, s * .05)}" opacity=".45" stroke-linecap="round" ${A(o.at != null ? `draw ${o.at} ${dur}` : '')}/>`; }
  for (let i = 0; i < n; i++) { const L0 = (i + .5) / n * len[N] * .97; let k = len.findIndex(v => v >= L0); if (k < 0) k = N; const t = k / N, [px, py] = pts[k], rot = ang(t) * 180 / Math.PI + 90, sd = (o.seed || 1) * 97 + i * 23, sz = s * (1 - t * .22);
    out += `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${rot.toFixed(1)})"><g ${A(o.at != null ? `fade ${sgA(o.at, i / n * dur)} .2` : '')}><g opacity="${isLit(i) && !o.litAt ? 0 : (o.dim ?? (o.lit ? .3 : 1))}">${sign(kind, sd, sz, c)}</g>${isLit(i) ? `<g ${A(o.litAt ? `fade ${o.litAt} .25` : '')}>${sign(kind, sd, sz, hot)}</g>` : ''}</g></g>`; }
  return out;
}
function tablet(x, y, w, h, o = {}) {
  const r = SG((o.seed || 3) * 53), c = o.c || '#C98B52', edge = o.edge || '#8E5A30', rule = o.rule || '#7A4A26', j = () => (r() - .5) * Math.min(w, h) * .035, n = o.lines ?? 5;
  const pts = [[0, h * .06], [w * .05, 0], [w * .34, h * .012], [w * .66, -h * .008], [w * .95, h * .01], [w, h * .07], [w * 1.012, h * .36], [w * .992, h * .68], [w, h * .94], [w * .95, h], [w * .62, h * .99], [w * .3, h * 1.012], [w * .05, h * .995], [0, h * .93], [-w * .012, h * .62], [w * .008, h * .3]].map(p => [+(p[0] + j()).toFixed(1), +(p[1] + j()).toFixed(1)]);
  const d = blob(pts, .12), lines = Array.from({ length: Math.max(0, n - 1) }, (_, i) => { const yy = h * (i + 1) / n; return `<path d="M${(w * .04).toFixed(0)},${(yy + j()).toFixed(1)}Q${(w * .5).toFixed(0)},${(yy + j() * 1.6).toFixed(1)} ${(w * .96).toFixed(0)},${(yy + j()).toFixed(1)}" fill="none" stroke="${rule}" stroke-width="${o.rw || 4}" opacity=".5" stroke-linecap="round"/>`; }).join('');
  const crack = o.crack ? `<path d="M${(w * .62).toFixed(0)},-4l${(-w * .05).toFixed(0)},${(h * .2).toFixed(0)}l${(w * .07).toFixed(0)},${(h * .16).toFixed(0)}l${(-w * .04).toFixed(0)},${(h * .22).toFixed(0)}" fill="none" stroke="${o.bgc || 'var(--bg)'}" stroke-width="7" stroke-linejoin="round"/>` : '';
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0} ${w / 2} ${h / 2})"><g ${A(o.a)}><path d="${d}" fill="${edge}" transform="translate(${o.dx ?? 14},${o.dy ?? 18})"/><path d="${d}" fill="${c}"/>${lines}${crack}${o.inner || ''}</g></g>`;
}
function seal(x, y, s, o = {}) {
  const c = o.c || '#E9E1CF', ink = o.ink || '#3B2A1E', edge = o.edge || '#B9AE96', m = o.print ? -1 : 1, n = o.n ?? 5, q = s / 2;
  const beast = `<path d="M${-q * .62},${q * .62}V${q * .2}C${-q * .7},${-q * .02} ${-q * .5},${-q * .12} ${-q * .2},${-q * .1}H${q * .22}L${q * .4},${-q * .34}L${q * .66},${-q * .3}L${q * .58},${-q * .06}L${q * .42},${q * .02}V${q * .62}H${q * .28}V${q * .26}H${-q * .34}V${q * .62}Z" fill="${ink}"/><path d="M${q * .5},${-q * .32}Q${q * .62},${-q * .62} ${q * .86},${-q * .56}" fill="none" stroke="${ink}" stroke-width="${s * .035}" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0})"><g ${A(o.a)}><rect x="${-q + s * .05}" y="${-q + s * .07}" width="${s}" height="${s}" rx="${s * .07}" fill="${edge}"/><rect x="${-q}" y="${-q}" width="${s}" height="${s}" rx="${s * .07}" fill="${c}"/><g transform="scale(${m},1)">${signRow('pic', n, -q * .86, -q * .58, { s: s * .2, gap: q * 1.72 / n, seed: o.seed || 5, c: ink })}<g transform="translate(0,${q * .22})">${beast}</g></g></g></g>`;
}
function khipu(x, y, w, h, o = {}) {
  const r = SG((o.seed || 9) * 71), n = o.n || 14, cols = o.cols || [o.c || '#E9DFC8', '#C8A064', '#8A5A33', '#B9432E'], sw = o.sw || 9; let out = `<path d="M${x},${y}Q${x + w / 2},${y + h * .05} ${x + w},${y - h * .01}" fill="none" stroke="${cols[0]}" stroke-width="${sw * 1.9}" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) { const px = x + w * (.04 + .92 * i / (n - 1)), py = y + h * .05 * Math.sin(Math.PI * (px - x) / w) * 1 + 2, L = h * (.55 + r() * .42), sway = (r() - .5) * w * .05, col = cols[Math.floor(r() * cols.length)], k = 1 + Math.floor(r() * 3); let knots = '';
    for (let g = 0; g < k; g++) { const t0 = .22 + g * .26 + r() * .06, m = 1 + Math.floor(r() * 4); for (let q = 0; q < m; q++) { const t = t0 + q * .035; if (t < .96) knots += `<ellipse cx="${(px + sway * t * t).toFixed(1)}" cy="${(py + L * t).toFixed(1)}" rx="${sw * 1.05}" ry="${sw * .72}" fill="${col}"/>`; } }
    out += `<g ${A(o.at != null ? `grow ${sgA(o.at, i * (o.each ?? .05))} .5` : '')} data-o="50% 0%"><path d="M${px.toFixed(1)},${py.toFixed(1)}Q${(px + sway * .2).toFixed(1)},${(py + L * .5).toFixed(1)} ${(px + sway).toFixed(1)},${(py + L).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>${knots}</g>`; }
  return out;
}
function cipher(text, x, y, o = {}) {
  const cols = o.cols || 12, cell = o.cell || 70, c = o.c || 'var(--ink)', hot = o.hot || 'var(--hot)', lit = o.lit || [], isLit = typeof lit === 'function' ? lit : i => lit.includes(i), ch = [...text.replace(/\s/g, '')], dim = o.dim ?? (o.lit ? .38 : 1); let out = '';
  ch.forEach((t, i) => { const px = x + (i % cols) * cell + cell / 2, py = y + Math.floor(i / cols) * cell * (o.lead || 1.12) + cell * .72, on = isLit(i), a = o.at != null ? `fade ${sgA(o.at, i * (o.each ?? .015))} .15` : '';
    out += `<g ${A(a)}><text x="${px}" y="${py}" text-anchor="middle" font-size="${(cell * .78).toFixed(0)}" fill="${c}" opacity="${on && !o.litAt ? 0 : dim}" style="font-weight:${o.w || 700};font-stretch:${o.fs || 87}%">${t}</text>${on ? `<text x="${px}" y="${py}" text-anchor="middle" font-size="${(cell * .78).toFixed(0)}" fill="${hot}" style="font-weight:800;font-stretch:${o.fs || 87}%" ${A(o.litAt ? `fade ${sgA(o.litAt, (o.litEach ?? 0) * i)} .2` : '')}>${t}</text>` : ''}</g>`; });
  return out;
}
function leaf(x, y, w, h, o = {}) {
  const r = SG((o.seed || 4) * 37), c = o.c || '#F3E9D2', ink = o.ink || '#3A2A1E', n = o.lines ?? 9, m = w * .1, top = h * (o.top ?? .12), lead = (h - top - h * .1) / n; let ls = '';
  for (let i = 0; i < n; i++) { const yy = top + lead * (i + .5), end = w - m - (i === n - 1 ? w * (.2 + r() * .3) : r() * w * .08);
    if (o.kind === 'lin' || o.kind === 'pic') { const k = Math.floor((end - m) / (lead * .62)); ls += signRow(o.kind, k, m, yy, { s: lead * .62, gap: lead * .62, seed: (o.seed || 4) + i * 7, c: ink, lit: o.lit ? (j => o.lit(i, j)) : undefined, hot: o.hot, litAt: o.litAt, dim: o.dim }); }
    else { let d = '', px = m; while (px < end - lead * .4) { const wl = lead * (.9 + r() * 1.9); d += `M${px.toFixed(0)},${yy.toFixed(1)}`; for (let q = px; q < Math.min(px + wl, end); q += lead * .3) d += `q${(lead * .075).toFixed(1)},${(-(lead * (.18 + r() * .34))).toFixed(1)} ${(lead * .15).toFixed(1)},0t${(lead * .15).toFixed(1)},0`; px += wl + lead * .36; }
      ls += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${Math.max(2.5, lead * .085).toFixed(1)}" stroke-linecap="round" opacity=".82"/>`; } }
  const fold = o.fold ? `<path d="M0,${(h * .5).toFixed(0)}H${w}" stroke="${ink}" stroke-width="3" opacity=".14"/>` : '';
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0} ${w / 2} ${h / 2})"><g ${A(o.a)}><path d="M${w * .02},${h * .015}L${w},0L${w * .985},${h}L0,${h * .99}Z" fill="#0002" transform="translate(12,16)"/><path d="M${w * .02},${h * .015}L${w},0L${w * .985},${h}L0,${h * .99}Z" fill="${c}"/>${fold}${ls}${o.inner || ''}</g></g>`;
}
const lens = (x, y, r, o = {}) => `<g transform="translate(${x},${y})"><g ${A(o.a)}><circle r="${r}" fill="${o.glass || '#ffffff'}" opacity="${o.go ?? .28}"/><circle r="${r}" fill="none" stroke="${o.c || 'var(--ink)'}" stroke-width="${(r * .13).toFixed(1)}"/><path d="M${(r * .78).toFixed(1)},${(r * .78).toFixed(1)}L${(r * 1.75).toFixed(1)},${(r * 1.75).toFixed(1)}" stroke="${o.c || 'var(--ink)'}" stroke-width="${(r * .24).toFixed(1)}" stroke-linecap="round"/><path d="M${(-r * .55).toFixed(1)},${(-r * .3).toFixed(1)}A${(r * .65).toFixed(1)},${(r * .65).toFixed(1)} 0 0 1 ${(-r * .1).toFixed(1)},${(-r * .62).toFixed(1)}" fill="none" stroke="#fff" stroke-width="${(r * .07).toFixed(1)}" stroke-linecap="round" opacity=".8"/></g></g>`;
const codeKey = (x, y, s, o = {}) => { const c = o.c || 'var(--hot)', u = s / 10; return `<g transform="translate(${x},${y}) rotate(${o.rot || 0})"><g ${A(o.a)}><circle cx="${-3 * u}" cy="0" r="${2.1 * u}" fill="none" stroke="${c}" stroke-width="${1.1 * u}"/><path d="M${-.9 * u},0H${5.2 * u}M${3.1 * u},0V${1.9 * u}M${4.6 * u},0V${2.4 * u}" fill="none" stroke="${c}" stroke-width="${1.1 * u}" stroke-linecap="square"/></g></g>`; };
const padlock = (x, y, s, o = {}) => { const c = o.c || 'var(--ink)', b = o.bar || c, u = s / 10; return `<g transform="translate(${x},${y})"><g ${A(o.a)}><g ${A(o.openAt ? `move ${o.openAt} .35 0 ${-1.6 * u}; turn ${o.openAt}~0.25 .35 -24` : '')} data-o="85% 100%"><path d="M${-2.6 * u},${-.4 * u}V${-3 * u}A${2.6 * u},${2.6 * u} 0 0 1 ${2.6 * u},${-3 * u}V${-.4 * u}" fill="none" stroke="${b}" stroke-width="${1.15 * u}" stroke-linecap="round"/></g><rect x="${-4.2 * u}" y="${-.6 * u}" width="${8.4 * u}" height="${6.4 * u}" rx="${.8 * u}" fill="${c}"/><circle cx="0" cy="${2 * u}" r="${.85 * u}" fill="${o.hole || 'var(--bg)'}"/><path d="M0,${2 * u}V${4 * u}" stroke="${o.hole || 'var(--bg)'}" stroke-width="${.7 * u}" stroke-linecap="round"/></g></g>`; };
const readMeter = (x, y, w, part, o = {}) => { const h = o.h || 46, c = o.c || 'var(--ink)', hot = o.hot || 'var(--hot)', lb = o.labels || ['read', 'not read'], fs = o.size || 34, at = o.at || '+0.2';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity=".16"/><rect x="${x}" y="${y}" width="${(w * part).toFixed(1)}" height="${h}" fill="${hot}" ${A(`growx ${at} .9`)} data-o="0% 50%"/>` + T(lb[0], x, y - fs * .45, fs, hot, `fade ${at} .3`) + T(lb[1], x + w, y - fs * .45, fs, c, `fade ${at} .3`, 'text-anchor="end" opacity=".6"'); };
function tally(n, x, y, o = {}) { // rings for hundreds, bars for tens (stacked in fives), strokes for ones (in a row)
  const s = o.s || 60, c = o.c || 'var(--ink)', sw = s * .14, H = Math.floor(n / 100), Tn = Math.floor(n % 100 / 10), U = n % 10; let px = x, out = '', k = 0; const a = () => A(o.at != null ? `fade ${sgA(o.at, k++ * (o.each ?? .05))} .15` : '');
  for (let i = 0; i < H; i++) { out += `<circle cx="${px + s * .32}" cy="${y}" r="${s * .3}" fill="none" stroke="${c}" stroke-width="${sw}" ${a()}/>`; px += s * .86; }
  if (H) px += s * .1;
  if (Tn) { const colsN = Math.ceil(Tn / 2), top = Math.ceil(Tn / 2); for (let i = 0; i < Tn; i++) { const row = i < top ? 0 : 1, col = row ? i - top : i, yy = Tn > 1 ? y + (row ? s * .2 : -s * .2) : y; out += `<path d="M${px + col * s * .66},${yy}h${s * .5}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" ${a()}/>`; } px += colsN * s * .66 + s * .12; }
  for (let i = 0; i < U; i++) { out += `<path d="M${px + s * .07},${y - s * .38}v${s * .76}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" ${a()}/>`; px += s * .3; }
  return out;
}
const soundwave = (x, y, s, o = {}) => Array.from({ length: o.n || 3 }, (_, i) => { const r = s * (.35 + i * .3); return `<path d="M${(x + r * .7).toFixed(1)},${(y - r * .7).toFixed(1)}A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(x + r * .7).toFixed(1)},${(y + r * .7).toFixed(1)}" fill="none" stroke="${o.c || 'var(--hot)'}" stroke-width="${(s * .13).toFixed(1)}" stroke-linecap="round" ${A(o.at != null ? `fade ${sgA(o.at, i * .09)} .15` : '')}/>`; }).join('');
