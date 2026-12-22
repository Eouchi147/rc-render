// every motif of motifs-land.js, large: 6 per scene, light grounds and dark grounds in turn. G6 = pages of [name, options, label]
function FILM() {
  document.head.insertAdjacentHTML('beforeend', '<style>#cap{display:none}</style>');
  const P6 = [
    [['pyramid'], ['pyramid', { casing: 'top' }], ['pyramid', { casing: 'full' }], ['pyramid', { cut: true }], ['kushPyramid', { s: .8 }], ['kushPyramid', { broken: true, s: .8 }]],
    [['stepPyramid'], ['stepPyramid', { inside: 2 }], ['stepPyramid', { kind: 'tikal', s: 1.3 }], ['ziggurat'], ['moundPyramid'], ['moundPyramid', { cut: true }]],
    [['temple'], ['temple', { ruin: true }], ['column'], ['column', { kind: 'corinthian' }], ['column', { broken: true }], ['rockFacade']],
    [['khmerTowers'], ['khmerTowers', { reflect: true }], ['stupa'], ['stupa', { one: true }], ['stoneWall', { figure: true }], ['machuPicchu', { mist: true }]],
    [['teotihuacan'], ['cityGate'], ['cityGate', { kind: 'ishtar' }], ['cityGate', { kind: 'china' }], ['cityWall'], ['cityWall', { kind: 'brick', ruin: true }]],
    [['tell'], ['tell', { n: 26 }], ['stoneCircle'], ['stoneCircle', { kind: 'small' }], ['earthMound', { figure: true }], ['palaceColumns']],
    [['palaceColumns', { whole: true }], ['church'], ['church', { ruin: true }], ['mithraeum'], ['roofTown', { figure: true }], ['roofTown', { smoke: true }]],
    [['stiltHouses'], ['stiltHouses', { fire: true }], ['longhouse'], ['stoneHouse'], ['villaSunken'], ['mudbrickRuins']],
    [['thatchHouse'], ['thatchHouse', { kind: 'round' }], ['thatchHouse', { ash: .55 }], ['warrior'], ['warrior', { paint: true }], ['stoneGiant']],
    [['helmet'], ['helmet', { pieces: true }], ['tablet'], ['tablet', { broken: true, hot: '#E4502A' }], ['oracleBone'], ['oracleBone', { kind: 'scapula' }]],
    [['writingTablet'], ['writingTablet', { pair: true, stylus: true }], ['scroll', { hot: '#E4502A' }], ['scroll', { burnt: true }], ['pot'], ['pot', { kind: 'bowl', food: true }]],
    [['pot', { kind: 'cooking' }], ['pot', { kind: 'beaker' }], ['sherds'], ['mosaic'], ['mosaic', { kind: 'fish', lost: true }], ['sarcophagus']],
    [['sarcophagus', { open: true, water: true }], ['coinHoard'], ['coinHoard', { kind: 'cash', pot: false }], ['mask'], ['skullWall'], ['jade']],
    [['shipRivets', { chamber: true }], ['bricks'], ['bricks', { kind: 'fired', stamp: true }], ['volcano', { lava: true }], ['volcano', { plume: true, ash: true, s: .5 }], ['mountains']],
    [['jungle'], ['palm'], ['tree'], ['tree', { kind: 'pine' }], ['tree', { kind: 'bare' }], ['dunes', { wind: true }]],
    [['hillside'], ['hillside', { slide: true }], ['field'], ['field', { crop: true }], ['molehill'], ['skyline', { lights: true }]],
    [['skyline', { kind: 'london' }], ['street'], ['runway'], ['runway', { kind: 'plan' }], ['dam'], ['dam', { cut: true }]],
    [['sun', { rays: true }], ['moon'], ['moon', { kind: 'full' }], ['cloud', { dark: true, rain: true, s: .7 }], ['flames'], ['smoke', { dark: true }]],
    [['digger'], ['farmer'], ['farmer', { kind: 'tractor', stone: true }], ['surveyor'], ['metalDetector', { held: true, ping: true }], ['metalDetector']],
    [['lidarPlane'], ['satellite'], ['drone'], ['laptop'], ['excavator'], ['towerCrane', { load: 'beam' }]],
    [['spade'], ['trowel'], ['pickaxe'], ['lantern'], ['mole'], ['mole', { hill: true }]],
    [['trench'], ['trench', { find: 'pots' }], ['well'], ['well', { cut: true, s: .55 }], ['drain', { figure: true }], ['longhouse']],
  ];
  const cell = (q, i, ink) => { const [n, o = {}] = q, col = i % 2, row = Math.floor(i / 2), x = 285 + col * 510, y = 330 + row * 560, I = M.info[n] || { w: 400, h: 400 }, dk = ink !== '#1B1A17' && /^(digger|farmer|surveyor|metalDetector)$/.test(n) ? { c: '#E8DCC2' } : {}, s = (o.s || 1) * Math.min(480 / I.w, 470 / I.h); if (!M[n]) return ''; return M[n](x, y, s, { ...dk, ...o }) + `<text x="${x}" y="${y + 268}" font-size="26" text-anchor="middle" fill="${ink}">${n}${Object.keys(o).filter(k => k !== 's').map(k => ' ' + k + (o[k] === true ? '' : ':' + String(o[k]).slice(0, 12))).join('')}</text>`; };
  const L = { bg: '#EFE6D2', ink: '#1B1A17' }, D = { bg: '#12303A', ink: '#EAF3EA' };
  return { pal: { ...L, hot: '#E4502A', cap: '#17150F', capink: '#F4EAD6' }, scenes: P6.flatMap((p, k) => [L, D].map((g, j) => ({ b: k * 2 + j, bg: g.bg, ink: g.ink, html: svg(p.map((q, i) => cell(q, i, g.ink)).join('')) }))) };
}
