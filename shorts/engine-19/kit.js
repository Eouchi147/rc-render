// Batch 19 (ancient engineering) engine: the New Evidence engine plus new loops, moves and pieces (see GUIDE.md).
// The engine for the "New Evidence" films. A film is a list of scenes (HTML and SVG strings). Every moving part carries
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
const num = (from, to, x, y, size, o = {}) => `<div class="t ${o.k || 'c'}" style="${st({ left: o.r != null ? null : x + 'px', right: o.r != null ? o.r + 'px' : null, top: y + 'px', 'font-size': size + 'px', color: o.c, 'z-index': o.z ?? 4, 'line-height': .8 })}" data-a="fade ${o.at || '+0'} .15; count ${o.at || '+0'} ${o.d || 1.1} ${from} ${to} ${o.dec || 0} ${o.year ? 1 : 0}"><span data-n></span>${o.suf || ''}</div>`;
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
    el.querySelectorAll('[data-a],[data-l]').forEach(n => { const acts = (n.dataset.a || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, r, d, ...p] = x.split(/\s+/); return { k, t: ref(r, s), d: +d || .5, p }; });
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
      if (it.l) { const v = it.l.slice(1).map(Number); if (it.l[0] === 'kb') tf += `translate(${v[2] * q}px,${v[3] * q}px) scale(${mix(v[0], v[1], q)})`; if (it.l[0] === 'spin') tf += `rotate(${v[0] * (t - s.t0)}deg)`; if (it.l[0] === 'drift') tf += `translate(${v[0] * q}px,${v[1] * q}px)`; if (it.l[0] === 'bob') tf += `translate(${Math.sin(t * v[2]) * v[0]}px,${Math.sin(t * v[2] * .8 + 1) * v[1]}px)`; if (it.l[0] === 'pulse') op *= .55 + .45 * Math.sin(t * v[0]);
        if (it.l[0] === 'flow') n.style.strokeDashoffset = -(v[0] * (t - s.t0));
        if (it.l[0] === 'slide') tf += `translate(${Math.sin((t - s.t0) * (v[1] || 2) + (v[2] || 0)) * v[0]}px,0px)`;
        if (it.l[0] === 'swing') tf += `rotate(${Math.sin((t - s.t0) * (v[1] || 2) + (v[2] || 0)) * v[0]}deg)`;
        if (it.l[0] === 'stream') { const f = ((((t - s.t0) / (v[2] || 2) + (v[3] || 0)) % 1) + 1) % 1; tf += `translate(${f * v[0]}px,${f * v[1]}px)` + (v[4] ? ` scale(${1 + f * v[4]})` : ''); op *= Math.sin(Math.PI * f); }
        if (it.l[0] === 'flick') { const ph = v[0] || 0; tf += `scale(${1 + .05 * Math.sin(t * 11 + ph)},${1 + .09 * Math.sin(t * 14.3 + ph * 2) + .05 * Math.sin(t * 23 + 1)})`; op *= .9 + .1 * Math.sin(t * 17 + ph); }
        if (it.l[0] === 'wave') tf += `translateX(${(((t - s.t0) * v[0]) % v[1])}px)`; }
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
          case 'run': tf += `rotate(${Math.max(0, t - a.t) * v[0]}deg)`; break;
          case 'dim': op *= mix(1, v[0], r); break;
          case 'undraw': n.style.strokeDashoffset = -it.len * r; break;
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
// ---- batch 19 pieces. SVG pieces return fragments for svg(...); HTML pieces (opts, bars, stamp, kicker) go at the top level of a scene.
// Composite pieces take `at`, a time ("+0.4", "@word", "@word-0.2"); plain shapes take `a`, a whole data-a string like P, F and C do.
let UID = 0; const uid = p => p + (++UID), R1 = x => Math.round(x * 10) / 10, pol = (cx, cy, r, q) => [R1(cx + r * Math.cos(q)), R1(cy + r * Math.sin(q))];
const tp = (at, d) => { const m = String(at).match(/^(.*?)(?:~(\d*\.?\d+))?$/); return `${m[1]}~${((+m[2] || 0) + d).toFixed(2)}`; };   // a time, d seconds later
const ring = (cx, cy, r) => `M${R1(cx + r)},${cy}a${R1(r)},${R1(r)} 0 1 0 ${R1(-2 * r)},0a${R1(r)},${R1(r)} 0 1 0 ${R1(2 * r)},0Z`;
const gearD = (cx, cy, r, n, ph = 0) => { const m = 2 * r / n, ra = R1(r + m * .62), rr = R1(r - m * .82), p = 2 * Math.PI / n; let d = '';
  for (let k = 0; k < n; k++) { const q = ph + k * p, Q = [pol(cx, cy, rr, q - .3 * p), pol(cx, cy, ra, q - .17 * p), pol(cx, cy, ra, q + .17 * p), pol(cx, cy, rr, q + .3 * p), pol(cx, cy, rr, q + .7 * p)];
    d += `${k ? 'L' : 'M'}${Q[0]}L${Q[1]}A${ra},${ra} 0 0 1 ${Q[2]}L${Q[3]}A${rr},${rr} 0 0 1 ${Q[4]}`; } return d + 'Z'; };
