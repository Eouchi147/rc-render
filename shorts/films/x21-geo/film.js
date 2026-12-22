function FILM() {
  const S = world({ view: [101, 110, -9.5, -2.5], land: '#D9B777', sea: '#0E3347' }), K = S.pt(105.42, -6.1);
  const Ch = world({ view: [-2.2, 3.6, 49, 52.4], land: '#F1EBDC', sea: '#2F7F95' });
  const Pc = world({ view: [140, 252, -45, 30], land: '#F5B942', sea: '#0B1026', shelf: '#7FB6FF' });
  const Md = world({ view: [-7, 37, 29, 47], land: '#E6D9BC', sea: '#0E7C7B', grid: 10 });
  return { tag: 'The Day', pal: { bg: '#16181D', ink: '#F6EFE4', hot: '#FF5A1F', cap: '#F6EFE4', capink: '#16181D', caphot: '#D63A05' }, scenes: [
    { b: 0, html: tx('Round the world', 60, 165, 130, { k: 'c' }) + globe(95, 5, 450, { spin: 5, cy: 820, marks: [{ lon: 105.4, lat: -6.1, label: 'Krakatoa' }], wave: { lon: 105.4, lat: -6.1, at: '@wave', d: 3 } }) },
    { b: 1, tr: 'side', bg: '#0B1026', html: globe(10, 25, 620, { cx: 640, cy: 900, land: '#F5B942', ocean: '#17306B', marks: [{ lon: 29.9, lat: 31.2, label: 'Alexandria', side: 't' }, { lon: -77, lat: 25, label: 'Bahamas', side: 'r', at: '@another' }], arcs: [{ from: [29.9, 31.2], to: [-77, 25], at: '@arc' }] }) + tx(['A long', 'arc'], 60, 165, 180, { k: 'c' }) },
    { b: 2, tr: 'slab', html: S.html + rings(K, [S.km(150), S.km(300), S.km(450)], { labels: ['150 km', '300 km', '450 km'], at: '@rings' }) + pin(K, 'Krakatoa', { sub: '10:02 am', side: 'b' }) + pin(S.pt(106.85, -6.15), 'Batavia', { c: '#fff', at: '+1' }) },
    { b: 3, tr: 'push', html: Ch.html + pin(Ch.pt(1.31, 51.13), 'Dover', { side: 't' }) + pin(Ch.pt(1.85, 50.95), 'Calais', { side: 'r', at: '+0.8', c: '#0E3347' }) },
    { b: 4, tr: 'side', html: Pc.html + pin(Pc.pt(-157.9, 21.3), ['Hawaii'], {}) + pin(Pc.pt(-149.5, -17.6), 'Tahiti', { at: '+0.8' }) + pin(Pc.pt(-109.35, -27.1), 'Rapa Nui', { side: 'l', at: '+1.2' }) + route([Pc.pt(-157.9, 21.3), Pc.pt(-148, 5), Pc.pt(-149.5, -17.6)], { at: '@canoe', c: '#fff' }) },
    { b: 5, tr: 'zoom', html: Md.html + pin(Md.pt(29.9, 31.2), 'Alexandria', { side: 'l' }) + pin(Md.pt(35.2, 31.8), 'Palestine', { side: 't', at: '+0.7' }) + route([Md.pt(29.9, 31.2), Md.pt(24, 35), Md.pt(15, 36), Md.pt(12.3, 41.7)], { at: '@route', ghost: 1 }) },
  ] };
}
