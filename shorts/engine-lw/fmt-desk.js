// fmt-desk.js (batch 18, Lost Worlds). Formats JI "Just In", FK "Your Call", POV "Last Day". Global: DESK.
// Every piece returns an HTML or SVG string like the kit's own pieces (see shorts/lw/KIT-desk.md for arguments and examples).
// Pieces marked (svg) go inside svg(...); the others are placed straight into a scene's html.
const DESK = (() => {
  const LK = (typeof LOOK !== 'undefined') ? LOOK : (window.LOOK = window.LOOK || {});
  document.head.insertAdjacentHTML('beforeend', '<style>.dk>*{position:absolute}.dkc{font-stretch:75%;font-weight:800}</style>');
  // ---- palettes: pal: DESK.look('JI', 0). Extra keys (m1, m2, s1..s3, sea, land, ash, night, ok) are for the film's own drawing.
  LK.JI = [
    { name: 'paper', bg: '#EFEAE0', ink: '#15202B', hot: '#D9432B', cap: '#15202B', capink: '#F4EFE6', caphot: '#FF8A6B', m1: '#C9D3DA', m2: '#8A9BA8', ok: '#1F8A5B' },
    { name: 'night', bg: '#0F1C2B', ink: '#EEF2F5', hot: '#FFB02E', cap: '#F3EDE1', capink: '#0F1C2B', caphot: '#C2410C', m1: '#1F3550', m2: '#6F8BA6', ok: '#5AD39A' },
    { name: 'mint', bg: '#E2EDE7', ink: '#10261F', hot: '#E4572E', cap: '#10261F', capink: '#EAF4EF', caphot: '#FF9A7A', m1: '#B9D2C7', m2: '#5E8A78', ok: '#167A52' },
    { name: 'stone', bg: '#DAD7CF', ink: '#1E1B18', hot: '#2D5BFF', cap: '#1E1B18', capink: '#F2EFE8', caphot: '#9DB7FF', m1: '#BDB8AC', m2: '#7B766B', ok: '#1F8A5B' }];
  LK.FK = [
    { name: 'court', bg: '#1B1530', ink: '#F5EFE0', hot: '#FFC53D', cap: '#F5EFE0', capink: '#1B1530', caphot: '#B4380F', s1: '#E4572E', s2: '#2FA8A0', s3: '#9B7BFF' },
    { name: 'ballot', bg: '#F1EBDD', ink: '#1A1A1A', hot: '#E0362C', cap: '#1A1A1A', capink: '#F7F2E6', caphot: '#FF8A70', s1: '#1E5AA8', s2: '#B8770A', s3: '#2E7D5B' },
    { name: 'deep', bg: '#062A30', ink: '#E8F3EE', hot: '#FFB02E', cap: '#E8F3EE', capink: '#062A30', caphot: '#B4380F', s1: '#E2703F', s2: '#59B5C9', s3: '#B8C24A' },
    { name: 'clay', bg: '#2A1A14', ink: '#F6EAD9', hot: '#FF7A3D', cap: '#F6EAD9', capink: '#2A1A14', caphot: '#B4380F', s1: '#D7A54A', s2: '#6FA8A0', s3: '#D06A8C' }];
  LK.POV = [
    { name: 'aegean', bg: '#BFE3EE', ink: '#0E2A3A', hot: '#E4502A', cap: '#0E2A3A', capink: '#F2F7F8', caphot: '#FF9A7A', sea: '#1E7FA3', land: '#EADFC8', land2: '#C9B994', ash: '#3A3532', night: '#141A22' },
    { name: 'tropic', bg: '#F4D9A6', ink: '#2B1708', hot: '#D63A1E', cap: '#2B1708', capink: '#FBEBCF', caphot: '#FF9A6B', sea: '#1F8A8A', land: '#C98B4B', land2: '#9A6230', ash: '#3B2E28', night: '#1A1210' },
    { name: 'north', bg: '#C9D6DC', ink: '#14222B', hot: '#D9432B', cap: '#14222B', capink: '#EDF2F4', caphot: '#FF8A6B', sea: '#4E7A8C', land: '#8E9A7B', land2: '#66735A', ash: '#3A3E42', night: '#11181D' },
    { name: 'ember', bg: '#F0C9A0', ink: '#2A120B', hot: '#E8491A', cap: '#2A120B', capink: '#FBE3CC', caphot: '#FF9A6B', sea: '#7A4A3A', land: '#B9774B', land2: '#8A5230', ash: '#2E2320', night: '#140B08' }];
  const look = (fmt, i = 0) => ({ ...LK[fmt][i % LK[fmt].length] });
  // ---- small shared things
  const up = s => String(s).toUpperCase(), arr = v => [].concat(v ?? []);
  const wrap = (s, n = 22) => { const out = ['']; for (const w of String(s).split(/\s+/)) { if (out.at(-1) && (out.at(-1) + ' ' + w).length > n) out.push(w); else out[out.length - 1] = (out.at(-1) + ' ' + w).trim(); } return out; };
  const HOLD = '<rect x="-3000" y="-3000" width="7000" height="7000" fill="#000" fill-opacity="0"/>', org = (x, y) => `data-o="${x + 3000}px ${y + 3000}px"`; // a group that turns about any frame point
  const label = (t, x, y, o = {}) => tx(up(t), x, y, o.size || 32, { k: 's', at: o.at ?? '+-0.4', ls: '.14em', c: o.c, z: o.z ?? 5, op: o.op, r: o.r });
  const chipF = (t, x, y, o = {}) => `<div class="t s" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': (o.size || 30) + 'px', background: o.bg || 'var(--ink)', color: o.c || 'var(--bg)', padding: '9px 16px 10px', 'letter-spacing': '.08em', 'text-transform': 'uppercase', 'line-height': 1, 'z-index': o.z ?? 6, 'white-space': 'nowrap', transform: o.rot ? `rotate(${o.rot}deg)` : null })}"${A(o.a || `fade ${o.at ?? '+-0.3'} .2`)}>${t}</div>`;
  // the kit's own badge, chip, stamp and ask (kit.js) when they are there; a plain stand-in otherwise, so this file never throws
  const kChip = (...a) => (typeof chip === 'function' ? chip(...a) : chipF(a[0], a[1], a[2], { bg: a[3]?.c, c: a[3]?.ink, size: a[3]?.size, at: a[3]?.at }));
  const kBadge = (series, code, o = {}) => typeof badge === 'function' ? badge(series, code, o) : chipF(series, o.x ?? 56, o.y ?? 160, { bg: o.c || 'var(--hot)', c: o.ink || 'var(--bg)', size: 34, z: 9 });
  const kStamp = (text, x, y, o = {}) => typeof stamp === 'function' ? stamp(text, x, y, o) : `<div class="t c" style="${st({ left: x + 'px', top: y + 'px', 'font-size': (o.size || 92) + 'px', color: o.c || 'var(--hot)', border: `8px solid ${o.c || 'var(--hot)'}`, padding: '6px 26px 14px', 'text-transform': 'uppercase', transform: `rotate(${o.rot ?? -7}deg)`, 'z-index': 8, 'line-height': 1 })}"${A(`pop ${o.at ?? '+0.3'} .3`)}>${arr(text).join('<br>')}</div>`;
  const kAsk = (lines, o = {}) => typeof ask === 'function' ? ask(lines, o) : tx(arr(lines), o.x ?? 56, (o.y ?? 560) + 78, o.size ?? 118, { k: 'c', at: o.at || '+0.15', c: o.c });
  const count = o => `<div class="t ${o.k || 'c'}" style="${st({ left: o.r != null ? null : (o.x ?? 56) + 'px', right: o.r != null ? o.r + 'px' : null, top: o.y + 'px', 'font-size': o.size + 'px', color: o.c, 'z-index': o.z ?? 4, 'line-height': .8 })}" data-a="fade ${o.at || '+0'} .15; count ${o.at || '+0'} ${o.d || 1.1} ${o.from ?? 0} ${o.to} ${o.dec || 0} ${o.year ? 1 : 0}">${o.pre || ''}<span data-n></span>${o.suf || ''}</div>`;
  const tick = (x, y, s, c, a) => P(`M${x - 26 * s},${y}l${18 * s},${20 * s}l${36 * s},${-44 * s}`, c, 11 * s, a);   // (svg)

  // ================================================================= JI "Just In"
  // dateline: the opening slab. when: 'January 2026' or ['January', '2026'].
  const dateline = (o = {}) => { const x = o.x ?? 56, y = o.y ?? 172, at = o.at ?? '+-0.5', W = arr(o.when), size = o.size || 190, kw = o.kw ?? 404;
    return svg(F(`M-10,${y - 20}H${x + kw}L${x + kw - 46},${y + 84}H-10Z`, 'var(--hot)', `left ${at} .5 -700`) + P(`M${x},${y + 196}H${o.rule ?? 1024}`, 'var(--ink)', 5, `draw ${at} .7`) + P(`M${x},${y + 208}H${o.rule ?? 1024}`, 'var(--ink)', 2, `draw ${at} .9`), { z: 2 }) +
      tx(up(o.kicker || 'Just in'), x, y - 2, 76, { k: 'c', at, c: o.kc || 'var(--bg)', ls: '.03em', z: 5 }) + tx(o.verb || 'Announced', x + 4, y + 116, 54, { k: 'n i', at }) +
      tx(W, x - 4, y + 236, size, { k: 'c', at: o.wat || at, lh: .86 }) + (o.place ? tx(arr(o.place), x + 4, y + 236 + W.length * size * .86 + 34, o.psize || 58, { k: 'n i', at: o.pat || '+0.2', lh: 1.1 }) : ''); };
  // ledger: rows [{c: 'claim' | [lines], at, m: 'ok' | 'q' | 'wait' | 'no', note: 'word' | [lines], mat}] under the heads Claimed / Checked
  const ledger = o => { const x = o.x ?? 56, y = o.y ?? 430, w = o.w ?? 968, split = x + w * (o.split ?? .6), rh = o.rowH ?? 172, ink = 'var(--ink)', okc = o.ok || '#1F8A5B', heads = o.heads || ['Claimed', 'Checked']; let s = '', h = '';
    s += P(`M${x},${y + 56}H${x + w}`, ink, 5, '') + P(`M${split},${y - 6}V${y + 56 + rh * o.rows.length}`, ink, 2, '', 'opacity=".4"');
    h += label(heads[0], x, y, { size: 34 }) + label(heads[1], split + 26, y, { size: 34 });
    o.rows.forEach((r, i) => { const ry = y + 56 + rh * i, L = arr(r.c), N = arr(r.note), mat = r.mat || r.at, mx = split + 76, my = ry + rh / 2, cs = r.size || (L.length > 1 ? 58 : 70);
      s += P(`M${x},${ry + rh}H${x + w}`, ink, 2, '', 'opacity=".28"');
      h += tx(L, x, ry + (rh - L.length * cs * .98) / 2 - 4, cs, { k: 'c', at: r.at, lh: .98 });
      if (r.m === 'ok') s += tick(mx, my, 1.3, okc, `draw ${mat} .35`);
      else if (r.m === 'no') s += P(`M${mx - 30},${my - 30}l60,60M${mx + 30},${my - 30}l-60,60`, 'var(--hot)', 12, `draw ${mat} .3`);
      else if (r.m === 'q') s += T('?', mx - 32, my + 46, 132, 'var(--hot)', `pop ${mat} .4`, 'class="dkc"');
      else if (r.m === 'wait') s += C(mx, my, 32, 'none', `pop ${mat} .4`, `stroke="var(--hot)" stroke-width="9" stroke-dasharray="15 11"`);
      if (N.length) h += tx(N, mx + 66, my - N.length * 21 - 4, 37, { k: 'n i', at: mat, lh: 1.12 }); });
    return svg(s) + h; };
  // source: who announced it (and how): a press-tag with a hot spine
  const source = o => { const x = o.x ?? 56, y = o.y, at = o.at ?? '+-0.3', L = arr(o.who), size = o.size || 62, h = 52 + L.length * size + 16;
    return svg(F(`M${x},${y}h14v${h}h-14z`, 'var(--hot)', `grow ${at} .4`, 'data-o="50% 0"')) + label(o.how || 'Announced by', x + 38, y + 2, { at, op: .7, size: 30 }) + tx(L, x + 36, y + 46, size, { k: 'c', at, lh: 1 }); };
  // settle: "what would settle it": an inverted card with empty boxes still to be ticked. lines: [{t, at}] or strings
  const settle = o => { const x = o.x ?? 0, y = o.y ?? 520, w = o.w ?? 980, at = o.at ?? '+-0.3', L = o.lines.map(l => typeof l === 'string' ? { t: l } : l), lh = o.lineH || 132, h = 118 + L.length * lh + 26, px = Math.max(56, x + 56); let s = '', t = '';
    L.forEach((l, i) => { const yy = y + 118 + i * lh, la = l.at || `+${(.3 + i * .25).toFixed(2)}`, T2 = arr(l.t); s += P(`M${px},${yy + 8}h60v60h-60z`, 'var(--bg)', 6, `draw ${la} .4`); t += tx(T2, px + 92, yy + (T2.length > 1 ? -12 : 6), T2.length > 1 ? 52 : 64, { k: 'c', at: la, c: 'var(--bg)', z: 6, lh: 1 }); });
    return svg(F(`M${x - 10},${y}H${x + w}L${x + w - 70},${y + h}H${x - 10}Z`, 'var(--ink)', `left ${at} .55 -1100`) + s, { z: 3 }) + label(o.head || 'What would settle it', px, y + 40, { at, c: 'var(--hot)', size: 34, z: 6 }) + t; };
  // caution: an honest stripe, hatched, not alarming
  let uid = 0;
  const caution = (o = {}) => { const id = 'dkh' + (++uid), x = o.x ?? -10, y = o.y ?? 1170, w = o.w ?? 820, h = o.h ?? 96, at = o.at ?? '+-0.3', c = o.c || 'var(--hot)';
    return svg(`<defs><pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="8" height="26" fill="${c}"/></pattern></defs>` +
      G(F(`M${x},${y}H${x + w}L${x + w - 44},${y + h}H${x}Z`, o.plate || 'var(--bg)') + F(`M${x},${y}H${x + w}L${x + w - 44},${y + h}H${x}Z`, `url(#${id})`, '', 'opacity=".3"') + F(`M${x},${y}H${x + w}l-4,9H${x}Z`, c) + F(`M${x},${y + h - 9}H${x + w - 40}l-4,9H${x}Z`, c), `left ${at} .5 -${w + 80}`), { z: 5 }) +
      tx(up(o.text || 'Not yet peer reviewed'), o.tx ?? 56, y + h / 2 - (o.size || 46) * .56, o.size || 46, { k: 'c', at, ls: '.04em', z: 6, c: o.tc || 'var(--ink)' }); };

  // ================================================================= FK "Your Call"
  // side: one side as the hero of its own scene. s: {n, name, line: [...], c}
  const side = (s, o = {}) => { const y = o.y ?? 330, h = o.h ?? 640, at = o.at ?? '+-0.4', c = s.c || 'var(--hot)', L = arr(s.line), N = arr(s.name), ns = o.nsize || (Math.max(...N.map(n => n.length)) > 11 ? 112 : 142), tc = o.tc || 'var(--bg)';
    return svg(F(`M150,${y}H1090V${y + h}H40Z`, c, `left ${at} .6 1150`), { z: 2 }) + tx(String(s.n), 44, y - 232, 560, { k: 'c', at, c: o.nc || 'var(--ink)', lh: .8, z: 3 }) +
      tx(N, 72, y + 268, ns, { k: 'c', at: o.nat || at, c: tc, z: 5, lh: .9 }) + (L.length ? tx(L, 78, y + 268 + N.length * ns * .9 + 30, o.lsize || 58, { k: 'n i', at: o.lat || '+0.5', c: tc, z: 5, lh: 1.14 }) : ''); };
  // sides: the three sides stacked, each arriving on its word. list: [{n, name, line, c, at}]
  const sides = (list, o = {}) => { const x = o.x ?? 56, y = o.y ?? 440, rh = o.rowH ?? 250, gap = o.gap ?? 22, step = o.step ?? 36; let s = '', h = '';
    list.forEach((d, i) => { const yy = y + i * (rh + gap), at = d.at || `+${(.1 + i * .18).toFixed(2)}`, xo = x + i * step, L = arr(d.line), ns = o.nsize || (d.name.length > 12 ? 84 : 104);
      s += F(`M${xo + 40},${yy}H1090V${yy + rh}H${xo}Z`, d.c, `left ${at} .55 1150`);
      h += tx(String(d.n), xo + 62, yy + rh / 2 - 122, 236, { k: 'c', at, c: 'var(--bg)', lh: 1, z: 5 }) + tx(d.name, xo + 212, yy + (L.length ? rh / 2 - ns * .5 - L.length * 26 : rh / 2 - ns * .56), ns, { k: 'c', at, c: 'var(--bg)', z: 5 }) +
        (L.length ? tx(L, xo + 216, yy + rh / 2 + ns * .5 - L.length * 26 + 12, 42, { k: 'n i', at, c: 'var(--bg)', lh: 1.1, z: 5 }) : ''); });
    return svg(s, { z: 2 }) + h; };
  // field (svg): a triangle with a side at each corner and the prize as a token pulled about. moves: [{to: 1 | 2 | 3 | 0 (centre), at, d, k}]
  const field = (list, o = {}) => { const cx = o.cx ?? 540, cy = o.cy ?? 800, R = o.R ?? 330, ink = o.c || 'var(--ink)', V = [-90, 30, 150].map(a => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)]); let cur = [cx, cy], acts = [], s = '';
    (o.moves || []).forEach(m => { const k = m.k ?? .6, t = m.to ? [mix(cx, V[m.to - 1][0], k), mix(cy, V[m.to - 1][1], k)] : [cx, cy]; acts.push(`move ${m.at} ${m.d || .6} ${Math.round(t[0] - cur[0])} ${Math.round(t[1] - cur[1])}`); cur = t; });
    s += P('M' + V.map(v => v.map(n => n.toFixed(0)).join(',')).join('L') + 'Z', ink, 6, o.draw === false ? '' : 'draw +-0.2 .9', 'opacity=".55"') + V.map(v => P(`M${cx},${cy}L${v[0].toFixed(0)},${v[1].toFixed(0)}`, ink, 2, '', 'stroke-dasharray="6 16" opacity=".5"')).join('');
    list.forEach((d, i) => { const [vx, vy] = V[i], at = d.at || '+-0.3', top = i === 0, r = o.r ?? 74; s += G(C(vx, vy, r, d.c) + T(String(d.n), vx, vy + r * .42, r * 1.25, 'var(--bg)', '', 'class="dkc" text-anchor="middle"'), `pop ${at} .45`) +
        T(d.name, i === 1 ? Math.min(vx + r * .2, 1010) : i === 2 ? Math.max(vx - r * .2, 70) : vx + r + 26, top ? vy + 16 : vy + r + 62, o.nsize || 56, ink, `fade ${at} .3`, `class="dkc" text-anchor="${i === 1 ? 'end' : 'start'}"`); });
    const tok = o.token ? o.token(cx, cy) : C(cx, cy, 52, 'var(--hot)') + C(cx, cy, 34, 'none', '', 'stroke="var(--bg)" stroke-width="6"') + C(cx, cy, 10, 'var(--bg)');
    return s + G(tok, acts.join('; ')); };
  // stands: where it stands today
  const stands = o => { const x = o.x ?? 56, y = o.y ?? 860, at = o.at ?? '+-0.3', L = arr(o.lines), ds = o.dsize || 128, D = arr(o.date);
    return svg(F(`M-10,${y}H${x + 500}L${x + 458},${y + 92}H-10Z`, 'var(--hot)', `left ${at} .5 -760`), { z: 2 }) + label(o.head || 'Where it stands', x, y + 26, { at, c: 'var(--bg)', size: 38, z: 5 }) +
      tx(D, x - 2, y + 128, ds, { k: 'c', at: o.dat || at, lh: .9 }) + (L.length ? tx(L, x + 4, y + 128 + D.length * ds * .9 + 26, o.size || 58, { k: 'n i', at: o.lat || '+0.4', lh: 1.14 }) : ''); };
  // vote: the closing card of every FK film, above the captions
  const vote = (list, o = {}) => { const x = o.x ?? 56, y = o.y ?? 176, at = o.at ?? '+-0.4', rh = o.rowH ?? 176, H = arr(o.head || ['Your', 'call.']), hs = o.hsize || 216, y0 = y + H.length * hs * .84 + 56; let h = '', s = '';
    h += tx(H, x - 4, y, hs, { k: 'c', at, lh: .84 });
    list.forEach((d, i) => { const yy = y0 + i * rh, a2 = d.vat || `${o.rat || '+0.35'}~${(i * .2).toFixed(2)}`, ns = d.name.length > 16 ? 72 : d.name.length > 11 ? 88 : 104;
      s += F(`M${x},${yy}h148v148h-148z`, d.c, `pop ${a2} .4`); h += tx(String(d.n), x + 46, yy + 6, 146, { k: 'c', at: a2, c: 'var(--bg)', z: 5, lh: 1 }) + tx(d.name, x + 184, yy + 74 - ns * .56, ns, { k: 'c', at: a2 }); });
    h += tx(o.hint || 'Comment 1, 2 or 3', x + 4, y0 + list.length * rh + 2, 62, { k: 'n i', at: o.hat || '+1.3', c: 'var(--hot)' });
    return svg(s, { z: 2 }) + h; };

  // ================================================================= POV "Last Day"
  // sky: full-frame gradients that change state on a word. stages: [{top, bot, at, d}] (the first shows from frame one)
  const sky = (stages, o = {}) => stages.map((g, i) => box(0, 0, 1080, o.h ?? 1920, `linear-gradient(180deg,${g.top} 0%,${g.bot} ${g.stop || 72}%)`, i ? `fade ${g.at} ${g.d || 1.4}` : '', { z: 0 })).join('');
  // sun: a sun (or moon) that travels an arc about a pivot. moves: [{at, d, deg}] (clockwise positive)
  const sun = o => { const r = o.r ?? 90, c = o.c || '#FFD25A', acts = (o.moves || []).map(m => `turn ${m.at} ${m.d || 1.6} ${m.deg}`).join('; '), [px, py] = o.pivot || [540, 1500];
    return svg(G(HOLD + (o.glow === false ? '' : C(o.x, o.y, r * 2.2, c, '', 'opacity=".14"') + C(o.x, o.y, r * 1.55, c, '', 'opacity=".22"')) + C(o.x, o.y, r, c) + (o.moon ? C(o.x + r * .42, o.y - r * .2, r * .86, o.moon) : ''), acts, org(px, py)), { z: o.z ?? 1 }); };
  // clock: an analogue clock whose hands run to given times on words. start: [h, m]; moves: [{at, d, to: [h, m]}]
  const clock = o => { const { x, y } = o, r = o.r ?? 150, ink = o.c || 'var(--ink)', [h0, m0] = o.start, mins = (h, m) => h * 60 + m; let cur = mins(h0, m0), ha = [], ma = [];
    (o.moves || []).forEach(m => { const d = mins(...m.to) - cur; ha.push(`turn ${m.at} ${m.d || 1.2} ${(d * .5).toFixed(1)}`); ma.push(`turn ${m.at} ${m.d || 1.2} ${d * 6}`); cur += d; });
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180, r1 = r * (i % 3 ? .86 : .76); return `M${(x + Math.sin(a) * r1).toFixed(1)},${(y - Math.cos(a) * r1).toFixed(1)}L${(x + Math.sin(a) * r * .93).toFixed(1)},${(y - Math.cos(a) * r * .93).toFixed(1)}`; }).join('');
    const hand = (deg, len, w, c, acts) => { const a = deg * Math.PI / 180; return G(HOLD + P(`M${x},${y}L${(x + Math.sin(a) * len).toFixed(1)},${(y - Math.cos(a) * len).toFixed(1)}`, c, w), acts, org(x, y)); };
    return svg(C(x, y, r, o.face || 'var(--bg)', '', `stroke="${ink}" stroke-width="${o.sw || 10}"`) + P(ticks, ink, 6) + hand((h0 % 12) * 30 + m0 * .5, r * .5, 16, ink, ha.join('; ')) + hand(m0 * 6, r * .76, 10, o.hot || 'var(--hot)', ma.join('; ')) + C(x, y, 13, ink), { z: o.z ?? 4, a: o.a }); };
  // hour: time labels that replace each other on words. list: [{t: 'Morning', at}]
  const hour = (list, o = {}) => list.map((d, i) => tx(d.t, o.x ?? 56, o.y ?? 172, o.size || 110, { k: o.k || 'c', c: o.c, z: 6, r: o.r, a: `fade ${d.at ?? '+-0.3'} .25${list[i + 1] ? `; fadeo ${list[i + 1].at} .2` : ''}` })).join('');
  // town (svg): a street of simple houses along a ground line. kind: 'flat' (Aegean blocks) | 'gable'. a: e.g. 'hit @shake 1.2'
  const town = (o = {}) => { const y = o.y ?? 1100, c = o.c || '#EADFC8', c2 = o.c2 || '#C9B994', wc = o.win || '#3B4A55'; seed(o.seedN || 5); let x = o.x0 ?? -30, s = '';
    while (x < (o.x1 ?? 1110)) { const w = 96 + rnd() * 150, h = (o.hmin ?? 120) + rnd() * ((o.hmax ?? 340) - (o.hmin ?? 120)), two = rnd() > .5, n = Math.max(1, Math.floor((h - 70) / 105));
      s += F(`M${x.toFixed(0)},${y}v${-h.toFixed(0)}h${w.toFixed(0)}v${h.toFixed(0)}z`, c) + F(`M${(x + w * .74).toFixed(0)},${y}v${-h.toFixed(0)}h${(w * .26).toFixed(0)}v${h.toFixed(0)}z`, c2);
      if (o.kind === 'gable') s += F(`M${(x - 8).toFixed(0)},${(y - h).toFixed(0)}l${(w / 2 + 8).toFixed(0)},${(-w * .36).toFixed(0)}l${(w / 2 + 8).toFixed(0)},${(w * .36).toFixed(0)}z`, o.roof || c2);
      else if (two) { const w2 = w * (.42 + rnd() * .25), h2 = 46 + rnd() * 80; s += F(`M${(x + 6).toFixed(0)},${(y - h).toFixed(0)}v${-h2.toFixed(0)}h${w2.toFixed(0)}v${h2.toFixed(0)}z`, c) + F(`M${(x + 6 + w2 * .72).toFixed(0)},${(y - h).toFixed(0)}v${-h2.toFixed(0)}h${(w2 * .28).toFixed(0)}v${h2.toFixed(0)}z`, c2); }
      for (let k = 0; k < n; k++) { const wy = y - h + 28 + k * 100; s += F(`M${(x + w * .16).toFixed(0)},${wy.toFixed(0)}h24v38h-24z`, wc) + (w > 150 ? F(`M${(x + w * .44).toFixed(0)},${wy.toFixed(0)}h24v38h-24z`, wc) : ''); }
      x += w + (rnd() > .7 ? 12 + rnd() * 34 : -2); }
    return G(s, o.a, o.o || ''); };
  // ashfall: the air fills, the light goes, the ground rises. {at, d, n, c, ground: y of the old ground line, dark}
  const ashfall = (o = {}) => { const at = o.at || '+1', n = o.n ?? 70, c = o.c || '#3A3532', d = o.d || 3; seed(o.seedN || 9); let s = '';
    for (let i = 0; i < n; i++) { const off = (rnd() * (o.spread ?? 3)).toFixed(2); s += C((rnd() * 1080).toFixed(0), (-40 - rnd() * 500).toFixed(0), (4 + rnd() * 9).toFixed(1), c, `fade ${at}~${off} .1; fall ${at}~${off} ${(1.8 + rnd() * 1.8).toFixed(2)} ${(rnd() * 140 - 70).toFixed(0)} ${((o.to ?? 1700) + rnd() * 500).toFixed(0)} 0`); }
    return box(0, 0, 1080, 1920, o.dark || 'rgba(20,16,14,.5)', `fade ${at} ${d}`, { z: o.zd ?? 1 }) + svg(s, { z: o.z ?? 6 }) + (o.ground ? svg(F(`M-10,${o.ground}H1090V1940H-10Z`, c, `grow ${at}~0.4 ${d}`, 'data-o="50% 100%"'), { z: o.zg ?? 5 }) : ''); };
  // here: "you are here" on a plan or a scene
  const here = (x, y, o = {}) => { const c = o.c || 'var(--hot)', at = o.at ?? '+-0.3', left = o.side === 'l', lx = x + (left ? -64 : 64);
    return svg(C(x, y, 46, 'none', '', `stroke="${c}" stroke-width="7" data-l="pulse 5"`) + C(x, y, 16, c, `pop ${at} .4`) + P(`M${x},${y}L${lx},${y - 78}`, c, 5, `draw ${at} .3`), { z: 6 }) +
      chipF(o.label ?? 'You are here', left ? 0 : lx - 8, y - 126, { r: left ? 1080 - lx - 8 : null, bg: c, c: o.tc || '#fff', at, size: o.size || 34, z: 7 }); };
  // plan (svg): a town plan of irregular blocks. skip: [[i, j]] leaves squares open
  const plan = (o = {}) => { const x = o.x ?? 120, y = o.y ?? 420, w = o.w ?? 840, h = o.h ?? 700, nx = o.nx ?? 5, ny = o.ny ?? 6, c = o.c || 'var(--ink)', gap = o.gap ?? 13; seed(o.seedN || 3); let s = '';
    const g = Array.from({ length: nx + 1 }, (_, i) => Array.from({ length: ny + 1 }, (_, j) => [x + w * i / nx + (i % nx ? (rnd() - .5) * w / nx * .5 : 0), y + h * j / ny + (j % ny ? (rnd() - .5) * h / ny * .5 : 0)]));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const op = ((o.op ?? .9) * (.62 + rnd() * .38)).toFixed(2), dl = (rnd() * .7).toFixed(2); if ((o.skip || []).some(k => k[0] === i && k[1] === j)) continue;
      const q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], mx = q.reduce((a, p) => a + p[0], 0) / 4, my = q.reduce((a, p) => a + p[1], 0) / 4;
      s += F('M' + q.map(p => [(p[0] + Math.sign(mx - p[0]) * gap).toFixed(0), (p[1] + Math.sign(my - p[1]) * gap).toFixed(0)].join(',')).join('L') + 'Z', c, o.each ? `fade ${o.each}~${dl} .3` : '', `opacity="${op}"`); }
    return `<g transform="rotate(${o.rot ?? -8} ${x + w / 2} ${y + h / 2})">` + G(s, o.a) + '</g>'; };
  // proof: the evidence in the ground: an ash layer over a floor, then what the dig found. items: [{t: 'No bodies' | [lines], at}]
  const proof = o => { const x = o.x ?? 56, y = o.y ?? 520, w = o.w ?? 968, at = o.at ?? '+-0.3', soil = o.soil || '#7A5C3E', ash = o.ash || '#B9B2A6', rh = o.rowH ?? 128; seed(o.seedN || 21); let h = '', s = '';
    h += label(o.head || 'In the ground', x, y, { at, size: 34 });
    s += F(`M${x},${y + 58}h${w}v86h${-w}z`, ash, `growx ${at} .7`, 'data-o="0 50%"') + F(`M${x},${y + 144}h${w}v40h${-w}z`, soil, `growx ${at} .7`, 'data-o="0 50%"');
    for (let i = 0; i < 26; i++) s += C((x + 20 + rnd() * (w - 40)).toFixed(0), (y + 68 + rnd() * 66).toFixed(0), (2 + rnd() * 5).toFixed(1), 'var(--ink)', `fade ${at}~0.5 .4`, 'opacity=".28"');
    if (o.tag) h += tx(o.tag, x + 18, y + 80, 36, { k: 'n i', at: `${at}~0.5`, c: o.tagc || '#1B1714', z: 5 });
    o.items.forEach((d, i) => { const yy = y + 226 + i * rh, L = arr(d.t), ia = d.at || `+${(.5 + i * .3).toFixed(2)}`, cs = d.size || (L.length > 1 ? 58 : 74);
      s += F(`M${x},${yy + 12}h46v46h-46z`, 'var(--hot)', `pop ${ia} .35`); h += tx(L, x + 76, yy + (L.length > 1 ? -12 : -4), cs, { k: 'c', at: ia, lh: .98 }); });
    return svg(s) + h; };
  // you: a line of second-person text with You and Your in the hot colour
  const you = (lines, x, y, size, o = {}) => tx(arr(lines).map(l => l.replace(/\b(You|Your)\b/g, '<span style="color:var(--hot)">$1</span>')), x, y, size, o);

  return { look, wrap, label, chip: kChip, badge: kBadge, stamp: kStamp, ask: kAsk, count, tick, dateline, ledger, source, settle, caution, side, sides, field, stands, vote, sky, sun, clock, hour, town, ashfall, here, plan, proof, you };
})();