// gear: r is the pitch radius (where two gears touch). o: rot (degrees), spin (degrees a second), hub, holes (0 for none), stroke, sw
const gear = (cx, cy, r, n, fill = 'var(--ink)', a, o = {}) => { const m = 2 * r / n, ph = (o.rot || 0) * Math.PI / 180; let d = gearD(cx, cy, r, n, ph) + ring(cx, cy, o.hub ?? Math.max(7, r * .16));
  if (r > 70 && o.holes !== 0) { const k = o.holes || 5; for (let i = 0; i < k; i++) { const [x, y] = pol(cx, cy, r * .56, ph + (i + .5) * 2 * Math.PI / k); d += ring(x, y, r * .17); } }
  return `<g${A(a)}${o.spin != null ? ` data-l="spin ${o.spin}"` : ''}><circle cx="${cx}" cy="${cy}" r="${R1(r + m)}" fill="none"/><path d="${d}" fill="${fill}" fill-rule="evenodd"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 4}" stroke-linejoin="round"` : ''}/></g>`; };
// train: gears that mesh and turn together. mod = pitch diameter per tooth (r = mod * teeth / 2). list: [[teeth, directionDeg from the gear before, fill], ...].
// speed: degrees a second of the first gear. o: rot, at (start turning at this time instead of always), a (appearance of every gear), stroke
const train = (cx, cy, mod, list, speed = 30, o = {}) => { let x = cx, y = cy, ph = (o.rot || 0) * Math.PI / 180, w = speed, out = '', pn, pr;
  list.forEach(([n, dir, fill], i) => { const r = mod * n / 2;
    if (i) { const th = dir * Math.PI / 180, pp = 2 * Math.PI / pn, dl = (((th - ph) % pp) + pp) % pp; x += (pr + r) * Math.cos(th); y += (pr + r) * Math.sin(th); ph = th + Math.PI + dl * pn / n - Math.PI / n; w = -w * pn / n; }
    out += gear(R1(x), R1(y), r, n, fill || o.fill || 'var(--ink)', [o.a, o.at ? `run ${o.at} _ ${R1(w)}` : ''].filter(Boolean).join('; '), { rot: ph * 180 / Math.PI, spin: o.at ? null : R1(w), stroke: o.stroke, sw: o.sw, holes: o.holes }); pn = n; pr = r; });
  return out; };
// wheel: spoked wheel, capstan or water wheel (o.paddles: paddle length). o: spin, rot (radians), fill
const wheel = (cx, cy, r, n = 8, c = 'var(--ink)', w = 10, a, o = {}) => { const pd = o.paddles || 0, sp = i => i * 2 * Math.PI / n + (o.rot || 0);
  return `<g${A(a)}${o.spin != null ? ` data-l="spin ${o.spin}"` : ''}><circle cx="${cx}" cy="${cy}" r="${r + pd}" fill="none"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || 'none'}" stroke="${c}" stroke-width="${w}"/>` +
    Array.from({ length: n }, (_, i) => { const [x, y] = pol(cx, cy, r, sp(i)), [x1, y1] = pol(cx, cy, r - 4, sp(i)), [x2, y2] = pol(cx, cy, r + pd, sp(i)); return `<path d="M${cx},${cy}L${x},${y}" stroke="${c}" stroke-width="${R1(w * .7)}"/>` + (pd ? `<path d="M${x1},${y1}L${x2},${y2}" stroke="${c}" stroke-width="${R1(w * 1.7)}"/>` : ''); }).join('') + `<circle cx="${cx}" cy="${cy}" r="${R1(Math.max(6, r * .14))}" fill="${c}"/></g>`; };
