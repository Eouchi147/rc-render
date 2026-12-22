// fmt-atlas.js (batch 18, Lost Worlds): the atlas and field-notebook look for the formats
// LF "Lost and Found", AC "Found by Accident" and CT "By the Numbers". Global: ATLAS. Palettes: LOOK.LF, LOOK.AC, LOOK.CT.
// Every piece returns a string. "svg" pieces go inside svg(...); "html" pieces are added to a scene's html directly.
LOOK.LF = [
  { bg: '#EFE4CC', ink: '#1D2A2E', hot: '#D9482B', cap: '#16211F', capink: '#F5ECD7', m1: '#C9B48A', m2: '#3E6B66', land: '#D8C39A', sea: '#2F5D62' },   // parchment and sea green
  { bg: '#10262E', ink: '#F0E7D2', hot: '#F2A541', cap: '#081920', capink: '#F0E7D2', m1: '#C7B58D', m2: '#2B5560', land: '#C7B58D', sea: '#17404B' },   // night atlas
  { bg: '#E9D8BE', ink: '#2A1A14', hot: '#1F7A6D', cap: '#2A1A14', capink: '#F3E7D0', m1: '#B5643C', m2: '#7B8F6A', land: '#D2B48C', sea: '#4E7F86' },   // terracotta, verdigris for the hot colour
  { bg: '#16301F', ink: '#EFE8D0', hot: '#FF8A3D', cap: '#0C1F14', capink: '#EFE8D0', m1: '#3E7B4D', m2: '#B7A26B', land: '#2B5A3A', sea: '#0F3B46' },   // forest
];
LOOK.AC = [
  { bg: '#F4E7C5', ink: '#1E1B16', hot: '#E0452B', cap: '#1E1B16', capink: '#F8EFD6', m1: '#D9B25F', m2: '#2F6F73', land: '#E2CC98', sea: '#2F6F73' },   // mustard paper
  { bg: '#1B2A41', ink: '#F3ECDC', hot: '#FFC145', cap: '#0F1A2B', capink: '#F3ECDC', m1: '#C8553D', m2: '#5B8E7D', land: '#C9B892', sea: '#16233A' },   // blueprint navy
  { bg: '#E6EFE4', ink: '#17251C', hot: '#D9541E', cap: '#17251C', capink: '#EEF5EA', m1: '#8DAA7B', m2: '#B98B4E', land: '#C5D3B2', sea: '#5E8C8A' },   // field green
  { bg: '#F1DCD0', ink: '#2B1B1F', hot: '#0E6E8C', cap: '#2B1B1F', capink: '#F8EAE1', m1: '#C97B63', m2: '#6B4E57', land: '#DDBFA8', sea: '#3F7C8C' },   // clay pink, blue for the hot colour
];
LOOK.CT = [
  { bg: '#121417', ink: '#F4F1E8', hot: '#FFB000', cap: '#F4F1E8', capink: '#121417', caphot: '#C2410C', m1: '#2C3138', m2: '#8892A0', land: '#3A4048', sea: '#1A1D22' },   // black and amber
  { bg: '#F3EEE2', ink: '#14110F', hot: '#E23D28', cap: '#14110F', capink: '#F3EEE2', m1: '#D8CDB5', m2: '#5F6B73', land: '#D8CDB5', sea: '#5F7F8C' },   // ledger paper
  { bg: '#0E3B43', ink: '#F0F4EC', hot: '#F6C453', cap: '#072A30', capink: '#F0F4EC', m1: '#357A82', m2: '#D9E5D6', land: '#C8C09A', sea: '#0E3B43' },   // deep teal
];
const ATLAS = (() => {
  const a = x => x ? ` data-a="${x}"` : ''; let cid = 0;
  // lostFound(lost, found, o) html: two years, each counting up to its date, and the gap between them on a bracket.
  // o: {x, y, size, at1, at2 ('@word' for each year), l1, l2 (tags, default Lost / Found), c1, c2, unit ('years'), gap: false to hide, era ('' | ' CE' | ' BCE' suffix text)}
  function lostFound(lost, found, o = {}) { const x = o.x ?? 56, y = o.y ?? 300, size = o.size ?? 250, at1 = o.at1 || '+0.1', at2 = o.at2 || '+1.2', h = size * .8, y2 = y + 62 + h + 70, gx = x + size * 2.05;
    return chip(o.l1 || 'Lost', x, y, { at: at1, c: o.c1 || 'var(--ink)', ink: 'var(--bg)' }) + num(Math.max(0, lost - 90), lost, x - 6, y + 62, size, { at: at1, year: 1, c: o.c1, suf: o.era || '' }) +
      chip(o.l2 || 'Found', x, y2, { at: at2, c: o.c2 || 'var(--hot)', ink: 'var(--bg)' }) + num(Math.max(0, found - 70), found, x - 6, y2 + 62, size, { at: at2, year: 1, c: o.c2 || 'var(--hot)' }) +
      (o.gap === false ? '' : svg(P(`M${gx},${y + 62 + h * .45}h56V${y2 + 62 + h * .45}h-56`, o.c1 || 'var(--ink)', 7, `draw ${at2}~0.25 .6`)) + num(0, Math.abs(found - lost), gx + 82, (y + y2) / 2 + 62 + h * .45 - size * .31, size * .52, { at: at2 + '~0.5', c: o.c1 }) + tx(o.unit || 'years', gx + 86, (y + y2) / 2 + 62 + h * .45 + size * .2, size * .2, { k: 'n i', at: at2 + '~0.6', c: o.c1 })); }
  // rail(events, o) html: a vertical dated line; each stop lands when its word is said. events: [{y: '1362', t: 'one line' | [lines], at: '@word', hot: 1}]
  // o: {x, y, h, size (year size), ts (text size), c, hot, at (when the line starts drawing), d}
  function rail(ev, o = {}) { const x = o.x ?? 110, y = o.y ?? 330, h = o.h ?? 900, size = o.size ?? 110, ts = o.ts ?? 44, n = ev.length, step = n > 1 ? h / (n - 1) : 0, c = o.c || 'var(--ink)', hot = o.hot || 'var(--hot)';
    return svg(P(`M${x},${y - 40}V${y + h + 40}`, c, 6, `draw ${o.at || '+0'} ${o.d || 1.2}`, 'opacity=".5"') + ev.map((e, i) => C(x, y + i * step, e.hot ? 22 : 16, e.hot ? hot : c, `pop ${e.at || '+0.2'} .4`)).join('')) +
      ev.map((e, i) => tx(e.y, x + 56, y + i * step - size * .5, size, { k: 'c', at: e.at || '+0.2', c: e.hot ? hot : c }) + (e.t ? tx(e.t, x + 60, y + i * step + size * .48, ts, { k: 'n i', at: (e.at || '+0.2') + '~0.15', c, lh: 1.08 }) : '')).join(''); }
  // method(title, line, o) html: the "found by" card: a tag, a square for a drawing, a title and one line. Put the drawing in o.icon (SVG string, drawn around o.ix, o.iy = the square's centre).
  // o: {x, y, w, h, tag ('Found by'), at, c (card ground), ink, icon}; returns the card; .ix/.iy of the default square: x + h / 2, y + h / 2
  function method(title, line, o = {}) { const x = o.x ?? 56, y = o.y ?? 860, w = o.w ?? 968, h = o.h ?? 330, at = o.at || '+0.2', c = o.c || 'var(--m2)', ink = o.ink || 'var(--bg)';
    return box(x, y, w, h, c, `wr ${at} .5`, { z: 2 }) + box(x, y, h, h, 'rgba(0,0,0,.18)', `fade ${at}~0.2 .3`, { z: 2 }) + (o.icon ? svg(G(o.icon, `pop ${at}~0.3 .5`), { z: 3 }) : '') +
      chip(o.tag || 'Found by', x + h + 36, y + 34, { at: at + '~0.2', c: 'var(--hot)', ink: 'var(--bg)', size: 28 }) + tx(title, x + h + 32, y + 96, o.size || 84, { k: 'c', at: at + '~0.3', c: ink }) + (line ? tx(line, x + h + 36, y + 96 + [].concat(title).length * (o.size || 84) * .94 + 22, 40, { k: 'n i', at: at + '~0.45', c: ink, lh: 1.1 }) : ''); }
  // big(from, to, unit, meaning, o) html: a number that counts, its unit, and what it means. For CT and for any hero figure.
  // o: {x, y, size, at, dec, idx ('2 of 5'), c, cu (unit colour), year: 1, suf, d}
  function big(from, to, unit, meaning, o = {}) { const x = o.x ?? 50, y = o.y ?? 250, size = o.size ?? 330, at = o.at || '+0.1';
    return (o.idx ? chip(o.idx, x + 6, y - 66, { at, line: 1, size: 28 }) : '') + num(from, to, x, y, size, { at, dec: o.dec, c: o.c || 'var(--hot)', year: o.year, suf: o.suf, d: o.d }) +
      (unit ? tx(unit, x + 8, y + size * .86, Math.round(size * .3), { k: 'c', at: at + '~0.25', c: o.cu }) : '') + (meaning ? tx(meaning, x + 12, y + size * .86 + (unit ? size * .3 * [].concat(unit).length + 26 : 10), o.ms || 52, { k: 'n i', at: at + '~0.4', lh: 1.1 }) : ''); }
  // wipe(before, after, o) html: two full-frame layers; `before` is wiped away left to right at o.at, a bright scan bar rides the edge. Jungle off, water off, legend off.
  // o: {at, d (seconds), bar (colour), z}. Inside each layer use kit pieces as usual.
  function wipe(before, after, o = {}) { const at = o.at || '+1', d = o.d || 1.5;
    return `<div class="lay" style="z-index:${o.z ?? 1}">${after}</div><div class="lay" style="z-index:${(o.z ?? 1) + 1}" data-a="wo ${at} ${d}">${before}</div><div style="left:-22px;top:0;width:14px;height:1920px;background:${o.bar || 'var(--hot)'};z-index:${(o.z ?? 1) + 2};box-shadow:0 0 40px 12px ${o.bar || 'var(--hot)'}" data-a="fade ${at} .1; move ${at} ${d} 1110 0; fadeo ${at}~${(d - .05).toFixed(2)} .1"></div>`; }
  // fadeTo(a, b, at, d) html: layer a fades out while layer b fades in (legend to map, guess to fact).
  const fadeTo = (A0, B0, at = '+1', d = .6, z = 1) => `<div class="lay" style="z-index:${z}" data-a="fadeo ${at} ${d}">${A0}</div><div class="lay" style="z-index:${z + 1}" data-a="fade ${at} ${d}">${B0}</div>`;
  // plate(x, y, w, h, o) svg: an atlas frame around a map or drawing: double rule, corner ticks, a caption underneath. o: {c, cap ('PLATE II · THE BAY'), at, sw}
  function plate(x, y, w, h, o = {}) { const c = o.c || 'var(--ink)', t = 26, at = o.at || '+0';
    return P(`M${x},${y}h${w}v${h}h${-w}z`, c, o.sw || 5, `draw ${at} .9`) + P(`M${x - 12},${y - 12}h${w + 24}v${h + 24}h${-w - 24}z`, c, 1.5, `fade ${at}~0.3 .4`) +
      P([[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => `M${px - t},${py}h${t * 2}M${px},${py - t}v${t * 2}`).join(''), c, 3, `fade ${at}~0.4 .3`) +
      (o.cap ? T(o.cap, x, y + h + 52, 30, c, `fade ${at}~0.5 .4`, 'letter-spacing="2.5" opacity=".8"') : ''); }
  // compass(x, y, s, o) svg: a north arrow. o: {c, hot, at}
  const compass = (x, y, s = 1, o = {}) => `<g transform="translate(${x},${y}) scale(${s})"><g${a(o.a ?? `fade ${o.at || '+0.4'} .4`)}><circle r="46" fill="none" stroke="${o.c || 'var(--ink)'}" stroke-width="3"/><path d="M0,-70L16,0H-16Z" fill="${o.hot || 'var(--hot)'}"/><path d="M0,70L16,0H-16Z" fill="${o.c || 'var(--ink)'}" opacity=".55"/><text x="0" y="-84" font-size="34" text-anchor="middle" fill="${o.c || 'var(--ink)'}">N</text></g></g>`;
  // measure(x0, y0, x1, y1, label, o) svg: a dashed dimension line with end ticks and a label at its middle ("6.5 km", "15 minutes on foot"). o: {c, at, size, side (-1 puts the label on the other side), halo, w}
  function measure(x0, y0, x1, y1, label, o = {}) { const c = o.c || 'var(--hot)', at = o.at || '+0.3', dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, t = 20, side = o.side || 1, size = o.size || 54, mx = (x0 + x1) / 2 + nx * side * (size * .7), my = (y0 + y1) / 2 + ny * side * (size * .7);
    const wipeK = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 'wr' : 'wl') : (dy >= 0 ? 'wd' : 'wu');
    return `<path d="M${x0},${y0}L${x1},${y1}" fill="none" stroke="${c}" stroke-width="${o.w || 7}" stroke-dasharray="20 14" data-a="${wipeK} ${at} .7"/>` + P(`M${x0 + nx * t},${y0 + ny * t}L${x0 - nx * t},${y0 - ny * t}M${x1 + nx * t},${y1 + ny * t}L${x1 - nx * t},${y1 - ny * t}`, c, o.w || 7, `fade ${at} .3`) +
      (label ? `<text x="${mx.toFixed(1)}" y="${(my + size * .34).toFixed(1)}" font-size="${size}" fill="${o.ink || c}" text-anchor="middle"${o.halo ? ` paint-order="stroke" stroke="${o.halo}" stroke-width="${Math.round(size * .24)}" stroke-linejoin="round"` : ''} style="font-stretch:75%;font-weight:800" data-a="fade ${at}~0.5 .3">${label}</text>` : ''); }
  // dots(n, o) svg: a field of n dots that fills in (one dot per building, coin, person; pass n already divided, at most about 1,200). o: {x, y, w, r, gap, c, at, d, cols, wipe ('wd' top down, 'wr' left to right)}
  function dots(n, o = {}) { const x = o.x ?? 60, y = o.y ?? 700, w = o.w ?? 960, r = o.r ?? 9, gap = o.gap ?? 8, cols = o.cols || Math.floor(w / (2 * r + gap)); let d = '';
    for (let i = 0; i < n; i++) { const cx = x + r + (i % cols) * (2 * r + gap), cy = y + r + Math.floor(i / cols) * (2 * r + gap); d += `M${cx - r},${cy}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0`; }
    return `<path d="${d}" fill="${o.c || 'var(--hot)'}" data-a="${o.wipe || 'wd'} ${o.at || '+0.2'} ${o.d || 1.2}"/>`; }
  // figure(x, y, h, c, o) svg: a standing person for scale, feet at (x, y), h pixels tall (so 1.7 m). No face.
  const figure = (x, y, h = 200, c = 'var(--ink)', o = {}) => { const s = h / 200; return `<g transform="translate(${x},${y}) scale(${s})"><g${a(o.a)}><circle cx="0" cy="-182" r="18" fill="${c}"/><path d="M-26,-156Q0,-168 26,-156L32,-78H20L16,0H2L0,-66L-2,0H-16L-20,-78H-32Z" fill="${c}"/></g></g>`; };
  // canopy(x, y, w, h, o) svg: a forest seen from above (for the lidar reveal: put it in the `before` layer of wipe). o: {seed, c: [three greens], n}
  function canopy(x, y, w, h, o = {}) { const save = seedN; seed(o.seed || 11); const cs = o.c || ['#1F4A2C', '#2F6B3C', '#3F8549'], n = o.n || Math.round(w * h / 5200), ds = ['', '', ''];
    for (let i = 0; i < n; i++) { const cx = x + rnd() * w, cy = y + rnd() * h, r = 34 + rnd() * 52, k = Math.floor(rnd() * 3); ds[k] += `M${(cx - r).toFixed(0)},${cy.toFixed(0)}a${r.toFixed(0)},${(r * .92).toFixed(0)} 0 1 0 ${(2 * r).toFixed(0)},0a${r.toFixed(0)},${(r * .92).toFixed(0)} 0 1 0 ${(-2 * r).toFixed(0)},0`; }
    seedN = save; const id = 'at' + (++cid); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g${a(o.a)}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cs[0]}"/>${ds.map((d, k) => `<path d="${d}" fill="${cs[k]}" opacity="${k ? .9 : 1}"/>`).join('')}</g></g>`; }
  // lidar(x, y, w, h, o) svg: bare-earth laser relief in grey hillshade: many small house platforms, plus features you name.
  // o: {seed, n (platforms), rot (their common bearing in degrees), base, light, dark, feat: [{k: 'pyramid'|'plaza'|'court'|'causeway'|'reservoir'|'mound', x, y, s, x2, y2, a}], a}
  function lidar(x, y, w, h, o = {}) { const save = seedN; seed(o.seed || 5); const base = o.base || '#7C837E', li = o.light || '#D3D8D0', dk = o.dark || '#3C423F', rot = o.rot ?? 14;
    const sh = (d, f, an, tr = '') => `<g${tr ? ` transform="${tr}"` : ''}><g${a(an)}><path d="${d}" fill="${dk}" transform="translate(7,8)"/><path d="${d}" fill="${li}" transform="translate(-4,-5)"/><path d="${d}" fill="${f || '#9AA19B'}"/></g></g>`;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`; // soft rolling ground
    for (let i = 0; i < 9; i++) { const cx = x + rnd() * w, cy = y + rnd() * h, r = 160 + rnd() * 260; s += `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r * .6).toFixed(0)}" fill="${i % 2 ? li : dk}" opacity=".10"/>`; }
    let d = ''; const n = o.n ?? 70, avoid = (o.feat || []).map(f => [f.x, f.y, (f.s || 1) * 150]);
    for (let i = 0; i < n; i++) { const cx = x + 30 + rnd() * (w - 60), cy = y + 30 + rnd() * (h - 60), pw = 22 + rnd() * 40, phh = 16 + rnd() * 30, an = (rot + (rnd() - .5) * 16) * Math.PI / 180, co = Math.cos(an), si = Math.sin(an);
      if (avoid.some(([ax, ay, ar]) => Math.hypot(cx - ax, cy - ay) < ar)) continue; const c = [[-pw, -phh], [pw, -phh], [pw, phh], [-pw, phh]].map(([px, py]) => `${(cx + px * co - py * si).toFixed(0)},${(cy + px * si + py * co).toFixed(0)}`); d += `M${c.join('L')}Z`; }
    s += sh(d, '#959C96', o.pa);
    for (const f of o.feat || []) { const k = f.s || 1, R = `rotate(${f.rot ?? rot} ${f.x} ${f.y})`, sq = (r) => `M${f.x - r},${f.y - r}h${2 * r}v${2 * r}h${-2 * r}z`;
      if (f.k === 'pyramid') s += [110, 78, 48, 22].map((r, i) => sh(sq(r * k), ['#8F9690', '#A2A9A2', '#B6BCB5', '#CDD2CB'][i], f.a, R)).join('');
      else if (f.k === 'plaza') s += sh(sq(120 * k), '#8A918B', f.a, R) + `<g transform="${R}"><path d="${sq(104 * k)}" fill="${base}"${a(f.a)}/></g>`;
      else if (f.k === 'court') s += sh(`M${f.x - 34 * k},${f.y - 90 * k}h${22 * k}v${180 * k}h${-22 * k}zM${f.x + 12 * k},${f.y - 90 * k}h${22 * k}v${180 * k}h${-22 * k}z`, '#ABB1AA', f.a, R);
      else if (f.k === 'causeway') { const dx = f.x2 - f.x, dy = f.y2 - f.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L * 13 * k, ny = dx / L * 13 * k; s += sh(`M${f.x + nx},${f.y + ny}L${f.x2 + nx},${f.y2 + ny}L${f.x2 - nx},${f.y2 - ny}L${f.x - nx},${f.y - ny}Z`, '#A7ADA6', f.a); }
      else if (f.k === 'reservoir') s += `<g${a(f.a)}><ellipse cx="${f.x + 5}" cy="${f.y + 6}" rx="${120 * k}" ry="${70 * k}" fill="${li}"/><ellipse cx="${f.x}" cy="${f.y}" rx="${120 * k}" ry="${70 * k}" fill="${f.c || '#4E6E78'}"/></g>`;
      else if (f.k === 'mound') s += sh(`M${f.x - 70 * k},${f.y}a${70 * k},${52 * k} 0 1 0 ${140 * k},0a${70 * k},${52 * k} 0 1 0 ${-140 * k},0`, '#A2A9A2', f.a); }
    seedN = save; const id = 'at' + (++cid); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g${a(o.a)}>${s}</g></g>`; }
  // callout(x, y, text, o) svg: a short label with a leader line ending in a small ring on the thing (for plans and relief). o: {dx, dy (label offset), c, ink, size, at, halo, anchor}
  function callout(x, y, text, o = {}) { const dx = o.dx ?? 120, dy = o.dy ?? -90, c = o.c || 'var(--hot)', size = o.size || 46, at = o.at || '+0.3', L = [].concat(text), anc = o.anchor || (dx < 0 ? 'end' : 'start');
    return `<g><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${c}" stroke-width="6" data-a="pop ${at} .35"/>` + P(`M${x + Math.sign(dx) * 9},${y + Math.sign(dy) * 9}L${x + dx},${y + dy}`, c, 5, `draw ${at}~0.1 .3`) +
      L.map((l, i) => `<text x="${x + dx + (dx < 0 ? -12 : 12)}" y="${y + dy + size * .34 + i * size * 1.02 - (dy < 0 ? (L.length - 1) * size * 1.02 : 0)}" font-size="${size}" fill="${o.ink || 'var(--ink)'}" text-anchor="${anc}"${o.halo ? ` paint-order="stroke" stroke="${o.halo}" stroke-width="${Math.round(size * .24)}" stroke-linejoin="round"` : ''} style="font-stretch:75%;font-weight:800" data-a="fade ${at}~0.25 .3">${l}</text>`).join('') + '</g>'; }
  return { lostFound, rail, method, big, wipe, fadeTo, plate, compass, measure, dots, figure, canopy, lidar, callout };
})();
