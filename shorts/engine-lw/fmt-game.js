// fmt-game.js (batch 18, Lost Worlds): the play-along formats. TC "Three Clues", VS "Pick One", TL "Two Truths, One Lie".
// const Q = GAME.TC(0) | GAME.VS(0) | GAME.TL(0) gives a look (Q.L), the film palette (Q.pal) and the scene pieces of that format.
// Every piece returns an HTML string for a scene's `html`, in frame pixels (1080 x 1920). Page: shorts/lw/KIT-game.md.
const GAME = (() => {
  document.head.insertAdjacentHTML('beforeend', `<style>.gm>*{position:absolute}.gm>svg{left:0;top:0;width:1080px;height:1920px;overflow:visible}
.gk{font-weight:700;letter-spacing:.09em;text-transform:uppercase;white-space:pre;line-height:1}</style>`);
  // ---- looks: saturated grounds, cream cards, one loud accent. `v` is the verdict scene, `cap` the caption bar.
  const mk = (o) => ({ hink: o.cink, ...o, pal: { bg: o.bg, ink: o.ink, hot: o.hot, cap: o.cap, capink: o.capink, caphot: o.caphot || o.hot }, v: { bg: o.card, ink: o.cink, hot: o.vhot || o.bg } });
  const NO = '#E3301E', OK = '#0E9F5B', SH = 'rgba(0,0,0,.26)'; let clipN = 0;
  const LOOKS = {
    TC: [
      { name: 'ultramarine', bg: '#2B35C9', ink: '#FFF6E5', hot: '#FFD23F', card: '#FFF6E5', cink: '#14163B', dim: '#3F4BE0', deep: '#1A217F', cap: '#14163B', capink: '#FFF6E5' },
      { name: 'tomato', bg: '#E5432A', ink: '#FFF4E2', hot: '#FFE04A', card: '#FFF4E2', cink: '#2B110B', dim: '#F2644C', deep: '#A32614', cap: '#2B110B', capink: '#FFF4E2' },
      { name: 'forest', bg: '#0C6B52', ink: '#F5F1DC', hot: '#FF8A3D', card: '#F5F1DC', cink: '#082A20', dim: '#16876A', deep: '#074433', cap: '#082A20', capink: '#F5F1DC' },
      { name: 'plum', bg: '#5A2A8C', ink: '#FBF0FF', hot: '#48F0B8', card: '#FBF0FF', cink: '#210A3A', dim: '#7340AA', deep: '#371460', cap: '#210A3A', capink: '#FBF0FF' },
    ],
    TL: [
      { name: 'royal', bg: '#1746A2', ink: '#FFF6E5', hot: '#FFD23F', card: '#FFF6E5', cink: '#0D1B3E', dim: '#2B5CC0', deep: '#0E2C6B', cap: '#0D1B3E', capink: '#FFF6E5' },
      { name: 'marigold', hink: '#FFFBF0', bg: '#F2B21B', ink: '#1C1404', hot: '#D7263D', card: '#FFFBF0', cink: '#1C1404', dim: '#F8C94E', deep: '#B98405', cap: '#1C1404', capink: '#FFFBF0', caphot: '#F2B21B' },
      { name: 'teal', bg: '#0D7C77', ink: '#F4F6E8', hot: '#FFD23F', card: '#F4F6E8', cink: '#072B29', dim: '#18968F', deep: '#085450', cap: '#072B29', capink: '#F4F6E8' },
      { name: 'coral', bg: '#D9475A', ink: '#FFF3EA', hot: '#FFE66D', card: '#FFF3EA', cink: '#2E0B12', dim: '#E66677', deep: '#992A3A', cap: '#2E0B12', capink: '#FFF3EA' },
    ],
    // VS: two grounds, each with its own ink. `bg` is side B (the lower one), so the caption sits on it.
    VS: [
      { name: 'sun-cobalt', hink: '#FFF6E5', a: '#FFC83A', aink: '#1F1505', b: '#1A2E8A', bink: '#FFF6E5', hot: '#FF4B2B', card: '#FFF6E5', cink: '#11163F', cap: '#0C1240', capink: '#FFF6E5', caphot: '#FFC83A', nb: '#FFC83A' },
      { name: 'coral-teal', a: '#FF6B4A', aink: '#230C06', b: '#0F4C4A', bink: '#F3F5E6', hot: '#FFE14A', na: '#230C06', card: '#F3F5E6', cink: '#0A2A29', cap: '#072423', capink: '#F3F5E6' },
      { name: 'lime-plum', hink: '#FBF0FF', a: '#B8F25C', aink: '#10200A', b: '#4E2380', bink: '#FBF0FF', hot: '#FF4FA0', card: '#FBF0FF', cink: '#210A3A', cap: '#210A3A', capink: '#FBF0FF', caphot: '#B8F25C', na: '#8A1C56', nb: '#B8F25C' },
      { name: 'bone-crimson', a: '#F3EFE4', aink: '#151515', b: '#C81E3A', bink: '#FFF3EA', hot: '#FFD23F', na: '#C81E3A', card: '#F3EFE4', cink: '#151515', cap: '#2A060C', capink: '#FFF3EA' },
    ].map(o => ({ ...o, bg: o.b, ink: o.bink, vhot: o.b })),
  };
  for (const k in LOOKS) LOOKS[k] = LOOKS[k].map(mk);
  if (typeof LOOK === 'undefined') window.LOOK = {};
  Object.assign(LOOK, LOOKS);
  // ---- type that fits: advance widths of the film fonts, measured in the page, so a line can be sized to a width
  const CWT = { c: {"0":404,"1":210,"2":391,"3":378,"4":428,"5":402,"6":423,"7":289,"8":407,"9":414,"A":423,"B":408,"C":404,"D":408,"E":302,"F":288,"G":409,"H":405,"I":178,"J":251,"K":409,"L":312,"M":612,"N":460,"O":421,"P":404,"Q":422,"R":409,"S":390,"T":276,"U":405,"V":374,"W":604,"X":433,"Y":323,"Z":325,"a":380,"b":396,"c":370,"d":396,"e":377,"f":257,"g":390,"h":390,"i":174,"j":187,"k":391,"l":170,"m":603,"n":391,"o":385,"p":399,"q":396,"r":277,"s":366,"t":240,"u":389,"v":372,"w":619,"x":413,"y":387,"z":336," ":132,".":148,",":126,":":152,"?":276,"!":159,"'":97,"-":193,"&":559,"\u00b0":294,"%":714,"$":388},
    n: {"0":605,"1":605,"2":605,"3":605,"4":605,"5":605,"6":605,"7":645,"8":605,"9":605,"A":680,"B":634,"C":672,"D":740,"E":642,"F":561,"G":731,"H":773,"I":321,"J":376,"K":701,"L":573,"M":964,"N":710,"O":754,"P":615,"Q":754,"R":688,"S":540,"T":611,"U":706,"V":525,"W":874,"X":658,"Y":475,"Z":599,"a":529,"b":496,"c":399,"d":530,"e":412,"f":283,"g":444,"h":536,"i":295,"j":268,"k":498,"l":264,"m":827,"n":579,"o":470,"p":556,"q":506,"r":433,"s":351,"t":318,"u":541,"v":485,"w":737,"x":497,"y":485,"z":402," ":216,".":186,",":186,":":260,"?":436,"!":250,"'":106,"-":274,"&":701,"\u00b0":360,"%":764,"$":605} };
  const cw = (s, k = 'c') => { const q = CWT[k[0]] || CWT.c; let n = 0; for (const ch of String(s).replace(/<[^>]+>/g, '')) n += q[ch] ?? q[ch.normalize('NFD')[0]] ?? 400; return n / 1000 * (k === 'k' ? 1.38 : 1); };
  const fit = (lines, w, max, k = 'c') => Math.floor(Math.min(max, ...[].concat(lines).map(l => w / Math.max(.5, cw(l, k)))));
  // a ref moved by s seconds, folded into the ref itself (tx adds its own ~ for later lines, so never hand it one)
  const later = (r, s) => { r = String(r); let m = r.match(/^\+(-?\d*\.?\d+)$/); if (m) return '+' + (parseFloat(m[1]) + s).toFixed(2); m = r.match(/^\^(-?\d*\.?\d+)$/); if (m) return '^' + (parseFloat(m[1]) + s).toFixed(2);
    m = r.match(/^(@.+?)([+-]\d*\.?\d+)?$/); const v = (+(m[2] || 0)) + s; return m[1] + (v >= 0 ? '+' : '') + v.toFixed(2); };
  // ---- small parts
  const group = (html, a, o = {}) => `<div class="gm full" style="${st({ 'z-index': o.z })}"${A(a)}${o.o ? ` data-o="${o.o}"` : ''}>${html}</div>`;
  // a card with weight: a hard shadow and, with deck: n, more cards fanned behind it
  const card = (x, y, w, h, o = {}) => { const r = o.r ?? 36, sh = o.sh || SH;
    const back = [...Array(o.deck || 0)].map((_, i) => `<div style="position:absolute;left:${(i ? -14 : 12)}px;top:${14 + i * 10}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${o.dc || o.c};opacity:${i ? .3 : .5};transform:rotate(${i ? -2.6 : 2.1}deg)"></div>`).reverse().join('');
    return `<div style="${st({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', 'z-index': o.z ?? 2, transform: o.rot ? `rotate(${o.rot}deg)` : null, opacity: o.op })}"${A(o.a)}${o.o ? ` data-o="${o.o}"` : ''}>${back}<div style="position:absolute;inset:0;border-radius:${r}px;background:${o.c};box-shadow:${o.flat ? 'none' : `${o.dx ?? 14}px ${o.dy ?? 18}px 0 ${sh}`}${o.bd ? ';border:' + o.bd : ''}"></div>${o.inner || ''}</div>`; };
  // a round tag with a letter or a number
  const disc = (label, x, y, d, o = {}) => `<div class="t c" style="${st({ left: x + 'px', top: y + 'px', width: d + 'px', height: d + 'px', 'border-radius': '50%', background: o.c, color: o.ink, 'font-size': (d * (o.k ?? .7)).toFixed(0) + 'px', 'line-height': (d * .93).toFixed(0) + 'px', 'text-align': 'center', 'z-index': o.z ?? 5, 'box-shadow': o.flat ? 'none' : `6px 8px 0 ${o.sh || SH}`, transform: o.rot ? `rotate(${o.rot}deg)` : null, opacity: o.op })}"${A(o.a)}>${label}</div>`;
  // small capitals label; pill: true puts it on a rounded bar
  const lab = (s, x, y, size, o = {}) => `<div class="gk" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': size + 'px', color: o.c, background: o.bg, padding: o.bg ? `${(size * .42).toFixed(0)}px ${(size * .7).toFixed(0)}px ${(size * .36).toFixed(0)}px` : null, 'border-radius': o.bg ? (o.rad ?? size * 1.2) + 'px' : null, 'z-index': o.z ?? 6, transform: o.rot ? `rotate(${o.rot}deg)` : null, 'transform-origin': '0 50%', 'box-shadow': o.bg && !o.flat ? `5px 7px 0 ${SH}` : null, opacity: o.op })}"${A(o.a)}>${s}</div>`;
  // a unit chart: n small marks in rows, one for each thing counted, arriving row by row. draw(x, y, i) -> svg string, (x, y) = foot of mark i.
  // o: {x, y, cols, dx, dy, at, d, draw, up: 1 to fill from the bottom row}. The same dx, dy on two charts makes them one scale.
  const marks = (n, o = {}) => { const c = o.cols || 30, dx = o.dx || 30, dy = o.dy || 31, R = Math.ceil(n / c), d = o.d ?? 1; let s = '';
    for (let r = 0; r < R; r++) { let q = ''; for (let i = r * c; i < Math.min(n, (r + 1) * c); i++) q += o.draw((o.x ?? 60) + (i % c + .5) * dx, (o.y ?? 0) + (r + 1) * dy, i); const k = o.up ? R - 1 - r : r; s += G(q, o.at === 0 ? '' : `rise ${later(o.at || '+0.3', k * d / R)} .35 26`); } return s; };
  // clip an svg string to the upper (A) or lower (B) half of the slanted split at height y (left edge)
  const half = (side, y, s) => { const id = 'gmh' + (clipN++); return `<clipPath id="${id}"><path d="${side === 'A' ? `M0,0H1080V${y - 143}L0,${y - 3}Z` : `M0,${y + 3}L1080,${y - 137}V1920H0Z`}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; };
  // the series tag (the kit's own badge when it exists)
  const tag = (series, code, o = {}) => typeof badge === 'function' ? badge(series, code, o) : lab(`${series}<span style="opacity:.55"> · ${code}</span>`, o.x ?? 56, o.y ?? 96, 27, { c: o.c || 'var(--ink)', z: 9 });
  // a rubber stamp that lands on a word: a tilted frame with capitals, a small shake as it hits
  const stampit = (s, x, y, size, o = {}) => `<div class="t c" style="${st({ left: x + 'px', top: y + 'px', 'font-size': size + 'px', color: o.c || NO, border: `${Math.max(8, size * .09).toFixed(0)}px solid ${o.c || NO}`, 'border-radius': (size * .16).toFixed(0) + 'px', padding: `${(size * .1).toFixed(0)}px ${(size * .22).toFixed(0)}px ${(size * .02).toFixed(0)}px`, background: o.bg, 'letter-spacing': '.02em', 'z-index': o.z ?? 8, transform: `rotate(${o.rot ?? -8}deg)`, 'line-height': 1.02, 'box-shadow': o.bg ? `8px 10px 0 ${SH}` : null })}" data-a="pop ${o.at || '+0.3'} .28; hit ${o.at || '+0.3'} .45">${s}</div>`;
  // the countdown: a dial that empties by thirds on "Three. Two. One." (the countdown beat), with the numeral changing and a ping on each word
  const ring = (o = {}) => { const x = o.x ?? 760, y = o.y ?? 930, r = o.r ?? 180, w = o.w || ['@three', '@two', '@one'], sw = o.sw ?? 36, plate = o.plate || '#14163B', trk = o.trk || '#2A2D5E', c = o.c || 'var(--hot)', ink = o.ink || '#FFF6E5', R = r + sw * 1.15;
    const pt = a => [(x + r * Math.sin(a * Math.PI / 180)).toFixed(1), (y - r * Math.cos(a * Math.PI / 180)).toFixed(1)], arc = (a0, a1) => `M${pt(a0)}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(a1)}`;
    const ln = (d, s, wd, a = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${wd}"${A(a)}/>`;
    const s = C(x + 12, y + 16, R, SH) + C(x, y, R, plate) + ln(arc(0, 359.9), c, sw) + w.map((wd, i) => ln(arc(i * 120 - .6, i * 120 + 120.4), trk, sw + 3, `draw ${later(wd, -.05)} ${o.d ?? .75}`)).join('')
      + [0, 120, 240].map(a => { const [x1, y1] = [x + (r - sw * .75) * Math.sin(a * Math.PI / 180), y - (r - sw * .75) * Math.cos(a * Math.PI / 180)], [x2, y2] = [x + (r + sw * .75) * Math.sin(a * Math.PI / 180), y - (r + sw * .75) * Math.cos(a * Math.PI / 180)]; return ln(`M${x1.toFixed(1)},${y1.toFixed(1)}L${x2.toFixed(1)},${y2.toFixed(1)}`, plate, 7); }).join('')
      + w.map(wd => C(x, y, R, 'none', `fade ${later(wd, -.03)} .03; fadeo ${wd} .6; scale ${wd} .6 1 1.2`, `stroke="${c}" stroke-width="12"`)).join('');
    const nums = w.map((wd, i) => `<div class="t c" style="left:${x - r}px;top:${(y - r * .66).toFixed(0)}px;width:${2 * r}px;text-align:center;font-size:${(r * 1.32).toFixed(0)}px;line-height:1;color:${ink};z-index:7" data-a="${i ? `pop ${later(wd, -.05)} .28` : `scale ${later(wd, -.12)} .12 1 1.22; scale ${wd} .25 1 .82`}${i < 2 ? `; fadeo ${later(w[i + 1], -.08)} .06` : ''}">${3 - i}</div>`).join('');
    return svg(s, { z: 6 }) + nums; };
  // tiles for the last question: "How many clues did you need?" 1 2 3, "A or B?", "Which did you pick?"
  const tiles = (L, o = {}) => { const T3 = o.tiles || ['1', '2', '3'], n = T3.length, gap = 30, w = Math.floor((968 - gap * (n - 1)) / n), h = o.h ?? 330, y = o.y ?? 760, q = [].concat(o.q || []), qs = o.size ?? fit(q, 960, 150);
    return tx(q, 56, o.qy ?? 200, qs, { k: 'c', at: o.at || '+0.05', lh: .9, c: o.qc }) + (o.sub ? tx(o.sub, 60, (o.qy ?? 200) + q.length * qs * .92 + 36, 56, { k: 'n i', at: o.sat || '+0.5', c: o.qc }) : '')
      + T3.map((t, i) => card(56 + i * (w + gap), y, w, h, { c: o.tc?.[i] || L.card, a: `rise ${o.tat?.[i] || '+' + (.25 + i * .14).toFixed(2)} .5 140`, rot: [-2.2, 1.4, -1.2, 2][i % 4], inner: `${o.pics ? `<svg viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;width:${w}px;height:${h}px"><clipPath id="gmt${++clipN}"><rect width="${w}" height="${h}" rx="36"/></clipPath><g clip-path="url(#gmt${clipN})">${typeof o.pics[i] === 'function' ? o.pics[i](w, h) : o.pics[i]}</g></svg>` : ''}<div class="t c" style="position:absolute;left:0;top:${o.pics ? 26 : (h * .1).toFixed(0)}px;width:100%;text-align:center;font-size:${o.lsize || (h * (o.pics ? .4 : .62)).toFixed(0)}px;line-height:1;color:${o.ti?.[i] || L.cink}">${t}</div>${o.labels && !o.pics ? `<div class="gk" style="position:absolute;left:0;bottom:${(h * .1).toFixed(0)}px;width:100%;text-align:center;font-size:30px;color:${o.ti?.[i] || L.cink};opacity:.7">${o.labels[i]}</div>` : ''}` })).join('')
      + (o.note ? tx(o.note, 60, y + h + 54, 54, { k: 'n i', at: o.nat || '+0.9', c: o.qc }) : ''); };
  // ---- the deck: one big card for the clue or statement being said, the earlier ones filed above it as slim cards
  const BOX = { x: 56, y: 800, w: 968, h: 470 };   // the drawing's part of the big card, edge to edge (frame pixels); art is clipped to the card's round corners
  const slim = (L, n, text, y, a) => card(56, y, 968, 104, { c: L.card, r: 26, dx: 8, dy: 10, a, inner: `<div class="t c" style="position:absolute;left:112px;top:27px;font-size:${fit(text, 820, 54)}px;color:${L.cink};line-height:1">${text}</div>` }) + disc(n, 72, y + 17, 70, { c: L.cink, ink: L.card, flat: 1, a, z: 5 });
  const deck = (L, IT, k, o = {}) => { const it = IT[k - 1], top = 262 + (k - 1) * 126, lines = [].concat(it.lines), room = BOX.y - (top + 122), size = it.size ?? Math.min(fit(lines, 760, 136), Math.floor(room / (lines.length * .98))), at = o.still ? '+-3' : (o.at || '+-0.12'), id = 'gmd' + (clipN++);
    return IT.slice(0, k - 1).map((p, i) => slim(L, i + 1, p.short, 262 + i * 126, i === k - 2 && !o.still ? 'rise +0 .45 90' : '')).join('')
      + group(card(56, top, 968, 1270 - top, { c: L.card, deck: 2, dc: L.deep || L.card }) + disc(k, 872, top - 44, 168, { c: L.hot, ink: L.hink, k: .74, z: 5, rot: 6 })
        + lab(o.label || `${o.word || 'Clue'} ${k} of ${IT.length}${it.tag ? ' · ' + it.tag : ''}`, 104, top + 50, 28, { c: L.cink, op: .6, z: 4 })
        + svg(`<clipPath id="${id}"><rect x="56" y="${top}" width="968" height="${1270 - top}" rx="36"/></clipPath><g clip-path="url(#${id})">${typeof it.art === 'function' ? it.art(BOX) : (it.art || '')}</g>`, { z: 3 }), `left ${at} .55 1150`, { z: 3 })
      + tx(lines, 104, top + 104, size, { k: 'c', c: L.cink, at: it.at || '+0.28', each: .1, lh: .96, z: 6 })
      + (it.extra || ''); };
  // ======================================================== TC: Three Clues
  const TC = (i = 0) => { const L = LOOKS.TC[i % LOOKS.TC.length];
    const head = (k, o = {}) => tx(o.task || 'Name this lost city', 58, 176, 52, { k: 'n i', at: '+-0.6', c: L.ink }) + [1, 2, 3].map(j => disc(j, 836 + (j - 1) * 66, 172, 54, { c: j <= k ? L.hot : 'transparent', ink: j <= k ? L.cink : L.ink, flat: 1, k: .66, op: j <= k ? 1 : .55 }) + (j > k ? svg(C(863 + (j - 1) * 66, 199, 25, 'none', '', `stroke="${L.ink}" stroke-width="3" opacity=".55"`), { z: 4 }) : '')).join('');
    return { L, pal: L.pal, box: BOX,
      // scene 1: the dare. hook huge, three cards face down, and `art` (a teaser that gives nothing away)
      open: (o = {}) => { const hook = [].concat(o.hook), size = o.size ?? fit(hook, 960, 250);
        return tag(o.series || 'Three Clues', o.code || '', { c: L.hot, ink: L.cink }) + tx(hook, 56, o.y ?? 246, size, { k: 'c', at: '+-0.6', lh: .86, c: L.ink })
          + (o.sub ? tx(o.sub, 62, (o.y ?? 246) + hook.length * size * .88 + 34, 58, { k: 'n i', at: o.sat || '+0.4', c: L.hot }) : '')
          + [0, 1, 2].map(j => card(o.cx?.[j] ?? 60 + j * 200, o.cy?.[j] ?? 930 + (j % 2) * 26, 250, 330, { c: j === 1 ? L.hot : L.card, rot: [-9, 3, 11][j], z: 3 + j, a: `unturn +-0.25~${(j * .09).toFixed(2)} .7 ${[-40, 30, 50][j]}; rise +-0.25~${(j * .09).toFixed(2)} .6 300`, inner: `<div class="t c" style="position:absolute;left:0;top:42px;width:100%;text-align:center;font-size:230px;line-height:1;color:${L.cink}">${j + 1}</div>` })).join('') + (o.art || ''); },
      // scenes 2 to 4: CL = [{lines, short, tag, art, at}] ; k = 1, 2, 3. Use tr: 'cut' so the filed cards hold still.
      clue: (CL, k, o = {}) => head(k, o) + deck(L, CL, k, { word: 'Clue', ...o }),
      // the countdown beat ("Got it? Three. Two. One."): the three clues filed, the dial, and the reveal comes as the next scene at the answer word
      count: (CL, o = {}) => head(3, o) + CL.map((p, i) => slim(L, i + 1, p.short, 262 + i * 126, i === 2 ? 'rise +0 .45 90' : '')).join('')
        + tx(o.text || ['Got', 'it?'], 60, 700, o.size ?? 230, { k: 'c', at: '+0.02', lh: .86, c: L.ink }) + ring({ x: 740, y: 960, r: 186, plate: L.cink, trk: L.deep, c: L.hot, ink: L.card, ...o.ring }),
      // the answer: start this scene on the name itself ({ b, at: '@machu', tr: 'zoom', ...Q.flash }). `map`: {lat, lon, span, label, sub} draws a locator card.
      flash: { bg: L.hot, ink: L.cink, hot: L.bg },
      reveal: (o = {}) => { const name = [].concat(o.name), size = o.size ?? fit(name, 960, name.length > 1 ? 300 : 420); let m = ''; const cid = 'gmc' + (clipN++);
        if (o.map && typeof wmap === 'function') { try { const B = { x: 470, y: 790, w: 554, h: 470, ...o.map.box }, mp = wmap({ lat: o.map.lat, lon: o.map.lon, span: o.map.span ?? 40, x: B.x, y: B.y, w: B.w, h: B.h, land: o.map.land || L.card, sea: o.map.sea || L.bg, edge: o.map.edge || L.cink, grat: false, at: o.map.at }), [px, py] = mp.pt(o.map.lat, o.map.lon);
          m = card(B.x - 10, B.y - 10, B.w + 20, B.h + 20, { c: L.cink, r: 30, a: 'rise +0.25 .5 160' }) + group(svg(`<clipPath id="${cid}"><rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="22"/></clipPath><g clip-path="url(#${cid})">${mp.svg}</g>` + C(px, py, 34, 'none', 'pop +0.75 .4', `stroke="${L.hot}" stroke-width="9"`) + C(px, py, 13, L.hot, 'pop +0.7 .35'), { z: 4 }) + (o.map.label ? lab(o.map.label, B.x + 24, B.y + B.h - 62, 30, { c: L.card, bg: L.cink, flat: 1, z: 6 }) : ''), 'rise +0.25 .5 160', { z: 4 }); } catch (e) { m = ''; } }
        return (o.kicker ? lab(o.kicker, 60, o.ky ?? 176, 30, { c: L.cink, op: .7 }) : '') + tx(name, 56, o.y ?? 222, size, { k: 'c', at: '+0.02', each: .12, lh: .84, c: L.cink }) + m + (o.art || ''); },
      // the last scene: "How many clues did you need?"
      score: (o = {}) => tiles(L, { q: ['How many clues', 'did you need?'], labels: ['clue', 'clues', 'clues'], ...o }),
    }; };
  // ======================================================== VS: Pick One
  // The frame is cut by a slanted line: A above, B below. Y is the line's height at the left edge; it climbs 140 px to the right.
  const VS = (i = 0) => { const L = LOOKS.VS[i % LOOKS.VS.length], EVEN = 790, WINA = 1100, WINB = 535;
    const panel = (y, a, dimA) => `<div style="left:0;top:-1400px;width:1080px;height:${1400 + y}px;background:${L.a};clip-path:polygon(0 0,100% 0,100% calc(100% - 140px),0 100%);z-index:2"${A(a)}>${dimA ? `<div opacity=".34" style="position:absolute;inset:0;background:#000" data-a="${dimA}"></div>` : ''}</div>`;
    const edge = (y, a) => svg(G(`<path d="M-20,${y}L1100,${y - 145}" stroke="${L.aink}" stroke-width="10" fill="none"/>`, a), { z: 3 });
    const who = (side, name, y, o = {}) => { const ink = side === 'A' ? L.aink : L.bink, d = o.d ?? 112, size = o.size ?? fit(name, o.w ?? 560, o.max ?? 200);
      return disc(side, 56, y + (size * .86 - d) / 2, d, { c: ink, ink: side === 'A' ? L.a : L.b, a: o.da, op: o.op }) + tx(name, 56 + d + 26, y, size, { k: 'c', c: ink, at: o.at || '+-0.6', op: o.op, lh: .86 }); };
    return { L, pal: L.pal, boxA: { x: 600, y: 300, w: 430, h: 310 }, boxB: { x: 520, y: 700, w: 510, h: 560 },
      side: s => s === 'A' ? { bg: L.a, ink: L.aink, hot: L.hot } : { bg: L.b, ink: L.bink, hot: L.hot },
      // scene 1: the question and the two contenders. A: {name, art}, B: {name, art}; art is drawn in boxA / boxB (frame pixels, an svg string).
      duel: (o = {}) => { const q = [].concat(o.q || []);
        return panel(EVEN) + edge(EVEN) + tag(o.series || 'Pick One', o.code || '', { c: L.aink, ink: L.a })
          + tx(q, 58, 238, o.qsize ?? fit(q, 950, 66, 'n'), { k: 'n i', at: '+-0.6', c: L.aink, lh: 1.04 })
          + who('A', o.A.name, o.ay ?? 336, { size: o.A.size }) + who('B', o.B.name, o.by ?? 860, { size: o.B.size })
          + svg((o.A.art ? half('A', EVEN, o.A.art) : '') + (o.B.art ? half('B', EVEN, o.B.art) : ''), { z: 3 })
          + disc(o.or || 'or', 400, 662, 150, { c: L.hot, ink: L.hink, k: .5, rot: -8, z: 7, a: 'pop +-0.2 .4' })
          + (o.pick === false ? '' : stampit(o.pickText || 'Pick now', o.px ?? 60, o.py ?? 1130, 96, { c: L.hink, bg: L.hot, at: o.pick || '@pick', rot: -5 })); },
      // scenes 2 and 3: one contender takes the frame. Spread Q.side('A') into the scene. lines: 1 to 3 short lines; art: your drawing.
      focus: (side, o = {}) => { const ink = side === 'A' ? L.aink : L.bink, other = side === 'A' ? 'B' : 'A';
        return who(side, o.name, 176, { size: o.size, max: 230, w: 800, at: '+0.02' }) + (o.lines ? tx(o.lines, 60, o.ly ?? 420, o.lsize ?? 58, { k: 'n i', at: o.lat || '+0.5', c: ink, lh: 1.12 }) : '')
          + (o.vs ? lab(`${other} · ${o.vs}`, 0, 1216, 30, { r: 56, c: other === 'A' ? L.aink : L.bink, bg: other === 'A' ? L.a : L.b, z: 6, a: 'fade +0.6 .3' }) : '') + (o.art || ''); },
      // the countdown beat ("Locked in? Three. Two. One.")
      lock: (o = {}) => panel(EVEN) + edge(EVEN) + tx(o.text || ['Locked in?'], 58, 180, o.size ?? 150, { k: 'c', at: '+0.02', c: L.aink, lh: .88 })
        + who('A', o.A.name, 370, { size: o.A.size ?? fit(o.A.name, 420, 170), at: '+-0.6' }) + who('B', o.B.name, 1020, { size: o.B.size ?? fit(o.B.name, 420, 170), at: '+-0.6' })
        + svg((o.A.art ? half('A', EVEN, o.A.art) : '') + (o.B.art ? half('B', EVEN, o.B.art) : ''), { z: 3 }) + ring({ x: 540, y: 790, r: 180, plate: L.cink, trk: '#3A3F6B', c: L.hot, ink: L.card, ...o.ring }),
      // the answer. winner 'A' | 'B' | 'tie'. A/B: {name, value, unit, at (the word that starts its count)}; bars are drawn to one scale.
      answer: (o = {}) => { const w = o.winner, y1 = w === 'A' ? WINA : w === 'B' ? WINB : EVEN, dy = y1 - EVEN, at = o.at || '+0.05', mx = Math.max(o.A.value, o.B.value), dec = o.dec || 0;
        const fmt = v => v.toLocaleString('en-US', { useGrouping: !o.year, minimumFractionDigits: dec, maximumFractionDigits: dec });
        // under each number: a bar, or with `mark` (x, y) => svg one small mark per thing, both sides at one scale (30 to a row)
        const show = (d, x, y, va, len, bh, c) => d.mark ? svg(marks(d.value, { x: 56, y, cols: o.cols || 32, dx: 960 / (o.cols || 32), dy: o.dy || 31, at: va, d: len, draw: d.mark }), { z: 4 })
          : svg(`<rect x="56" y="${y + 10}" width="${(960 * d.value / mx).toFixed(0)}" height="${bh}" rx="8" fill="${c}" data-a="growx ${va} ${len}" data-o="0% 50%"/>`, { z: 4 });
        const big = (s, y) => { const d = o[s], ink = s === 'A' ? L.aink : L.bink, unit = [].concat(d.unit || []), vt = fmt(d.value) + (o.suf || ''), side = cw(vt) * 330 < 560, vs = side ? 330 : fit(vt, 940, 330), va = d.at || later(at, .4), nx = 56 + cw(vt) * vs + 44, hc = (s === 'A' ? L.na : L.nb) || L.hot, us = side ? fit(unit, 1010 - nx, 66, 'n') : 54, ny = y + 158;
          return who(s, d.name, y, { max: 150, w: 540, at: later(at, .12) }) + num(0, d.value, 50, ny, vs, { c: hc, at: va, d: 1.1, dec, year: o.year, suf: o.suf || '' })
            + tx(unit, side ? nx : 62, side ? ny + vs * .82 - unit.length * us * 1.08 : ny + vs * .84 + 14, us, { k: 'n i', c: ink, at: d.uat || later(va, .4), lh: 1.08, each: .12 })
            + show(d, 56, ny + vs * .84 + (side ? 22 : 24 + unit.length * us * 1.08), d.mat || later(at, .35), 1.5, 60, hc) + (o.win === false ? '' : stampit(o.win || 'Winner', 760, y + 18, 84, { c: L.hot === hc ? (s === 'A' ? L.a : L.b) : L.hink, bg: L.hot === hc ? ink : L.hot, at: o.winAt || later(at, .25), rot: 5 })); };
        const small = (s, y) => { const d = o[s], ink = s === 'A' ? L.aink : L.bink, va = d.at || later(at, .4);
          return who(s, d.name, y, { size: 110, d: 88, at: '+-0.6' }) + num(0, d.value, 0, y + 6, 130, { r: 60, c: ink, at: va, d: .9, dec, year: o.year, suf: o.suf || '' })
            + show(d, 56, y + 122, va, .9, 34, ink) + (d.unit && y < 900 ? tx(d.unit, 60, y + (d.mark ? 128 + Math.ceil(d.value / (o.cols || 32)) * (o.dy || 31) : 176), 44, { k: 'n i', c: ink, at: d.uat || later(va, .3) }) : ''); };
        let h = panel(EVEN, dy ? `move ${at} .8 0 ${dy}` : '', w === 'B' ? `fade ${later(at, .3)} .5` : null) + (w === 'A' ? `<div class="full" style="background:#000;z-index:1" opacity=".34" data-a="fade ${later(at, .3)} .5"></div>` : '') + edge(EVEN, dy ? `move ${at} .8 0 ${dy}` : '');
        if (w === 'B') h += small('A', 168) + big('B', o.by ?? 556);
        else if (w === 'A') h += big('A', 168) + small('B', o.by ?? 1090);
        else h += ['A', 'B'].map((q, i) => { const d = o[q], y = i ? 850 : 168, va = d.at || later(at, .4), vs = 230; return who(q, d.name, y, { max: 150, w: 540 }) + num(0, d.value, 52, y + 160, vs, { c: i ? L.nb || L.hot : L.na || L.hot, at: va, dec, year: o.year, suf: o.suf || '' }) + tx(d.unit || '', 56 + cw(fmt(d.value) + (o.suf || '')) * vs + 34, y + 270, 62, { k: 'n i', c: i ? L.bink : L.aink, at: later(va, .3) }); }).join('')
          + stampit(o.tieText || 'Too close to call', 150, 640, 92, { c: L.hink, bg: L.hot, at: o.tieAt || later(at, 1.6), rot: -7 });
        return h + (o.note ? tx(o.note, 62, o.noteY ?? (w === 'A' ? 900 : 1230), 54, { k: 'n i', c: w === 'A' ? L.aink : L.bink, at: o.noteAt || later(at, 1.8) }) : '') + (o.art || ''); },
      // the last scene: "Did you pick Sudan? Be honest."
      close: (o = {}) => tiles(L, { tiles: ['A', 'B'], h: 360, y: 700, tc: [L.a, L.card], ti: [L.aink, L.cink], qc: L.bink, ...o }),
    }; };
  // ======================================================== TL: Two Truths, One Lie
  const TL = (i = 0) => { const L = LOOKS.TL[i % LOOKS.TL.length];
    const flag = (o = {}) => lab(o.text || 'One of these is false', 56, 172, 34, { c: '#FFF6E5', bg: NO, rot: -2, a: o.a, z: 7 });
    const tick = (x, y, d, at) => svg(C(x + 5, y + 7, d / 2, SH) + C(x, y, d / 2, OK) + P(`M${x - d * .24},${y + d * .02}l${d * .16},${d * .17}l${d * .3},${-d * .36}`, '#FFF6E5', d * .13, `draw ${at} .35`), { z: 6 });
    return { L, pal: L.pal, box: BOX, NO, OK, flag,
      // scene 1: hook huge, the red tag, three blank cards, your teaser art
      open: (o = {}) => { const hook = [].concat(o.hook), size = o.size ?? fit(hook, 960, 250);
        return tag(o.series || 'Two Truths, One Lie', o.code || '', { c: L.hot, ink: L.cink }) + tx(hook, 56, o.y ?? 250, size, { k: 'c', at: '+-0.6', lh: .86, c: L.ink })
          + (o.sub ? tx(o.sub, 62, (o.y ?? 250) + hook.length * size * .88 + 34, 58, { k: 'n i', at: o.sat || '+0.4', c: L.hot }) : '') + (o.flag === false ? '' : flag({ a: `pop ${o.fat || '+-0.2'} .35` })) + (o.art || ''); },
      // scenes 2 to 4: ST = [{lines, short, art, at}], k = 1, 2, 3; tr: 'cut'. The red tag stays up.
      say: (ST, k, o = {}) => flag() + deck(L, ST, k, { word: 'Fact', ...o }),
      // the countdown beat ("Which is the lie? Three. Two. One.")
      count: (ST, o = {}) => flag() + ST.map((p, i) => slim(L, i + 1, p.short, 262 + i * 126, i === 2 ? 'rise +0 .45 90' : '')).join('')
        + tx(o.text || ['Which', 'is the', 'lie?'], 60, 690, o.size ?? 170, { k: 'c', at: '+0.02', lh: .88, c: L.ink }) + ring({ x: 770, y: 960, r: 176, plate: L.cink, trk: L.deep, c: L.hot, ink: L.card, ...o.ring }),
      // the reveal: the three filed cards, the lie struck out and stamped, and the true version written on the big card. lie = 0, 1 or 2.
      lie: (ST, lie, o = {}) => { const y = 262 + lie * 126, at = o.at || '+0.25', big = [].concat(o.big || ST[lie].lines), bs = o.size ?? fit(big, 820, 100), ty = 700 + big.length * bs * .98 + 60;
        return (o.truth ? '<!--hold .8-->' : '') + ST.map((p, i) => slim(L, i + 1, p.short, 262 + i * 126, '')).join('') + svg(P(`M96,${y + 56}H1000`, NO, 9, `draw ${at} .3`), { z: 7 }) + stampit('False', 742, y - 22, 84, { at: later(at, .15), rot: 7, bg: L.card })
          + group(card(56, 660, 968, 610, { c: L.card, deck: 1, dc: L.deep }), 'rise +-0.2 .5 200', { z: 3 }) + tx(big, 104, 706, bs, { k: 'c', c: L.cink, at: '+0.05', lh: .98, op: .5, z: 6 })
          + svg(big.map((l, j) => P(`M100,${706 + (j + .52) * bs * .98}h${Math.min(880, cw(l) * bs + 14).toFixed(0)}`, NO, 10, `draw ${later(at, .1 + j * .12)} .3`)).join(''), { z: 7 })
          + (o.card ? group(svg(o.card, { z: 5 }), 'fade +0 .3', { z: 5 }) : '') + (o.truth ? lab(o.tlabel || 'What is true', 106, ty, 28, { c: o.tcol || OK, z: 6, a: `fade ${o.tat || later(at, .9)} .3` }) + tx(o.truth, 104, ty + 44, o.tsize ?? fit(o.truth, 860, 66, 'n'), { k: 'n i', c: L.cink, at: o.tat || later(at, .9), lh: 1.1, z: 6 }) : '') + (o.art || ''); },
      // the two truths, ticked: T2 = [{n, lines, proof, at}] (n = its number on the cards)
      truths: (T2, o = {}) => (T2.some(t => t.proof) ? '<!--hold .7-->' : '') + (o.title ? tx(o.title, 58, 176, 60, { k: 'n i', c: L.ink, at: '+-0.6' }) : '') + T2.map((t, j) => { const y = (o.y ?? 290) + j * 500, ls = [].concat(t.lines), size = t.size ?? fit(ls, 700, 84), at = t.at || '+' + (.3 + j * .5).toFixed(1);
        return group(card(56, y, 968, 440, { c: L.card, deck: 1, dc: L.deep }) + disc(t.n, 880, y - 36, 120, { c: L.cink, ink: L.card, rot: 6, k: .72 }), `rise +-0.2~${(j * .12).toFixed(2)} .5 200`, { z: 3 })
          + tick(150, y + 110, 124, at) + lab('True', 232, y + 88, 44, { c: OK, z: 6, a: `fade ${at} .25` }) + tx(ls, 100, y + 180, size, { k: 'c', c: L.cink, at: '+0.1', lh: .96, z: 6 })
          + (t.proof ? tx(t.proof, 102, y + 180 + ls.length * size * .96 + 14, 46, { k: 'n i', c: L.cink, at: t.pat || later(at, .05), lh: 1.12, z: 6 }) : ''); }).join('') + (o.art || ''),
      // the last scene: "Which fact did you pick?"
      close: (o = {}) => tiles(L, { q: ['Which fact', 'did you pick?'], labels: ['', '', ''], ...o }),
    }; };
  return { TC, VS, TL, LOOKS, fit, marks, half, cw, later, card, disc, lab, tag, stamp: stampit, ring, tiles, group, BOX, NO, OK };
})();
