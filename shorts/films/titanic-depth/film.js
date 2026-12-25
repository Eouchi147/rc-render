// 18.01 Wreck Dive exemplar: one water column, a gauge, a guess. Pieces: WATER.dive, column, hull3, scan, cone (docs: lw/KIT-water.md)
function FILM() {
  const w = WATER, p = w.full('WD', 0), night = '#0A1730', K = w.layer;
  // Titanic's bow as it lies: broken off behind the bridge, sunk in the mud. One shape, drawn solid, as points, and in close-up
  const bow = { L: 92, B: 14, D: 21, sheer: 5, ent: 66, mid: .35, dist: 101, house: [[64, 90, 7, 9]], masts: [{ x: 40, h: 16, lean: 34, w: .9 }], broken: 1 };
  const solid = (x, y, s, o = {}) => w.hull3({ ...bow, x, y, s, yaw: 66, pitch: 3, c: '#4F7A88', ...o }).svg;
  const mud = (y, c = p.bed, c2 = p.bed2) => F(`M-40,${y + 20}C160,${y - 34} 300,${y - 10} 470,${y + 10}S860,${y - 30} 1120,${y + 6}V1960H-40Z`, c) + F(`M-40,${y + 130}Q360,${y + 60} 620,${y + 140}T1120,${y + 110}V1960H-40Z`, c2);

  // 1. the surface at night: the ship, the question, the first metres down
  const s0 = w.dive({ b: 0, depth: 3800, stops: [{ at: '+0', m: 0, y: 900 }, { at: '^0.1', m: 260, y: 640, d: 1.5 }], readout: { y: 1010, size: 200, a: 'fade @watch-0.1 .25' },
    surface: () => M.liner(560, 0, 2.35, { at: 'wl', c: '#05080F', c2: '#F4DFA6', c3: '#D08A2C', cap: '#05080F', keelc: '#3A1C1C', smoke: true, smokec: '#26365A' }) + F('M90,0H1010L900,190H200Z', '#FFE3A0', '', 'opacity=".16"'),
    hud: badge('Wreck Dive', '18.01', { y: 150 }) + tx(['Guess', 'the depth.'], 52, 214, 238, { k: 'c', at: '+-0.5', lh: .84, out: '@watch' }) + w.guessBox({ x: 130, y: 1040, w: 620, out: '@watch-0.2' }) });

  // 2. where: the real coast, the night, the distance
  const m = wmap({ lat: 41.73, lon: -49.95, span: 20, at: [.7, .4], land: '#C9B88E', sea: '#0F3B63', edge: '#7E6F4B', shelf: '#7FC4E8' }), T0 = m.pt(41.7256, -49.9469), N0 = m.pt(47.56, -52.71);
  const s1 = { b: 1, tr: 'slab', bg: '#0F3B63', html: svg(m.svg) + svg(P(`M${N0}L${T0}`, p.hot, 8, 'draw @400-0.2 1', '') + C(N0[0], N0[1], 13, p.hot, 'pop @400-0.3 .3') + pin(T0[0], T0[1], 'Titanic', { size: 96, at: '+0.15', side: 'd', len: 30, c: p.hot, ink: p.ink }) + T('Newfoundland', N0[0] + 24, N0[1] - 70, 72, p.ink, 'fade +0.2 .3', 'class="wb"')) +
      tx(['15 April', '1912'], 56, 890, 214, { k: 'c', at: '+0', c: p.ink, lh: .86 }) + chip('about 400 nautical miles', 56, (N0[1] + T0[1]) / 2 + 30, { c: p.hot, ink: night, size: 40, at: '@400' }), ev: [['@15th', 'low'], ['@400', 'figure']] };

  // 3. seventy-three years of looking: a ship on the surface, its light too short
  const beam = (x, a) => G(w.cone(x, 660, 90, 520, 150, { c: '#8FE3F2', op: .5 }), a);
  const s2 = { b: 1, at: '@For', tr: 'cut', bg: night, html: svg(F('M0,660H1080V1920H0Z', '#0B3556') + F('M0,980H1080V1920H0Z', '#062038') + F('M0,1240H1080V1920H0Z', '#020C17')) +
      svg(G(M.survey(300, 660, 1.05, { at: 'wl', c: '#E8EEF2', c2: '#B9C8D3', c3: '#5C7689', trim: p.hot }) + beam(230), 'move +0.1 3 480 0') + G(solid(620, 1700, 6.5, { c: '#3B6474', rust: false }), 'fade @nobody .8')) + num(0, 73, 50, 170, 440, { at: '+0', d: 1.5, c: p.hot }) + tx(['years', 'lost'], 540, 214, 170, { k: 'c', at: '+0.2', c: p.ink }) , ev: [['@73', 'figure']] };

  // 4. down: the camera robot falls through the dark, the metres are said and seen
  const s3 = w.dive({ b: 2, depth: 3800, readout: { size: 236, y: 170 },
    stops: [{ at: '+0', m: 260, y: 640 }, { at: '@1000', m: 1000, y: 820, d: 1.5 }, { at: '@3000', m: 3000, y: 820, d: 1.3 }, { at: '@She', m: 3560, y: 760, d: .9 }, { at: '@metres#2', m: 3800, y: 1190, d: 1.6 }],
    bigMarks: [500, 1000, 1500, 2000, 2500, 3000, 3500],
    bottom: (y) => solid(600, y + 80, 11) + `<g transform="translate(0,${y})">` + mud(20) + '</g>',
    hud: K(G(P('M560,560C540,300 620,60 560,-60', p.ink, 5, '', 'opacity=".7"') + w.cone(500, 700, 112, 620, 150) + w.cone(640, 700, 68, 620, 150) + M.rov(560, 640, 1.15, {}), '', 'data-l="bob 10 8 1.3"'), { z: 5 }) });

  // 5. the whole depth in one look: eleven Eiffel Towers, true to scale, the ship at the top to the same scale
  const s4 = { b: 2, at: '@More', tr: 'cut', bg: p.abyss, html: w.column({ depth: 3800, unit: 330, n: 11, y0: 250, y1: 1240, x: 800, half: 110, at: '+0.05', each: .1,
      top: (q, k) => M.liner(800, 0, 269 * k / 400, { at: 'wl', c: '#05080F', c2: '#F4DFA6', c3: '#D08A2C' }), bottom: (y, q, k) => M.wreck(800, y + 4, .3, { at: 'base', kind: 'liner', c: '#6E93A0' }) }) +
      tx('11', 40, 420, 560, { k: 'c', at: '@11-0.15', c: p.hot }) + tx(['Eiffel', 'Towers'], 60, 960, 150, { k: 'c', at: '@eiffel-0.1', c: p.ink, lh: .86 }), ev: [['@11', 'thud']] };

  // 6. 1985: the secret mission
  const cable = 'M330,640C330,860 420,980 560,1080';
  const s5 = { b: 3, tr: 'push', bg: night, html: svg(F('M0,560H1080V1920H0Z', '#0E4470') + F('M0,900H1080V1920H0Z', '#072A4A') + F('M0,560H1080', '', '') + P('M0,560H1080', p.foam, 5) + M.survey(500, 560, 1.7, { at: 'wl', c: '#DCE6EC', c2: '#F7FAFB', c3: '#5C7689', trim: p.hot }) + G(M.navysub(330, 960, 1.45, { c: '#7892A3', flip: 1, rot: 5 }) + T('USS Thresher', 120, 1086, 50, p.ink, '', 'class="wb"'), 'left @surveying-0.1 .6 -700') + G(M.navysub(740, 1140, 1.45, { c: '#7892A3', rot: -4 }) + T('USS Scorpion', 640, 1264, 50, p.ink, '', 'class="wb"'), 'left @surveying+0.2 .6 700')) +
      tx('1985', 50, 160, 250, { k: 'c', at: '+0', c: p.hot }) + stamp(['Secret Navy', 'mission'], 560, 176, { at: '@secret', size: 66, c: '#FF6B57', rot: -5 }), ev: [['@secret', 'thud']] };
  // 7. twelve days
  const s6 = { b: 3, at: '@He', tr: 'slab', bg: p.hot, ink: night, html: tx('12', 40, 170, 520, { k: 'c', at: '@12-0.25', c: night }) + tx(['days', 'left'], 560, 262, 190, { k: 'c', at: '+0', c: night, lh: .86 }) + svg(w.cells(12, 58, 730, { cols: 6, size: 146, gap: 17, at: '@12-0.1', each: .07, c: '#FFF3D6', hot: night, ink: night })) + tx('He spent them here.', 60, 1130, 92, { k: 'n i', at: '@spent-0.1', c: night }), ev: [['@12', 'figure']] };

  // 8. follow the trail, not the ship: the sea floor from above
  seed(12); const trail = Array.from({ length: 120 }, (_, i) => { const u = i / 119, x = 60 + u * 760 + (rnd() - .5) * (60 + 170 * u), y = 1180 - u * 560 + (rnd() - .5) * (60 + 170 * u), r = 4 + rnd() * (6 + 12 * u); return F(blob([[x - r, y], [x, y - r * .7], [x + r * 1.1, y + r * .2], [x, y + r * .8]]), rnd() > .3 ? '#E9CFA0' : p.hot, `pop @debris~${(-.5 + u * 1.3).toFixed(2)} .3`); }).join('');
  const s7 = { b: 4, tr: 'cut', bg: '#0B2233', html: paper('contour', { c: '#9FD3E6', op: .16, x: 300, y: 900, step: 60 }) + svg(trail + G(G(M.wreck(0, 0, .01, {}), '') + `<g transform="translate(900,560) rotate(-36)"><path d="M-120,-32H60Q120,-20 134,0Q120,20 60,32H-120L-104,8L-122,-8Z" fill="none" stroke="${p.ink}" stroke-width="6" stroke-dasharray="16 13"/></g>` + T('?', 878, 588, 80, p.ink, '', 'class="wb"'), 'fade +0 .2; fadeo @debris .4')) +
      tx('Not the ship.', 56, 164, 150, { k: 'c', at: '+0', c: p.ink }) + tx('Its trail.', 56, 300, 250, { k: 'c', at: '@debris-0.2', c: p.hot }), ev: [['@debris', 'figure']] };

  // 9. the camera sled passes over a boiler
  const s8 = { b: 4, at: '@Just', tr: 'push', bg: '#010910', html: svg(F('M0,0H1080V1920H0Z', '#031423') + mud(1130) + G(M.boiler(620, 1190, 1.55, { at: 'base', c: '#A2714F', c2: '#6B452F' }), 'fade @camera-0.2 1.1') + [[150, 1190, 26], [250, 1220, 16], [930, 1200, 22], [1010, 1180, 14]].map(q => F(blob([[q[0] - q[2], q[1]], [q[0], q[1] - q[2] * .7], [q[0] + q[2], q[1]], [q[0], q[1] + q[2] * .5]]), '#4B5B63')).join('') + F('M0,1130H1080V1920H0Z', p.bed2, '', 'opacity=".25"') + G(M.argo(1180, 760, 1.5, { beam: true, beamLen: 250, cable: 700 }), 'move +0 3.2 -560 0')) +
      tx(['1 September 1985', 'just after 1 a.m.'], 56, 160, 74, { k: 'c', at: '+0', c: p.ink, lh: 1 }) + tx('A boiler.', 56, 330, 190, { k: 'c', at: '@boiler-0.1', c: p.hot }), ev: [['@boiler', 'verdict']] };

  // 10. 2022: the whole wreck as a model of points
  const sc = w.scan({ ...bow, x: 540, y: 1130, s: 12.5, yaw: 20, turn: 4.4, pitch: 9, at: '+0', d: 2.6, n: 5200, c: '#9BE3F5', hot: p.hot, r: 4.4 });
  const s9 = { b: 5, tr: 'cut', bg: '#03121F', html: paper('grid', { c: '#5FB7CF', op: .13, step: 72 }) + sc.html + num(0, 715000, 48, 176, 230, { at: '@715000-0.7', d: 1.5, c: p.hot }) + tx('photographs, one model', 58, 408, 66, { k: 'n i', at: '@images-0.2', c: p.ink }) + chip('2022', 58, 1236, { c: p.ink, ink: night, size: 46, at: '+0' }), tick: sc.tick, ev: [['@715000', 'figure']] };

  // 11. two years later: the railing lets go
  const post = (x) => { const y = 860 - (x - 60) * .13; return P(`M${x},${y}v-190`, '#8FB3BF', 15); }, bar = (x0, x1, h) => P(`M${x0},${860 - (x0 - 60) * .13 - h}L${x1},${860 - (x1 - 60) * .13 - h}`, '#8FB3BF', 13), run = (a, b, st) => { let s = ''; for (let x = a; x <= b; x += st) s += post(x); return s + bar(a, b, 190) + bar(a, b, 96); };
  const rusty = Array.from({ length: 34 }, (_, i) => { const x = 20 + i * 33, y = 890 - (x - 60) * .13, l = 40 + (i * 67) % 190; return P(`M${x},${y}v${l}`, i % 3 ? '#B9602F' : '#8A4524', 9 + i % 4 * 3, '', 'opacity=".8"'); }).join('');
  const s10 = { b: 5, at: '@Two', tr: 'slab', bg: '#052238', html: svg(w.cone(1080, 60, 128, 1500, 620, { c: '#BFE9F5', op: .3 }) + F('M-20,868L1100,722V1960H-20Z', '#3D6472') + F('M-20,868L1100,722V764L-20,910Z', '#7FA6B4') + rusty + M.anchor(850, 1130, .95, { c: '#1B2F38', c2: '#1B2F38' }) + run(60, 340, 140) + run(830, 1110, 140) + G(run(410, 760, 116), 'fall @fallen-0.15 1.5 -110 900 -34')) + tx('2024', 56, 160, 250, { k: 'c', at: '+0', c: p.hot }) + tx('The railing is gone.', 62, 420, 84, { k: 'n i', at: '@fallen-0.55', c: p.ink }), ev: [['@fallen', 'thud']] };

  // 12. the answer, and what nobody knows
  const s11 = { b: 6, tr: 'push', bg: '#DCEBF2', ink: '#0B2A3D', hot: '#D9501E', html: verdict('Strong evidence', { q: 'Is the Titanic falling apart?', sub: ['How long she has left:', 'nobody can say.'], sat: '@how-0.1' }), ev: [['@strong', 'verdict']] };

  // 13. the bow in the dark, the gauge stopped, the question
  const s12 = w.dive({ b: 7, depth: 3800, stops: [{ at: '+0', m: 3800, y: 1200 }], readout: false, tapeNumbers: false, bottom: (y) => w.cone(1080, y - 700, 148, 1300, 420, { c: '#CFF2FF', op: .34 }) + solid(800, y + 80, 13, { yaw: 70 }) + `<g transform="translate(0,${y})">` + mud(40) + '</g>',
    hud: '' });
  s12.html += ask(['How close was', 'your guess?'], { x: 130, y: 392, size: 138, at: '+1.9', tag: 'Tell us', c: p.ink, tagink: night }) + tx('3,800 m', 126, 160, 200, { k: 'c', at: '+0', c: p.hot });
  return { pal: w.pal('WD', 0), scenes: [s0, s1, s2, { tr: 'cut', ...s3, ev: [['@1000', 'low'], ['@3000', 'low'], ['@3800', 'figure']] }, s4, s5, s6, s7, s8, s9, s10, s11, { tr: 'cut', ...s12 }] };
}
