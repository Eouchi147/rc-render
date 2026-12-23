// The widescreen port (1920x1080, long films in chapters) of engine/kit.js. New here: a chapter card between chapters, chapter
// marks on the progress bar, and an end screen with the ledger, the sources and two free places for YouTube's own end cards.
// The engine for the "New Evidence" films. A film is a list of scenes (HTML and SVG strings). Every moving part carries
// data-a="kind time length; ..." where time is +seconds from the scene start, @word (when the narrator says it, in this
// scene's beats), @word#2 or @word-0.2, or ^-1 (before the scene ends). seek(t) draws any moment, so frames can be stepped.
const W = 1920, H = 1080;
const E = { out: p => 1 - (1 - p) ** 4, io: p => p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2, back: p => { const c = 1.7; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; }, lin: p => p };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, p) => a + (b - a) * p;
const st = o => Object.entries(o).filter(e => e[1] != null).map(([k, v]) => k + ':' + v).join(';');
const A = a => a ? ` data-a="${a}"` : '';
let seedN = 7; const rnd = () => (seedN = (seedN * 16807) % 2147483647) / 2147483647, seed = n => { seedN = n; };
// ---- pieces
const ph = (n, x, y, w, h, o = {}) => `<div class="ph" style="${st({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', 'clip-path': o.clip, transform: o.rot ? `rotate(${o.rot}deg)` : null, 'z-index': o.z, 'mix-blend-mode': o.blend })}"${A(o.a)}>` +
  `<img src="${window.PICS}/${n}.jpg" data-l="kb ${(o.kb || [1.04, 1.14, 0, 0]).join(' ')}" style="${st({ 'object-position': o.pos || '50% 50%', filter: o.f, 'object-fit': o.fit })}">${o.tint ? `<div class="full" style="position:absolute;width:100%;height:100%;background:${o.tint};mix-blend-mode:${o.tb || 'multiply'}"></div>` : ''}</div>` +
  (o.cr ? `<div class="cr" style="${st({ left: (o.crx ?? x + 24) + 'px', top: (o.cry ?? y + h - 44) + 'px', color: o.crc, 'text-shadow': o.crc ? 'none' : null, 'z-index': 5, transform: o.crv ? 'rotate(-90deg)' : null, 'transform-origin': '0 0' })}">${o.cr === 1 ? 'Photo: ' + window.CRED[n].credit : o.cr}</div>` : '');
