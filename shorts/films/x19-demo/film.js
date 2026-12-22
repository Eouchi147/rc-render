// Kit test for engine-19: every new piece and move, in real compositions. Not a film for posting.
function FILM() {
  const bg = '#E9DFC8', ink = '#17212B', hot = '#D9482B', cream = '#F7F0DD', brass = '#C8962E', lapis = '#2B5C8A', wat = '#3E8FA8', stone = ['#CDBB98', '#BFAE8C', '#D8C7A4'];
  return { pal: { bg, ink, hot, cap: ink, capink: cream, caphot: '#FF8A65' }, scenes: [
    // 0. gears that mesh, on a blueprint grid
    { b: 0, bg: ink, ink: cream, html: svg(grid(cream, 60, .07) + train(320, 960, 24, [[22, 0, brass], [12, -38, hot], [16, 30, cream]], 26)) + kicker('How it worked', { c: cream }) + tx(['Three', 'gears.'], 60, 180, 230, { k: 'c', at: '+-0.4' }) + tx('They never slip', 70, 640, 62, { k: 'n i', at: '@never-0.2' }), ev: [['@gears', 'tap']] },
    // 1. a cutaway: channel, tank, person, dimension, callouts
    { b: 1, tr: 'slab', bg: '#D7E3E1', html: svg(strata(1080, [[130, '#8A6A4E'], [200, '#6E523B'], [400, '#53381F']], 3) + F('M560,860H1000V1180H560Z', '#3B2A1B', '') + water(580, 900, 400, 262, wat, 'wu @fills-0.2 1.6') + P('M560,860V1180H1000V860', '#D9C9A8', 20, '') +
        chan('M-20,640L330,720L560,780L600,880', wat, 30, '@water-0.2', { d: 1.1 }) + P('M-20,680L330,760L548,818', '#6E523B', 22, '') + person(400, 1076, 150, ink, 'rise @person-0.2 .5 80') + dim(310, 926, 310, 1076, '2 m', '@two-0.1') +
        callout(770, 1000, 900, 600, ['the tank', 'fills'], '@tank-0.1', { al: 'end' }) + callout(200, 690, 110, 560, 'the channel', '@channel-0.1', { al: 'start' })) + tx(['Water', 'runs.'], 60, 170, 170, { k: 'c', at: '+-0.4' }), ev: [['@water', 'air'], ['@fills', 'figure']] },
    // 2. the quiz: three cards and the timer
    { b: 2, tr: 'push', bg: brass, hot: cream, html: tx(['What', 'is it?'], 60, 170, 200, { k: 'c', at: '+-0.4' }) + opts([{ k: 'A', t: 'A board game', at: '@a-0.1' }, { k: 'B', t: 'A voting machine', at: '@b-0.1' }, { k: 'C', t: 'A lottery machine', at: '@c-0.1' }], { y: 640, win: 2, rev: '@answer-0.1' }) + svg(timer(900, 330, 96, '@pick-0.2', 1.4, ink) + T('?', 900, 372, 120, ink, 'fade @pick-0.2 .2; fadeo @answer-0.2 .2', 'text-anchor="middle" style="font-weight:800"')), ev: [['@a', 'tap'], ['@b', 'tap'], ['@c', 'tap'], ['@answer', 'figure']] },
    // 3. bars and a stamp
    { b: 3, tr: 'side', html: tx(['How', 'long?'], 60, 170, 200, { k: 'c', at: '+-0.4' }) + bars([{ l: 'The old ship', v: 44, suf: ' m', c: hot, at: '@44-0.3' }, { l: 'A modern bus', v: 12, suf: ' m', c: ink, at: '@12-0.3' }], 66, 640, 900) + stamp('Checked', 500, 1050, 110, -9, hot, '@checked-0.2') + svg(locator(31.13, 29.98, 610, 170, 400, 400, '+0.5', { span: 36, label: 'Giza', round: 1 })), ev: [['@44', 'figure'], ['@12', 'figure'], ['@checked', 'stamp']] },
    // 4. a wall being built, a person, a sun, an arrow
    { b: 4, tr: 'slab', bg: '#CFE0E6', html: svg(sun(850, 420, 90, '#F2B53A', 'pop +0.1 .5') + F('M-10,1150H1090V1930H-10Z', '#B79B6B', '') + blocks(160, 590, 560, 560, 7, 4, stone, '+0.2', { each: .09 }) + person(830, 1150, 190, ink, 'rise +0 .5 80') + dim(760, 590, 760, 1150, '6 m', '@wall+0.6', { side: -1 }) + arrow(440, 300, 440, 560, hot, 14, '@arrow-0.1', { d: .5 }) + arrow(120, 1250, 700, 1250, ink, 8, '@load-0.2', { bend: .12 })) + tx(['Block', 'by block.'], 60, 170, 120, { k: 'c', at: '@block-0.2' }), ev: [['@wall', 'thud'], ['@arrow', 'figure']] },
    // 5. night: stars, moon, flame, steam, a wheel that starts on a word, a pendulum
    { b: 5, tr: 'zoom', zx: 540, zy: 700, bg: '#141B2E', ink: cream, html: svg(stars(8, 70, '#F7F0DD', { y1: 900 }) + moon(880, 300, 70) + F('M-10,1180H1090V1930H-10Z', '#0C1120', '') + F('M130,1180L170,1010H330L370,1180Z', '#3A2A20', '') + flame(250, 1010, 1.25) + spray(250, 820, 7, { dy: -300, r: 26, c: '#C9D3E8', period: 2.4, grow: 1.2, a: 'fade @steam-0.2 .4' }) +
        wheel(620, 980, 150, 8, brass, 12, 'run @spin-0.3 _ 70', { paddles: 34 }) + P('M880,560V600', cream, 6, '') + rot(P('M880,600V900', cream, 6, '') + C(880, 930, 44, hot, ''), 880, 600, 380, '', 'swing 22 2.6')) + tx(['At', 'night.'], 60, 170, 200, { k: 'c', at: '+-0.4' }), ev: [['@flame', 'low'], ['@spin', 'air']] },
    // 6. the lens
    { b: 6, tr: 'push', bg: '#7A1F24', ink: cream, html: svg(F('M300,560C300,420 780,420 780,560L700,1120C690,1190 390,1190 380,1120Z', '#A63A32', '') + lens(600, 830, 250, F('M0,0H1080V1920H0Z', '#5C1418', '') + (seed(5), Array.from({ length: 40 }, (_, i) => C(R1(360 + rnd() * 480), R1(590 + rnd() * 480), R1(10 + rnd() * 20), i % 3 ? brass : '#D8DCE0', `pop @tiny+${(i * .03).toFixed(2)} .3`)).join('')), '@lens-0.2', { bg: '#5C1418', c: cream }) + callout(560, 760, 330, 1200, ['gold,', '50 nm'], '@gold-0.1', { c: cream, al: 'start' })) + tx(['Under', 'the lens'], 60, 170, 130, { k: 'c', at: '+-0.4' }), ev: [['@gold', 'figure']] },
    // 7. the verdict
    { b: 7, tr: 'push', bg: cream, html: verdict('Strong evidence', { q: 'Does the kit work?' }), ev: [['@strong', 'verdict']] },
  ] };
}
