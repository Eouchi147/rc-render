function FILM() {
  const paper = '#E8DEC7', ink = '#1E1B18', hot = '#C8102E', peat = '#5A4028', bog = '#2A211A', skin = '#7A5234', sk2 = '#5B3B25', cap = '#B99B6B', pale = '#F6EEDC', grain = '#E3C98F', card = '#DCCFB2';
  const body = (x, y, s, o = {}) => bogbody(x, y, s, { c: skin, c2: sk2, cap, ...o });
  const tick = (x, y, at) => P(`M${x},${y}l22,26l40,-62`, hot, 15, `draw ${at} .3`);
  const lead = (x1, y1, x2, y2, at) => P(`M${x1},${y1}L${x2},${y2}`, pale, 4, `draw ${at} .35`) + C(x2, y2, 10, pale, `pop ${at}~0.25 .3`);
  const pot = { c: '#8C5A3A', c2: '#5F3B25', fill: '#D2AE66', dots: '#6B4A2D' };
  return { pal: { bg: paper, ink, hot, cap: ink, capink: pale, caphot: '#FF6A5E' }, scenes: [
    { b: 0, html: chip('Cold Case') + svg(F('M-10,800C220,760 430,830 700,790S960,770 1090,800V1930H-10Z', peat, '') + F('M-10,930C260,890 520,960 1090,910V1930H-10Z', bog, '') +
        `<g transform="translate(968,830) rotate(11)"><rect x="-11" y="-430" width="22" height="330" fill="#8B6A3E"/><rect x="-46" y="-452" width="92" height="24" rx="10" fill="#8B6A3E"/><path d="M-52,-104H52V10C52,60 22,84 0,96C-22,84 -52,60 -52,10Z" fill="#8C9BA6"/></g>` + body(540, 1070, .96, { a: 'fade @dead-0.5 .7' }) + stamp('A MURDER?', 610, 676, { at: '@police-0.25', size: 92, rot: -6 })) +
      tx(['They called', 'the police.'], 56, 190, 150, { k: 'c', at: '+-0.5' }) + tx('Denmark, 1950', 62, 506, 60, { k: 'n i', at: '+0.3' }), ev: [['@police', 'thud']] },
    { b: 1, tr: 'slab', bg: card, html: svg(fileCard(250, 664, 770, [['Found', 'Denmark, 1950', '+0.3'], ['Dead for', 'about 2,400 years', '@dead-0.2'], ['Name', 'unknown', '@we-0.3'], ['Known as', 'Tollund Man', '@tollund-0.2']], { code: '20.03', rot: 2 })) +
      num(0, 2400, 50, 180, 300, { at: '+0.2', d: 2.2 }) + tx('years dead', 62, 480, 70, { k: 'n i', at: '@dead-0.1' }), ev: [['@tollund', 'figure']] },
    { b: 2, tr: 'cut', bg: bog, ink: pale, html: svg(body(560, 900, 1.45) +
        lead(930, 468, 896, 590, '@cap-0.15') + tag(1, 930, 468, { at: '@cap-0.15' }) + T('Sheepskin cap', 872, 488, 52, pale, 'fade @cap .3', 'text-anchor="end"') +
        lead(296, 604, 338, 680, '@belt-0.15') + tag(2, 296, 604, { at: '@belt-0.15' }) + T('Belt', 238, 624, 52, pale, 'fade @belt .3', 'text-anchor="end"') +
        lead(920, 1214, 812, 866, '@rope-0.15') + tag(3, 920, 1214, { at: '@rope-0.15' }) + T('Plaited leather rope', 862, 1234, 52, pale, 'fade @rope .3', 'text-anchor="end"')) +
      tx(['As if', 'asleep.'], 56, 190, 170, { k: 'c', at: '+0' }), ev: [['@rope', 'low']] },
    { b: 3, tr: 'side', html: svg(noose(850, 760, 1.35, { len: 640, a: 'draw +0 .9' }) + tick(500, 730, '@checked+0.4') + tick(500, 930, '@scanner+0.4') + stamp('HANGED', 380, 1150, { at: '@both', size: 124, rot: -7 })) +
      tx(['Hanged, or', 'strangled?'], 56, 190, 150, { k: 'c', at: '+0' }) + note(['1950', 'autopsy'], 70, 650, { at: '@checked-0.3', size: 58 }) + note(['50 years on', 'scanner'], 70, 850, { at: '@scanner-0.3', size: 58 }), ev: [['@both', 'thud']] },
    { b: 4, tr: 'push', bg: grain, html: svg(bowl(836, 1030, 1.52, pot) + P('M56,608H330', hot, 12, 'draw @no-0.05 .25')) +
      tx(['His last', 'meal?'], 56, 190, 180, { k: 'c', at: '+0' }) + tx('A feast?', 62, 566, 70, { k: 'n i', at: '@feast-0.2' }) +
      ['Barley', 'Flax', 'Weed seeds', 'Fish, probably'].map((w, i) => tx(w, 60, 700 + i * 104, 84, { k: 'c', at: ['@barley-0.1', '@flax-0.1', '@weed-0.1', '@fish-0.2'][i] })).join('') + tx('Lab, 2021', 700, 858, 54, { k: 'n i', at: '@2021-0.1' }), ev: [['@barley', 'figure'], ['@fish', 'figure']] },
    { b: 5, tr: 'cut', bg: bog, ink: pale, html: svg(bowl(150, 690, .42, pot) + F('M250,676H830V712H250Z', '#4A3B2C', '') + F('M250,676H830V712H250Z', hot, 'wr @12-0.2 1.4') + noose(910, 690, .42, { len: 330 }) +
        T('last meal', 150, 836, 40, pale, '', 'text-anchor="middle" class="ni"') + T('death', 910, 836, 40, pale, 'fade @died-0.2 .3', 'text-anchor="middle" class="ni"') + face(730, 1086, .78, { c: '#A8744A', cap, closed: 1, a: 'rise @laid-0.4 .8 90' })) +
      tx(['12 to 24', 'hours'], 56, 190, 190, { k: 'c', at: '+0' }) + tx(['laid down', 'like a', 'sleeper'], 60, 1040, 68, { k: 'n i', at: '@laid-0.2' }), ev: [['@12', 'figure']] },
    { b: 6, tr: 'push', bg: pale, html: verdict('Established', { q: 'Hanged?', sub: ['A sacrifice? Plausible.'], sat: '@sacrifice-0.2' }) + tx('Or an execution.', 72, 500, 54, { k: 'n i', at: '@execution-0.4' }), ev: [['@established', 'verdict']] },
    { b: 7, tr: 'slab', bg: card, html: svg(`<defs><clipPath id="hd"><ellipse cx="818" cy="700" rx="112" ry="178"/></clipPath></defs>` + body(520, 880, 1.3, { c: '#C4B48F', c2: '#A99870', cap: '#C4B48F', belt: '#A99870', rope: '#A99870' }) + `<g clip-path="url(#hd)">${body(520, 880, 1.3)}</g>` +
        P('M880,486L856,540', ink, 5, 'draw @head .3') + P('M330,1150L300,1196', ink, 5, 'draw @original+0.4 .3')) +
      tx(['Only the', 'head is', 'original.'], 56, 190, 150, { k: 'c', at: '+0' }) + note('The original', 760, 410, { at: '@head-0.2', size: 44 }) + note('A copy, made in 1987', 120, 1196, { at: '@original+0.3', size: 44 }) },
    { b: 7, at: '@gift', tr: 'side', bg: ink, ink: pale, html: chip('Cold Case', { bg: hot, c: '#fff' }) + ask(['A gift, or a', 'punishment?']) + svg(face(884, 452, .46, { c: '#A8744A', cap, closed: 1 })), ev: [['@gift', 'figure']] },
  ] };
}
