// Not a film: every sea motif, three or four to a sheet, on the grounds they are used on. bash shorts/lw/still.sh _gallery-sea
function FILM() {
  const pal = { bg: '#E8DFCC', ink: '#1C1A16', hot: '#D2351F', cap: '#1C1A16', capink: '#F4EAD6' };
  const G = window.GALLERY || [
    ['#BFD9DE', 'wl', ['liner', 2.4, {}], ['warship', 1.22, {}], ['galleon', 1.35, {}]],
    ['#E9DFC6', 'wl', ['cog', 1.25, {}], ['longship', 1.55, {}], ['merchant', 1.45, {}]],
    ['#F0D9B0', 'wl', ['junk', 1.35, {}], ['dhow', 1.12, {}], ['barge', 1.8, {}]],
    ['#C9D3C8', 'wl', ['steamer', 1.7, { smoke: true }], ['barquentine', 1.5, {}], ['survey', 1.9, {}]],
    ['#0D4A75', '', ['sub', 2.2, { cut: 1, c: '#7D8890', c3: '#0B1420' }], ['rov', 1.4, { beam: 1 }], ['dugout', 2, {}]],
    ['#0A3350', 'base', ['wreck', 2, { bed: '#1D2D38', c: '#8A6B4A', c2: '#5E4630' }], ['wreck', 2.2, { kind: 'liner', bed: '#1D2D38', split: 1, c: '#5F7685' }]],
    ['#BFD9DE', 'wl', ['carrack', 1.2, {}], ['destroyer', 2.3, { num: '413' }], ['iceberg', .8, {}], ],
    ['#0D4A75', '', ['navysub', 2.2, { c: '#8296A5' }], ['argo', 1.2, { beam: 1, beamLen: 130 }], ['submersible', 1.4, {}]],
    ['#0D4A75', '', ['diver', 1.8, { beam: 1 }], ['hardhat', .95, {}], ['liftBag', .95, {}]],
    ['#E8DFCC', '', ['amphora', .95, {}], ['anchor', .95, {}], ['boiler', 1.1, {}]],
    ['#E8DFCC', '', ['cannon', 1.4, {}], ['bell', 1.1, { text: ['SHIP', '1717'] }], ['ingot', 1.3, {}]],
    ['#E8DFCC', '', ['coin', 1.2, {}], ['bowl', 1.05, { stack: 4 }], ['chest', 1.15, { open: 1 }], ['barrel', 1.2, {}]],
    ['#C9D3C8', '', ['compass', .72, {}], ['kelp', .66, {}], ['buoy', 1.2, {}], ['sonarFan', .66, { c: '#1C6A74' }]],
  ];
  G.push(["#0A3350", "scenery"]);
  const scenes = G.map((g, i) => { const [bg, at, ...it] = g, dark = parseInt(bg.slice(1, 3), 16) < 90, ink = dark ? '#F0F6FA' : '#1C1A16', n = it.length, st = 1180 / n;
    if (at === 'scenery') return { b: i, tr: 'cut', bg: '#BFD9DE', ink: '#1C1A16', html: svg(M.waves(420, { c: '#5FB7CF', foam: '#fff' }) + M.waves(480, { c: '#2C93BA', v: 1.2 }) + M.bubbles(300, 800, 9) + M.seabed(1000) + M.iceFloes(1150, { h: 420 })) };
    return { b: i, tr: 'cut', bg, ink, html: svg(it.map((m, k) => { const y = 160 + st * (k + (at ? .86 : .5)); return (at === 'wl' ? F(`M0,${y}H1080V${y + 60}H0Z`, '#3D7EA6', '', 'opacity=".55"') : '') + M[m[0]](540, y, m[1], { ...(at ? { at } : {}), ...m[2] }) + T(m[0] + (m[2].kind ? ' ' + m[2].kind : ''), 40, 160 + st * k + 40, 34, ink); }).join('')) }; });
  // the format pieces of fmt-water.js that the three exemplars do not show
  const w = WATER, n0 = scenes.length, wood = { L: 30, B: 4.2, D: 5, sheer: 1.6, sheerA: 2.4, rake: 4, ent: 13, run: 14, tr: .5, ports: false, rail: false, rust: false, house: [[23, 29.5, 1.8, 2.4]], masts: [{ x: 9, h: 15 }, { x: 17, h: 18 }] };
  const sc = w.scan({ ...wood, x: 540, y: 980, s: 30, yaw: 30, turn: 8, pitch: 14, n: 4000, c: '#9BE3F5' });
  scenes.push(
    w.dive({ b: n0, look: 1, depth: 3008, readout: { c: '#0B2A3D' }, stops: [{ at: '+0', m: 0, y: 860 }], surface: () => M.barquentine(560, 0, 1.9, { at: 'wl' }) + M.iceFloes(6, { h: 180, rows: 3 }), hud: w.guessBox({ y: 1060 }) }),
    w.dive({ b: n0 + 1, look: 2, depth: 50, stops: [{ at: '+0', m: 0, y: 500 }, { at: '+2', m: 50, y: 1210 }], bottom: (y) => M.merchant(420, y - 6, 1, { sails: false }) + M.amphora(760, y + 24, .4, { at: 'base', rot: 70 }) + M.ingot(900, y + 10, .5) + M.kelp(990, y + 20, .6, { at: 'base' }), hud: w.layer(M.diver(620, 720, 1.1, { beam: true })) + w.tag(120, 420, '1982', 'found by a sponge diver') }),
    w.dive({ b: n0 + 2, look: 0, depth: 2124, stops: [{ at: '+0', m: 2124, y: 1230 }], bottom: y => w.hull3({ ...wood, x: 560, y: y + 20, s: 24, yaw: 52, pitch: 5, c: '#8A6B4A' }).svg, hud: w.guess(['200 m', '1,200 m', '2,124 m'], { hit: 2, hitAt: '+2', y: 480, title: 'How deep?' }) }),
    { b: n0 + 3, bg: '#03121F', ink: '#fff', html: sc.html + chip('scan(), a wooden ship', 56, 160, { c: '#FFB02E' }), tick: sc.tick },
    { b: n0 + 4, html: w.board({ look: 1, ship: (x, y) => M.carrack(x, y, .95, { at: 'wl' }), shipLabel: 'Mary Rose, 1545', guilty: 1, stampAt: '+1.6', suspects: [{ name: ['The', 'French'], line: 'A cannonball?', icon: 'cannon' }, { name: ['The', 'wind'], line: 'A sudden gust', icon: 'wind' }, { name: ['The', 'crew'], line: 'Would not obey', icon: 'turn' }] }), bg: LOOK.WS[1].bg, ink: '#fff' },
    { b: n0 + 5, bg: LOOK.WS[2].bg, ink: '#fff', html: w.suspect({ look: 2, n: 2, name: 'The wind', who: 'a sudden gust', art: (W0, H0, p) => M.carrack(440, 330, 1.05, { at: 'wl', rot: 8 }), notes: [{ text: 'Seen by one survivor', at: '+0.4' }] }) },
    w.dig({ b: n0 + 6, look: 1, landmark: 'glass', lx: 700, stops: [{ at: '+0', i: 0 }], layers: [{ depth_m: 7, date: 'about 240', label: ['A temple', 'of Mithras'], find: (x, y) => w.drum(x, y + 520, 800, 380) }] }),
    w.dig({ b: n0 + 7, look: 2, landmark: 'basilica', band: 640, stops: [{ at: '+0', i: 0, y: 240 }], layers: [{ depth_m: 5, date: '4th century', label: ['An older church'], sub: 'two layers, one frame', find: (x, y, W0, H0) => w.nest({ n: 1, x: x + 230, y: y + H0, w: W0, h: 260, nums: false }) }, { depth_m: 10, date: '1st century', label: ['A Roman house'] }] }),
    { b: n0 + 8, bg: '#0A3350', ink: '#fff', html: w.frame(120, 420, 840, 620, M.boiler(420, 330, 1.3), { label: 'CAMERA 2' }) + chip('frame()', 56, 160, { c: '#FFB02E' }) });
  return { pal, scenes };
}