const tx = (s, x, y, size, o = {}) => { // s: string or list of lines; each line rises out of its own mask
  const L = [].concat(s), at = o.at ?? '+0.1', each = o.each ?? .09;
  return `<div class="t ${o.k || ''}" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': size + 'px', color: o.c, 'text-align': o.al, 'line-height': o.lh, 'letter-spacing': o.ls, 'z-index': o.z ?? 4, transform: o.rot ? `rotate(${o.rot}deg)` : null, 'transform-origin': '0 0', 'font-weight': o.w, opacity: o.op })}"${A(o.a)}>` +
    L.map((l, i) => o.a ? `<span style="display:block">${l}</span>` : `<span class="ln"><span data-a="up ${at}${i ? '~' + (i * each).toFixed(2) : ''} .7${o.out ? '; fadeo ' + o.out + ' .3' : ''}">${l}</span></span>`).join('') + '</div>';
};
const num = (from, to, x, y, size, o = {}) => `<div class="t ${o.k || 'c'}" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': size + 'px', color: o.c, 'z-index': o.z ?? 4, 'line-height': .8 })}" data-a="fade ${o.at || '+0'} .15; count ${o.at || '+0'} ${o.d || 1.1} ${from} ${to} ${o.dec || 0} ${o.year ? 1 : 0}"><span data-n></span>${o.suf || ''}</div>`;
const svg = (s, o = {}) => `<svg viewBox="0 0 1920 1080" style="${st({ 'z-index': o.z ?? 3, 'mix-blend-mode': o.blend })}"${A(o.a)}>${s}</svg>`;
const box = (x, y, w, h, c, a, o = {}) => `<div style="${st({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background: c, 'clip-path': o.clip, 'z-index': o.z, 'mix-blend-mode': o.blend, 'border-radius': o.rad, transform: o.rot ? `rotate(${o.rot}deg)` : null })}"${A(a)}></div>`;
const P = (d, s, w, a, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${A(a)} ${o}/>`;
const F = (d, f, a, o = '') => `<path d="${d}" fill="${f}" ${A(a)} ${o}/>`;
const C = (x, y, r, f, a, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${A(a)} ${o}/>`;
const T = (s, x, y, size, f, a, o = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" ${A(a)} ${o}>${s}</text>`;
const G = (s, a, o = '') => `<g ${A(a)} ${o}>${s}</g>`;
// a rough hand-cut outline through points
const blob = (pts, k = .18, close = true) => { const n = pts.length; let d = `M${pts[0]}`; for (let i = 0; i < (close ? n : n - 1); i++) { const p = j => close ? pts[(j + n) % n] : pts[cl(j, 0, n - 1)], [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) * k).toFixed(1)},${(b[1] + (c[1] - a[1]) * k).toFixed(1)} ${(c[0] - (e[0] - b[0]) * k).toFixed(1)},${(c[1] - (e[1] - b[1]) * k).toFixed(1)} ${c[0]},${c[1]}`; } return d + (close ? 'Z' : ''); };
const LADDER = ['Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established'];
const verdict = (level, o = {}) => { // the ladder leans on the right edge; the answer takes the left
  const k = LADDER.indexOf(level), W2 = [150, 210, 280, 360, 450, 550], rows = LADDER.map((l, i) => { const y = 1200 - i * 94, on = i === k;
    return `<rect x="${1080 - W2[i]}" y="${y}" width="${W2[i] + 4}" height="${on ? 84 : 74}" fill="${on ? 'var(--hot)' : 'var(--ink)'}" opacity="${on ? 1 : .13}" ${A(`left +${(.05 + i * .06).toFixed(2)} .6 500`)}/>` + (on ? '' : T(l, 1080 - W2[i] - 18, y + 48, 28, 'var(--ink)', `fade +${(.35 + i * .05).toFixed(2)} .3`, 'text-anchor="end" opacity=".55"')); }).join('');
  const w = level.split(' '), at = '@' + w[0].toLowerCase();
  return svg(rows + G(F(`M${1080 - W2[k] - 60},${1200 - k * 94 + 16}l44,26l-44,26z`, 'var(--hot)'), `left ${at}-0.15 .5 -400`)) + tx(w, 66, o.y ?? 250, o.size ?? (w.length > 1 ? 168 : 158), { k: 'c', at: at + '-0.1', c: 'var(--ink)' }) + (o.sub ? tx(o.sub, 72, w.length > 1 ? 588 : 430, 54, { k: 'n i', at: o.sat || at + '+1.2' }) : '') + tx(o.q || '', 72, o.qy ?? 168, 46, { k: 'n i', at: '+0.05', c: 'var(--ink)' });
};
const lockup = () => `<div id="lock" style="position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:80;visibility:hidden"><svg viewBox="0 0 1080 1920" class="full" style="position:absolute"><path id="lk1" fill="var(--hot)"/><path id="lk2" fill="var(--cap)"/></svg>
<div id="lkt" style="position:absolute;left:72px;top:1010px;color:var(--capink)"><div class="t c" style="font-size:150px;line-height:.84">Residual<br>Continuum</div><div class="t s" style="font-size:42px;margin-top:44px;color:var(--caphot,var(--hot))">residualcontinuum.com</div><div class="t s" style="font-size:31px;margin-top:10px;font-weight:500;opacity:.75;white-space:normal;width:760px">${SRC}</div></div></div>`;
// ---- timing
let TL, SC, DUR, WORDS, caps, SRC = '';
const nz = s => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9ö']/g, '').replace(/'s$/, '');
function ref(r, sc) {
  let [m, a, off, plus] = r.match(/^(.+?)([+-]\d*\.?\d+)?(?:~(\d*\.?\d+))?$/); let extra = (+off || 0) + (+plus || 0);
  if (r[0] === '+') return sc.t0 + parseFloat(r.slice(1)) + (+plus || 0);
  if (r[0] === '^') return sc.t1 + parseFloat(r.slice(1)) + (+plus || 0);
  const [w, n] = a.slice(1).split('#'), hit = WORDS.filter(x => x.beat >= sc.b && x.beat <= (sc.b1 ?? sc.b) && nz(x.w) === nz(w))[(+n || 1) - 1];
  if (!hit) { (window.MISS ||= []).push(sc.b + ':' + r); return sc.t0 + .5 + extra; }
  return hit.start + extra;
}
const events = [];
// ---- chapter cards, progress marks and the end screen (page.html holds the empty #card, #ttl and #prog)
const CARD = 2.6; let CH = [], META = {}, ART = null; // ART: film.art(chapter) may return svg for the right half of the card
const slabIn = (el, p, out) => { const x = out ? mix(-420, 2300, p) : mix(2300, -420, p); el.style.clipPath = out ? `polygon(${x + 420}px 0,2400px 0,2400px 1080px,${x}px 1080px)` : `polygon(${x + 420}px 0,2400px 0,2400px 1080px,${x}px 1080px)`; };
function cards(tl) { META = tl.meta || {}; const bar = document.getElementById('prog');
  CH.slice(1).forEach(c => { const b = document.createElement('b'); b.style.left = (c.start / DUR * 1920).toFixed(1) + 'px'; bar.append(b); });
  const led = (META.ledger || []).map(l => `<div class="t s" style="font-size:33px;margin-top:17px;font-weight:600">${l.claim}<span class="ni" style="color:var(--caphot,var(--hot));margin-left:18px">${l.grade}</span></div>`).join('');
  document.getElementById('ttl').innerHTML = `<svg viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px"><path d="M1010,0H1060L850,1080H800Z" fill="var(--hot)"/><path d="M1060,0H1920V1080H850Z" fill="var(--ink)" opacity=".08"/></svg>
<div class="e" style="left:96px;top:92px"><div class="t c" style="font-size:150px;line-height:.84">Residual<br>Continuum</div><div class="t s" style="font-size:42px;margin-top:34px;color:var(--caphot,var(--hot))">residualcontinuum.com</div></div>
<div class="e" style="left:96px;top:500px">${led}</div>
<div class="e t s" style="left:96px;top:965px;font-size:27px;font-weight:500;opacity:.75">Every source is in the description.</div>
${META.end_q ? `<div class="e t n i" style="left:1090px;top:96px;font-size:62px;white-space:normal;width:740px">${META.end_q}</div>` : ''}`; }
function overlay(t) { const card = document.getElementById('card'), end = document.getElementById('ttl'), k = CH.findIndex((c, i) => i && t >= c.start && t < c.start + CARD + .45);
  card.style.visibility = k > 0 ? 'visible' : 'hidden';
  if (k > 0) { const c = CH[k], u = t - c.start; if (card.dataset.k !== '' + k) { card.dataset.k = k; const [a, b] = c.title.includes(': ') ? c.title.split(': ') : ['', c.title];
      card.innerHTML = `<svg viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px"><path id="cs" d="M1500,0H1700L1490,1080H1290Z" fill="var(--hot)"/><g id="ci">${ART ? ART(k) || '' : ''}</g></svg><div id="ca" class="t ni" style="left:104px;top:330px;font-size:84px;color:var(--caphot,var(--hot))">${a}</div><div style="left:96px;top:436px;overflow:hidden;padding:10px 20px 40px 0"><div id="cb" class="t c" style="font-size:${Math.min(230, 230 * 13 / b.length).toFixed(0)}px;line-height:.95">${b[0].toUpperCase() + b.slice(1)}</div></div>`; }
    if (u < .5) slabIn(card, E.io(cl(u / .5))); else if (u > CARD - .1) slabIn(card, E.io(cl((u - CARD + .1) / .5)), true); else card.style.clipPath = '';
    card.querySelector('#cb').style.transform = `translateY(${(1 - E.out(cl((u - .3) / .7))) * 118}%)`; card.querySelector('#ca').style.opacity = cl((u - .25) / .3); { const r = E.back(cl((u - .45) / .6)); card.querySelector('#ci').style.cssText = `transform-origin:1480px 540px;transform:scale(${Math.max(0, r)}) rotate(${4 - u * 1.2}deg)`; } card.querySelector('#cs').style.transform = `translateX(${(1 - E.out(cl((u - .1) / 1.1))) * 700 - u * 14}px)`; }
  const L = lockT() + .25, e = t - L; end.style.visibility = e >= 0 ? 'visible' : 'hidden';
  if (e >= 0) { if (e < .6) slabIn(end, E.io(cl(e / .6))); else end.style.clipPath = ''; end.querySelectorAll('.e').forEach((n, i) => { const r = cl((e - .3 - i * .15) / .5); n.style.opacity = r; n.style.transform = `translateY(${(1 - E.out(r)) * 50}px)`; }); } }
