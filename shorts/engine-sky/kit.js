// engine-sky: the "New Evidence" engine with live parts (see live below) for batch 21; sky.js, earth.js, geo.js and info.js add the pieces.
// The engine for the "New Evidence" films. A film is a list of scenes (HTML and SVG strings). Every moving part carries
// data-a="kind time length; ..." where time is +seconds from the scene start, @word (when the narrator says it, in this
// scene's beats), @word#2 or @word-0.2, or ^-1 (before the scene ends). seek(t) draws any moment, so frames can be stepped.
const W = 1080, H = 1920, RAD = Math.PI / 180;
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
const LADDER = ['Ruled out', 'Open question', 'Awaiting discovery', 'Mixed record', 'Plausible', 'Strong evidence', 'Established'];
const verdict = (level, o = {}) => { // the ladder leans on the right edge; the answer takes the left
  const k = LADDER.indexOf(level), W2 = [120, 175, 240, 310, 390, 475, 565], rows = LADDER.map((l, i) => { const y = 1216 - i * 86, on = i === k;
    return `<rect x="${1080 - W2[i]}" y="${y}" width="${W2[i] + 4}" height="${on ? 78 : 68}" fill="${on ? 'var(--hot)' : 'var(--ink)'}" opacity="${on ? 1 : .13}" ${A(`left +${(.05 + i * .06).toFixed(2)} .6 500`)}/>` + (on ? '' : T(l, 1080 - W2[i] - 18, y + 46, 30, 'var(--ink)', `fade +${(.35 + i * .05).toFixed(2)} .3`, 'text-anchor="end" opacity=".62"')); }).join('');
  const w = level.split(' '), at = '@' + w[0].toLowerCase();
  return svg(rows + G(F(`M${1080 - W2[k] - 60},${1216 - k * 86 + 13}l44,26l-44,26z`, 'var(--hot)'), `left ${at}-0.15 .5 -400`)) + tx(w, 66, o.y ?? 250, o.size ?? (w.length > 1 ? 168 : 158), { k: 'c', at: at + '-0.1', c: 'var(--ink)' }) + (o.sub ? tx(o.sub, 72, w.length > 1 ? 588 : 430, 54, { k: 'n i', at: o.sat || at + '+1.2' }) : '') + tx(o.q || '', 72, o.qy ?? 168, 46, { k: 'n i', at: '+0.05', c: 'var(--ink)' });
};
const lockup = () => `<div id="lock" style="position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:80;visibility:hidden"><svg viewBox="0 0 1080 1920" class="full" style="position:absolute"><path id="lk1" fill="var(--hot)"/><path id="lk2" fill="var(--cap)"/></svg>
<div id="lkt" style="position:absolute;left:72px;top:1010px;color:var(--capink)"><div class="t c" style="font-size:150px;line-height:.84">Residual<br>Continuum</div><div class="t s" style="font-size:42px;margin-top:44px;color:var(--caphot,var(--hot))">residualcontinuum.com</div><div class="t s" style="font-size:31px;margin-top:10px;font-weight:500;opacity:.75;white-space:normal;width:760px">${SRC}</div></div></div>`;
// ---- timing
let TL, SC, DUR, WORDS, caps, SRC = '';
const nz = s => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9ö']/g, '').replace(/'s$/, '');
function ref(r, sc) {
  let [m, a, off, plus] = r.match(/^(.+?)([+-]\d*\.?\d+)?(?:~(-?\d*\.?\d+))?$/); let extra = (+off || 0) + (+plus || 0);
  if (r[0] === '+') return sc.t0 + parseFloat(r.slice(1)) + (+plus || 0);
  if (r[0] === '^') return sc.t1 + parseFloat(r.slice(1)) + (+plus || 0);
  const [w, n] = a.slice(1).split('#'), hit = WORDS.filter(x => x.beat >= sc.b && x.beat <= (sc.b1 ?? sc.b) && nz(x.w) === nz(w))[(+n || 1) - 1];
  if (!hit) { (window.MISS ||= []).push(sc.b + ':' + r); return sc.t0 + .5 + extra; }
  return hit.start + extra;
}
// live parts: live((node, t, at, dur) => {...}) returns an attribute string. The function runs on every frame while its scene is on screen:
// t is seconds since the scene began, at('@word') or at('+1.2') gives a scene time, dur is the scene's length. uid() makes ids for gradients and clips.
const LIVE = [], live = fn => ` data-f="${LIVE.push(fn) - 1}"`; let UID = 0; const uid = (p = 'u') => p + (++UID);
const events = [];
async function boot(film, tl, picdir, cred) {
  window.CRED = cred;
  window.PICS = picdir; TL = tl; WORDS = tl.words; DUR = tl.duration; SRC = tl.sources || '';
  const f = film(); for (const [k, v] of Object.entries(f.pal)) document.documentElement.style.setProperty('--' + k, v);
  SC = f.scenes; SC.forEach((s, i) => { s.t0 = s.at ? ref(s.at, { b: s.b, t0: 0 }) - .12 : i ? tl.beats[s.b].start - .15 : 0; });
  SC.forEach((s, i) => { s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR; });
  // the same piece can sit in two scenes: its ids get the scene's number
  SC.forEach((s, i) => { const ids = [...new Set([...s.html.matchAll(/\sid="([\w-]+)"/g)].map(m => m[1]))]; if (ids.length) s.html = s.html.replace(/(\sid="|url\(#|href="#)([\w-]+)(?=[")])/g, (m, a, b) => ids.includes(b) ? `${a}${b}_s${i}` : m); });
  document.getElementById('stage').innerHTML = SC.map((s, i) => `<div class="sc" style="z-index:${i};${st({ '--bg': s.bg, '--ink': s.ink, '--hot': s.hot })}">${s.html}</div>`).join('') + lockup() + (f.tag ? `<div id="tag"><b></b>${f.tag}</div>` : '');
  document.querySelectorAll('.sc').forEach((el, i) => { const s = SC[i]; s.el = el; s.items = [];
    el.querySelectorAll('[data-a],[data-l]').forEach(n => { const acts = (n.dataset.a || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, r, d, ...p] = x.split(/\s+/); return { k, t: ref(r, s), d: +d || .5, p }; });
      const len = acts.some(a => a.k === 'draw') ? n.getTotalLength() : 0; if (len) n.style.strokeDasharray = `${len} ${len + 60}`;
      s.items.push({ n, acts, len, l: n.dataset.l?.split(' '), base: n.style.transform || '', op: n.getAttribute('opacity') }); if (n instanceof SVGElement) { n.style.transformBox = 'fill-box'; n.style.transformOrigin = n.dataset.o || '50% 50%'; } else if (n.dataset.o) n.style.transformOrigin = n.dataset.o; });
    s.live = [...el.querySelectorAll('[data-f]')].map(n => [n, LIVE[+n.dataset.f]]); s.memo = {}; s.rel = r => (s.memo[r] ??= ref(r, s) - s.t0);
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
    if (s.tick) s.tick(t - s.t0, s.el, s.rel);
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
          default: throw new Error('no such move: ' + a.k);
        } }
      if (it.acts.length || it.l) { n.style.transform = (it.base + ' ' + tf).trim(); n.style.opacity = op * (it.op ?? 1); if (clip) n.style.clipPath = clip; } }
    for (const [n, fn] of s.live) fn(n, t - s.t0, s.rel, s.t1 - s.t0); });
  // captions
  const cg = caps.find((g, i) => t >= g[0].start - .08 && t < (caps[i + 1] ? Math.min(caps[i + 1][0].start - .08, g.at(-1).end + .7) : g.at(-1).end + .5)), box = document.getElementById('cap');
  const L = lockT(); const show = cg && t < L;
  if (show) { if (lastCap !== cg) { const tot = cg.reduce((a, w) => a + w.w.length + 1, 0), rows = [[]]; let n = 0; cg.forEach(w => { if (tot > 24 && rows.length === 1 && n > 0 && n + w.w.length / 2 > tot * .5) rows.push([]); rows.at(-1).push(w); n += w.w.length + 1; }); box.innerHTML = rows.map(r => `<div class="row">${r.map(w => `<i data-s="${w.start}" data-e="${w.end}">${w.w}</i>`).join(' ')}</div>`).join(''); lastCap = cg; }
    box.querySelectorAll('i').forEach(i => { const s = +i.dataset.s - .04; i.className = t >= s ? (t < +i.dataset.e + .06 ? 'now' : 'on') : ''; }); const k = E.out(cl((t - cg[0].start + .08) / .22)); box.style.transform = `translateX(${(1 - k) * -90}px)`; box.style.visibility = 'visible'; } else box.style.visibility = 'hidden';
  document.getElementById('prog').style.transform = `scaleY(${t / DUR})`;
  const tg = document.getElementById('tag'); if (tg) { tg.style.visibility = t < L - .05 ? 'visible' : 'hidden'; tg.style.transform = `translateX(${(1 - E.out(cl((t - .15) / .5))) * -420}px)`; }
  const f = Math.floor(t * 10); document.getElementById('grain').style.transform = `translate(${(f * 37) % 50}px,${(f * 53) % 50}px)`;
  // the lockup: two leaning slabs climb from the bottom right
  const lk = document.getElementById('lock'), r = cl((t - L) / .8); lk.style.visibility = r > 0 ? 'visible' : 'hidden';
  if (r > 0) { const a = mix(1960, 830, E.out(r)), b = mix(2100, 900, E.out(cl((t - L - .1) / .8))); document.getElementById('lk1').setAttribute('d', `M0,${a + 120}L1080,${a - 260}V1930H0Z`); document.getElementById('lk2').setAttribute('d', `M0,${b + 90}L1080,${b - 200}V1930H0Z`); const k = document.getElementById('lkt'), z = E.out(cl((t - L - .3) / .7)); k.style.transform = `translateY(${(1 - z) * 260}px)`; k.style.opacity = z; }
}
const lockT = () => WORDS.at(-1).end + .55;