// person: a plain standing figure, feet at (x, y), h tall. The scale reference.
const person = (x, y, h, fill = 'var(--ink)', a) => `<g${A(a)}><g transform="translate(${x},${y}) scale(${R1(h / 100 * 100) / 100})" fill="${fill}"><circle cx="0" cy="-91" r="8.4"/><rect x="-11" y="-81" width="22" height="38" rx="5"/><rect x="-17.6" y="-80" width="5.4" height="36" rx="2.7"/><rect x="12.2" y="-80" width="5.4" height="36" rx="2.7"/><rect x="-10.6" y="-47" width="9.6" height="47" rx="3.4"/><rect x="1" y="-47" width="9.6" height="47" rx="3.4"/></g></g>`;
// dim: an engineer's dimension line. o: side (1 or -1: which side the label sits), gap, size, c, w, tick
const dim = (x1, y1, x2, y2, label, at = '+0.2', o = {}) => { const c = o.c || 'var(--ink)', w = o.w || 5, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, k = o.tick || 20, s = o.side ?? 1, g = o.gap ?? 30, mx = (x1 + x2) / 2 + nx * g * s, my = (y1 + y2) / 2 + ny * g * s, vert = Math.abs(uy) > Math.abs(ux);
  return P(`M${x1},${y1}L${x2},${y2}`, c, w, `draw ${at} .5`) + P(`M${R1(x1 - nx * k)},${R1(y1 - ny * k)}l${R1(2 * nx * k)},${R1(2 * ny * k)}M${R1(x2 - nx * k)},${R1(y2 - ny * k)}l${R1(2 * nx * k)},${R1(2 * ny * k)}`, c, w, `fade ${at} .2`) +
    T(label, R1(mx), R1(my), o.size || 40, c, `fade ${tp(at, .3)} .3`, `text-anchor="${vert ? (s * nx > 0 ? 'start' : 'end') : 'middle'}" dominant-baseline="${vert ? 'middle' : s * ny > 0 ? 'hanging' : 'auto'}"`); };
// callout: a dot on the part, a leader line and a serif label (string or lines). o: c, dot, size, w, r, al ('start' or 'end')
const callout = (x, y, lx, ly, label, at = '+0.3', o = {}) => { const c = o.c || 'var(--ink)', L = [].concat(label), right = o.al ? o.al === 'start' : lx >= x, size = o.size || 48, over = right ? lx < x - 30 : lx > x + 30, up = ly <= y, tx0 = over ? lx : lx + (right ? 14 : -14), y0 = over ? (up ? -size * .34 - (L.length - 1) * size * 1.04 : size * .95) : size * .32 - (L.length - 1) * size * .54;
  return P(`M${x},${y}L${lx},${ly}`, c, o.w || 4, `draw ${tp(at, .05)} .35`) + C(x, y, o.r || 10, o.dot || 'var(--hot)', `pop ${at} .3`) +
    `<text x="${tx0}" y="${ly}" font-size="${size}" fill="${c}" class="ni" text-anchor="${right ? 'start' : 'end'}"${A(`fade ${tp(at, .3)} .3`)}>${L.map((l, i) => `<tspan x="${tx0}" dy="${R1(i ? size * 1.04 : y0)}">${l}</tspan>`).join('')}</text>`; };
// arrow: straight, or curved with o.bend (a fraction of its length, plus or minus). o: d (seconds to draw), head
const arrow = (x1, y1, x2, y2, c = 'var(--ink)', w = 8, at = '+0.2', o = {}) => { const b = o.bend || 0, mx = (x1 + x2) / 2 - (y2 - y1) * b, my = (y1 + y2) / 2 + (x2 - x1) * b, q = Math.atan2(y2 - my, x2 - mx), h = o.head || w * 3.4, d = o.d || .5, co = Math.cos(q), si = Math.sin(q);
  return P(`M${x1},${y1}Q${R1(mx)},${R1(my)} ${x2},${y2}`, c, w, `draw ${at} ${d}`) + `<path d="M${R1(x2 + co * h * .7)},${R1(y2 + si * h * .7)}L${R1(x2 - co * h * .4 - si * h * .6)},${R1(y2 - si * h * .4 + co * h * .6)}L${R1(x2 - co * h * .4 + si * h * .6)},${R1(y2 - si * h * .4 - co * h * .6)}Z" fill="${c}"${A(`fade ${tp(at, d * .75)} .12`)}/>`; };