async function boot(film, tl, picdir, cred) {
  window.CRED = cred;
  window.PICS = picdir; TL = tl; WORDS = tl.words; DUR = tl.duration; SRC = tl.sources || '';
  const f = film(); ART = f.art; for (const [k, v] of Object.entries(f.pal)) document.documentElement.style.setProperty('--' + k, v);
  SC = f.scenes; SC.forEach((s, i) => { s.t0 = s.at ? ref(s.at, { b: s.b, t0: 0 }) - .12 : i ? tl.beats[s.b].start - .15 : 0; });
  CH = tl.chapters || []; for (const c of CH.slice(1)) { const s = SC.find(s => s.b === c.first); if (s) { s.t0 = c.start + CARD - .1; s.tr = 'cut'; } }
  SC.forEach((s, i) => { s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR; });
  cards(tl);
  document.getElementById('stage').innerHTML = SC.map((s, i) => `<div class="sc" style="z-index:${i};${st({ '--bg': s.bg, '--ink': s.ink, '--hot': s.hot })}">${s.html}</div>`).join('') ;
  document.querySelectorAll('.sc').forEach((el, i) => { const s = SC[i]; s.el = el; s.items = [];
    el.querySelectorAll('[data-a],[data-l]').forEach(n => { const acts = (n.dataset.a || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, r, d, ...p] = x.split(/\s+/); return { k, t: ref(r, s), d: +d || .5, p }; });
      const len = acts.some(a => a.k === 'draw') ? n.getTotalLength() : 0; if (len) n.style.strokeDasharray = `${len} ${len + 60}`;
      s.items.push({ n, acts, len, l: n.dataset.l?.split(' '), base: n.style.transform || '', op: n.getAttribute('opacity') }); if (n instanceof SVGElement) { n.style.transformBox = 'fill-box'; n.style.transformOrigin = n.dataset.o || '50% 50%'; } else if (n.dataset.o) n.style.transformOrigin = n.dataset.o; });
    if (i) events.push([s.t0, 'air']); (s.ev || []).forEach(e => events.push([ref(e[0], s), e[1]])); });
  // captions: up to two rows, a new group at each sentence or about seven words
  caps = []; let g = [], len = 0; const flush = () => { if (g.length) caps.push(g); g = []; len = 0; };
  WORDS.forEach((w, i) => { if (g.length && (g[0].beat !== w.beat || len + w.w.length > 40)) flush(); g.push(w); len += w.w.length + 1; if (/[.?!]["”]?$/.test(w.w) || (/[,:]$/.test(w.w) && len > 22)) flush(); }); flush();
  const gr = document.getElementById('grain').getContext('2d'), im = gr.createImageData(1020, 600); seed(99); for (let i = 0; i < im.data.length; i += 4) { const v = rnd() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } gr.putImageData(im, 0, 0);
  await document.fonts.ready; await Promise.all(['800 40px Bri', '500 40px News', 'italic 500 40px News'].map(x => document.fonts.load(x)));
  await Promise.all([...document.images].map(i => i.decode().catch(() => (window.MISS ||= []).push('image ' + i.src.split('/').slice(-2).join('/')))));
  return { duration: DUR, miss: window.MISS || [], events: events.sort((a, b) => a[0] - b[0]), scenes: SC.map(s => [s.t0, s.t1]) };
}
let lastCap = null;
function seek(t) {
  let cur = 0; SC.forEach((s, i) => { if (t >= s.t0) cur = i; });
  const tr = SC[cur].tr || 'cut', D = { slab: .62, cut: 0, push: .55, side: .55, zoom: .5 }[tr], p = D ? cl((t - SC[cur].t0) / D) : 1;
  const wp = document.getElementById('wp'); wp.setAttribute('d', ''); 0;
  SC.forEach((s, i) => { const on = i === cur || (i === cur - 1 && p < 1); s.el.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    s.el.style.clipPath = ''; s.el.style.transform = '';
    if (i === cur && p < 1) { const e = E.io(p);
      if (tr === 'slab') { const x = mix(2300, -420, e); s.el.style.clipPath = `polygon(${x + 420}px 0,2400px 0,2400px 1080px,${x}px 1080px)`; wp.setAttribute('d', `M${x + 420},0h${190 * (1 - Math.abs(2 * e - 1)) + 20}L${x + 30},1080H${x}Z`); wp.setAttribute('fill', getComputedStyle(s.el).getPropertyValue('--hot')); }
      if (tr === 'push') s.el.style.transform = `translateY(${(1 - e) * 1080}px)`;
      if (tr === 'side') s.el.style.transform = `translateX(${(1 - e) * 1920}px)`;
      if (tr === 'zoom') { const r = e * 2200; s.el.style.clipPath = `circle(${r}px at ${s.zx || 960}px ${s.zy || 540}px)`; }
    } else if (i === cur - 1) { const e = E.io(p); if (tr === 'push') s.el.style.transform = `translateY(${-e * 400}px)`; if (tr === 'side') s.el.style.transform = `translateX(${-e * 700}px)`; }
    const q = cl((t - s.t0) / (s.t1 - s.t0 + .6));
    if (s.tick) s.tick(t - s.t0, s.el, r => ref(r, s) - s.t0);
    for (const it of s.items) { let tf = '', op = 1, clip = null; const n = it.n;
      if (it.l) { const v = it.l.slice(1).map(Number); if (it.l[0] === 'kb') tf += `translate(${v[2] * q}px,${v[3] * q}px) scale(${mix(v[0], v[1], q)})`; if (it.l[0] === 'spin') tf += `rotate(${v[0] * (t - s.t0)}deg)`; if (it.l[0] === 'drift') tf += `translate(${v[0] * q}px,${v[1] * q}px)`; if (it.l[0] === 'bob') tf += `translate(${Math.sin(t * v[2]) * v[0]}px,${Math.sin(t * v[2] * .8 + 1) * v[1]}px)`; if (it.l[0] === 'pulse') { const a = v[1] <= .45 ? v[1] : .45; op *= 1 - a + a * Math.sin(t * v[0]); } }
      for (const a of it.acts) { const r = cl((t - a.t) / a.d), v = a.p.map(Number);
        switch (a.k) {
          case 'fade': op *= r; break; case 'fadeo': op *= 1 - r; break;
          case 'up': tf += `translateY(${(1 - E.out(r)) * 118}%)`; if (r === 0) op = 0; break;
          case 'rise': tf += `translateY(${(1 - E.out(r)) * (v[0] || 60)}px)`; op *= cl(r * 3); break;
          case 'left': tf += `translateX(${(1 - E.out(r)) * (v[0] || 300)}px)`; if (r === 0) op = 0; break;
          case 'move': tf += `translate(${E.io(r) * v[0]}px,${E.io(r) * v[1]}px)`; break;
          case 'fall': tf += `translate(${r * r * (v[0] || 0)}px,${r * r * v[1]}px) rotate(${r * r * (v[2] || 0)}deg)`; break;
          case 'turn': tf += `rotate(${E.io(r) * v[0]}deg)`; break; case 'unturn': tf += `rotate(${(1 - E.out(r)) * v[0]}deg)`; break;
          case 'pop': tf += `scale(${r ? Math.max(0, E.back(r)) : 0})`; break; case 'scale': tf += `scale(${mix(v[0], v[1], E.io(r))})`; break;
          case 'grow': tf += `scaleY(${E.out(r)})`; break; case 'growx': tf += `scaleX(${E.out(r)})`; break;
          case 'draw': n.style.strokeDashoffset = it.len * (1 - E.io(r)); if (r === 0) op = 0; break;
          case 'wr': clip = `inset(0 ${(1 - E.io(r)) * 100}% 0 0)`; break; case 'wl': clip = `inset(0 0 0 ${(1 - E.io(r)) * 100}%)`; break;
          case 'wu': clip = `inset(${(1 - E.io(r)) * 100}% 0 0 0)`; break; case 'wd': clip = `inset(0 0 ${(1 - E.io(r)) * 100}% 0)`; break;
          case 'wo': clip = `inset(0 0 0 ${E.io(r) * 100}%)`; break;
          case 'fill': n.style.fill = r > 0 ? a.p[0] : ''; break; case 'hit': tf += `translate(${r < 1 ? Math.sin(r * 40) * 14 * (1 - r) * (r > 0) : 0}px,0)`; break;
          case 'count': n.querySelector('[data-n]').textContent = mix(v[0], v[1], E.out(r)).toLocaleString('en-US', { useGrouping: !v[3], minimumFractionDigits: v[2] || 0, maximumFractionDigits: v[2] || 0 }); break;
          default: throw new Error('no such move: ' + a.k);
        } }
      if (it.acts.length || it.l) { n.style.transform = (it.base + ' ' + tf).trim(); n.style.opacity = op * (it.op ?? 1); if (clip) n.style.clipPath = clip; } } });
  // captions
  const cg = caps.find((g, i) => t >= g[0].start - .08 && t < (caps[i + 1] ? Math.min(caps[i + 1][0].start - .08, g.at(-1).end + .7) : g.at(-1).end + .5)), box = document.getElementById('cap');
  const L = lockT(); const show = cg && t < L;
  if (show) { if (lastCap !== cg) { const tot = cg.reduce((a, w) => a + w.w.length + 1, 0), rows = [[]]; let n = 0; cg.forEach(w => { if (tot > 24 && rows.length === 1 && n > 0 && n + w.w.length / 2 > tot * .5) rows.push([]); rows.at(-1).push(w); n += w.w.length + 1; }); box.innerHTML = rows.map(r => `<div class="row">${r.map(w => `<i data-s="${w.start}" data-e="${w.end}">${w.w}</i>`).join(' ')}</div>`).join(''); lastCap = cg; }
    box.querySelectorAll('i').forEach(i => { const s = +i.dataset.s - .04; i.className = t >= s ? (t < +i.dataset.e + .06 ? 'now' : 'on') : ''; }); const k = E.out(cl((t - cg[0].start + .08) / .22)); box.style.transform = `translateX(${(1 - k) * -90}px)`; box.style.visibility = 'visible'; } else box.style.visibility = 'hidden';
  overlay(t); document.getElementById('progf').style.transform = `scaleX(${t / DUR})`;
  const f = Math.floor(t * 10); document.getElementById('grain').style.transform = `translate(${(f * 37) % 50}px,${(f * 53) % 50}px)`;
}
const lockT = () => WORDS.at(-1).end + .55;
