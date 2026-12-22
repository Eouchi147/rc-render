function FILM() {
  const o = { deg: 50, lines: ['Draco', 'Ursa Minor'], names: { Thuban: {}, Polaris: { side: 'b' } } }, A1 = starmap(0, 90, { ...o, year: -2787 }), B1 = starmap(0, 90, o), U = constellation('Ursa Major', { star: '#1A2142', c: '#C2321F', halo: '#F1E7CF', names: { Dubhe: { c: '#1A2142' }, Alkaid: { c: '#1A2142' } }, w: 860 });
  const x = svg(P('M500,740H580M540,700V780', '#F5B942', 8, 'draw +0.2 .4'), { z: 6 });
  return { tag: 'Night Shift', pal: { bg: '#0B1026', ink: '#F7F3E8', hot: '#F5B942', cap: '#F7F3E8', capink: '#0B1026', caphot: '#B26A00' }, scenes: [
    { b: 0, html: sky('night') + A1.html + x + label('True north, 2787 BCE', 540, 840, 48, { al: 'm', at: '@pole-0.1~-0.1' }) },
    { b: 1, tr: 'side', html: sky('night') + B1.html + x }, { b: 2, tr: 'push', bg: '#F1E7CF', ink: '#1A2142', html: U.html + tx('The Plough', 56, 165, 200, { k: 'c' }) }] };
}