// opts (HTML): the three answer cards of "What Is It?". items: [{k: 'A', t: 'A board game', at: '@a'}, ...]; o.win: index of the right one; o.rev: when it is revealed. o: x, y, w, h, gap, size
const opts = (items, o = {}) => { const x = o.x ?? 60, y = o.y ?? 560, w = o.w ?? 930, h = o.h ?? 150, g = o.gap ?? 26, rev = o.rev, fs = o.size ?? 58;
  return items.map((it, i) => { const win = i === o.win, top = y + i * (h + g), card = (cls, a, z) => `<div class="opt ${cls}" style="left:${x}px;top:${top}px;width:${w}px;height:${h}px;z-index:${z}"${A(a)}><b style="width:${h}px;font-size:${R1(h * .62)}px">${it.k}</b><span style="font-size:${fs}px">${it.t}</span></div>`;
    return card('', `left ${it.at} .5 -520${rev ? (win ? `; scale ${rev} .35 1 1.035` : `; dim ${rev} .4 .26`) : ''}`, 4) + (win && rev ? card('win', `fade ${rev} .2; scale ${rev} .35 1 1.035`, 5) : ''); }).join(''); };
// timer: a ring that empties from `at` over d seconds (pick your answer), then fades. o: w, hold
const timer = (x, y, r, at, d = 3, c = 'var(--hot)', o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${o.w || 16}" opacity=".22"${A(`fade ${at} .2; fadeo ${tp(at, d + (o.hold ?? .2))} .3`)}/>` +
  P(`M${x},${y - r}A${r},${r} 0 1 1 ${x - .01},${y - r}`, c, o.w || 16, `fade ${at} .2; undraw ${at} ${d}`, 'stroke-linecap="butt"');
// bars (HTML): comparison bars that grow, each with a label and a counting value. items: [{l: 'Khufu ship', v: 43.6, suf: ' m', dec: 1, c, at}]. o: h, gap, size, c, max
const bars = (items, x, y, w, o = {}) => { const mx = o.max || Math.max(...items.map(i => i.v)), h = o.h || 76, gap = o.gap || 190, fs = o.size || 46;
  return items.map((it, i) => { const top = y + i * gap, bw = Math.max(10, R1(w * it.v / mx)), at = it.at || '+0.2', c = it.c || 'var(--ink)', inside = bw > w * .7, by = top + R1(fs * 1.3);
    return `<div class="t n i" style="left:${x}px;top:${top}px;font-size:${fs}px;color:${o.c || 'var(--ink)'}"${A(`fade ${at} .3`)}>${it.l}</div><div style="left:${x}px;top:${by}px;width:${bw}px;height:${h}px;background:${c}" data-o="0 50%"${A(`growx ${at} .8`)}></div>` +
      `<div class="t c" style="${inside ? `right:${1080 - x - bw + 20}px` : `left:${x + bw + 20}px`};top:${by + R1(h * .06)}px;font-size:${R1(h * .92)}px;line-height:1;color:${inside ? 'var(--bg)' : c};z-index:5"${A(`fade ${tp(at, .15)} .2; count ${at} .9 0 ${it.v} ${it.dec || 0} ${it.year ? 1 : 0}`)}><span data-n></span>${it.suf || ''}</div>`; }).join(''); };
// strata: the ground in section. layers: [[thickness, colour], ...] from y down; the last one runs to the bottom of the frame.
const strata = (y, layers, sd = 5) => { seed(sd); let out = '', yy = y; layers.forEach(([th, c], i) => { const pts = []; for (let x = -20; x <= 1100; x += 80) pts.push([x, R1(yy + (rnd() - .5) * (i ? 26 : 10))]); out += F(blob(pts, .2, false) + 'V1940H-20Z', c, ''); yy += th; }); return out; };
// water: a body of water with a moving wavy top. a: e.g. "wu @fills 1.4" to fill it. o: amp, len, v (px a second), clip (path data for a basin that is not a rectangle), in (svg drawn inside the water)
const water = (x, y, w, h, c = '#3E8FA8', a, o = {}) => { const id = uid('w'), amp = o.amp ?? 9, len = o.len ?? 120; let d = `M${x - len},${y}`; for (let i = x - len; i < x + w + len; i += len) d += `q${len / 4},${-amp} ${len / 2},0t${len / 2},0`;
  return `<g${A(a)}><clipPath id="${id}">${o.clip ? `<path d="${o.clip}"/>` : `<rect x="${x}" y="${y - amp - 2}" width="${w}" height="${h + amp + 2}"/>`}</clipPath><g clip-path="url(#${id})"><path d="${d}V${y + h + 2}H${x - len}Z" fill="${c}" data-l="wave ${o.v ?? 40} ${len}"/>${o.in || ''}</g></g>`; };
// chan: a line that flows (water in a channel, a rope over a pulley, a conveyor). Drawn at `at`, then its dashes run. o: d, v (px a second, negative runs backwards), c2, op, k, dash
const chan = (d, c = '#3E8FA8', w = 26, at, o = {}) => P(d, c, w, at ? `draw ${at} ${o.d || 1}` : '') + `<path d="${d}" fill="none" stroke="${o.c2 || '#fff'}" stroke-opacity="${o.op ?? .6}" stroke-width="${R1(w * (o.k ?? .24))}" stroke-linecap="round" stroke-dasharray="${o.dash || '26 34'}" data-l="flow ${o.v ?? 120}"${at ? A(`fade ${tp(at, (o.d || 1) * .7)} .4`) : ''}/>`;
// spray: parts that travel and fade again and again (steam, smoke, bubbles, drips, sparks, grain). o: dx, dy, period, r, c, spread, grow, a, sd
const spray = (x, y, n = 6, o = {}) => { seed(o.sd || 21); const { dx = 0, dy = -260, period = 2.2, r = 16, c = '#fff', spread = 40, grow = 0 } = o;
  return `<g${A(o.a)}>` + Array.from({ length: n }, (_, i) => `<circle cx="${R1(x + (rnd() - .5) * spread)}" cy="${y}" r="${R1(r * (.6 + rnd() * .8))}" fill="${c}" data-l="stream ${R1(dx + (rnd() - .5) * spread)} ${dy} ${period} ${R1(i / n + rnd() * .1)} ${grow}"/>`).join('') + '</g>'; };
// lens: a magnifier with a closer view inside (inner: svg drawn around cx, cy). o: bg, c, w
const lens = (cx, cy, r, inner, at, o = {}) => { const id = uid('l'), c = o.c || 'var(--ink)', w = o.w || 14;
  return `<g${A(at ? `pop ${at} .45` : '')}><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><path d="M${R1(cx + r * .7)},${R1(cy + r * .7)}l${R1(r * .5)},${R1(r * .5)}" stroke="${c}" stroke-width="${w * 2.2}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.bg || '#fff'}"/><g clip-path="url(#${id})">${inner}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/></g>`; };
// stamp (HTML): an outlined, rotated word that lands with a small hit
const stamp = (text, x, y, size = 110, rot = -8, c = 'var(--hot)', at = '+0.3') => `<div class="t c stamp" style="left:${x}px;top:${y}px;font-size:${size}px;color:${c};border:${R1(Math.max(6, size * .085))}px solid ${c};padding:${R1(size * .12)}px ${R1(size * .26)}px ${R1(size * .15)}px;transform:rotate(${rot}deg);z-index:6"${A(`fade ${at} .06; scale ${at} .22 1.9 1; hit ${tp(at, .2)} .35`)}>${text}</div>`;
// kicker (HTML): the small format line of the first scene
const kicker = (series, o = {}) => `<div class="kick" style="left:${o.x ?? 66}px;top:${o.y ?? 112}px;color:${o.c || 'var(--ink)'};z-index:6"><i style="background:${o.hot || 'var(--hot)'}"></i>${series}</div>`;
// grid: a blueprint grid backdrop; hatch: a pattern for cut surfaces, used as fill="url(#id)" (ids must differ within a film)
const grid = (c = 'var(--ink)', step = 60, op = .12) => { const id = uid('g'), pat = (k, n, w) => `<pattern id="${id}${k}" width="${n}" height="${n}" patternUnits="userSpaceOnUse"><path d="M${n},0H0V${n}" fill="none" stroke="${c}" stroke-width="${w}"/></pattern>`;
  return `<defs>${pat('a', step, 2)}${pat('b', step * 5, 5)}</defs><rect x="-10" y="-10" width="1100" height="1940" fill="url(#${id}a)" opacity="${op}"/><rect x="-10" y="-10" width="1100" height="1940" fill="url(#${id}b)" opacity="${op}"/>`; };
const hatch = (id, c = 'var(--ink)', w = 7, gap = 18, rot = 45) => `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><rect width="${w}" height="${gap}" fill="${c}"/></pattern></defs>`;
// blocks: a masonry wall, laid from the bottom course up from time `at` (falsy: already standing). fill: one colour or a list. o: gap, each (seconds between blocks), rx, sd
const blocks = (x, y, w, h, rows, cols, fill, at, o = {}) => { const g = o.gap ?? 6, bh = (h - g * (rows - 1)) / rows, bw = (w - g * (cols - 1)) / cols, each = o.each ?? .05, fs = [].concat(fill); let out = '', k = 0; seed(o.sd || 11);
  for (let r = 0; r < rows; r++) { const yy = y + h - (r + 1) * bh - r * g, off = r % 2 ? -(bw + g) / 2 : 0;
    for (let c = 0; c < cols + (r % 2 ? 1 : 0); c++) { const x0 = Math.max(x, x + off + c * (bw + g)), x1 = Math.min(x + w, x + off + c * (bw + g) + bw); if (x1 - x0 < 4) continue;
      out += `<rect x="${R1(x0)}" y="${R1(yy)}" width="${R1(x1 - x0)}" height="${R1(bh)}" rx="${o.rx ?? 3}" fill="${fs[Math.floor(rnd() * fs.length)]}"${at ? A(`rise ${tp(at, k * each)} .35 -70`) : ''}/>`; k++; } }
  return out; };
// sky and fire
const stars = (sd, n = 60, c = '#fff', o = {}) => { seed(sd); const y0 = o.y0 ?? 0, y1 = o.y1 ?? 1000; return Array.from({ length: n }, (_, i) => `<circle cx="${R1(rnd() * 1080)}" cy="${R1(y0 + rnd() * (y1 - y0))}" r="${R1(2.2 + rnd() ** 3 * 6)}" fill="${c}"${i % 4 ? ` opacity="${R1(.35 + rnd() * .65)}"` : ` data-l="pulse ${R1(1.5 + rnd() * 3)}"`}/>`).join(''); };
const sun = (x, y, r, c = '#F2B53A', a, o = {}) => { const k = o.rays ?? 12; return `<g${A(a)}><g data-l="spin ${o.spin ?? 8}"><circle cx="${x}" cy="${y}" r="${R1(r * 1.8)}" fill="none"/>` + Array.from({ length: k }, (_, i) => { const q = i * 2 * Math.PI / k, [x1, y1] = pol(x, y, r * 1.28, q), [x2, y2] = pol(x, y, r * (i % 2 ? 1.55 : 1.8), q); return `<path d="M${x1},${y1}L${x2},${y2}" stroke="${c}" stroke-width="${R1(r * .11)}" stroke-linecap="round"/>`; }).join('') + `</g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/></g>`; };
const moon = (x, y, r, c = '#EDE6D0', a) => `<path d="M${x},${y - r}A${r},${r} 0 0 0 ${x},${y + r}A${R1(r * 1.5)},${R1(r * 1.5)} 0 0 1 ${x},${y - r}Z" fill="${c}"${A(a)}/>`;
const flame = (x, y, s = 1, a, o = {}) => { const f = (k, c) => `<path d="M0,0C${-46 * k},${-20 * k} ${-40 * k},${-80 * k} ${-6 * k},${-150 * k}C${-2 * k},${-100 * k} ${44 * k},${-70 * k} ${40 * k},${-26 * k}C${38 * k},${-8 * k} ${20 * k},0 0,0Z" fill="${c}"/>`;
  return `<g${A(a)}><g transform="translate(${x},${y}) scale(${s})"><g data-l="flick" data-o="50% 100%">${f(1, o.c1 || '#F0532D')}</g><g data-l="flick 1.7" data-o="50% 100%">${f(.56, o.c2 || '#F6C445')}</g></g></g>`; };
// locator: a small map window centred on a place, with a pin that drops at `at` (lon east and lat north in degrees; west and south are negative).
// (x, y, w, h): the window. o: span (degrees of latitude shown, default 40), label, sea, land, c (pin), round (1: a circle), dx, dy (move the place off centre, px), a (appearance of the window), lx, ly (label offset from the pin; a negative lx puts the label on the left), lc (label colour), ls (label size)
const locator = (lon, lat, x, y, w, h, at = '+0.3', o = {}) => { const id = uid('m'), s = h / (o.span || 40), sx = s * Math.cos(lat * Math.PI / 180) / 10, cx = x + w / 2 + (o.dx || 0), cy = y + h / 2 + (o.dy || 0), c = o.c || 'var(--hot)', rr = Math.min(w, h) / 2;
  const win = o.round ? `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${rr}"` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 14}"`;
  return `<g${A(o.a)}><clipPath id="${id}">${win}/></clipPath>${win} fill="${o.sea || '#BFD6DC'}"/><g clip-path="url(#${id})"><g transform="translate(${R1(cx)},${R1(cy)}) scale(${sx.toFixed(4)},${(s / 10).toFixed(4)}) translate(${R1(-lon * 10)},${R1(lat * 10)})"><path d="${WORLD}" fill="${o.land || '#E9DFC8'}"/></g></g>${win} fill="none" stroke="${o.edge || 'var(--ink)'}" stroke-width="${o.w ?? 8}"/>` +
    `<circle cx="${R1(cx)}" cy="${R1(cy)}" r="${o.r || 16}" fill="none" stroke="${c}" stroke-width="5" data-l="pulse 4"${A(`scale ${at} 1.2 1 2.6; fade ${at} .2`)}/>` + C(R1(cx), R1(cy), o.r || 16, c, `pop ${at} .35`) + (o.label ? T(o.label, R1(cx + (o.lx ?? 44)), R1(cy + (o.ly ?? 14)), o.ls || 42, o.lc || 'var(--ink)', `fade ${tp(at, .2)} .3`, (o.lx < 0 ? 'text-anchor="end" ' : '') + `paint-order="stroke" stroke="${o.land || '#E9DFC8'}" stroke-width="${R1((o.ls || 42) * .2)}" stroke-linejoin="round"`) : '') + '</g>'; };
