function FILM() {
  const t = timeline({ from: -2600, to: 2026, tick: 500, events: [{ y: -2560, label: ['Great', 'Pyramid'], at: '@pyramid' }, { y: -69, label: 'Cleopatra', at: '@queen' }, { y: 1969, label: ['Moon', 'landing'], at: '@moon' }], gaps: [[0, 1, { at: '@queen+0.3' }], [1, 2, { at: '@moon+0.3' }]] });
  return { tag: 'Myth or Not', pal: { bg: '#F4EEDF', ink: '#17130F', hot: '#E4572E', cap: '#17130F', capink: '#F4EEDF', caphot: '#FF7A4F' }, scenes: [
    { b: 0, html: tx(['You can', 'see it', 'from', 'space'], 60, 170, 190, { k: 'c', at: '+-0.4', lh: .84 }) + choice(900, { at: '@true-0.2' }) + timer(560, 860, 110, { at: '@lock' }) },
    { b: 1, tr: 'slab', html: tx(['Nobody', 'has'], 60, 170, 220, { k: 'c' }) + stamp(['Ruled', 'out'], 560, 840, 260, { at: '@ruled' }) },
    { b: 2, tr: 'push', html: t.html },
    { b: 3, tr: 'side', bg: '#FCE9C8', ink: '#1B2A4A', hot: '#FF3D5A', html: tx(['Laughed', 'at'], 60, 170, 190, { k: 'c' }) + meter(72, 700, 936, 'How sure they sounded', { v: .97, to: [['@turn', .2]], c: 'var(--ink)' }) + meter(72, 980, 936, 'Weight of evidence', { v: .08, to: [['@evidence', .95]] }) },
    { b: 4, tr: 'push', bg: '#0F2A3A', ink: '#F2F6F4', hot: '#FFB23E', html: tx('Taller than', 60, 170, 170, { k: 'c' }) + bars([{ label: 'House', v: 8 }, { label: ['Tennis', 'court'], v: 23.8 }, { label: ['Draupner', 'wave'], v: 25.6 }], { unit: ' m', dec: 1 }) },
    { b: 4, at: '@house', tr: 'side', html: tx('In rows', 60, 170, 170, { k: 'c' }) + bars([{ label: 'House', v: 8 }, { label: 'Wave', v: 12 }, { label: 'Draupner', v: 25.6 }], { dir: 'h', unit: ' m', dec: 1, y: 400, h: 800 }) },
    { b: 5, tr: 'slab', bg: '#16181D', ink: '#F6EFE4', hot: '#FF5A1F', html: tx(['27 August', '1883'], 60, 170, 180, { k: 'c' }) + clock(540, 880, 330, '10:02', { at: '+0.2' }) },
    { b: 5, at: '@receipt', tr: 'side', bg: '#0E7C7B', ink: '#EDE6D6', hot: '#C2451E', html: receipt([['Ash fall', '30 cm', '@ash'], ['Dust veil', '18 months', '@dust'], ['Frost rings', '536', '@frost']], { total: true }) },
    { b: 6, tr: 'push', html: verdict('Ruled out', { q: 'Can you see it?', sub: 'Not without help.' }) },
  ] };
}
