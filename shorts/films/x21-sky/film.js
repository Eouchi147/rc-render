function FILM() {
  const O = constellation('Orion', { w: 700, h: 880, y: 640, names: { Betelgeuse: { side: 'l' }, Rigel: { side: 'r' } } });
  const Pl = constellation('Pleiades', { w: 660, x: 480, names: ['Alcyone', 'Electra', 'Merope', 'Taygeta'] });
  const N = starmap(180, 80, { deg: 75, lines: ['Ursa Major', 'Ursa Minor', 'Cassiopeia'], names: { Polaris: { side: 'b' } } });
  const E1 = starmap(247, -20, { deg: 75, lines: ['Scorpius', 'Ophiuchus', 'Libra', 'Sagittarius'], ecliptic: true, names: { Antares: {} }, milkyway: true });
  const S = starmap(200, -58, { deg: 70, lines: ['Crux'], milkyway: true, names: { Acrux: { side: 'b' } }, mw: '#B9C6FF' });
  return { tag: 'Night Shift', pal: { bg: '#0B1026', ink: '#F7F3E8', hot: '#F5B942', cap: '#F7F3E8', capink: '#0B1026', caphot: '#B26A00' }, scenes: [
    { b: 0, html: sky('night') + O.html + horizon('desert', 1190, { c: '#070B1C', c2: '#121C40' }) },
    { b: 1, tr: 'side', html: sky('deep') + Pl.html + tx(['Seven?'], 60, 165, 220, { k: 'c' }) },
    { b: 2, tr: 'push', html: sky('night') + N.html },
    { b: 3, tr: 'side', html: sky('deep') + stars(160) + moon(540, 740, 360, { phase: .08, to: [.5, '+0.4', 4] }) },
    { b: 4, tr: 'push', html: sky('deep') + stars(120, { box: [0, 0, 1080, 1920] }) + eclipse(540, 760, 250, { d: 2.8 }) },
    { b: 5, tr: 'side', html: sky('deep') + stars(120, { seed: 9 }) + eclipse(540, 740, 340, { kind: 'lunar', d: 3.6 }) },
    { b: 6, tr: 'push', html: sky('deep') + E1.html },
    { b: 7, tr: 'side', html: sky('dusk') + sun(700, 1010, 130, {}) + horizon('stones', 1160, { c: '#1B1230' }) + stars(60, { box: [0, 0, 1080, 500] }) },
    { b: 8, tr: 'push', html: sky('deep') + S.html },
    { b: 9, tr: 'side', html: sky('day', { y1: 1100 }) + sun(780, 420, 150) + horizon('sea', 900, { c: '#0E5C78' }) },
    { b: 9, at: '@night', tr: 'side', html: sky('night') + stars(140) + moon(760, 430, 130, { phase: .3 }) + horizon('city', 1100, { c: '#050814' }) },
    { b: 9, at: '@forest', tr: 'side', html: sky('dawn') + sun(300, 1000, 120, { rays: false }) + horizon('forest', 1150, { c: '#17263A', c2: '#5B5F86' }) + horizon('pyramids', 1500, { c: '#C99A5A' }) },
  ] };
}
