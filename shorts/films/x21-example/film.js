function FILM() {
  const lava = '#FF5A1F', bone = '#F6EFE4', coal = '#16181D', teal = '#0E3347';
  // maps and star charts are built first, so pins and rings can ask them where a place is
  const M = world({ view: [55, 125, -30, 18], land: '#D9B777', sea: teal }), K = M.pt(105.42, -6.1), R = M.pt(63.4, -19.7);
  return { tag: 'The Day', pal: { bg: coal, ink: bone, hot: lava, cap: bone, capink: coal, caphot: '#D63A05' }, scenes: [
    // 1. the picture first, type on top, moving from frame one
    { b: 0, html: sky('ash') + volcano(600, 1330, 1050, { plume: 780, at: '+-1.6' }) + sea(1330, { c: ['#23161A', '#160E12'], h: 12 }) + tx(['10:02'], 56, 165, 250, { k: 'c', at: '+-0.4' }) + tx('27 August 1883', 66, 400, 64, { k: 'n i', at: '+0.3' }), ev: [['@tore', 'thud']] },
    // 2. same beat, second picture: cut on the word
    { b: 0, at: '@island', tr: 'slab', html: M.html + veil(0, 460, teal) + pin(K, 'Krakatoa', { side: 'l', at: '+0.2' }) + rings(K, [M.km(1000), M.km(2500), M.km(4800)], { at: '@tore-0.2', fill: .06, each: .3 }) },
    { b: 1, tr: 'cut', html: M.html + veil(0, 520, teal) + pin(K, 'Krakatoa', { side: 'l', at: '+-1' }) + pin(R, 'Rodrigues', { at: '@rodrigues-0.2', side: 'b', c: bone }) + arrow(K, [R[0] + 50, R[1] - 16], { at: '@rodrigues', bend: 90, d: 1 }) + num(0, 4800, 56, 190, 270, { at: '@4,800-0.2', d: .9 }) + tx('kilometres', 66, 440, 70, { k: 'n i', at: '@kilometres-0.2' }), ev: [['@4,800', 'figure']] },
    // 4. one object, true to scale, and it fills the frame
    { b: 2, tr: 'push', bg: '#8FA6AC', html: sky('storm') + sea(1080, { swell: { h: 640, from: -600, to: 560, d: 3.4, w: 340 }, h: 34 }) + person(930, 1130, 40, { c: '#0B1216', z: 6 }) + dim([960, 470], [960, 1080], '30 m', { side: 'l', at: '@30-0.1', c: bone, size: 130 }) + tx(['Then', 'the sea'], 56, 165, 170, { k: 'c', at: '+0' }), ev: [['@30', 'figure']] },
    // 5. the verdict always closes: q asks, the ladder answers when the word is said
    { b: 3, tr: 'slab', html: verdict('Established', { q: 'The loudest sound on record?', sub: 'As far as records go.' }), ev: [['@established', 'verdict']] },
  ] };
}
