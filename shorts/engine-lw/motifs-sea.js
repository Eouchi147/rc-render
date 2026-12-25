// motifs-sea.js (batch 18, Lost Worlds): ships, the sea and the tools of underwater archaeology. Docs: shorts/lw/KIT-motifs-sea.md
// M.name(x, y, s, o) -> SVG string for use inside svg(...), centred on (x, y), about 400 px across at s = 1.
// o: {c, c2, c3 colours, a: data-a for the whole drawing, l: data-l loop, rot: degrees, flip: mirror, at: anchor}.
// o.at: 'wl' puts the waterline on y (ships, iceberg, buoy), 'base' the foot (wreck, boiler, hardhat, amphora, anchor, cannon, kelp),
// 'top' the origin (sonarFan). M.info.name = {w, h, wl|base|top: that anchor's offset from the centre at s = 1}.
// Bows point right; o.flip turns a ship round. Scenery across the frame has its own arguments: waves(y, o), seabed(y, o),
// iceFloes(y, o), bubbles(x, y, n, o).
window.M = window.M || {};
(function () {
  let uid = 0; const nid = () => 'msea' + (++uid);
  const n1 = v => Math.round(v * 10) / 10;
  const pa = (d, fill, x = '') => `<path d="${d}" fill="${fill}" ${x}/>`;
  const st = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const sh = (d, op = .18) => `<path d="${d}" fill="#000" opacity="${op}"/>`;
  const hi = (d, op = .22) => `<path d="${d}" fill="#fff" opacity="${op}"/>`;
  const ci = (x, y, r, fill, x2 = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" ${x2}/>`;
  const el = (x, y, rx, ry, fill, x2 = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" ${x2}/>`;
  const re = (x, y, w, h, fill, x2 = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}" ${x2}/>`;
  const an = (a, l) => (typeof a === 'string' && a ? ` data-a="${a}"` : '') + (l ? ` data-l="${l}"` : '');
  const gp = (s, a, l, x = '') => `<g${an(a, l)} ${x}>${s}</g>`;
  const rng = seed => { let s = seed || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  M.info = M.info || {};
  function def(name, box, anchors, draw) {
    const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2;
    M.info[name] = Object.assign({ w: box[2] - box[0], h: box[3] - box[1] }, ...Object.entries(anchors).filter(e => !/x$/.test(e[0])).map(([k, v]) => ({ [k]: v - cy })));
    M[name] = (x, y, s = 1, o = {}) => {
      const k = o.at && anchors[o.at] != null ? o.at : null, ay = k ? anchors[k] : cy, ax = k && anchors[k + 'x'] != null ? anchors[k + 'x'] : cx;
      const inner = `<g transform="translate(${n1(x)},${n1(y)})${o.rot ? ` rotate(${o.rot})` : ''} scale(${o.flip ? -s : s},${s}) translate(${n1(-ax)},${n1(-ay)})">${draw(o)}</g>`;
      return o.a || o.l ? `<g${an(o.a, o.l)}>${inner}</g>` : inner;
    };
  }
  // ---------------------------------------------------------------- shared ship parts
  // the part of a hull under the waterline (y > 0), in another colour; o.keel === false leaves it out
  const under = (d, col, o) => { if (o.keel === false) return ''; const i = nid(); return `<clipPath id="${i}"><rect x="-600" y="0" width="1200" height="300"/></clipPath><path d="${d}" fill="${col}" clip-path="url(#${i})"/>`; };
  const above = (d, col, o, x = '') => { const i = nid(); return `<clipPath id="${i}"><rect x="-600" y="-900" width="1200" height="900"/></clipPath><path d="${d}" fill="${col}" clip-path="url(#${i})" ${o.rim ? `stroke="${o.rim}" stroke-width="3"` : ''} ${x}/>`; };
  // a square sail from its yard (y0, width w0) to its foot (y1, w1), bellied towards the bow
  const sq = (cx, y0, w0, y1, w1, col, b = 10) => { const m = (y0 + y1) / 2;
    return pa(`M${cx - w0 / 2},${y0}H${cx + w0 / 2}Q${cx + w1 / 2 + b},${m} ${cx + w1 / 2},${y1}Q${cx},${y1 - b * 1.3} ${cx - w1 / 2},${y1}Q${cx - w1 / 2 + b},${m} ${cx - w0 / 2},${y0}Z`, col) +
      sh(`M${cx + w0 * .2},${y0}H${cx + w0 / 2}Q${cx + w1 / 2 + b},${m} ${cx + w1 / 2},${y1}Q${cx + w1 * .36},${y1 - b * .75} ${cx + w1 * .22},${y1 - b}Q${cx + w1 * .22 + b},${m} ${cx + w0 * .2},${y0}Z`, .1); };
  const stripes = (cx, y0, w0, y1, w1, n, col, b = 10) => range(n, i => { if (i % 2 === 0) return ''; const u0 = i / n, u1 = (i + 1) / n, by = u => y1 - b * 1.3 * 2 * u * (1 - u);
    return pa(`M${n1(cx - w0 / 2 + w0 * u0)},${y0}H${n1(cx - w0 / 2 + w0 * u1)}L${n1(cx - w1 / 2 + w1 * u1 + b * .5)},${n1(by(u1))}L${n1(cx - w1 / 2 + w1 * u0 + b * .5)},${n1(by(u0))}Z`, col); });
  const ln = (x1, y1, x2, y2, col, w = 2, op = 1) => `<path d="M${x1},${y1}L${x2},${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}" fill="none"/>`;
  const pennant = (x, y, len, col, w = 9) => pa(`M${x},${y - w / 2}Q${x + len * .5},${y - w} ${x + len},${y + 1}Q${x + len * .5},${y + w * .1} ${x},${y + w / 2}Z`, col);
  // a flag on a staff: [field, cross] colours; kind 'cross' (Nordic or St George), 'saltire' (Burgundy), 'plain'
  const flagOf = (x, y, w, h, f, kind) => { const [bg, fg] = [].concat(f);
    return pa(`M${x},${y}Q${x + w * .5},${y - h * .16} ${x + w},${y + h * .04}V${y + h * 1.02}Q${x + w * .5},${y + h * .86} ${x},${y + h}Z`, bg) +
      (fg && kind === 'saltire' ? st(`M${x + 2},${y + 2}L${x + w - 2},${y + h - 2}M${x + 2},${y + h - 3}L${x + w - 2},${y + 3}`, fg, h * .16) : fg && kind !== 'plain' ? st(`M${x + w * .36},${y - 1}V${y + h - 2}M${x},${y + h * .46}H${x + w}`, fg, h * .2, 'stroke-linecap="butt"') : ''); };
  const smokeOf = (pts, col, o) => o.smoke ? gp(pts.map(([x, y], i) => `<g data-l="drift ${-40 - i * 8} ${-14}">` + pa(`M${x},${y}c-8,-16 -30,-18 -40,-34c-12,-20 -44,-16 -60,-36c-10,-14 -40,-10 -52,-26c16,6 30,-6 50,6c18,10 40,0 56,18c12,14 34,10 46,28c6,10 6,28 0,44Z`, col, 'opacity=".5"') + '</g>').join(''), o.smoke === true ? '' : o.smoke) : '';
  // rows of gunports along a hull: [x0, x1, n, y, sheer function]; open lids stand above the port
  const ports = (rows, o, lid, gold) => rows.map(([x0, x1, n, y, shf]) => range(n, i => { const x = x0 + (x1 - x0) * i / (n - 1), yy = y - shf(x);
    return o.ports === false ? re(x - 4.5, yy - 4.5, 9, 9, lid) : re(x - 4.5, yy - 4.5, 9, 9, '#0B0806') + re(x - 5.5, yy - 9.5, 11, 4, lid) + re(x - 5.5, yy - 9.5, 11, 1.2, gold); })).join('');

  // ---------------------------------------------------------------- ships
  // RMS Titanic's outline, 1912: straight stem, counter stern, four raked funnels (the fourth never smoked), two masts
  def('liner', [-203, -100, 203, 18], { wl: 0 }, o => {
    const c = o.c || '#22262E', c2 = o.c2 || '#F1EADB', c3 = o.c3 || '#D9A441', red = o.keelc || '#9E3B2C', top = o.cap || '#17191D';
    const hull = 'M-190,0C-198,-6 -202,-14 -200,-27L-158,-27L-156,-22L150,-22L152,-28L201,-29Q198,-12 195,0L190,10Q186,16 176,16H-172Q-182,14 -186,6Z';
    const fun = range(4, i => { const x = 64 - i * 48; return pa(`M${x - 8},-37L${x - 13.5},-70H${x + 1.5}L${x + 7},-37Z`, c3) + pa(`M${x - 12},-61L${x - 13.5},-70H${x + 1.5}L${x + 3},-61Z`, top) + sh(`M${x + 1},-37L${x - 4.5},-70H${x + 1.5}L${x + 7},-37Z`, .16); });
    return smokeOf([[58, -70], [10, -70], [-38, -70]], o.smokec || '#8A8F96', o) + st('M140,-27L131,-99M-124,-36L-134,-99', top, 2.4) + (o.rig === false ? '' : ln(131, -97, 199, -29, top, 1, .5) + ln(131, -97, 66, -66, top, 1, .5) + ln(-134, -97, -198, -27, top, 1, .5) + ln(-134, -97, -92, -66, top, 1, .5)) +
      fun + under(hull, red, o) + above(hull, c, o) +
      re(-128, -37, 246, 15, c2) + re(98, -43, 22, 7, c2) + re(-150, -31, 22, 9, c2) + sh('M-128,-25H118V-22H-128Z', .12) +
      st('M-124,-32H114', top, 1.6, 'stroke-dasharray="3 4" opacity=".75"') + st('M-150,-27H-130M100,-40H118', top, 1.4, 'stroke-dasharray="2 3" opacity=".7"') +
      range(8, i => re(-114 + i * 13, -41, 9, 3.4, c2, 'rx="1.6"')) + range(4, i => re(54 + i * 12, -41, 9, 3.4, c2, 'rx="1.6"')) +
      st('M-196,-24.5H-158M152,-25.5H198M-156,-20H150', c3, 1.1, 'opacity=".9"') +
      st('M-178,-13H186', c2, 1.7, 'stroke-dasharray="0.1 5.2" opacity=".85"') + st('M-170,-6H182', c2, 1.7, 'stroke-dasharray="0.1 5.2" opacity=".6"') + st('M-150,-17H146', c2, 1.5, 'stroke-dasharray="0.1 4.4" opacity=".7"');
  });
  // a three-masted ship of the 1600s from a short description (warship, galleon)
  function tall(o, K) {
    const c = o.c || K.c, c2 = o.c2 || '#EFE3C8', c3 = o.c3 || '#241810', trim = o.trim || K.trim, gold = o.gold || '#D9A441', keel = o.keelc || K.keel, fl = o.flag || K.flag, sails = o.sails === undefined ? 'full' : o.sails;
    const [fm, mm, zm] = K.masts, set = (m, i) => sails === 'full' || (sails === 'some' && K.some.includes(m.n + i));
    let s = '';
    for (const m of K.masts) s += range(3, i => ln(m.x, m.top, m.x - 26 + i * 9, m.y0 + 6, c3, 1.3, .5)) + range(2, i => ln(m.x, m.y1 + 30, m.x - 14 + i * 7, m.top, c3, 1, .4));
    s += ln(mm.x, mm.top, fm.x, fm.y0, c3, 1.2, .45) + ln(fm.x, fm.top, K.sprit[2] - 30, K.sprit[3] + 20, c3, 1.2, .45) + ln(zm.x, zm.top, mm.x, mm.y0, c3, 1.2, .45) + ln(mm.x, mm.y1, fm.x, fm.top, c3, 1, .4) + ln(fm.x, fm.y1, K.sprit[2], K.sprit[3], c3, 1, .4);
    s += st(`M${K.sprit[0]},${K.sprit[1]}L${K.sprit[2]},${K.sprit[3]}`, c3, 5);
    for (const m of K.masts) s += st(`M${m.x},${m.y0}V${m.y1}`, c3, m.t || 5.5) + st(`M${m.x - 9},${m.top}H${m.x + 9}`, c3, 5) + (m.sq || []).map(q => st(`M${m.x - q[1] / 2 - 4},${q[0]}H${m.x + q[1] / 2 + 4}`, c3, 3.6)).join('');
    const sl = K.masts.map(m => (m.sq || []).map((q, i) => set(m, i) ? sq(m.x, q[0] + 3, q[1], q[2], q[3], c2, K.belly || 10) + (K.cross && m.n === 'm' && i === 0 ? st(`M${m.x + 4},${q[0] + 22}V${q[2] - 26}M${m.x - 24},${(q[0] + q[2]) / 2 - 6}H${m.x + 32}`, K.cross, 9, 'stroke-linecap="butt"') : '') : st(`M${m.x - q[1] / 2 + 6},${q[0] + 4}H${m.x + q[1] / 2 - 6}`, c2, 6)).join('')).join('');
    const L = K.lateen, lat = st(`M${L[0]},${L[1]}L${L[2]},${L[3]}`, c3, 3.6) + (sails === 'full' || (sails === 'some' && K.some.includes('z')) ? pa(`M${L[0]},${L[1]}L${L[2]},${L[3]}Q${L[4] - 8},${(L[3] + L[5]) / 2} ${L[4]},${L[5]}Q${(L[0] + L[4]) / 2},${L[5] - 16} ${L[0]},${L[1]}Z`, c2) + sh(`M${L[0]},${L[1]}Q${(L[0] + L[4]) / 2},${L[5] - 16} ${L[4]},${L[5]}L${L[4] + 14},${L[5] - 14}Q${(L[0] + L[4]) / 2 + 8},${L[5] - 30} ${L[0]},${L[1]}Z`, .1) : '');
    s += gp(sl + lat, o.sail);
    s += K.masts.map(m => pennant(m.x, m.y1 + 3, m.pen || 34, [].concat(fl)[0], 7)).join('') + st(`M${K.staff[0]},${K.staff[1]}L${K.staff[2]},${K.staff[3]}`, c3, 2.4) + flagOf(K.staff[2], K.staff[3], 46, 30, fl, K.flagKind);
    s += under(K.hull, keel, o) + above(K.hull, c, o) + pa(K.upper, trim) + st(K.wale, gold, 1.6, 'opacity=".9"') + (K.wale2 ? st(K.wale2, c3, 3, 'opacity=".55"') : '') + sh(K.shade, .16);
    s += K.gallery(c3, gold, c2) + ports(K.ports, o, K.lid || trim, gold) + K.head(gold, c3);
    return s;
  }
  // Vasa's kind, 1628: very tall for her length, two gun decks, a high stern, a long beakhead. o.sails 'full' | 'some' (the four set on the day) | false
  const aft = x => x < -10 ? 11 * ((x + 10) / 150) ** 2 : 5 * ((x + 10) / 110) ** 2;
  def('warship', [-180, -298, 206, 30], { wl: 0 }, o => tall(o, { c: '#5B3B22', trim: '#A8322A', keel: '#3A2616', flag: ['#2D5F9A', '#E7B93C'], flagKind: 'cross',
    hull: 'M-150,0L-162,-30L-170,-62L-173,-100L-128,-92L-126,-80L-78,-73L-76,-61L52,-55L54,-67L108,-71L110,-52L158,-60L160,-53L125,-36Q122,-14 112,0Q104,22 88,28H-138Q-150,24 -152,10Z',
    upper: 'M-173,-100L-128,-92L-126,-80L-78,-73L-76,-61L52,-55L54,-67L108,-71L110,-52L110,-48L52,-41L-76,-46L-126,-58L-171,-68Z',
    wale: 'M-171,-67L-126,-57L-76,-45L52,-40L110,-47', wale2: 'M-160,-14Q-40,-4 116,-12', shade: 'M-150,0L-158,-18Q-20,-6 118,-16Q116,-8 112,0Z',
    masts: [{ n: 'f', x: 72, y0: -66, y1: -260, top: -146, sq: [[-140, 98, -76, 108], [-210, 62, -148, 92], [-252, 34, -216, 56]] }, { n: 'm', x: -15, y0: -58, y1: -294, top: -160, sq: [[-154, 116, -70, 126], [-230, 74, -162, 108], [-284, 40, -236, 66]] }, { n: 'z', x: -112, y0: -80, y1: -206, top: -152, pen: 26 }],
    some: ['f0', 'f1', 'm1', 'z'], sprit: [98, -68, 204, -130], lateen: [-76, -104, -150, -202, -168, -108], staff: [-171, -100, -180, -166],
    ports: [[-134, 86, 11, -21, aft], [-123, 75, 10, -41, x => aft(x) * 1.25]],
    gallery: (c3, gold, c2) => pa('M-171,-88L-124,-78L-124,-58L-169,-66Z', gold) + range(3, i => pa(`M${-162 + i * 13},${-80 + i * 2.8}l8,1.8v10l-8,-1.8Z`, c3)) + pa('M-178,-112h10v11h-10Z', gold) + ci(-173, -114, 3.4, gold),
    head: (gold, c3) => pa('M158,-60c8,-8 20,-8 24,0c-6,-2 -10,2 -12,7l-12,0Z', gold) + st('M112,-48L156,-56', gold, 1.6) }));
  // a Spanish treasure galleon around 1700: lower rig, crescent hull, the Burgundy cross
  def('galleon', [-178, -262, 204, 28], { wl: 0 }, o => tall(o, { c: '#6A4526', trim: '#C8973F', keel: '#3E2A18', lid: '#7A2A22', flag: ['#F3EBDD', '#B4332A'], flagKind: 'saltire', cross: o.cross === false ? null : '#B4332A', belly: 12,
    hull: 'M-140,0L-156,-40L-171,-96L-136,-89L-134,-76L-92,-70L-90,-57L-60,-53L-58,-44L40,-40L42,-55L92,-59L94,-43L178,-54L179,-48L112,-28Q110,-12 100,0Q92,20 78,26H-128Q-140,22 -142,10Z',
    upper: 'M-171,-96L-136,-89L-134,-76L-92,-70L-90,-57L-60,-53L-58,-44L40,-40L42,-55L92,-59L94,-43L94,-38L40,-30L-58,-34L-90,-44L-134,-60L-166,-70Z',
    wale: 'M-166,-69L-134,-59L-90,-43L-58,-33L40,-29L94,-37', wale2: 'M-150,-14Q-40,-4 104,-11', shade: 'M-140,0L-148,-18Q-20,-6 106,-15Q104,-8 100,0Z',
    masts: [{ n: 'f', x: 62, y0: -55, y1: -222, top: -128, sq: [[-124, 100, -64, 108], [-186, 62, -132, 90]] }, { n: 'm', x: -22, y0: -44, y1: -258, top: -146, sq: [[-142, 122, -56, 130], [-214, 76, -150, 110], [-252, 40, -220, 62]] }, { n: 'z', x: -112, y0: -74, y1: -186, top: -136, pen: 26 }],
    some: ['f0', 'm0', 'm1'], sprit: [84, -58, 202, -118], lateen: [-74, -92, -152, -182, -166, -98], staff: [-169, -96, -178, -156],
    ports: [[-122, 78, 10, -17, aft], [-50, 32, 5, -37, x => 0]],
    gallery: (c3, gold, c2) => pa('M-169,-86L-132,-78L-132,-58L-164,-68Z', c3) + range(3, i => pa(`M${-162 + i * 10},${-79 + i * 2.4}l6,1.5v9l-6,-1.5Z`, gold)) + pa('M-176,-108h9v11h-9Z', gold),
    head: (gold, c3) => pa('M178,-54c6,-6 16,-6 20,0c-5,-1 -8,2 -10,6l-10,0Z', gold) + st('M96,-40L176,-51', gold, 1.6) }));
  // a cog of about 1400: one mast, one square sail, straight stem and sternpost, clinker planks, a castle aft
  def('cog', [-188, -268, 192, 24], { wl: 0 }, o => {
    const c = o.c || '#7A5230', c2 = o.c2 || '#EFE3C8', c3 = o.c3 || '#2A1C12', wood = o.castle || '#A47A4A', keel = o.keelc || '#4A3120';
    const hull = 'M-174,-70L-146,22H120L188,-78L176,-72Q150,-54 60,-45Q0,-41 -60,-45Q-130,-53 -162,-66Z';
    return ln(5, -262, 184, -76, c3, 1.3, .5) + ln(5, -262, -160, -96, c3, 1.3, .5) + range(3, i => ln(5, -236, -30 + i * 12, -44, c3, 1.2, .45)) + range(3, i => ln(5, -236, 18 + i * 12, -44, c3, 1.2, .45)) +
      st('M5,-44V-264', c3, 7) + pa('M-7,-246h24l-3,14h-18Z', wood) + st('M-97,-222H107', c3, 4.5) +
      gp(o.sails === false ? st('M-90,-218H100', c2, 8) : sq(5, -219, 196, -80, 204, c2, 12) + (o.stripes ? stripes(5, -219, 196, -80, 204, 9, o.stripes === true ? '#B4332A' : o.stripes, 12) : range(4, i => st(`M${-58 + i * 42},-217Q${-52 + i * 42},-150 ${-60 + i * 43},-${86 - (i === 1 || i === 2 ? 6 : 2)}`, '#000', 1.4, 'opacity=".16"'))), o.sail) +
      pennant(5, -262, 44, o.flag || '#B4332A', 9) +
      pa('M-176,-58L-188,-52L-162,22H-146Z', keel) + under(hull, keel, o) + above(hull, c, o) +
      range(4, i => st(`M${-166 + i * 4},${-52 + i * 13}Q0,${-27 + i * 12} ${170 - i * 11},${-56 + i * 14}`, '#000', 2, 'opacity=".22"')) + st('M-162,-66Q-130,-53 -60,-45Q0,-41 60,-45Q150,-54 176,-72', '#fff', 2, 'opacity=".25"') +
      range(4, i => ln(-166 + i * 24, -68 + i * 3, -166 + i * 24, -86, c3, 3)) + pa('M-182,-88H-88V-80H-182Z', wood) + range(6, i => re(-182 + i * 17, -104, 9, 16, wood)) + re(-182, -96, 94, 8, wood) + sh('M-182,-84H-88V-80H-182Z', .25) +
      pa('M150,-84L196,-98V-90L156,-76Z', wood) + range(3, i => re(156 + i * 13, -104 + -i * 4, 7, 14, wood));
  });
  // a Viking longship (Gokstad's lines, Oseberg's spiral): shields along the rail, a striped sail. o.oars, o.stripes: false | colour
  def('longship', [-200, -214, 200, 12], { wl: 0 }, o => {
    const c = o.c || '#6B4728', c2 = o.c2 || '#EFE3C8', c3 = o.c3 || '#2A1C12', red = o.stripes === undefined || o.stripes === true ? '#B4332A' : o.stripes, sA = o.shield || ['#D9A441', '#B4332A'];
    const hull = 'M-186,-112C-176,-60 -150,-6 -110,8H110C150,-6 176,-60 186,-112C170,-66 150,-34 118,-23Q0,-10 -118,-23C-150,-34 -170,-66 -186,-112Z';
    const sy = x => -22 + 6 * (1 - (x / 118) ** 2);
    return ln(0, -208, 150, -44, c3, 1.3, .5) + ln(0, -208, -150, -44, c3, 1.3, .5) + st('M0,-16V-210', c3, 6.5) + st('M-92,-192H92', c3, 4.5) +
      gp(o.sails === false ? st('M-84,-188H84', c2, 8) : sq(0, -189, 176, -58, 186, c2, 12) + (red ? stripes(0, -189, 176, -58, 186, 9, red, 12) : ''), o.sail) +
      (o.oars ? range(13, i => ln(-96 + i * 16, sy(-96 + i * 16) + 6, -118 + i * 16, 46, c3, 2.6) + pa(`M${-118 + i * 16},46l-5,16l8,2l3,-17Z`, c3)) : '') +
      st('M-146,-30L-160,40', c3, 4) + pa('M-160,40l-10,26l12,2l6,-27Z', c3) +
      under(hull, o.keelc || '#3E2A18', o) + above(hull, c, o) + st('M186,-112c7,-22 -9,-38 -24,-30c-11,6 -8,22 3,20', c, 8) + st('M-186,-112c-7,-20 7,-34 20,-28c9,5 7,17 -2,17', c, 7) +
      range(3, i => st(`M${-150 + i * 8},${-24 + i * 8}Q0,${-2 + i * 6} ${150 - i * 8},${-24 + i * 8}`, '#000', 1.8, 'opacity=".22"')) +
      range(15, i => { const x = -105 + i * 15; return ci(x, sy(x) + 3, 8.2, sA[i % 2]) + ci(x, sy(x) + 3, 8.2, 'none', `stroke="${c3}" stroke-width="1.2" opacity=".5"`) + ci(x, sy(x) + 3, 2.2, c3); });
  });
  // an ancient Mediterranean merchantman (Kyrenia, Uluburun): round hull, one broad sail, two steering oars, an eye on the bow
  def('merchant', [-196, -228, 190, 46], { wl: 0 }, o => {
    const c = o.c || '#7B4E2C', c2 = o.c2 || '#EFE3C8', c3 = o.c3 || '#2A1C12', keel = o.keelc || '#3E2A18';
    const hull = 'M-178,-92C-198,-40 -162,14 -110,22H100C140,18 168,-10 182,-60L166,-53C150,-28 120,-21 80,-24Q0,-30 -80,-26C-120,-24 -150,-44 -164,-86Z';
    return ln(10, -222, 172, -56, c3, 1.3, .5) + ln(10, -222, -160, -80, c3, 1.3, .5) + st('M10,-28V-224', c3, 7) + st('M-112,-204Q10,-210 132,-204', c3, 4.5) +
      gp(o.sails === false ? st('M-104,-200H124', c2, 8) : sq(10, -201, 236, -76, 226, c2, 13) + range(3, i => st(`M${-104 + i * 2},${-170 + i * 31}Q14,${-164 + i * 31} ${126 + i * 2},${-170 + i * 31}`, '#000', 1.3, 'opacity=".15"')) + range(5, i => st(`M${-68 + i * 39},-200Q${-62 + i * 39},-140 ${-70 + i * 40},-82`, '#000', 1.3, 'opacity=".15"')), o.sail) +
      st('M-124,-58L-158,36', c3, 4.5) + pa('M-158,36c-10,10 -12,30 -4,44c10,-8 14,-28 10,-42Z', c3) + st('M-124,-58l16,-10', c3, 4) +
      under(hull, keel, o) + above(hull, c, o) + st('M-172,-90c-8,-28 14,-46 32,-34', c, 9) + st('M-160,-40Q0,-12 170,-40', '#000', 4, 'opacity=".22"') + st('M-164,-86C-150,-44 -120,-24 -80,-26Q0,-30 80,-24C120,-21 150,-28 166,-53', '#fff', 2, 'opacity=".25"') +
      pa('M128,-30q14,-10 28,0q-14,10 -28,0Z', c2) + ci(142, -30, 3.6, c3);
  });
  // a Chinese junk (Nanhai One's kind): transom bow and stern, three battened sails, a big rudder
  def('junk', [-190, -250, 184, 52], { wl: 0 }, o => {
    const c = o.c || '#5E3D25', c2 = o.c2 || '#B5573A', c3 = o.c3 || '#241810', ochre = o.trim || '#D9A441', keel = o.keelc || '#3A2616';
    const hull = 'M-182,-106L-150,12Q-10,30 130,14L150,-4L180,-74L162,-67Q110,-46 30,-42Q-50,-44 -108,-62L-110,-88Z';
    const js = (mx, top, bot, wf, wa, n) => { const p1 = [mx - wa * .55, top + 26], p2 = [mx + wf, top], p3 = [mx + wf + 4, bot], p4 = [mx - wa, bot + 6], q = [mx - wa - 24, (top + bot) / 2];
      const lee = u => [(1 - u) ** 2 * p1[0] + 2 * u * (1 - u) * q[0] + u * u * p4[0], (1 - u) ** 2 * p1[1] + 2 * u * (1 - u) * q[1] + u * u * p4[1]];
      return pa(`M${p1}L${p2}L${p3}L${p4}Q${q} ${p1}Z`, c2) + sh(`M${p2}L${p3}L${n1(mx + wf - (wf + wa) * .28)},${bot + 2}L${n1(mx + wf - (wf + wa) * .2)},${top + 6}Z`, .12) + range(n, i => { const u = (i + 1) / (n + 1), a = lee(u); return st(`M${n1(a[0])},${n1(a[1])}L${n1(p2[0] + (p3[0] - p2[0]) * u)},${n1(p2[1] + (p3[1] - p2[1]) * u)}`, c3, 2, 'opacity=".55"'); }); };
    return st('M0,-42V-248M112,-52L128,-178M-140,-96L-146,-178', c3, 6) + gp(js(0, -242, -58, 34, 96, 6) + js(124, -174, -64, 20, 60, 4) + js(-143, -174, -104, 14, 44, 3), o.sail) + pennant(0, -246, 34, o.flag || ochre, 8) +
      pa('M-150,10l-28,8l6,34l30,-12Z', keel) + under(hull, keel, o) + above(hull, c, o) + pa('M-178,-128h64l6,40l-66,-18Z', c) + pa('M-184,-134h76v8h-76Z', ochre) +
      st('M-176,-84L-108,-62Q-50,-44 30,-42Q110,-46 162,-67', ochre, 3) + st('M-160,-30Q0,-8 154,-22', '#000', 3, 'opacity=".22"') + st('M-166,-56Q-20,-22 168,-48', '#000', 2, 'opacity=".18"') +
      ci(150, -44, 7, '#F1EADB') + ci(151, -44, 3, c3) + range(3, i => re(-166 + i * 18, -116 + i * 3, 9, 11, c3, 'opacity=".7"'));
  });
  // a dhow: sewn hull with a long raked stem, two lateen sails on long yards
  def('dhow', [-192, -298, 200, 30], { wl: 0 }, o => {
    const c = o.c || '#6A4526', c2 = o.c2 || '#F1E6CC', c3 = o.c3 || '#241810', keel = o.keelc || '#3E2A18';
    const hull = 'M-172,-80L-158,14Q-20,30 110,16L198,-66L176,-55Q120,-31 40,-31Q-60,-33 -152,-71Z';
    return st('M25,-30L52,-196M-112,-58L-100,-154', c3, 6) +
      gp(pa('M182,-92L-84,-292Q-132,-180 -128,-72Q30,-46 182,-92Z', c2) + sh('M182,-92Q30,-46 -128,-72L-126,-92Q30,-66 182,-92Z', .1) + pa('M-36,-82L-166,-192Q-188,-132 -180,-86Q-110,-68 -36,-82Z', c2) + range(4, i => st(`M${138 - i * 56},${-124 - i * 42}Q${96 - i * 54},${-84 - i * 10} ${70 - i * 50},${-64 - i * 2}`, '#000', 1.3, 'opacity=".14"')), o.sail) +
      st('M190,-86L-92,-298', c3, 4.5) + st('M-30,-78L-172,-198', c3, 3.6) + pennant(52, -198, 30, o.flag || '#B4332A', 7) +
      under(hull, keel, o) + above(hull, c, o) + st('M-152,-71Q-60,-33 40,-31Q120,-31 176,-55', '#fff', 2, 'opacity=".25"') + st('M-166,-44Q-10,-8 150,-28', '#000', 3, 'opacity=".22"') + st('M-162,-18Q-10,10 124,-4', '#000', 2, 'opacity=".18"') +
      range(3, i => re(-166 + i * 14, -66 + i * 5, 7, 9, c3, 'opacity=".7"')) + st('M-170,-76L-196,-70L-180,20', keel, 5);
  });
  // a side-wheel paddle steamer of the 1850s (SS Central America): paddle box, one tall funnel, three masts. o.smoke, o.sails
  def('steamer', [-196, -184, 204, 18], { wl: 0 }, o => {
    const c = o.c || '#20242B', c2 = o.c2 || '#F1EADB', c3 = o.c3 || '#17191D', gold = o.trim || '#D9A441', keel = o.keelc || '#8C4A32';
    const hull = 'M-186,-36Q-196,-18 -178,0Q-172,14 -158,16H134Q146,12 150,0Q164,-16 176,-40L60,-34H-120Z';
    const mast = (x, h, yards) => st(`M${x},-36V${-h}`, c3, 4) + yards.map(([y, w]) => st(`M${x - w / 2},${y}H${x + w / 2}`, c3, 3) + (o.sails ? '' : st(`M${x - w / 2 + 5},${y + 3}H${x + w / 2 - 5}`, c2, 5))).join('') + ln(x, -h + 6, x - 26, -36, c3, 1, .45) + ln(x, -h + 6, x + 22, -36, c3, 1, .45);
    return smokeOf([[-58, -128]], o.smokec || '#7C8087', o) + st('M172,-39L204,-56', c3, 4) + ln(112, -176, 202, -55, c3, 1, .45) + mast(112, 178, [[-96, 84], [-140, 62]]) + mast(34, 184, [[-104, 70]]) + mast(-128, 164, [[-98, 56]]) +
      (o.sails ? gp(sq(112, -137, 62, -98, 84, c2, 7) + sq(112, -93, 84, -48, 90, c2, 7) + pa('M34,-170L-20,-150L-28,-46L34,-46Z', c2) + pa('M-128,-150L-170,-134L-176,-46L-128,-46Z', c2) + pa('M118,-170L196,-58L122,-52Z', c2), o.sail) : '') +
      re(-66, -128, 16, 94, c3) + re(-66, -112, 16, 9, o.band || '#B4332A') + re(-150, -47, 70, 13, c2) + re(22, -47, 78, 13, c2) + st('M-144,-41H-86M28,-41H94', c3, 2, 'stroke-dasharray="4 5" opacity=".7"') +
      flagOf(-190, -78, 34, 22, o.flag || ['#B4332A'], 'plain') + st('M-190,-78V-34', c3, 2) +
      under(hull, keel, o) + above(hull, c, o) + st('M-186,-28H170', c2, 2.4) + st('M-180,-22H164', gold, 1) + st('M-170,-12H150', c2, 1.6, 'stroke-dasharray="0.1 6" opacity=".7"') +
      ci(-10, -10, 38, 'none', `stroke="${c3}" stroke-width="3" opacity=".8"`) + range(8, i => ln(-10, -10, n1(-10 + 38 * Math.cos(i * Math.PI / 4 + .2)), n1(-10 + 38 * Math.sin(i * Math.PI / 4 + .2)), c3, 2, .7)) +
      pa('M-56,-36A46,46 0 0 1 36,-36Z', c2) + range(7, i => { const a = Math.PI * (i + 1) / 8; return ln(-10, -36, n1(-10 - 44 * Math.cos(a)), n1(-36 - 44 * Math.sin(a)), c3, 1.5, .35); }) + st('M-56,-36A46,46 0 0 1 36,-36', gold, 2.4) + ci(-10, -36, 6, gold) + re(-60, -37, 100, 5, c3);
  });
  // a polar barquentine (Endurance, 1914): square rig on the foremast, gaffs behind, a small funnel. Bare poles unless o.sails
  def('barquentine', [-174, -224, 204, 14], { wl: 0 }, o => {
    const c = o.c || '#1E2229', c2 = o.c2 || '#EDE6D6', c3 = o.c3 || '#15171B', buff = o.trim || '#D9A441', keel = o.keelc || '#7C2F26';
    const hull = 'M-166,-36Q-172,-14 -160,0Q-152,12 -140,14H110Q122,8 128,0Q142,-16 152,-42L60,-37H-120Z';
    return st('M148,-41L204,-58', c3, 4.5) + [[80, -208, 150, -44], [80, -150, 178, -50], [80, -208, 202, -57], [-15, -216, 80, -120], [-105, -188, -15, -110], [80, -206, 56, -37], [80, -206, 104, -37], [-15, -214, -39, -37], [-15, -214, 9, -37], [-105, -186, -127, -37], [-105, -186, -83, -37]].map(q => ln(...q, c3, 1.1, .5)).join('') +
      st('M80,-38V-212M-15,-38V-220M-105,-38V-192', c3, 5) + [[-84, 112], [-132, 90], [-174, 66], [-202, 44]].map(([y, w]) => st(`M${80 - w / 2},${y}H${80 + w / 2}`, c3, 3.4) + (o.sails ? '' : st(`M${86 - w / 2},${y + 3}H${74 + w / 2}`, c2, 4.5, 'opacity=".9"'))).join('') +
      st('M-15,-152L-66,-180M-15,-54H-80M-105,-132L-148,-158M-105,-52H-164', c3, 3.4) +
      (o.sails ? gp(sq(80, -199, 44, -177, 64, c2, 6) + sq(80, -171, 66, -135, 88, c2, 7) + sq(80, -129, 90, -87, 110, c2, 8) + sq(80, -81, 112, -44, 116, c2, 8) + pa('M-15,-152L-66,-180L-80,-56H-15Z', c2) + pa('M-105,-132L-148,-158L-164,-54H-105Z', c2) + pa('M84,-206L200,-58L90,-50Z', c2, 'opacity=".95"'), o.sail) : '') +
      re(-76, -72, 13, 36, buff) + re(-76, -72, 13, 8, c3) + re(-138, -50, 34, 14, c2) + re(-52, -48, 30, 12, c2) + re(20, -46, 26, 10, c2) + st('M-134,-44H-108M-48,-42H-26', c3, 2, 'stroke-dasharray="3 4" opacity=".7"') +
      under(hull, keel, o) + above(hull, c, o) + st('M-164,-30H146', c2, 2, 'opacity=".85"') + st('M-150,-18H132', c2, 1.5, 'stroke-dasharray="0.1 7" opacity=".6"');
  });
  M.endurance = M.barquentine; M.info.endurance = M.info.barquentine;
  // H.L. Hunley, 1864: a hand-cranked iron tube about 12 m long with a spar torpedo. o.cut shows the eight men at the crank
  def('sub', [-186, -36, 206, 34], {}, o => {
    const c = o.c || '#4A5158', c2 = o.c2 || '#C0703A', c3 = o.c3 || '#1D2126', body = 'M-166,0C-150,-10 -128,-17 -100,-17H70C96,-17 116,-8 128,0C116,8 96,17 70,17H-100C-128,17 -150,10 -166,0Z';
    return st('M112,8L196,22', c3, 3.4) + pa('M192,14h12q3,8 0,16h-12q-3,-8 0,-16Z', c2) + pa('M-166,-12l-16,-10v44l16,-10Z', c3) + st('M-176,-16V16', c3, 3) + el(-181, 0, 3.5, 19, 'none', `stroke="${c3}" stroke-width="2.6"`) +
      pa(body, c) + sh('M-166,0C-150,10 -128,17 -100,17H70C96,17 116,8 128,0C100,7 80,8 70,8H-100C-128,8 -150,5 -166,0Z', .22) + hi('M-140,-10C-120,-15 -110,-15 -100,-15H70C86,-15 100,-11 110,-7C96,-11 84,-12 70,-12H-100C-112,-12 -126,-12 -140,-10Z', .2) +
      pa('M-78,-17v-11q0,-5 6,-5h8q6,0 6,5v11Z', c) + pa('M52,-17v-11q0,-5 6,-5h8q6,0 6,5v11Z', c) + ci(-68, -25, 2.4, c3) + ci(62, -25, 2.4, c3) + re(-14, -22, 10, 5, c3) + pa('M58,2h30l-6,9h-20Z', c3) +
      st('M-124,-13H100M-124,13H100', c3, 1.4, 'stroke-dasharray="0.1 9" opacity=".7"') + range(6, i => st(`M${-118 + i * 40},-16V16`, c3, 1, 'opacity=".25"')) +
      (o.cut ? pa('M-112,-11H78Q92,-11 104,0Q92,11 78,11H-112Q-128,6 -128,0Q-128,-6 -112,-11Z', o.inside || '#E9DFCB') + st('M-104,3H72', c3, 2.6) + range(8, i => ci(-96 + i * 23, -4, 4.4, c3) + st(`M${-96 + i * 23},0l-2,6l8,-2`, c3, 2.2) + st(`M${-90 + i * 23},-1v8`, c3, 1.6)) : '');
  });
  M.hunley = M.sub;
  // a deep-sea robot (ROV): float block, open frame, lights, two arms. o.beam adds light cones, o.tether a cable upwards
  def('rov', [-150, -100, 190, 110], {}, o => {
    const c = o.c || '#F2B632', c2 = o.c2 || '#2A3038', c3 = o.c3 || '#E9EEF0', g = nid();
    return (o.beam ? `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` + gp(pa('M118,-34L520,-150V70L118,-26Z', `url(#${g})`) + pa('M118,30L500,20V250L118,40Z', `url(#${g})`, 'opacity=".7"'), o.beam === true ? '' : o.beam) : '') +
      (o.tether ? st(`M-90,-92C-110,-160 -50,-220 -96,${-92 - o.tether}`, c2, 4, 'opacity=".9"') : '') +
      re(-134, -32, 250, 98, 'none', `stroke="${c2}" stroke-width="9"`) + st('M-50,-32V66M36,-32V66M-134,66H116', c2, 7) + st('M-146,74H128', c2, 9) +
      ci(-92, 18, 24, c2) + ci(-92, 18, 15, 'none', `stroke="${c3}" stroke-width="2.4" opacity=".8"`) + st('M-92,3V33M-107,18H-77', c3, 2.4, 'opacity=".8"') + re(-36, 0, 60, 34, c3, 'rx="16" opacity=".9"') + re(-28, 44, 44, 12, c, 'rx="5"') +
      pa('M-134,-92h236q14,0 14,14v46h-264v-46q0,-14 14,-14Z', c) + sh('M-134,-48h250v16h-264v-10Z', .2) + hi('M-126,-86h220q8,0 8,6h-236q0,-6 8,-6Z', .35) + re(-110, -70, 80, 10, c2, 'rx="3" opacity=".85"') +
      ci(126, 2, 23, c2) + ci(126, 2, 16, '#9FD8E6') + hi('M116,-8a14,14 0 0 1 14,-6a16,16 0 0 0 -14,6Z', .7) + re(108, -42, 18, 16, c2, 'rx="3"') + ci(126, -34, 5, '#FFF6C9') + re(108, 30, 18, 16, c2, 'rx="3"') + ci(126, 38, 5, '#FFF6C9') +
      st('M96,58L150,84L182,62', c2, 9) + st('M182,62l8,-12M182,62l12,2', c2, 6) + st('M70,66L124,104L158,98', c2, 8) + st('M158,98l10,-8M158,98l10,6', c2, 5);
  });
  // a modern survey ship. o.tow: [dx, dy] lowers a towfish on a cable from the stern frame; o.fan adds its sonar fan
  def('survey', [-204, -128, 204, 18], { wl: 0 }, o => {
    const c = o.c || '#1F4E79', c2 = o.c2 || '#F1EADB', c3 = o.c3 || '#17191D', hot = o.trim || '#E4572E', keel = o.keelc || '#7C2F26';
    const hull = 'M-192,-34V0Q-190,14 -176,16H130Q150,12 156,0Q180,-14 200,-46L118,-42L108,-32Z';
    const t = o.tow, fx = t ? -196 + t[0] : 0, fy = t ? -92 + t[1] : 0;
    return (t ? st(`M-196,-92Q${n1(-196 + t[0] * .2)},${n1(-92 + t[1] * .7)} ${fx + 30},${fy}`, c3, 2.4, 'opacity=".8"') + (o.fan ? M.sonarFan(fx, fy + 6, (o.fanSize || 1) * .8, { at: 'top', c: o.fanc }) : '') + pa(`M${fx - 34},${fy}q6,-9 20,-9h30q14,0 18,9q-4,9 -18,9h-30q-14,0 -20,-9Z`, hot) + pa(`M${fx - 34},${fy}l-14,-12v24Z`, c3) : '') +
      st('M70,-86V-128M54,-116H86M-172,-32L-198,-90M-150,-32L-188,-94M-200,-90L-186,-96', c3, 4) + ci(70, -122, 5, c2) + st('M-60,-34L-20,-84L10,-70', hot, 5) +
      re(8, -98, 22, 40, c2) + re(8, -98, 22, 9, hot) + pa('M22,-86H112L122,-42H22Z', c2) + pa('M56,-80H110L114,-68H56Z', c3) + sh('M22,-52H120L122,-42H22Z', .14) + re(-30, -52, 52, 12, c2) + ci(-118, -42, 10, c3) + ci(-118, -42, 4, c2) +
      under(hull, keel, o) + above(hull, c, o) + st('M-190,-26H176', c2, 2.4, 'opacity=".9"') + st('M40,-14H140', c2, 1.6, 'stroke-dasharray="0.1 8" opacity=".7"');
  });
  // a wreck on the seabed. o.kind 'ribs' (wooden skeleton, default) | 'liner' (a steel bow, with o.split the broken stern as well). o.bed: colour of the mud that buries its foot
  def('wreck', [-204, -104, 204, 46], { base: 40 }, o => {
    const R = rng(o.seed || 11), bed = o.bed ? pa('M-230,46V34Q-150,18 -70,30Q20,40 100,28Q170,18 230,34V46Z', o.bed) : '';
    if (o.kind === 'liner') { const c = o.c || '#33414B', c2 = o.c2 || '#B5562B', c3 = o.c3 || '#0E1418';
      const bow = pa('M198,-80L-28,-72L-44,-42L-26,-20L-48,8L-36,40H196Z', c) + sh('M198,-20L-30,-20L-48,8L-36,40H196Z', .2) + pa('M-18,-94H92L96,-72H-22Z', c) + range(6, i => re(-10 + i * 17, -88, 8, 9, c3, 'opacity=".7"')) +
        st('M150,-82L44,-100', c, 4) + st('M108,-80V-92M122,-80.5V-92.5M136,-81V-93M150,-81.5V-93.5M164,-82V-94M178,-82.5V-94.5M192,-83V-95M108,-92L194,-95', c, 1.8) +
        st('M-20,-52H190', c3, 2.4, 'stroke-dasharray="0.1 8" opacity=".8"') + st('M-36,-30H190', c3, 2.4, 'stroke-dasharray="0.1 8" opacity=".8"') + st('M-30,-8H190', c3, 2.4, 'stroke-dasharray="0.1 8" opacity=".6"') +
        st('M184,-62V-40M176,-36Q184,-26 192,-36', c3, 3) + range(26, i => { const x = -24 + i * 8.6 + R() * 4, l = 6 + R() * 16; return pa(`M${n1(x)},${-74 - (x + 28) * .035}q3,${n1(l * .6)} 0,${n1(l)}q-3,-${n1(l * .4)} 0,-${n1(l)}Z`, c2, 'opacity=".9"'); }) + range(12, i => { const x = -30 + R() * 220, y = -50 + R() * 60, l = 5 + R() * 10; return pa(`M${n1(x)},${n1(y)}q2.4,${n1(l * .6)} 0,${n1(l)}q-2.4,-${n1(l * .4)} 0,-${n1(l)}Z`, c2, 'opacity=".7"'); });
      const stern = o.split ? pa('M-200,40L-196,-30L-180,-54L-150,-40L-130,-60L-104,-30L-96,40Z', c) + sh('M-200,40L-198,0H-98L-96,40Z', .2) + st('M-192,-22H-112M-188,-4H-104M-190,14H-100', c3, 2.4, 'opacity=".6"') + pa('M-204,40c-12,-20 -10,-44 4,-52c10,14 10,36 4,52Z', o.prop || '#B08D4A') + range(9, i => re(-88 + R() * 44, 24 + R() * 12, 5 + R() * 9, 3 + R() * 4, c, `transform="rotate(${n1(R() * 60 - 30)} -70 30)"`)) + range(8, i => { const x = -190 + i * 11 + R() * 4, l = 6 + R() * 12; return pa(`M${n1(x)},${n1(-36 - R() * 14)}q3,${n1(l * .6)} 0,${n1(l)}q-3,-${n1(l * .4)} 0,-${n1(l)}Z`, c2, 'opacity=".9"'); }) : '';
      return stern + bow + bed; }
    const c = o.c || '#4A3828', c2 = o.c2 || '#7A6248', far = range(15, i => { const x = -160 + i * 23, h = (44 + 46 * Math.sin((i + .5) / 15 * Math.PI)) * (.55 + R() * .5); return st(`M${x + 12},30q-10,${n1(-h * .6)} 6,${n1(-h)}`, c2, 6, 'opacity=".8"'); });
    const near = range(15, i => { const x = -166 + i * 23, h = (48 + 50 * Math.sin((i + .5) / 15 * Math.PI)) * (.5 + R() * .55); return st(`M${x},38q-12,${n1(-h * .6)} 4,${n1(-h)}`, c, 8); });
    return far + st('M-190,30Q0,40 190,26', c, 10) + st('M-190,30C-204,0 -200,-50 -180,-84', c, 10) + st('M190,26C202,4 200,-30 188,-58', c, 9) + near + st('M-150,8Q0,20 150,4', c, 6, 'opacity=".9"') +
      range(5, i => re(-150 + R() * 280, 28 + R() * 10, 40 + R() * 40, 6, c2, `transform="rotate(${n1(R() * 10 - 5)} 0 34)" opacity=".9"`)) + bed;
  });
  // a log boat (the Pesse canoe is about 3 m of pine): seen from above and a little to the side. o.paddle
  def('dugout', [-200, -42, 200, 42], {}, o => {
    const c = o.c || '#8A5A33', c3 = o.c3 || '#2A1C12';
    return pa('M-196,2C-192,-30 -120,-38 0,-38C120,-38 186,-30 198,-6C190,26 120,38 0,38C-120,38 -190,30 -196,2Z', c) + sh('M-196,2C-190,30 -120,38 0,38C120,38 190,26 198,-6C186,14 120,22 0,22C-110,22 -176,18 -196,2Z', .2) +
      pa('M-170,-4C-150,-24 -80,-27 0,-27C90,-27 152,-22 174,-8C152,8 90,11 0,11C-80,11 -150,10 -170,-4Z', '#000', 'opacity=".42"') + st('M-150,-12C-90,-20 60,-22 150,-12', '#fff', 1.6, 'opacity=".16"') +
      st('M-170,22C-80,30 80,30 176,14M-150,30C-70,35 70,35 150,26', c3, 1.6, 'opacity=".3"') + range(5, i => st(`M${-190 + i * 5},${-8 + i * 2}l6,${10 - i}`, c3, 1.6, 'opacity=".35"')) +
      (o.paddle ? st('M-60,-70L60,-52', c3, 6) + pa('M60,-52l44,-4q14,6 0,16l-44,-4Z', c) : '');
  });
  // an ancient pleasure barge (Caligula's Nemi ships, Alexandria's thalamegos): a colonnaded pavilion on a broad hull
  def('barge', [-202, -146, 204, 14], { wl: 0 }, o => {
    const c = o.c || '#8E3B2E', c2 = o.c2 || '#EDE3CF', c3 = o.c3 || '#241810', gold = o.trim || '#D9A441', roof = o.roof || '#B5562B', drape = o.drape || '#6E3A6E';
    const hull = 'M-196,-62C-202,-24 -172,8 -140,12H140C172,8 192,-12 200,-44L178,-37C162,-16 150,-13 130,-13H-130C-150,-15 -168,-26 -178,-58Z';
    return range(4, i => st(`M-188,-60c${-4 - i * 5},${-14 - i * 4} ${2 - i * 3},${-34 - i * 4} ${22 - i * 7},${-38 - i * 3}`, gold, 4)) + st('M196,-42c10,-10 8,-26 -6,-28', gold, 5) +
      re(-104, -20, 208, 8, c2) + re(-96, -92, 192, 72, c3, 'opacity=".5"') + range(6, i => pa(`M${-88 + i * 30},-92q14,20 28,0Z`, drape)) + range(7, i => re(-94 + i * 30, -92, 8, 72, c2) + re(-96 + i * 30, -95, 12, 4, c2)) +
      re(-106, -106, 212, 14, c2) + sh('M-106,-97H106V-92H-106Z', .16) + pa('M-112,-106L-96,-132H96L112,-106Z', roof) + range(15, i => st(`M${-92 + i * 13},-130l${(i - 7) * -1.1},22`, '#000', 1.4, 'opacity=".2"')) + st('M-96,-132H96', gold, 3) +
      st('M124,-13V-70M170,-30V-70', c3, 3) + pa('M116,-70Q147,-82 178,-70Q147,-64 116,-70Z', drape) +
      under(hull, o.keelc || '#4E211A', o) + above(hull, c, o) + st('M-178,-58C-168,-26 -150,-15 -130,-13H130C150,-13 162,-16 178,-37', gold, 2.6) + st('M-170,-4H176', '#000', 3, 'opacity=".2"') +
      (o.oars ? range(12, i => ln(-120 + i * 20, -8, -134 + i * 20, 40, c3, 2.4)) : '');
  });
  // ---------------------------------------------------------------- more ships
  // a nuclear submarine of the 1960s (USS Thresher, USS Scorpion): teardrop hull, sail with planes, screw
  def('navysub', [-202, -62, 202, 28], {}, o => { const c = o.c || '#3C4650', c3 = o.c3 || '#14191E', b = 'M-190,0C-150,-12 -110,-26 -40,-28H120C168,-28 196,-14 200,0C196,14 168,28 120,28H-40C-110,26 -150,12 -190,0Z';
    return pa('M-168,-4L-186,-34H-166L-140,-8ZM-168,4L-186,34H-166L-140,8Z', c) + pa('M-196,-20q-8,20 0,40q8,-20 0,-40Z', o.c2 || '#B08D4A') + pa('M62,-26L68,-60H112Q118,-60 118,-54V-26Z', c) + pa('M70,-46H128V-40H66Z', c3) + st('M86,-60V-78M98,-60V-72', c, 3.4) + pa(b, c) + sh('M-190,0C-150,12 -110,26 -40,28H120C168,28 196,14 200,0C160,12 60,12 -190,0Z', .28) + hi('M-110,-19C-90,-23 -60,-24 -40,-24H120C150,-24 172,-18 182,-12C160,-17 140,-18 120,-18H-40C-70,-18 -90,-18 -110,-19Z', .22) + st('M-40,-4H150', c3, 1.6, 'opacity=".5" stroke-dasharray="26 10"'); });
  // a destroyer escort of 1944 (USS Samuel B. Roberts): long low hull, two gun mounts, one funnel, a lattice mast
  def('destroyer', [-203, -112, 203, 16], { wl: 0 }, o => { const c = o.c || '#5D6C78', c2 = o.c2 || '#8495A1', c3 = o.c3 || '#1C242B', h = 'M-198,-20V0Q-196,12 -184,14H168Q182,12 188,0L202,-40L130,-32L60,-24Z';
    const gun = (x, y, d) => pa(`M${x - 12},${y}v-9q0,-6 7,-6h10q7,0 7,6v9Z`, c2) + st(`M${x + d * 10},${y - 10}l${d * 22},-5`, c3, 3);
    return st('M28,-40V-110M14,-88H42M18,-100H38M28,-108L-60,-34M28,-104L150,-34', c3, 2) + st('M28,-40L22,-96M28,-40L34,-96', c3, 1.6) + re(30, -76, 34, 34, c2) + re(26, -80, 42, 8, c2) + st('M32,-70H62', c3, 5, 'stroke-dasharray="5 4"') + re(-14, -46, 90, 20, c2) + pa('M-22,-28L-26,-66H-4L-2,-28Z', c2) + pa('M-26,-66L-25,-58H-4L-4,-66Z', c3) + re(-110, -36, 78, 14, c2) + re(-86, -46, 34, 12, c2) + gun(112, -32, 1) + gun(84, -44, 1) + gun(-140, -20, -1) + range(3, i => el(-64 + i * 15, -28, 5, 3, c3)) +
      under(h, o.keelc || '#7C2F26', o) + above(h, c, o) + st('M-196,-3H188', c3, 3, 'opacity=".8"') + (o.num === false ? '' : `<text x="150" y="-12" font-size="19" fill="#fff" text-anchor="middle" font-weight="800">${o.num || ''}</text>`) + st('M-150,-10H120', c3, 1.6, 'stroke-dasharray="0.1 12" opacity=".6"'); });
  // a carrack of 1545 (Mary Rose): towering castles fore and aft, gunports low in the waist, St George's cross
  def('carrack', [-180, -276, 200, 30], { wl: 0 }, o => tall(o, { c: '#6B4425', trim: '#3E7A4E', keel: '#3A2616', lid: '#8E2F26', flag: ['#F3EBDD', '#B4332A'], flagKind: 'cross', belly: 13,
    hull: 'M-138,0L-152,-34L-162,-118L-116,-110L-114,-88L-70,-82L-68,-50L46,-46L48,-88L62,-98L132,-104L136,-84L112,-70L118,-40Q118,-16 104,0Q94,22 76,28H-124Q-138,22 -138,10Z',
    upper: 'M-162,-118L-116,-110L-114,-88L-70,-82L-69,-66L-112,-72L-157,-86ZM48,-88L62,-98L132,-104L136,-84L112,-70L48,-70Z',
    wale: 'M-156,-85L-112,-71L-68,-50L46,-46L112,-69', wale2: 'M-146,-14Q-40,-4 108,-12', shade: 'M-138,0L-146,-18Q-20,-6 112,-16Q108,-6 104,0Z',
    masts: [{ n: 'f', x: 84, y0: -98, y1: -218, top: -150, sq: [[-196, 84, -110, 98]] }, { n: 'm', x: -8, y0: -48, y1: -272, top: -176, sq: [[-168, 138, -64, 146], [-240, 72, -178, 108]] }, { n: 'z', x: -100, y0: -92, y1: -208, top: -160, pen: 26 }],
    some: ['m0', 'm1'], sprit: [112, -92, 198, -142], lateen: [-66, -112, -142, -204, -160, -124], staff: [-160, -118, -168, -178],
    ports: [[-112, 88, 8, -15, x => aft(x) * .8], [-104, -78, 2, -46, () => 0]],
    gallery: (c3, gold) => range(4, i => re(-152 + i * 10, -108 + i * 1.6, 5, 12, c3)) + range(5, i => re(66 + i * 13, -92 - i * .8, 6, 11, c3)), head: () => '' }));
  // ---------------------------------------------------------------- finding: sleds, boats, divers, beams
  // Argo, 1985: an open steel frame with cameras, lamps and a sonar, towed on a cable. o.cable: length of the line up, o.beam: lamp light below
  def('argo', [-160, -70, 160, 70], {}, o => { const c = o.c || '#E8EDF0', c2 = o.c2 || '#F2B632', c3 = o.c3 || '#1C262E', g = nid();
    return (o.beam ? `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3CF" stop-opacity=".62"/><stop offset="1" stop-color="#FFF3CF" stop-opacity="0"/></linearGradient>` + gp(pa(`M-104,66L-230,${66 + (o.beamLen || 380)}H40L-84,66ZM84,66L-40,${66 + (o.beamLen || 380)}H230L104,66Z`, `url(#${g})`), o.beam === true ? '' : o.beam) : '') + st(`M0,-68V${-68 - (o.cable || 0)}M-120,-42L0,-68L120,-42`, c, 4.5) +
      st('M-150,-42H140L156,-10V46H-150ZM-150,2H156M-80,-42V46M0,-42V46M80,-42V46M-150,46L-80,2L0,46L80,2L156,46', c, 6) + pa('M-150,-42h-10v62h10ZM-150,-30l-12,-26h22v26Z', c2) + re(-132, -28, 44, 24, c2, 'rx="6"') + re(-66, -30, 54, 26, c3, 'rx="13"') + re(14, -30, 56, 26, c2, 'rx="13"') + re(-62, 12, 48, 24, c2, 'rx="6"') + re(18, 12, 48, 24, c3, 'rx="6"') + [-94, 94].map(x => re(x - 18, 42, 36, 16, c3, 'rx="4"') + el(x, 60, 14, 6, '#FFF6D8')).join('') + ci(0, 56, 13, c3) + ci(0, 58, 6, '#9FD8E6'); });
  // a ship's boiler, end on: a riveted drum with three furnace doors (the first piece of Titanic anyone saw)
  def('boiler', [-150, -150, 210, 150], { base: 146 }, o => { const c = o.c || '#8A5A3C', c2 = o.c2 || '#5E3A26', c3 = o.c3 || '#150D09';
    return pa('M0,-146H70C160,-146 206,-80 206,0C206,80 160,146 70,146H0Z', c2) + range(3, i => st(`M${40 + i * 38},-${143 - i * i * 6}C${112 + i * 32},-96 ${112 + i * 32},96 ${40 + i * 38},${143 - i * i * 6}`, '#000', 3, 'opacity=".3"')) + ci(0, 0, 146, c) + ci(0, 0, 146, 'none', 'stroke="#000" stroke-opacity=".28" stroke-width="8"') + range(28, i => ci(132 * Math.cos(i * .2244), 132 * Math.sin(i * .2244), 4, c2)) + range(9, i => ci(-64 + (i % 5) * 32, -84 + (i / 5 | 0) * 32, 7, c2)) +
      [[-78, 34], [0, 62], [78, 34]].map(([x, y]) => ci(x, y, 37, c2) + ci(x, y, 29, c3) + st(`M${x - 24},${y + 4}H${x + 24}`, c2, 5) + st(`M${x - 20},${y + 14}H${x + 20}`, c2, 3)).join('') + hi('M-126,-60A140,140 0 0 1 -40,-134A170,170 0 0 0 -126,-60Z', .28); });
  // a scuba diver seen from the side, level in the water, lamp forward. o.beam for the light
  def('diver', [-200, -60, 190, 70], {}, o => { const c = o.c || '#1E2A33', c2 = o.c2 || '#F2B632', c3 = o.c3 || '#D7A47E', g = nid();
    return (o.beam ? `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#FFF3CF" stop-opacity=".6"/><stop offset="1" stop-color="#FFF3CF" stop-opacity="0"/></linearGradient>` + gp(pa('M186,30L560,-10V230L186,40Z', `url(#${g})`), o.beam === true ? '' : o.beam) : '') +
      st('M-20,6L-92,16L-142,-4', c, 24) + pa('M-138,-16L-200,-34L-190,-2L-140,8Z', c2) + st('M-16,14L-84,40L-134,32', c, 24) + pa('M-130,20L-196,30L-178,56L-132,44Z', c2) + pa('M-40,-10C-10,-26 50,-28 82,-16C96,-8 94,18 78,24C40,34 -10,30 -36,22Z', c) + re(-26, -46, 86, 22, c2, 'rx="11"') + pa('M60,-44h12v18h-12Z', c) + st('M70,-34C96,-46 116,-34 120,-14', c, 4) + st('M66,16C90,34 118,42 148,36', c, 17) + ci(152, 34, 8, c3) + re(154, 26, 30, 17, c2, 'rx="4"') + re(182, 24, 7, 21, '#FFF6D8') +
      ci(104, -8, 24, c) + pa('M108,-20h20q6,0 6,7v12q0,7 -7,7h-19Z', c2) + re(113, -15, 17, 15, '#9FD8E6', 'rx="3"') + re(120, 6, 14, 10, c, 'rx="4"') + (o.bubbles === false ? '' : [[132, -40, 7], [146, -62, 10], [128, -84, 6], [150, -104, 12]].map(b => ci(...b, 'none', `stroke="#DDF3FF" stroke-width="2.6" opacity=".8"`)).join('')); });
  // a helmet diver (Kronan, Vasa, La Belle's century of salvage): brass helmet, weighted boots; stands on its foot
  def('hardhat', [-80, -210, 80, 190], { base: 184 }, o => { const c = o.c || '#C9A36B', c2 = o.c2 || '#C98A2E', c3 = o.c3 || '#2A2018';
    return st('M0,-196C-10,-280 40,-330 10,-420', c3, 6, 'opacity=".8"') + pa('M-52,-86H52L70,50L52,62L38,-20V60L46,158H8L0,70L-8,158H-46L-38,60V-20L-52,62L-70,50Z', c) + sh('M52,-86L70,50L52,62L38,-20V60L46,158H8L0,70V-86Z', .14) + pa('M-52,154H-4V184H-60ZM52,154H4V184H60Z', c3) + re(-32, -34, 64, 46, c2, 'rx="6"') + ci(-62, 60, 11, c3) + ci(62, 60, 11, c3) + pa('M-58,-88Q0,-116 58,-88L50,-66H-50Z', c2) + ci(0, -146, 54, c2) + hi('M-42,-160A46,46 0 0 1 -6,-192A60,60 0 0 0 -42,-160Z', .5) + ci(0, -146, 27, c3) + ci(0, -146, 20, '#9FD8E6') + st('M-14,-162V-130M0,-166V-126M14,-162V-130', c3, 3) + ci(-46, -142, 11, c3) + ci(46, -142, 11, c3) + re(-14, -210, 28, 14, c3); });
  // a three-seat research submersible (Alvin's kind): white ball, orange tower, arm
  def('submersible', [-190, -110, 190, 100], {}, o => { const c = o.c || '#F1F3F2', c2 = o.c2 || '#E4572E', c3 = o.c3 || '#1C262E'; return re(-60, -108, 96, 60, c2, 'rx="8"') + re(-46, -96, 30, 20, c3, 'rx="4" opacity=".6"') + pa('M-184,-10C-170,-54 -110,-58 -60,-58H70C140,-58 176,-30 178,10C178,52 140,74 70,74H-90C-150,74 -190,40 -184,-10Z', c) + sh('M-184,-10C-190,40 -150,74 -90,74H70C140,74 178,52 178,10C160,44 110,48 60,48H-90C-140,48 -176,30 -184,-10Z', .16) + pa('M-184,-26l-6,-30h26l18,24ZM-184,26l-6,30h26l18,-20Z', c2) + ci(108, 10, 44, c3) + ci(108, 10, 33, '#9FD8E6') + hi('M84,2a26,26 0 0 1 24,-18a34,34 0 0 0 -24,18Z', .8) + re(-120, -6, 90, 12, c2) + st('M-120,84H100M-90,74V84M70,74V84', c3, 8) + st('M130,60L172,86L190,70', c3, 8) + ci(150, -42, 9, '#FFF6D8') + ci(56, -62, 8, '#FFF6D8'); });
  // a sonar fan from a point downwards; o.w spread, o.h depth, o.c colour, rings of echo inside
  M.info.sonarFan = { w: 400, h: 400, top: 0 }; M.sonarFan = (x, y, s = 1, o = {}) => { const g = nid(), w = (o.w || 400) / 2, h = o.h || 400, c = o.c || '#7FE0D0', y0 = o.at === 'top' ? 0 : -h / 2;
    return `<g transform="translate(${n1(x)},${n1(y)})${o.rot ? ` rotate(${o.rot})` : ''} scale(${s})"><g${an(o.a, o.l)}><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity=".05"/></linearGradient><path d="M0,${y0}L${-w},${y0 + h}Q0,${y0 + h * 1.12} ${w},${y0 + h}Z" fill="url(#${g})"/>` + range(4, i => { const k = (i + 1) / 5; return `<path d="M${n1(-w * k)},${n1(y0 + h * k)}Q0,${n1(y0 + h * k * 1.12)} ${n1(w * k)},${n1(y0 + h * k)}" fill="none" stroke="${c}" stroke-width="3" opacity="${n1(.8 - i * .15)}" data-l="pulse ${n1(3 + i * .7)}"/>`; }) + '</g></g>'; };
  // a lift bag (air balloon) with its strop; hang the load at o.at: 'base'
  def('liftBag', [-90, -170, 90, 170], { base: 166 }, o => { const c = o.c || '#F2B632', c3 = o.c3 || '#2A3038'; return pa('M-84,-80C-84,-190 84,-190 84,-80C84,-20 34,20 20,54H-20C-34,20 -84,-20 -84,-80Z', c) + sh('M20,-160C70,-150 84,-110 84,-80C84,-20 34,20 20,54H4C40,-10 60,-80 20,-160Z', .16) + st('M-28,-158C-50,-90 -30,0 -12,54M28,-158C50,-90 30,0 12,54', '#000', 2.4, 'opacity=".2"') + st('M-20,54L0,110L20,54M0,110V166', c3, 5) + ci(0, 110, 7, c3); });
  // ---------------------------------------------------------------- cargo and finds
  // a transport amphora. o.kind 'wine' (tall, pointed, default) | 'round' (Canaanite, squat) ; o.weed for growth
  def('amphora', [-100, -200, 100, 200], { base: 196 }, o => { const c = o.c || '#C9774A', c3 = o.c3 || '#8E4B2A', b = o.kind === 'round' ? 'M-34,-150H34L30,-112C98,-92 104,10 60,100C44,140 24,176 0,190C-24,176 -44,140 -60,100C-104,10 -98,-92 -30,-112Z' : 'M-30,-160H30L26,-86C84,-68 88,20 48,110C34,144 16,166 10,196H-10C-16,166 -34,144 -48,110C-88,20 -84,-68 -26,-86Z';
    const hd = o.kind === 'round' ? 'M-62,-88C-92,-86 -92,-40 -74,-34M62,-88C92,-86 92,-40 74,-34' : 'M-28,-146C-84,-150 -76,-96 -60,-70M28,-146C84,-150 76,-96 60,-70'; const g = nid();
    return st(hd, c3, 15) + pa(b, c) + `<clipPath id="${g}"><path d="${b}"/></clipPath><path d="M18,-200H120V210H-4C40,120 60,-20 18,-90Z" fill="#000" opacity=".17" clip-path="url(#${g})"/>` + re(-40, -174, 80, 18, c, 'rx="7"') + st('M-60,-30Q0,-16 60,-30', c3, 3, 'opacity=".5"') + (o.weed ? range(9, i => ci(-50 + (i * 37) % 96, -60 + (i * 53) % 190, 4 + (i * 7) % 8, o.weed, 'opacity=".85"')) : ''); });
  // a stocked ship's anchor; it leans well with rot 20 to 40
  def('anchor', [-130, -200, 130, 190], { base: 186 }, o => { const c = o.c || '#4A555E', c2 = o.c2 || '#8A5A33'; return ci(0, -176, 22, 'none', `stroke="${c}" stroke-width="10"`) + pa('M-10,-156H10L15,150H-15Z', c) + pa('M-112,-132L112,-140V-116L-112,-108Z', c2) + st('M0,168C-70,166 -112,120 -116,70M0,168C70,166 112,120 116,70', c, 22) + pa('M-130,96L-118,36L-84,86ZM130,96L118,36L84,86Z', c) + sh('M0,-156H10L15,150H0Z', .22); });
  // a ship's gun. o.bare: the barrel alone (as found on the bed)
  def('cannon', [-200, -76, 200, 90], { base: 86 }, o => { const c = o.c || '#4E6B5C', c2 = o.c2 || '#7A4E2C', c3 = o.c3 || '#17130F'; return (o.bare ? '' : pa('M-150,-6H60L50,30H-20L-30,46H-160Z', c2) + ci(-112, 58, 28, c2) + ci(20, 58, 28, c2) + ci(-112, 58, 8, c3) + ci(20, 58, 8, c3)) + ci(-186, -34, 13, c) + pa('M-176,-58C-150,-68 -100,-66 0,-58L176,-50L180,-58H196V-10H180L176,-18L0,-8C-100,-2 -150,-2 -176,-12Z', c) + sh('M-176,-12C-150,-2 -100,-2 0,-8L176,-18L180,-10H196V-26L-180,-24Z', .24) + hi('M-160,-56C-120,-60 -60,-58 170,-46V-42C-40,-52 -120,-52 -160,-50Z', .3) + re(-104, -65, 11, 62, c) + re(-20, -60, 10, 53, c) + re(70, -56, 9, 43, c) + ci(-46, -30, 10, c3, 'opacity=".5"') + el(196, -34, 5, 17, c3); });
  // a ship's bell. o.text: up to two short lines set in code
  def('bell', [-130, -160, 130, 150], {}, o => { const c = o.c || '#C99A3A', c3 = o.c3 || '#6E4E18'; return st('M-26,-112C-30,-156 30,-156 26,-112', c3, 13) + ci(0, 128, 20, c3) + pa('M-60,-104C-40,-122 40,-122 60,-104C74,-60 72,20 120,96V118H-120V96C-72,20 -74,-60 -60,-104Z', c) + sh('M24,-117C46,-116 56,-110 60,-104C74,-60 72,20 120,96V118H60C40,20 44,-60 24,-117Z', .16) + st('M-66,-74H66M-68,-62H68M-104,82H104', c3, 4, 'opacity=".7"') + [].concat(o.text || []).map((t, i, L) => `<text x="0" y="${12 + (i - (L.length - 1) / 2) * 36}" font-size="${o.size || 32}" text-anchor="middle" fill="${c3}" font-weight="800">${t}</text>`).join(''); });
  // a coin with a cross and a rim; o.kind 'plain' for a disc to write on
  def('coin', [-100, -100, 100, 100], {}, o => { const c = o.c || '#E0B23C', c3 = o.c3 || '#9A6F1A'; return ci(0, 0, 98, c) + ci(0, 0, 98, 'none', `stroke="${c3}" stroke-width="5"`) + ci(0, 0, 80, 'none', `stroke="${c3}" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"`) + (o.kind === 'plain' ? '' : st('M0,-58V58M-58,0H58M-20,-58H20M-20,58H20M-58,-20V20M58,-20V20', c3, 11)) + hi('M-84,-30A90,90 0 0 1 -20,-86A110,110 0 0 0 -84,-30Z', .5); });
  // an oxhide ingot, the four-handled copper bar of the Bronze Age (Uluburun carried about ten tonnes of them)
  def('ingot', [-140, -96, 140, 96], {}, o => { const c = o.c || '#B8683A', c3 = o.c3 || '#6E3618', d = 'M-136,-92C-100,-84 -60,-60 0,-60C60,-60 100,-84 136,-92L128,-52C108,-24 108,24 128,52L136,92C100,84 60,60 0,60C-60,60 -100,84 -136,92L-128,52C-108,24 -108,-24 -128,-52Z'; return pa(d, c) + `<path d="${d}" fill="none" stroke="${c3}" stroke-width="7" stroke-linejoin="round"/>` + sh('M-128,52C-60,34 60,34 128,52L136,92C100,84 60,60 0,60C-60,60 -100,84 -136,92Z', .18) + range(12, i => ci(-88 + (i * 47) % 180, -34 + (i * 29) % 66, 3 + i % 4, c3, 'opacity=".5"')) + (o.mark === false ? '' : st('M-14,-18L14,18M14,-18L-14,18', c3, 6)); });
  // a glazed bowl seen from the side with its inside showing (Nanhai One's cargo); o.stack: how many nested
  def('bowl', [-120, -60, 120, 70], { base: 66 }, o => { const c = o.c || '#9CC7B6', c2 = o.c2 || '#DDEFE4', c3 = o.c3 || '#5E8C7B', n = o.stack || 1; return range(n, i => `<g transform="translate(0,${-i * 26})">` + pa('M-116,-26C-104,30 -56,54 -34,56V66H34V56C56,54 104,30 116,-26Z', c) + sh('M40,-26H116C104,30 56,54 34,56V66H6C50,40 60,0 40,-26Z', .14) + el(0, -26, 116, 26, c2) + el(0, -22, 98, 18, c3, 'opacity=".45"') + '</g>'); });
  // a sea chest, open if o.open (gold inside)
  def('chest', [-130, -120, 130, 90], { base: 86 }, o => { const c = o.c || '#7A4E2C', c2 = o.c2 || '#D9A441', c3 = o.c3 || '#2A1C12'; return (o.open ? pa('M-118,-30L-128,-96Q0,-136 128,-96L118,-30Z', c) + sh('M-118,-30L-124,-70Q0,-106 124,-70L118,-30Z', .3) + range(13, i => ci(-100 + i * 16.6, -26 - (i % 3) * 9, 13, c2, `stroke="${c3}" stroke-opacity=".35" stroke-width="2"`)) : pa('M-120,-20C-120,-74 120,-74 120,-20Z', c)) + re(-120, -24, 240, 110, c) + sh('M-120,40H120V86H-120Z', .16) + re(-120, -24, 240, 13, c3, 'opacity=".5"') + [-84, 0, 84].map(x => re(x - 8, -24, 16, 110, c2)).join('') + re(-17, -14, 34, 36, c2) + ci(0, 2, 6, c3); });
  // a barrel lying down
  def('barrel', [-120, -80, 120, 80], { base: 76 }, o => { const c = o.c || '#8A5A33', c3 = o.c3 || '#2A1C12'; return pa('M-104,-58Q0,-94 104,-58Q122,0 104,58Q0,94 -104,58Q-122,0 -104,-58Z', c) + sh('M-104,58Q0,94 104,58Q114,30 114,16Q0,44 -114,16Q-114,30 -104,58Z', .22) + st('M-110,-24Q0,-42 110,-24M-112,10Q0,14 112,10M-108,40Q0,62 108,40', '#000', 2, 'opacity=".25"') + [-72, -44, 44, 72].map(x => st(`M${x},-${76 - Math.abs(x) * .12}Q${x * 1.16},0 ${x},${76 - Math.abs(x) * .12}`, c3, 8)).join(''); });
  // a compass rose
  def('compass', [-200, -200, 200, 200], {}, o => { const c = o.c || '#1C1A16', c2 = o.c2 || '#D2351F', c3 = o.c3 || c; const p4 = (r, w, off, f, g) => range(4, i => `<g transform="rotate(${off + i * 90})">` + pa(`M0,${-r}L${w},${-w}L0,0Z`, f) + pa(`M0,${-r}L${-w},${-w}L0,0Z`, g) + '</g>'); return ci(0, 0, 150, 'none', `stroke="${c3}" stroke-width="5"`) + ci(0, 0, 138, 'none', `stroke="${c3}" stroke-width="2"`) + range(36, i => `<path d="M0,-150V-${i % 9 ? 160 : 170}" stroke="${c3}" stroke-width="3" transform="rotate(${i * 10})"/>`) + p4(120, 22, 45, c, '#fff8') + p4(166, 28, 0, c2, c) + ci(0, 0, 10, c) + (o.letters === false ? '' : `<text x="0" y="-174" font-size="34" text-anchor="middle" fill="${c}" font-weight="800">N</text>`); });
  // ---------------------------------------------------------------- ice, plants, scenery
  // an iceberg with its larger part under water (anchor 'wl')
  def('iceberg', [-200, -130, 200, 260], { wl: 0 }, o => { const c = o.c || '#F3FAFD', c2 = o.c2 || '#BFE0EC', c3 = o.c3 || '#5FA9C4'; return pa('M-176,0L-196,70L-140,160L-60,196L-10,256L70,206L150,150L196,60L172,0Z', c3, 'opacity=".62"') + pa('M-10,0L-10,256L70,206L150,150L196,60L172,0Z', '#000', 'opacity=".14"') + pa('M-166,0L-130,-62L-96,-54L-50,-126L4,-92L30,-104L92,-48L120,-54L164,0Z', c) + pa('M-50,-126L-28,-60L-60,0H164L120,-54L92,-48L30,-104L4,-92Z', c2) + pa('M4,-92L20,-40L0,0H100L92,-48L30,-104Z', c, 'opacity=".7"'); });
  // weed swaying from its foot
  def('kelp', [-90, -200, 90, 200], { base: 200 }, o => { const c = o.c || '#2F6B4F', c2 = o.c2 || '#3F8762'; return [[-50, 320, c], [0, 390, c2], [46, 280, c]].map(([x, h, f], k) => `<g data-l="sway ${3 + k} ${.9 + k * .2} ${k}" data-o="50% 100%">` + st(`M${x},200C${x - 30},${200 - h * .35} ${x + 34},${200 - h * .65} ${x + 4},${200 - h}`, f, 7) + range(8, i => { const u = (i + 1) / 9, y = 200 - h * u, d = i % 2 ? 1 : -1, xx = x + Math.sin(u * 6) * 9; return pa(`M${n1(xx)},${n1(y)}q${d * 22},-26 ${d * 44},-22q-14,22 -${d * 44 * d},22Z`, f); }) + '</g>').join(''); });
  // a navigation buoy (anchor 'wl')
  def('buoy', [-70, -170, 70, 60], { wl: 0 }, o => { const c = o.c || '#E4572E', c3 = o.c3 || '#1C262E'; return st('M-34,-20L-14,-118H14L34,-20M-26,-62H26M-20,-92H20', c, 8) + re(-10, -142, 20, 26, '#FFF3C4', 'rx="6"') + re(-14, -122, 28, 7, c3) + pa('M-66,-22H66L54,22Q0,44 -54,22Z', c) + sh('M-60,2H60L54,22Q0,44 -54,22Z', .22); });
  // waves(y, {c, op, amp, len, w}): a band of water from y down with a moving crest line; layer two or three of them with different y
  M.waves = (y, o = {}) => { const L = o.len || 90, a = o.amp || 14, n = Math.ceil(1300 / (L * 2)) + 1; return `<g data-l="bob ${o.sway || 14} 4 ${o.v || .9}"><path d="M-140,${y}${range(n, () => `q${L / 2},${-a} ${L},0t${L},0`)}V${y + (o.h || 1900)}H-140Z" fill="${o.c || '#2C93BA'}" opacity="${o.op ?? 1}"/>${o.foam ? `<path d="M-140,${y}${range(n, () => `q${L / 2},${-a} ${L},0t${L},0`)}" fill="none" stroke="${o.foam}" stroke-width="5"/>` : ''}</g>`; };
  // seabed(y, {c, c2, stones, seed}): a rolling sea floor to the bottom of the frame
  M.seabed = (y, o = {}) => { const R = rng(o.seed || 9), c = o.c || '#1D2D38', c2 = o.c2 || '#121D25', p = Array.from({ length: 10 }, (_, i) => [-40 + i * 130, y + (R() - .5) * 46]); return pa(blob(p, .2, false) + 'V2000H-40Z', c) + pa(`M-40,${y + 120}Q300,${y + 60} 560,${y + 130}T1140,${y + 100}V2000H-40Z`, c2) + range(o.stones ?? 26, () => { const x = R() * 1080, r = 6 + R() * 20; return el(x, y + 34 + R() * 260, r * 1.5, r, c2, 'opacity=".9"') + el(x - r * .3, y + 30 + R() * 2, 0, 0, c); }); };
  // iceFloes(y, {c, c2, n, seed}): flat pack ice from y down, for Endurance and the Franklin ships
  M.iceFloes = (y, o = {}) => { const R = rng(o.seed || 5), h = o.h || 500; let s = ''; for (let r = 0; r < (o.rows || 6); r++) { const k = r / (o.rows || 6), yy = y + h * k * k + 10, z = .35 + k * 1.4; for (let x = -80 + R() * 80; x < 1160; x += 190 * z + R() * 60) { const w = 170 * z, t = 26 * z; const top = [[x, yy + t], [x + w * .22, yy], [x + w * .8, yy + 3 * z], [x + w, yy + t * .9], [x + w * .74, yy + t * 1.9], [x + w * .2, yy + t * 2]].map(p => p.map(n1).join(',')); s += pa('M' + [top[0], top[5], top[4], top[3]].join('L') + `l${n1(-w * .26)},${n1(t * 1.4)}h${n1(-w * .54)}Z`, o.c2 || '#A9CBDA') + pa('M' + top.join('L') + 'Z', o.c || '#F3FAFD'); } } return s; };
  // bubbles(x, y, n, {c, h, w}): a rising string of air
  M.bubbles = (x, y, n = 8, o = {}) => { const R = rng(o.seed || 3); return range(n, i => `<g data-l="bob ${n1(6 + R() * 8)} 9 ${n1(1 + R())}">` + ci(x + (R() - .5) * (o.w || 60), y - i / n * (o.h || 300), 4 + R() * 12, 'none', `stroke="${o.c || '#DDF3FF'}" stroke-width="3" opacity="${n1(.4 + R() * .5)}"`) + '</g>'); };
  window.__MSEA = { def, pa, st, sh, hi, ci, el, re, gp, an, rng, range, nid, n1, ln, sq, pennant, flagOf };
})();
