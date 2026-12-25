// The engine for the quiz and daily life films (batch 22), from the "New Evidence" engine: more moves (dim, stampin, undraw, bump, flip, swing, drop, show, hide, tint, ink),
// a move may end at a second time reference ("undraw @three ^-0.1"), and the quiz pieces at the end of this file.
// A film is a list of scenes. A film is a list of scenes (HTML and SVG strings). Every moving part carries
// data-a="kind time length; ..." where time is +seconds from the scene start, @word (when the narrator says it, in this
// scene's beats), @word#2 or @word-0.2, or ^-1 (before the scene ends). seek(t) draws any moment, so frames can be stepped.
const W = 1080, H = 1920;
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
const num = (from, to, x, y, size, o = {}) => `<div class="t ${o.k || 'c'}" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': size + 'px', color: o.c, 'z-index': o.z ?? 4, 'line-height': .8 })}" data-a="fade ${o.at || '+0'} .15; count ${o.at || '+0'} ${o.d || 1.1} ${from} ${to} ${o.dec || 0} ${o.year ? 1 : 0}${o.out ? `; fadeo ${o.out} .3` : ''}"><span data-n></span>${o.suf || ''}</div>`;
const svg = (s, o = {}) => `<svg viewBox="0 0 1080 1920" style="${st({ 'z-index': o.z ?? 3, 'mix-blend-mode': o.blend })}"${A(o.a)}>${s}</svg>`;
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
  if (r[0] === '%') { const i = WORDS.findIndex((x, j) => x.beat >= sc.b && x.beat <= (sc.b1 ?? sc.b) && nz(x.w) === 'three' && nz(WORDS[j + 1]?.w || '') === 'two' && nz(WORDS[j + 2]?.w || '') === 'one'); if (i < 0) { (window.MISS ||= []).push(sc.b + ':' + r); return sc.t0 + .5 + extra; } return WORDS[i + 3 - +a[1]].start + extra; } // %3 %2 %1: the countdown
  const [w, n] = a.slice(1).split('#'), hit = WORDS.filter(x => x.beat >= sc.b && x.beat <= (sc.b1 ?? sc.b) && nz(x.w) === nz(w))[(+n || 1) - 1];
  if (!hit) { (window.MISS ||= []).push(sc.b + ':' + r); return sc.t0 + .5 + extra; }
  return hit.start + extra;
}
const events = [];
async function boot(film, tl, picdir, cred) {
  window.CRED = cred;
  window.PICS = picdir; TL = tl; WORDS = tl.words; DUR = tl.duration; SRC = tl.sources || '';
  const f = film(); for (const [k, v] of Object.entries(f.pal)) document.documentElement.style.setProperty('--' + k, v);
  SC = f.scenes; SC.forEach((s, i) => { s.t0 = s.at ? ref(s.at, { b: s.b, t0: 0 }) - .12 : i ? tl.beats[s.b].start - .15 : 0; });
  SC.forEach((s, i) => { s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR; });
  document.getElementById('stage').innerHTML = SC.map((s, i) => `<div class="sc" style="z-index:${i};${st({ '--bg': s.bg, '--ink': s.ink, '--hot': s.hot })}">${s.html}</div>`).join('') + lockup();
  document.querySelectorAll('.sc').forEach((el, i) => { const s = SC[i]; s.el = el; s.items = [];
    el.querySelectorAll('[data-a],[data-l]').forEach(n => { const acts = (n.dataset.a || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, r, d, ...p] = x.split(/\s+/), t0 = ref(r, s); return { k, t: t0, d: /^[@^%]/.test(d || '') ? Math.max(.05, ref(d, s) - t0) : (+d || .5), p }; });
      const len = acts.some(a => a.k === 'draw' || a.k === 'undraw') ? n.getTotalLength() : 0; if (len) n.style.strokeDasharray = `${len} ${len + 60}`;
      s.items.push({ n, acts, len, l: n.dataset.l?.split(' '), base: n.style.transform || '', op: n.getAttribute('opacity') }); if (n instanceof SVGElement) { n.style.transformBox = 'fill-box'; n.style.transformOrigin = n.dataset.o || '50% 50%'; } else if (n.dataset.o) n.style.transformOrigin = n.dataset.o; });
    if (i) events.push([s.t0, 'air']); (s.ev || []).forEach(e => events.push([ref(e[0], s), e[1]])); });
  // captions: up to two rows, a new group at each sentence or about seven words
  caps = []; let g = [], len = 0; const flush = () => { if (g.length) caps.push(g); g = []; len = 0; };
  WORDS.forEach((w, i) => { if (g.length && (g[0].beat !== w.beat || len + w.w.length > 40)) flush(); g.push(w); len += w.w.length + 1; if (/[.?!]["”]?$/.test(w.w) || (/[,:]$/.test(w.w) && len > 22)) flush(); }); flush();
  const gr = document.getElementById('grain').getContext('2d'), im = gr.createImageData(600, 1020); seed(99); for (let i = 0; i < im.data.length; i += 4) { const v = rnd() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } gr.putImageData(im, 0, 0);
  await document.fonts.ready; await Promise.all(['800 40px Bri', '500 40px News', 'italic 500 40px News'].map(x => document.fonts.load(x)));
  await Promise.all([...document.images].map(i => i.decode().catch(() => (window.MISS ||= []).push('image ' + i.src.split('/').slice(-2).join('/')))));
  return { duration: DUR, miss: window.MISS || [], events: events.sort((a, b) => a[0] - b[0]), scenes: SC.map(s => [s.t0, s.t1]) };
}
let lastCap = null;
function seek(t) {
  let cur = 0; SC.forEach((s, i) => { if (t >= s.t0) cur = i; });
  const tr = SC[cur].tr || 'cut', D = { slab: .62, cut: 0, push: .55, side: .55, zoom: .5 }[tr], p = D ? cl((t - SC[cur].t0) / D) : 1;
  const wp = document.getElementById('wp'), wp2 = document.getElementById('wp2'); wp.setAttribute('d', ''); wp2.setAttribute('d', '');
  SC.forEach((s, i) => { const on = i === cur || (i === cur - 1 && p < 1); s.el.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    s.el.style.clipPath = ''; s.el.style.transform = '';
    if (i === cur && p < 1) { const e = E.io(p);
      if (tr === 'slab') { const x = mix(1500, -420, e); s.el.style.clipPath = `polygon(${x + 420}px 0,1500px 0,1500px 1920px,${x}px 1920px)`; wp.setAttribute('d', `M${x + 420},0h${190 * (1 - Math.abs(2 * e - 1)) + 20}L${x + 30},1920H${x}Z`); wp.setAttribute('fill', getComputedStyle(s.el).getPropertyValue('--hot')); }
      if (tr === 'push') s.el.style.transform = `translateY(${(1 - e) * 1920}px)`;
      if (tr === 'side') s.el.style.transform = `translateX(${(1 - e) * 1080}px)`;
      if (tr === 'zoom') { const r = e * 1300; s.el.style.clipPath = `circle(${r}px at ${s.zx || 540}px ${s.zy || 900}px)`; }
    } else if (i === cur - 1) { const e = E.io(p); if (tr === 'push') s.el.style.transform = `translateY(${-e * 700}px)`; if (tr === 'side') s.el.style.transform = `translateX(${-e * 400}px)`; }
    const q = cl((t - s.t0) / (s.t1 - s.t0 + .6));
    if (s.tick) s.tick(t - s.t0, s.el, r => ref(r, s) - s.t0);
    for (const it of s.items) { let tf = '', op = 1, clip = null; const n = it.n;
      if (it.l) { const v = it.l.slice(1).map(Number); if (it.l[0] === 'kb') tf += `translate(${v[2] * q}px,${v[3] * q}px) scale(${mix(v[0], v[1], q)})`; if (it.l[0] === 'spin') tf += `rotate(${v[0] * (t - s.t0)}deg)`; if (it.l[0] === 'drift') tf += `translate(${v[0] * q}px,${v[1] * q}px)`; if (it.l[0] === 'bob') tf += `translate(${Math.sin(t * v[2]) * v[0]}px,${Math.sin(t * v[2] * .8 + 1) * v[1]}px)`; if (it.l[0] === 'pulse') op *= .55 + .45 * Math.sin(t * v[0]); }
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
          case 'dim': op *= mix(1, v[0] ?? .25, E.out(r)); break;
          case 'stampin': tf += `scale(${r ? mix(2.6, 1, E.out(cl(r * 1.6))) + (r < 1 ? Math.sin(r * 28) * .02 * (1 - r) : 0) : 0})`; op *= cl(r * 5); break;
          case 'undraw': n.style.strokeDashoffset = -it.len * cl(r); break;
          case 'bump': tf += `scale(${1 + Math.sin(cl(r) * Math.PI) * (v[0] || .07)})`; break;
          case 'flip': tf += `scaleX(${Math.abs(Math.cos(E.io(r) * Math.PI))})`; break;
          case 'swing': tf += `rotate(${(1 - E.out(r)) * Math.sin(r * 14) * (v[0] || 12)}deg)`; break;
          case 'drop': tf += `translateY(${(1 - (r < .7 ? E.out(r / .7) : 1 - Math.sin((r - .7) / .3 * Math.PI) * .04)) * -(v[0] || 500)}px)`; if (r === 0) op = 0; break;
          case 'show': if (r === 0) op = 0; break; case 'hide': if (r > 0) op = 0; break;
          case 'tint': n.style.background = r > 0 ? a.p[0] : ''; break; case 'ink': n.style.color = r > 0 ? a.p[0] : ''; break;
          default: throw new Error('no such move: ' + a.k);
        } }
      if (it.acts.length || it.l) { n.style.transform = (it.base + ' ' + tf).trim(); n.style.opacity = op * (it.op ?? 1); if (clip) n.style.clipPath = clip; } } });
  // captions
  const cg = caps.find((g, i) => t >= g[0].start - .08 && t < (caps[i + 1] ? Math.min(caps[i + 1][0].start - .08, g.at(-1).end + .7) : g.at(-1).end + .5)), box = document.getElementById('cap');
  const L = lockT(); const show = cg && t < L;
  if (show) { if (lastCap !== cg) { const tot = cg.reduce((a, w) => a + w.w.length + 1, 0), rows = [[]]; let n = 0; cg.forEach(w => { if (tot > 24 && rows.length === 1 && n > 0 && n + w.w.length / 2 > tot * .5) rows.push([]); rows.at(-1).push(w); n += w.w.length + 1; }); box.innerHTML = rows.map(r => `<div class="row">${r.map(w => `<i data-s="${w.start}" data-e="${w.end}">${w.w}</i>`).join(' ')}</div>`).join(''); lastCap = cg; }
    box.querySelectorAll('i').forEach(i => { const s = +i.dataset.s - .04; i.className = t >= s ? (t < +i.dataset.e + .06 ? 'now' : 'on') : ''; }); const k = E.out(cl((t - cg[0].start + .08) / .22)); box.style.transform = `translateX(${(1 - k) * -90}px)`; box.style.visibility = 'visible'; } else box.style.visibility = 'hidden';
  document.getElementById('prog').style.transform = `scaleY(${t / DUR})`;
  const f = Math.floor(t * 10); document.getElementById('grain').style.transform = `translate(${(f * 37) % 50}px,${(f * 53) % 50}px)`;
  // the lockup: two leaning slabs climb from the bottom right
  const lk = document.getElementById('lock'), r = cl((t - L) / .8); lk.style.visibility = r > 0 ? 'visible' : 'hidden';
  if (r > 0) { const a = mix(1960, 830, E.out(r)), b = mix(2100, 900, E.out(cl((t - L - .1) / .8))); document.getElementById('lk1').setAttribute('d', `M0,${a + 120}L1080,${a - 260}V1930H0Z`); document.getElementById('lk2').setAttribute('d', `M0,${b + 90}L1080,${b - 200}V1930H0Z`); const k = document.getElementById('lkt'), z = E.out(cl((t - L - .3) / .7)); k.style.transform = `translateY(${(1 - z) * 260}px)`; k.style.opacity = z; }
}
const lockT = () => WORDS.at(-1).end + .55;
// ---- batch 22: quiz pieces and drawing shorthands
const R = (x, y, w, h, f, a, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${A(a)} ${o}/>`;
const El = (x, y, rx, ry, f, a, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${A(a)} ${o}/>`;
const Ln = (x1, y1, x2, y2, s, w, a, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${A(a)} ${o}/>`;
const Pg = (pts, f, a, o = '') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${f}" ${A(a)} ${o}/>`;
const hatch = (id, c, gap = 18, w = 7, ang = 45) => `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><rect width="${w}" height="${gap}" fill="${c}"/></pattern></defs>`;
const dots = (id, c, gap = 26, r = 5) => `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse"><circle cx="${gap / 2}" cy="${gap / 2}" r="${r}" fill="${c}"/></pattern></defs>`;
// the series tag, top left: badge('What is it?')
const badge = (s, o = {}) => `<div class="badge" style="${st({ left: (o.x ?? 60) + 'px', top: (o.y ?? 150) + 'px', background: o.bg || 'var(--ink)', color: o.c || 'var(--bg)', 'z-index': 9 })}" data-a="wr ${o.at || '+0'} .4">${s}</div>`;
// answer cards: opts([{t: 'A lamp', at: '@lamp'}, ...], {ok: 1, rev: '@answer'}). At rev the right card fills and ticks, the others fade back.
const opts = (L, o = {}) => { const x = o.x ?? 60, y = o.y ?? 640, w = o.w ?? 880, h = o.h ?? 168, gap = o.gap ?? 26, rev = o.rev;
  return L.map((it, i) => { const good = i === o.ok, at = it.at || `+${(.2 + i * .25).toFixed(2)}`;
    return `<div class="opt" style="left:${x}px;top:${y + i * (h + gap)}px;width:${it.w || w}px;height:${h}px;z-index:6" data-a="left ${at} .55 -900${rev ? (good ? `; bump ${rev} .5 .06` : `; dim ${rev} .4 .22`) : ''}">` +
      `<div class="ob"></div>` + (good && rev ? `<div class="og" data-a="wr ${rev} .4"></div>` : '') +
      `<div class="ol"${good && rev ? ` data-a="tint ${rev} .1 var(--ink); ink ${rev} .1 var(--bg)"` : ''}>${it.k || 'ABCD'[i]}</div><div class="ot" style="font-size:${it.size || o.size || 62}px"${good && rev && o.okink ? ` data-a="ink ${rev} .1 ${o.okink}"` : ''}>${it.t}</div>` +
      (good && rev ? `<svg class="otick" viewBox="0 0 100 100"><path d="M16,54L40,78L86,24" fill="none" stroke="${o.okink || 'currentColor'}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" data-a="draw ${rev}+0.15 .35"/></svg>` : '') + `</div>`; }).join(''); };
// the countdown: a ring that empties while the narrator says "Three. Two. One." (w: the three words; from, to: when it runs)
const timer = (x, y, r, o = {}) => { const w = o.w || ['%3', '%2', '%1'], from = o.from || w[0], to = o.to || '^-0.05', sw = o.sw || 24, d = `M${x},${y - r}A${r},${r} 0 1 1 ${x - .01},${y - r}`;
  return svg(`<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.track || 'var(--ink)'}" stroke-width="${sw}" opacity="${o.fill ? 1 : .18}"/>` + `<path d="${d}" fill="none" stroke="${o.c || 'var(--hot)'}" stroke-width="${sw}" data-a="undraw ${from} ${to}"/>` +
    w.map((ww, i) => T(3 - i, x, y + r * .4, r * 1.2, o.ink || 'var(--ink)', `pop ${ww}-0.06 .22; hide ${w[i + 1] ? w[i + 1] + '-0.06' : to} .1`, 'text-anchor="middle" style="font-weight:800;font-stretch:75%"')).join(''), { z: o.z ?? 6 }); };
// a rubber stamp that slams in: stamp('FALSE', 500, 900, {at: '@false'})
const stamp = (s, x, y, o = {}) => `<div class="stamp" style="${st({ left: x + 'px', top: y + 'px', 'font-size': (o.size || 150) + 'px', color: o.c || 'var(--hot)', background: o.bg, transform: `rotate(${o.rot ?? -7}deg)`, 'z-index': o.z ?? 8 })}" data-a="stampin ${o.at || '+0.2'} .34">${s}</div>`;
// a timeline down the page: tline([{yr: -2560, l: 'Great Pyramid', sub: 'about 2560 BCE', at: '@pyramid'}, ...], {y0, y1, spans: [{a: -2560, b: -2000, at: '@years'}]})
// places are in proportion to the years between y0 and y1; give an item its own y (pixels) when two would sit closer than about 150
const tline = (items, o = {}) => { const x = o.x ?? 150, y0 = o.y0 ?? 430, y1 = o.y1 ?? 1230, ys = items.map(i => i.yr), mn = o.min ?? Math.min(...ys), mx = o.max ?? Math.max(...ys), Y0 = v => y0 + (v - mn) / (mx - mn) * (y1 - y0), PY = Object.fromEntries(items.filter(i => i.y != null).map(i => [i.yr, i.y])), Y = v => PY[v] ?? Y0(v), ln = o.line || 'var(--ink)';
  return svg(P(`M${x},${y0 - 50}V${y1 + 50}`, ln, 10, `draw ${o.at || '+0'} .8`) + (o.spans || []).map(s => R(x - 5, Math.min(Y(s.a), Y(s.b)), 10, Math.abs(Y(s.b) - Y(s.a)), s.c || 'var(--hot)', `grow ${s.at} .7`, `data-o="50% ${Y(s.b) > Y(s.a) ? 0 : 100}%"`) + P(`M${x - 34},${Y(s.a)}H${x - 70}V${Y(s.b)}H${x - 34}`, s.c || 'var(--hot)', 8, `draw ${s.at} .6`)).join('') +
    items.map(it => C(x, Y(it.yr), it.r || 24, it.c || 'var(--hot)', `pop ${it.at || '+0.3'} .35`, `stroke="${ln}" stroke-width="8"`)).join('')) +
    items.map(it => tx(it.l, x + 62, Y(it.yr) - (it.size || 70) * .62 + (it.dy || 0), it.size || 70, { k: 'c', at: it.at || '+0.3', c: it.tc }) + (it.sub ? tx(it.sub, x + 64, Y(it.yr) + (it.size || 70) * .36 + (it.dy || 0), it.ss || 42, { k: 'n i', at: (it.at || '+0.3') + '~0.12', c: it.tc }) : '')).join(''); };
// a speech bubble path for svg(): F(bubble(80, 300, 700, 360, {tail: 'bl'}), cream)
const bubble = (x, y, w, h, o = {}) => { const r = o.r ?? 44, t = o.tail || 'bl', tw = o.tw || 70, th = o.th || 80, tx0 = t[1] === 'l' ? x + r + 40 : x + w - r - 40 - tw;
  return `M${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}` + (t[0] === 'b' ? `H${tx0 + tw}L${t[1] === 'l' ? tx0 - 10 : tx0 + tw + 10},${y + h + th}L${tx0},${y + h}` : '') + `H${x + r}Q${x},${y + h} ${x},${y + h - r}V${y + r}Q${x},${y} ${x + r},${y}Z`; };

// ---- batch 22, second set: light, bodies, people, maps and the playful formats (phone chat, bill, front page, price tag, meter)
// light for svg(): lg('id', [[0,'#fff'],[1,'#000']], ang) a straight blend, rg('id', [[0,c],[1,c]]) a round one; a stop may be [at, colour, opacity]. Use as fill 'url(#id)'. Ids must be unique in the film.
const stops = L => L.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('');
const lg = (id, L, ang = 90) => `<defs><linearGradient id="${id}" gradientTransform="rotate(${ang} .5 .5)">${stops(L)}</linearGradient></defs>`;
const rg = (id, L, o = {}) => `<defs><radialGradient id="${id}" cx="${o.cx ?? .5}" cy="${o.cy ?? .5}" r="${o.r ?? .5}">${stops(L)}</radialGradient></defs>`;
let uid = 0;
const glow = (x, y, r, c, a, op = .7) => { const i = 'gw' + uid++; return rg(i, [[0, c, op], [.45, c, op * .35], [1, c, 0]]) + C(x, y, r, `url(#${i})`, a); };
// rays of light behind a subject, for a reveal; turns slowly
const rays = (x, y, r, c, a, n = 16, op = .16) => `<g ${A(a)}><g data-l="spin 4" data-o="50% 50%" opacity="${op}">` + Array.from({ length: n }, (_, i) => { const b = i / n * Math.PI * 2, w = Math.PI / n * .55; return `<path d="M${x},${y}L${(x + Math.cos(b - w) * r).toFixed(1)},${(y + Math.sin(b - w) * r).toFixed(1)}L${(x + Math.cos(b + w) * r).toFixed(1)},${(y + Math.sin(b + w) * r).toFixed(1)}Z" fill="${c}"/>`; }).join('') + '</g></g>';
const shade = (x, y, rx, ry = rx * .16, op = .28) => { const i = 'sd' + uid++; return rg(i, [[0, '#000', op], [.6, '#000', op * .5], [1, '#000', 0]]) + El(x, y, rx, ry, `url(#${i})`); };
// any turned or thrown thing (pot, jar, cup, lamp stand, dice cup): pot([[dy, half width], ...top to bottom], x of the axis, y of the top, scale, {c, hi, sh, mouth, bands: [[dy, dy2, colour]], a}). Round, lit from the left.
const pot = (prof, x, y, s = 1, o = {}) => { const i = 'pt' + uid++, L = prof.map(([v, w]) => [x - w * s, y + v * s]), Rr = prof.map(([v, w]) => [x + w * s, y + v * s]).reverse(), k = o.k ?? .17;
  const d = blob(L, k, false) + `L${Rr[0]}` + blob(Rr, k, false).replace(/^M[^C]*/, '') + 'Z', top = prof[0], mw = Math.max(...prof.map(p => p[1])) * s, h = prof.at(-1)[0] * s, c = o.c || '#C46A3A';
  return G(`<clipPath id="${i}"><path d="${d}"/></clipPath>` + lg(i + 'g', [[0, o.hi || '#fff', .34], [.3, o.hi || '#fff', .1], [.52, '#000', 0], [1, o.sh || '#000', .42]], 0) + F(d, c) +
    `<g clip-path="url(#${i})">` + (o.bands || []).map(([a, b, col]) => `<path d="M${x - mw - 9},${y + a * s}Q${x},${y + a * s + mw * .16} ${x + mw + 9},${y + a * s}V${y + b * s}Q${x},${y + b * s + mw * .16} ${x - mw - 9},${y + b * s}Z" fill="${col}"/>`).join('') + (o.inner || '') + R(x - mw, y - 4, mw * 2, h + 40, `url(#${i}g)`) + '</g>' +
    (o.mouth === 0 ? '' : El(x, y, top[1] * s, top[1] * s * .2, o.rim || c) + El(x, y + 1, top[1] * s * .84, top[1] * s * .145, o.mouth || '#2A1610')), o.a, o.o || ''); };
// a flat person built from joints, facing right (flip: 1 faces left). x, y: the middle of the feet; s 1 is about 560 tall. Angles in degrees from straight down, forward is +.
// {skin, c: clothes, c2: belt or trim, hair, la: [shoulder, elbow], ra: [...] (ra is the near arm), ll: [hip, knee], rl: [...], lean, head: tilt, skirt: length of tunic (0 none), hat: svg around the head centre, held: svg around the near hand, beard: 1, bun: 1}
const person = (x, y, s, o = {}) => { const sk = o.skin || '#B9744A', c = o.c || '#EFE3C8', c2 = o.c2, hr = o.hair || '#2B1A12', D = Math.PI / 180, dark = o.shadeSkin || mixc(sk, '#000', .22), cd = mixc(c, '#000', .16);
  const seg = ([px, py], a, l) => [px + Math.sin(a * D) * l, py + Math.cos(a * D) * l], lean = o.lean || 0, ll = o.ll || [-9, -4], rl = o.rl || [10, 4], la = o.la || [-14, 6], ra = o.ra || [16, 30];
  const LEG = [128, 126], ARM = [98, 96], reach = Math.max(...[ll, rl].map(q => Math.cos(q[0] * D) * LEG[0] + Math.cos(q[1] * D) * LEG[1])), hip = [0, -reach - 10], neck = [hip[0] + Math.sin(-lean * D) * -190, hip[1] - Math.cos(lean * D) * 190];
  const limb = (a, b, e, w, col) => `<path d="M${a.map(n => n.toFixed(1))}L${b.map(n => n.toFixed(1))}L${e.map(n => n.toFixed(1))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const leg = (q, col) => { const k = seg([hip[0], hip[1] + 4], q[0], LEG[0]), f = seg(k, q[1], LEG[1]); return limb([hip[0], hip[1] + 4], k, f, 38, col) + `<path d="M${f[0] - 14},${f[1] + 16}h50q4,-26 -28,-30z" fill="${o.shoe || col}"/>`; };
  const sh = [neck[0] + (hip[0] - neck[0]) * .14, neck[1] + (hip[1] - neck[1]) * .14], arm = (q, col, near) => { const e = seg(sh, q[0], ARM[0]), h = seg(e, q[1], ARM[1]); return limb(sh, e, h, 31, col) + C(h[0], h[1], 19, col) + (o.sleeve ? `<path d="M${sh}L${seg(sh, q[0], ARM[0] * o.sleeve)}" stroke="${near ? c : cd}" stroke-width="46" stroke-linecap="round"/>` : '') + (near && o.held ? `<g transform="translate(${h})">${o.held}</g>` : ''); };
  const t = o.skirt ?? 90, hd = [neck[0] + lean * .5 + 6, neck[1] - 52], w = o.wide || 1, swing = (Math.sin(rl[0] * D) + Math.sin(ll[0] * D)) * t * .5, sp = (Math.sin(Math.max(rl[0], ll[0]) * D) - Math.sin(Math.min(rl[0], ll[0]) * D)) * t * .5;
  const torso = `M${neck[0] - 44 * w},${neck[1] + 14}Q${neck[0]},${neck[1] - 12} ${neck[0] + 44 * w},${neck[1] + 14}L${hip[0] + 44 * w},${hip[1] - 6}L${hip[0] + 50 * w + swing + sp},${hip[1] + t}H${hip[0] - 50 * w + swing - sp}L${hip[0] - 44 * w},${hip[1] - 6}Z`;
  return G(`<g transform="translate(${x},${y}) scale(${o.flip ? -s : s},${s})">` + arm(la, dark, 0) + leg(ll, dark) + leg(rl, sk) + `<path d="M${neck[0]},${neck[1] + 20}L${hd[0] - 4},${hd[1] + 20}" stroke="${dark}" stroke-width="32"/>` + F(torso, c, '', `stroke="${c}" stroke-width="16" stroke-linejoin="round"`) +
    (c2 ? `<path d="M${hip[0] - 48 * w},${hip[1] - 14}H${hip[0] + 48 * w}" stroke="${c2}" stroke-width="20"/>` : '') + `<g transform="rotate(${o.head || 0} ${hd})">` + (o.bun ? C(hd[0] - 44, hd[1] - 14, 24, hr) : '') + (o.long ? `<path d="M${hd[0] - 46},${hd[1] - 12}q-14,74 2,112h40z" fill="${hr}"/>` : '') +
    El(hd[0], hd[1], 41, 47, sk) + `<path d="M${hd[0] + 36},${hd[1] - 8}q20,16 0,22z" fill="${sk}"/>` + (o.bald ? '' : `<path d="M${hd[0] - 46},${hd[1] + 12}C${hd[0] - 56},${hd[1] - 60} ${hd[0] + 30},${hd[1] - 72} ${hd[0] + 40},${hd[1] - 24}C${hd[0] + 10},${hd[1] - 30} ${hd[0] - 12},${hd[1] - 22} ${hd[0] - 18},${hd[1] + 6}Q${hd[0] - 30},${hd[1] + 26} ${hd[0] - 46},${hd[1] + 12}Z" fill="${hr}"/>`) +
    (o.beard ? `<path d="M${hd[0] - 16},${hd[1] + 14}Q${hd[0] + 14},${hd[1] + 18} ${hd[0] + 38},${hd[1] + 16}Q${hd[0] + 34},${hd[1] + 66} ${hd[0] + 8},${hd[1] + 62}Q${hd[0] - 16},${hd[1] + 50} ${hd[0] - 16},${hd[1] + 14}Z" fill="${hr}"/>` : '') + C(hd[0] + 21, hd[1] - 4, 4.6, o.eye || '#1A0F0A') + (o.hat ? `<g transform="translate(${hd})">${o.hat}</g>` : '') + '</g>' + arm(ra, sk, 1) + '</g>', o.a, o.o || ''); };
const hx = c => { c = c.replace('#', ''); if (c.length === 3) c = [...c].map(q => q + q).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mixc = (a, b, p) => { const [x, y] = [hx(a), hx(b)]; return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * p).toString(16).padStart(2, '0')).join(''); };
// a true map: const m = landmap({lon: [10, 50], lat: [20, 46], x: 0, y: 300, w: 1080}); then F(m.d, land colour), and [px, py] = m.at(lon, lat). Mercator; the height follows (m.h). Draw the sea first with R. No borders; the land around Jerusalem is labelled Palestine.
const landmap = o => { const M = v => Math.log(Math.tan(Math.PI / 4 + v * Math.PI / 360)) * 180 / Math.PI, k = o.w / (o.lon[1] - o.lon[0]), top = M(o.lat[1]), at = (a, b) => [+(o.x + (a - o.lon[0]) * k).toFixed(1), +(o.y + (top - M(b)) * k).toFixed(1)], pad = 4;
  let d = ''; for (const r of LAND.split(';')) { let px = 0, py = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const pts = r.split(' ').map(q => { const [a, b] = q.split(',').map(Number); px += a; py += b; const X = px / 20, Yy = cl(py / 20, -84, 84); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Yy); y1 = Math.max(y1, Yy); return [X, Yy]; });
    if (x1 < o.lon[0] || x0 > o.lon[1] || y1 < o.lat[0] || y0 > o.lat[1]) continue; let out = '', last = null;
    for (const [a, b] of pts) { const q = at(cl(a, o.lon[0] - pad, o.lon[1] + pad), cl(b, o.lat[0] - pad, o.lat[1] + pad)); if (last && Math.abs(q[0] - last[0]) + Math.abs(q[1] - last[1]) < 1.5) continue; out += (last ? 'L' : 'M') + q; last = q; } d += out + 'Z'; }
  return { d, at, h: (top - M(o.lat[0])) * k }; };
// a place on a map: pin(m.at(31.2, 30), 'Cairo', '@cairo', {dx, dy, c, ink, anchor: 'end'})
const pin = ([x, y], l, at, o = {}) => C(x, y, o.r || 40, o.c || 'var(--hot)', `pop ${at}-0.1 .4`, 'opacity=".28"') + C(x, y, (o.r || 40) * .42, o.c || 'var(--hot)', `pop ${at}-0.1 .35`) + (l ? T(l, x + (o.dx ?? 34), y + (o.dy ?? 16), o.size || 54, o.ink || 'var(--ink)', `fade ${at}+0.05 .3`, `text-anchor="${o.anchor || 'start'}" style="font-weight:800;font-stretch:75%"`) : '');
// an old letter as a phone chat: chat([{t: 'Send me a lyre', at: '@lyre-0.3', me: 1}, {t: '...', h: 120}], {x, y, w, name: 'Theon', sub: 'last seen 200 CE', bg, bar, mine, theirs}). h: the height left for that bubble (default by length)
const chat = (L, o = {}) => { const x = o.x ?? 90, y = o.y ?? 170, w = o.w ?? 830, h = o.h ?? 1120, bar = 150, sz = o.size || 50; let yy = y + bar + 34;
  return box(x - 16, y - 16, w + 32, h + 32, o.case || '#15171C', o.a ?? 'rise +-0.3 .7 200', { rad: '70px', z: 4 }) + box(x, y, w, h, o.bg || '#EDE6D8', o.a ?? 'rise +-0.3 .7 200', { rad: '56px', z: 4 }) + box(x, y, w, bar, o.bar || 'var(--hot)', o.a ?? 'rise +-0.3 .7 200', { rad: '56px 56px 0 0', z: 4 }) +
    `<div style="left:${x + 36}px;top:${y + 27}px;width:96px;height:96px;border-radius:50%;background:${o.face || '#fff3'};z-index:5;font:800 58px/92px Bri;color:${o.barink || '#fff'};text-align:center" data-a="fade +0.1 .3">${(o.name || '?')[0]}</div>` + tx(o.name || '', x + 156, y + 30, 54, { k: 's', at: '+0.1', c: o.barink || '#fff', w: 800, z: 5 }) + tx(o.sub || '', x + 158, y + 90, 34, { k: 's', at: '+0.15', c: o.barink || '#fff', w: 500, z: 5 }) +
    L.map(m => { const cpl = Math.floor(w * .74 / (sz * .5)), rows = Math.ceil(m.t.length / cpl), hh = m.h || rows * sz * 1.14 + 48, top = yy; yy += hh + 24; return `<div class="msg" style="${st({ top: top + 'px', left: m.me ? null : x + 30 + 'px', right: m.me ? 1080 - x - w + 30 + 'px' : null, 'max-width': w * .8 + 'px', 'font-size': sz + 'px', background: m.me ? o.mine || '#CDE8B5' : o.theirs || '#fff', color: o.ink || '#1B1A17', 'z-index': 6, 'transform-origin': m.me ? '100% 100%' : '0 100%', [m.me ? 'border-bottom-right-radius' : 'border-bottom-left-radius']: '10px' })}" data-a="pop ${m.at || '+0.3'} .3">${m.t}</div>`; }).join(''); };
// a till receipt, menu or price list: bill('THE BILL', [{l: 'Duck', r: '2 as', at: '@duck'}, ...], {x, y, w, size, total: {l, r, at}, rot, bg, ink}); paper with a torn foot
const bill = (title, rows, o = {}) => { const x = o.x ?? 90, y = o.y ?? 200, w = o.w ?? 780, sz = o.size || 66, lh = o.lh || sz * 1.5, hd = o.head ?? 190, n = rows.length + (o.total ? 1.35 : 0), h = hd + n * lh + 70, z = Array.from({ length: 21 }, (_, i) => `${(100 - i * 5)}% ${i % 2 ? 'calc(100% - 26px)' : '100%'}`).join(',');
  return `<div style="${st({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', 'z-index': o.z ?? 5, transform: o.rot ? `rotate(${o.rot}deg)` : null })}"${A(o.a ?? 'rise +-0.2 .7 500')}><div style="position:absolute;inset:0;background:${o.bg || '#FBF6E9'};clip-path:polygon(0 0,100% 0,${z})"></div><div style="position:absolute;left:44px;right:44px;top:34px;color:${o.ink || '#1B1A17'};text-align:center;font:800 ${o.ts || 110}px/.95 Bri;font-stretch:75%;letter-spacing:-.01em">${title}${o.sub ? `<div style="font:italic 500 40px/1.2 News;letter-spacing:0;margin-top:6px">${o.sub}</div>` : ''}</div>` +
    rows.concat(o.total ? [{ ...o.total, tot: 1 }] : []).map((r, i) => `<div class="lead" style="position:absolute;left:44px;right:44px;top:${hd + i * lh + (r.tot ? lh * .35 : 0)}px;font:${r.tot ? 800 : 700} ${r.tot ? sz * 1.15 : sz}px/1.1 Bri;font-stretch:75%;color:${r.c || (r.tot ? 'var(--hot)' : o.ink || '#1B1A17')}" data-a="wr ${r.at || '+' + (.3 + i * .25).toFixed(2)} .4">${r.l}<i></i>${r.r ?? ''}</div>`).join('') + '</div>'; };
// a newspaper front page: front('THE TIMES', ['Two-line', 'headline'], {date, sub, at, pic: svg string drawn in a 0..w x 0..picH box, picH})
const front = (name, head, o = {}) => { const x = o.x ?? 70, y = o.y ?? 180, w = o.w ?? 860, ink = o.ink || '#1D1B18', ph0 = o.picH || 0, hs = o.size || 118, col = (n, k) => Array.from({ length: n }, (_, i) => `<div style="height:7px;margin:0 0 15px;background:${ink};opacity:.22;width:${i === n - 1 ? 60 : 100}%"></div>`).join('');
  return `<div style="left:${x}px;top:${y}px;width:${w}px;height:${o.h || 1080}px;overflow:hidden;background:${o.bg || '#F2EADA'};color:${ink};padding:30px 40px;z-index:5;transform:rotate(${o.rot ?? -2}deg)" data-a="${o.a || 'rise +-0.2 .7 500'}"><div style="font:800 ${o.ns || 76}px/1 News;text-align:center;letter-spacing:-.02em">${name}</div><div style="border:solid ${ink};border-width:5px 0 2px;margin:14px 0 20px;padding:8px 0;font:500 34px/1 News;text-align:center">${o.date || ''}</div>` +
    [].concat(head).map((l, i) => `<div style="overflow:hidden"><div style="font:800 ${hs}px/.94 Bri;font-stretch:75%;letter-spacing:-.02em" data-a="up ${o.at || '+0.2'}~${(i * .12).toFixed(2)} .6">${l}</div></div>`).join('') + (o.sub ? `<div style="font:italic 500 48px/1.1 News;margin:16px 0 0">${o.sub}</div>` : '') + (ph0 ? `<svg viewBox="0 0 ${w - 80} ${ph0}" style="display:block;width:${w - 80}px;height:${ph0}px;margin:22px 0 0;background:${o.picbg || '#D9CFBB'};overflow:hidden">${o.pic || ''}</svg>` : '') + `<div style="columns:3;column-gap:28px;margin-top:24px">${col(24)}</div></div>`; };
// a price tag on a string: tag('8 denarii', x, y, {at, size, c, ink, rot})
const tag = (s, x, y, o = {}) => `<div style="left:${x}px;top:${y}px;z-index:${o.z ?? 7};transform:rotate(${o.rot ?? -6}deg)" data-a="swing ${o.at || '+0.3'} 1.2 16; pop ${o.at || '+0.3'} .35" data-o="0 50%"><div style="background:${o.c || 'var(--hot)'};color:${o.ink || 'var(--bg)'};font:800 ${o.size || 110}px/1 Bri;font-stretch:75%;letter-spacing:-.01em;padding:.16em .34em .22em .8em;clip-path:polygon(.5em 0,100% 0,100% 100%,.5em 100%,0 50%);white-space:nowrap">${s}</div><div style="position:absolute;left:${(o.size || 110) * .42}px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:${o.hole || 'var(--bg)'}"></div></div>`;
// a bar that fills to a share: meter('Survived', 83, x, y, w, {at, c, h, dec}); the number counts up beside it
const meter = (l, v, x, y, w, o = {}) => { const h = o.h || 74, at = o.at || '+0.3'; return svg(R(x, y, w, h, 'var(--ink)', '', 'opacity=".14"') + R(x, y, w * v / (o.max || 100), h, o.c || 'var(--hot)', `growx ${at} .9`, 'data-o="0 50%"')) + tx(l, x, y - (o.size || 54) * 1.25, o.size || 54, { k: 's', at: at + '~0', w: 700 }) + num(0, v, x + w + 22, y + 4, h * 1.1, { at, d: .9, suf: o.suf ?? '%', dec: o.dec }); };
