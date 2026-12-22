function FILM() {
  const R = treerings(330, 860, 760, 24, { hi: [15], thin: [16, 17], at: '@ring' }), q = R.pt(15, -38), I = icecore({ marks: [{ f: .3, label: '1883', sub: 'Krakatoa', at: '@dark' }, { f: .52, label: ['1815'], sub: 'Tambora', at: '@volcano', c: '#1B2A4A' }] });
  return { tag: "Earth's Receipts", pal: { bg: '#EDE6D6', ink: '#1F2A2A', hot: '#C2451E', cap: '#0E5F5E', capink: '#F6F1E4', caphot: '#FFC27A' }, scenes: [
    { b: 0, bg: '#8FA6AC', html: sky('storm') + sea(900, { swell: { h: 520, at: '+0.3', d: 3, to: 640 }, h: 40 }) + boat('ship', 250, 800, 260, { c: '#0B1216', tilt: 9 }) },
    { b: 1, tr: 'slab', html: sky('ash') + volcano(560, 1330, 980, { plume: 760 }) + sea(1330, { c: ['#23161A', '#160E12'], h: 12 }) },
    { b: 2, tr: 'push', html: strata([{ h: 2, c: '#5C4630', label: 'Soil', tex: 'dots' }, { h: 1.1, c: '#E8D29A', label: 'Sand', sub: 'one wave', hi: true, at: '@sand' , tex: 'dots' }, { h: 2.4, c: '#33291F', label: 'Peat', sub: 'years of quiet', tex: 'lines', to: .4 }, { h: 4, c: '#7E8580', label: 'Clay', tex: 'stones' }]) + tx(['A layer', 'of sand'], 60, 165, 130, { k: 'c' }) },
    { b: 3, tr: 'side', html: R.html + svg(P(`M${q[0]},${q[1]}L880,300`, 'var(--ink)', 8, 'draw @different .4')) + tx('774', 700, 165, 170, { k: 'c', at: '@different+0.2' }) },
    { b: 4, tr: 'push', bg: '#12303F', ink: '#F6F1E4', hot: '#FF7A3D', html: I.html },
    { b: 5, tr: 'side', html: sky('night') + stars(160) + sea(980, { c: ['#1A3A6B', '#122B54', '#0B1D3D'] }) + boat('canoe', 330, 990, 460, { c: '#C98B4E' }) + boat('longship', 800, 1010, 260, { c: '#2B1B12', sail: '#C2451E' }) + boat('steamer', 760, 1170, 330, { flip: 1, c: '#05080F' }) },
    { b: 6, tr: 'push', html: sky('day') + sea(760, { level: [['@falls', 330, 1.6], ['@back', -330, 1.2]] }) + F0() },
  ] };
  function F0() { return svg(F('M560,1000L700,900L1090,860V1930H520Z', '#7A6242', ''), { z: 5 }) + person(860, 880, 260, { c: '#1F1A14', point: 1, flip: 1 }) + person(960, 875, 180, { c: '#1F1A14' }); }
}
