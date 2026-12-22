function FILM() {
  const sky1 = '#E8F0F2', navy = '#14213D', or = '#F26419';
  return { tag: 'Why Is It Like That', pal: { bg: sky1, ink: navy, hot: or, cap: navy, capink: '#F7FAFA', caphot: '#FFB366' }, scenes: [
    { b: 0, html: sun(150, 330, 105) + svg(F('M0,1110H1080V1920H0Z', '#C9B27C', '') + F('M690,440h34V1110h-34Z', navy, 'grow +0.1 .6', 'data-o="50% 100%"') + F('M724,1110H824V1128H700Z', '#7D6A3E', 'growx +0.6 .5', 'data-o="0 50%"')) + svg(P('M190,-90L812,1110', or, 7, 'draw @shadow .6', 'stroke-dasharray="1"')) + angle(707, 440, 260, 270, 277.6, '7.2°', { at: '@angle', off: 70 }) + dim([600, 440], [600, 1110], '1 metre', { side: 'l', at: '@metre-0.2' }) + tx(['Noon'], 420, 165, 190, { k: 'c' }) },
    { b: 1, tr: 'push', bg: '#0B1430', ink: '#F7F3E8', hot: '#F5B942', html: sky('deep') + stars(130) + orbit({ y: 720, a: 420, tilt: 23.4, turns: .8, from: 215, r: 70 }) + tx(['Same lean', 'all year'], 60, 165, 150, { k: 'c' }) },
    { b: 2, tr: 'slab', bg: '#C9D4D6', html: cutting('The Daily Example', '1 May 1901', ['Headline', 'set in type', 'goes here'], { y: 330, size: 150, rows: 5 }) + stamp('Ruled out', 700, 1080, 150, { at: '@believed' }) },
    { b: 3, tr: 'side', bg: '#D7E3E6', html: card('otzi/similaun', 90, 300, 860, 880, { rot: -3 }) + tx('In the ice', 60, 165, 130, { k: 'c' }) },
    { b: 4, tr: 'push', bg: '#0B1430', ink: '#F7F3E8', hot: '#F5B942', html: sky('deep') + sun(1080, 720, 330, { rays: false }) + globe(20, 10, 150, { cx: 420, cy: 720, spin: 20, light: 'r' }) + moon(140, 720, 60, { phase: .5, glow: false }) + arrow([620, 1010], [160, 1010], { at: '@line-0.2' }) + tx(['In line'], 60, 165, 190, { k: 'c' }) + label('Moon', 140, 850, 54, { al: 'm' }) + label('Earth', 420, 940, 54, { al: 'm' }) },
  ] };
}