// rot: a group that turns about the point (px, py). R must reach past the farthest part of the group. a: acts (turn, unturn, run, fade); l: a loop ("swing 20 2", "spin 30")
const rot = (inner, px, py, R, a, l) => `<g${A(a)}${l ? ` data-l="${l}"` : ''}><circle cx="${px}" cy="${py}" r="${R}" fill="none"/>${inner}</g>`;
// six ready palettes: pal: PAL.papyrus (or { ...PAL.night, hot: '#fff' }). m1, m2, m3 are material colours, also usable as var(--m1) in a piece.
const PAL = {
  papyrus: { bg: '#EADFC4', ink: '#1B2A41', hot: '#C8452C', cap: '#1B2A41', capink: '#F6EEDC', caphot: '#FF9A76', m1: '#2B5C8A', m2: '#C8962E', m3: '#8A6A4E' },       // papyrus and lapis
  basalt: { bg: '#23262B', ink: '#F1E9D8', hot: '#E0A33A', cap: '#0F1114', capink: '#F1E9D8', caphot: '#F2B84B', m1: '#C8962E', m2: '#6E7680', m3: '#B5532F' },        // basalt and brass
  terracotta: { bg: '#E7D3BC', ink: '#2A1B14', hot: '#C2532F', cap: '#2A1B14', capink: '#F6EBDD', caphot: '#FF8E66', m1: '#1F7A80', m2: '#E9B872', m3: '#7A4A32' },    // terracotta and teal
  jade: { bg: '#E6E4D4', ink: '#16302B', hot: '#D2553A', cap: '#16302B', capink: '#F3F0E2', caphot: '#FF9072', m1: '#3E8E7E', m2: '#C9B37E', m3: '#8FB4A4' },          // jade and bone
  night: { bg: '#141B2E', ink: '#F4ECD8', hot: '#F0703A', cap: '#0A0F1C', capink: '#F4ECD8', caphot: '#FF9A5C', m1: '#F2B53A', m2: '#3A4A78', m3: '#C9D3E8' },         // night and ember
  limestone: { bg: '#EFEBE1', ink: '#22201C', hot: '#B8322A', cap: '#22201C', capink: '#F7F3EA', caphot: '#FF7A66', m1: '#CDBB98', m2: '#8C8475', m3: '#3E8FA8' },     // limestone and cinnabar
};
