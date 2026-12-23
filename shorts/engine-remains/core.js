// core.js: the engine of "What Remains". One canvas, 1080 x 1920; seek(t) draws any moment from t alone.
// A film is { photo, scenes: [...] } (LOOK.md). Words and times come from the timeline, the title and the record from script.json.
const W = 1080, H = 1920, OX = 90, OY = 90; // OX, OY: overscan of the cached layers
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, p) => a + (b - a) * p, TAU = Math.PI * 2, rad = d => d * Math.PI / 180;
const E = { out: p => 1 - (1 - p) ** 3, io: p => p * p * (3 - 2 * p), io4: p => p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2, lin: p => p };
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mc = (a, b, p) => { p = cl(p); const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], p)).toString(16).padStart(2, '0')).join(''); };
const al = (h, a) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${a})`; };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// ---- noise
const PERM = (() => { const r = rng(11), a = Array.from({ length: 256 }, () => r()); return a.concat(a); })(), PI = (() => { const r = rng(5), a = [...Array(256).keys()]; for (let i = 255; i; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a.concat(a); })();
const vn = (x, y = 0) => { const X = Math.floor(x), Y = Math.floor(y), u = E.io(x - X), v = E.io(y - Y), h = (i, j) => PERM[PI[(i & 255)] + (j & 255) & 255 | 0]; return mix(mix(h(X, Y), h(X + 1, Y), u), mix(h(X, Y + 1), h(X + 1, Y + 1), u), v); };
const fbm = (x, y = 0, n = 5, g = .5) => { let s = 0, a = 1, m = 0; for (let i = 0; i < n; i++) { s += a * vn(x, y); m += a; a *= g; x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; } return s / m; };
// ---- grades: sky from the top down, haze (far), near (darkest), light, accent
const GRADES = {
  dusk: { sky: ['#11162e', '#3f2b52', '#b04f48', '#f7ad62'], haze: '#a65a55', near: '#0a0911', light: '#ffd49a', acc: '#ffb45e' },
  dawn: { sky: ['#21384f', '#5f7d95', '#d9ab93', '#ffe2b5'], haze: '#a99a98', near: '#0e141b', light: '#fff0cf', acc: '#ffcb80' },
  night: { sky: ['#040813', '#0a1730', '#16304f', '#2f577a'], haze: '#21405f', near: '#03060b', light: '#dce8ff', acc: '#a6d3ff' },
  day: { sky: ['#2f6f96', '#6ba6c0', '#b8d6d8', '#f2ead2'], haze: '#9dbcc2', near: '#122029', light: '#fffbe6', acc: '#ffd36b' },
  desert: { sky: ['#4b7c94', '#a5b3a6', '#e6c893', '#fbe4b2'], haze: '#d0ab7c', near: '#24150e', light: '#fff3d0', acc: '#ffcf6e' },
  storm: { sky: ['#0a1016', '#202b34', '#485660', '#8a9691'], haze: '#4f5e65', near: '#06090c', light: '#dbe5e4', acc: '#efc76a' },
  polar: { sky: ['#143049', '#4980a1', '#aed2dc', '#fff0d6'], haze: '#9abfcd', near: '#0c1a25', light: '#fff6e0', acc: '#ffd98f' },
  ember: { sky: ['#0b0407', '#340d10', '#9b3018', '#ff983a'], haze: '#742718', near: '#070303', light: '#ffb25a', acc: '#ffa04a' },
  moor: { sky: ['#17222b', '#3f5057', '#868f83', '#d9cfa8'], haze: '#75807a', near: '#0b1112', light: '#fbf0cd', acc: '#f0cb78' },
  deep: { sky: ['#8ad4cd', '#2a8794', '#0c4557', '#041c28'], haze: '#1d6a79', near: '#02131b', light: '#d6fff4', acc: '#9be8dc' },
  cave: { sky: ['#0a0605', '#120b08', '#160d09', '#0a0605'], haze: '#5a3a24', near: '#070403', light: '#ffc27a', acc: '#ffb765' },
  lamp: { sky: ['#0c0908', '#17100c', '#1c130d', '#0c0806'], haze: '#4d3522', near: '#080504', light: '#ffcb85', acc: '#ffc06a' },
  cold: { sky: ['#070b10', '#0f1820', '#15222c', '#070b10'], haze: '#33505f', near: '#04070a', light: '#cfe6f2', acc: '#a9d8ec' },
};
// ---- time: '@word', '@word#2-0.3', '+0.5' after the scene starts, '^-1' before it ends
let TL, SC, DUR, WORDS, caps, CX, S0, PHOTO, CRED; const events = [];
const nz = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9']/g, '').replace(/'s?$/, '').replace(/'/g, '');
function ref(r, sc) {
  if (typeof r === 'number') return sc.t0 + r;
  if (r[0] === '+') return sc.t0 + parseFloat(r.slice(1)); if (r[0] === '^') return sc.t1 + parseFloat(r.slice(1));
  const [, a, off] = r.match(/^@(.+?)([+-]\d*\.?\d+)?$/), [w, n] = a.split('#'), hit = WORDS.filter(x => x.beat >= sc.b && x.beat <= (sc.b1 ?? sc.b) && nz(x.w) === nz(w))[(+n || 1) - 1];
  if (!hit) { (window.MISS ||= []).push(sc.b + ':' + r); return sc.t0 + .5; }
  return hit.start + (+off || 0);
}
const lockT = () => WORDS.at(-1).end + .55 + (S0.hold || 0); // hold: seconds of quiet on the photograph, written by remains/hold.mjs
async function boot(film, tl, picdir, cred) {
  TL = tl; WORDS = tl.words; DUR = tl.duration; S0 = tl.script; CRED = cred;
  document.body.innerHTML = '<canvas id="c" width="1080" height="1920"></canvas>'; CX = document.getElementById('c').getContext('2d');
  await Promise.all(['800 40px Bri', '600 40px Bri', '500 40px News', 'italic 500 40px News'].map(x => document.fonts.load(x))); await document.fonts.ready;
  const f = film(); SC = f.scenes;
  SC.forEach((s, i) => { s.i = i; s.t0 = s.at ? ref(s.at, { b: s.b, t0: 0 }) - .15 : i ? tl.beats[s.b].start - .18 : 0; });
  const prep = s => { // resolve every time now, so a wrong word shows up in miss
    s.g = GRADES[s.grade || 'dusk']; if (!s.g) (window.MISS ||= []).push('grade ' + s.grade); if (!SETS[s.set]) (window.MISS ||= []).push('set ' + s.set);
    (s.items || []).forEach(it => { const o = it[1]; for (const k of Object.keys(o)) if (typeof o[k] === 'string' && /^[@+^]./.test(o[k])) o['t_' + k] = ref(o[k], s); if (o.hits) o.t_hits = o.hits.map(h => [ref(h[0], s), h[1], h[2]]); if (!FIGS[it[0]] && !PROPS[it[0]]) (window.MISS ||= []).push('item ' + it[0]); });
    (s.text || []).forEach(o => { o.t_at = ref(o.at ?? '+0.3', s); o.t_out = o.out ? ref(o.out, s) : 1e9; });
    (s.routes || []).forEach(r => { r.t = ref(r.at || '+0.5', s); }); (s.places || []).forEach(r => { r.t = ref(r.at || '+0.2', s); });
    for (const k of Object.keys(s)) if (typeof s[k] === 'string' && /^[@^]./.test(s[k]) && k !== 'at') s['t_' + k] = ref(s[k], s); };
  SC.forEach((s, i) => { s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR; prep(s); if (s.bg) { Object.assign(s.bg, { b: s.b, b1: s.b1, t0: s.t0, t1: s.t1, grade: s.bg.grade || s.grade }); prep(s.bg); }
    if (i) events.push([s.t0, 'air']); (s.ev || []).forEach(e => events.push([ref(e[0], s), e[1]]));
    if (s.set === 'record') events.push([ref('@' + S0.verdict.split(' ')[0], s), 'verdict']);
    if (s.slug) { s.slugT = ref(s.slugAt || '+0.35', s); events.push([s.slugT, 'figure']); } });
  SC.forEach((s, i) => { if (i) s.shots = shotsOf(s); });
  const img = {}; for (const n of [...new Set([f.photo, ...SC.map(s => s.photo)].filter(Boolean).map(p => p.src || p))]) { const m = new Image(); m.src = picdir + '/' + n + '.jpg'; try { await m.decode(); img[n] = m; } catch { (window.MISS ||= []).push('image ' + n); } }
  PHOTO = { img, f: f.photo };
  caps = []; let g = [], len = 0; const flush = () => { if (g.length) caps.push(g); g = []; len = 0; };
  WORDS.forEach(w => { if (g.length && (g[0].beat !== w.beat || len + w.w.length > 34)) flush(); g.push(w); len += w.w.length + 1; if (/[.?!]["”]?$/.test(w.w) || (/[,:]$/.test(w.w) && len > 16)) flush(); }); flush();
  GRAIN = cvs(300, 300); const gc = GRAIN.getContext('2d'), im = gc.createImageData(300, 300), r = rng(3); for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 22; } gc.putImageData(im, 0, 0);
  seek(0); return { duration: DUR, miss: window.MISS || [], events: events.sort((a, b) => a[0] - b[0]), shots: SC.map(s => (s.shots || []).map(o => o.t)), scenes: SC.map(s => [s.t0, s.t1]) };
}
let GRAIN;
// ---- type
const font = (c, k, size) => { c.font = { n: `500 ${size}px News`, i: `italic 500 ${size}px News`, c: `800 ${size}px Bri`, s: `600 ${size}px Bri`, b: `700 ${size}px Bri` }[k]; };
function say(c, s, x, y, k, size, col, o = {}) { font(c, k, size); c.letterSpacing = (o.ls || 0) + 'px'; c.textAlign = o.al || 'left'; c.fillStyle = col; c.globalAlpha = o.a ?? 1; if (o.sh !== 0) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = size * .35; } c.fillText(s, x, y); c.shadowBlur = 0; c.shadowColor = 'transparent'; c.globalAlpha = 1; c.letterSpacing = '0px'; }
const lines = (c, s, k, size, w) => { font(c, k, size); const out = []; let l = ''; for (const x of s.split(' ')) { if (l && c.measureText(l + ' ' + x).width > w) { out.push(l); l = x; } else l = l ? l + ' ' + x : x; } out.push(l); return out; };
// ---- camera: where a layer of depth d (0 far, 1 near) sits at scene progress q
const CAMS = { in: [1, 1.13, 0, 0, 0, 0], out: [1.13, 1, 0, 0, 0, 0], left: [1.05, 1.05, 50, -50, 0, 0], right: [1.05, 1.05, -50, 50, 0, 0], up: [1.05, 1.05, 0, 0, -60, 40], down: [1.05, 1.05, 0, 0, 60, -40], still: [1, 1.035, 0, 0, 0, 0], push: [1, 1.3, 0, 0, 0, 0] };
function camAt(s, q, d) { const [z0, z1, x0, x1, y0, y1] = CAMS[s.cam || 'in'], e = q * (1.25 - .25 * q), k = .25 + .75 * d; return [1 + (mix(z0, z1, e) - 1) * k, mix(x0, x1, e) * k, mix(y0, y1, e) * k, ...(s.focus || [540, 900])]; }
function withCam(c, s, q, d, fn) { const [z, x, y, fx, fy] = camAt(s, q, d); c.save(); c.translate(fx + x, fy + y); c.scale(z, z); c.translate(-fx, -fy); fn(); c.restore(); }
// ---- the edit: a long take gets closer shots, cut on the start of a phrase, so the picture never sits still for long.
// Only for places with people or things standing in them. near: 0 keeps the wide shot; near: [[x, zoom], ...] chooses the closer ones.
const EDIT = { len: 6.4, z: 1.36, feet: 1190 };
const startNear = (s, want) => { const c = WORDS.filter((w, i) => i && w.start > s.t0 + 2.2 && w.start < s.t1 - 1.8 && /[.,:?!;]["”]?$/.test(WORDS[i - 1].w)).map(w => w.start - .1).sort((a, b) => Math.abs(a - want) - Math.abs(b - want))[0]; return c && Math.abs(c - want) < 1.6 ? c : want; };
function shotsOf(s) {
  const len = s.t1 - s.t0, say_ = f => f && (f.parts ? f.parts.some(say_) : !f.hud && /\bsay\(/.test(f.toString()));
  if (s.near === 0 || len < EDIT.len || say_(s.front)) return [];
  if (['desk', 'stage'].includes(s.set)) { if (s.text || s.front || len < 7.2) return []; const o = (s.items || []).map(i => i[1]).filter(o => !o.out && (o.at === undefined || o.t_at < s.t0 + len * .4)).sort((a, b) => b.h - a.h)[0]; if (!o) return []; const z = Math.min(1.34, 940 / o.h); return z < 1.12 ? [] : [{ t: startNear(s, s.t0 + len * .52), w: [o.x, z, 0, s.set === 'desk' ? o.y : o.y - o.h / 2] }]; }
  if (!['land', 'sea', 'room', 'cave'].includes(s.set)) return [];
  const top = s.text || s.slug || s.front ? 620 : 430, who = Array.isArray(s.near) ? s.near : (s.items || []).filter(([k, o]) => o.h > 150 && o.d !== 0 && (o.y ?? 1100) > 850 && !['heads', 'shelf', 'smoke', 'tree', 'bare', 'pine', 'cypress', 'mudwall', 'citywall', 'scaffold', 'ziggurat'].includes(k) && (o.at === undefined || o.t_at < s.t0 + len * .4) && !o.out)
    .map(([k, o]) => ({ k, x: o.x, y: o.y ?? 1100, h: o.h, v: o.to ? 0 : o.v || 0, m: /man|kid/.test(k) ? 2 : 1 })).sort((a, b) => b.m * b.h - a.m * a.h).map(o => [o.x, Math.min(EDIT.z, (EDIT.feet - top) / (o.h + EDIT.feet - Math.min(EDIT.feet, o.y))), o.v]).filter(([, z]) => z >= 1.14);
  if (!who.length) return [];
  const n = len > 10.4 ? 3 : 2, out = [];
  for (let k = 1; k < n; k++) { const t = startNear(s, s.t0 + len * k / n); if (out.length && t < out.at(-1).t + 1.8) continue; const second = who.find(w => Math.abs(w[0] - who[0][0]) > 190); out.push(k === 1 ? { t, w: who[0] } : { t, w: second || 0 }); }
  return out;
}
function closer(c, s, t) { const k = (s.shots || []).filter(o => t >= o.t).at(-1); if (!k || !k.w) return; const [x0, z0, v, y0] = k.w, z = z0 * (1 + .012 * (t - k.t)), half = 540 / z, x = Math.max(half, Math.min(1080 - half, x0 + (v || 0) * (t - s.t0))); if (y0 !== undefined) { const y = Math.max(760 / z, y0); c.translate(540, 760); c.scale(z, z); c.translate(-x, -y); return; } c.translate(540, EDIT.feet); c.scale(z, z); c.translate(-x, -EDIT.feet); }
// ---- one scene
function drawScene(c, s, t) {
  const q = cl((t - s.t0) / (s.t1 - s.t0 + .7)), lt = t - s.t0; s.now = t; if (!s.B) s.B = SETS[s.set].build(s); // cached layers
  c.save(); closer(c, s, t); SETS[s.set].draw(c, s, lt, q, t); c.restore();
  if (s.fx) FX(c, s.fx, lt + 5, s); if (s.dim) { c.fillStyle = `rgba(0,0,0,${s.dim})`; c.fillRect(0, 0, W, H); }
  (s.text || []).forEach(o => { const p = cl((t - o.t_at) / .7), out = cl((t - o.t_out) / .4); if (p <= 0 || out >= 1) return; [].concat(o.s).forEach((l, i) => { const e = E.out(cl((t - o.t_at - i * .14) / .8)); if (e > 0) say(c, l, o.x ?? 64, (o.y ?? 360) + i * (o.size || 92) * (o.lh || 1.04) + (1 - e) * 26, o.k || 'n', o.size || 92, o.c || '#fff', { a: e * (1 - out) * (o.op ?? 1), al: o.al, ls: o.ls }); }); });
  if (s.slug) { const e = E.out(cl((t - s.slugT) / .8)); if (e > 0) { const [a, b] = [].concat(s.slug), y = s.slugY || 300; c.fillStyle = s.g.acc; c.globalAlpha = e; c.fillRect(64, y - 34, 74 * e, 4); c.globalAlpha = 1; say(c, a, 64, y + 40, 'n', 66, '#fff', { a: e }); if (b) say(c, b.toUpperCase(), 66, y + 94, 's', 31, '#ffffff', { a: e * .92, ls: 5 }); } }
}
let OFF;
function seek(t) {
  const c = CX; let cur = 0; SC.forEach((s, i) => { if (t >= s.t0) cur = i; }); const s = SC[cur], tr = s.tr || 'fade', D = { fade: .7, cut: 0, black: .9, white: .6 }[tr], p = cur && D ? cl((t - s.t0) / D) : 1;
  SC.forEach((x, i) => { if (x.B && (i < cur - 1 || i > cur)) x.B = null; });
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  if (p >= 1) drawScene(c, s, t);
  else if (tr === 'fade') { drawScene(c, SC[cur - 1], t); OFF ||= cvs(W, H); const o = OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); drawScene(o, s, t); c.globalAlpha = E.io(p); c.drawImage(OFF, 0, 0); c.globalAlpha = 1; }
  else { const a = p < .4; drawScene(c, a ? SC[cur - 1] : s, t); c.fillStyle = tr === 'white' ? '#fff' : '#000'; c.globalAlpha = a ? p / .4 : 1 - (p - .4) / .6; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  // vignette, title or series mark
  let g = c.createRadialGradient(540, 860, 620, 540, 900, 1240); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.62)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(0,0,0,.66)'); g.addColorStop(.45, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 460);
  const L = lockT(), acc = s.g.acc, T1 = SC[1] ? SC[1].t0 : 4, op = cl((T1 - .1 - t) / .5), mk = cl((t - T1 - .3) / .8) * (1 - cl((t - L + .2) / .4)) * (s.set === 'remains' ? 1 - cl((t - s.t0) / .7) : 1);
  if (op > 0) { const ls = lines(c, S0.title, 'n', 112, 940); g = c.createLinearGradient(0, 180, 0, 760); g.addColorStop(0, `rgba(0,0,0,${.42 * op})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 760); say(c, 'WHAT REMAINS', 66, 262, 's', 34, acc, { a: op, ls: 9 }); say(c, 'No. ' + S0.no, 1014, 262, 'i', 38, '#fff', { a: op * .85, al: 'right' }); c.globalAlpha = op * .6; c.fillStyle = acc; c.fillRect(66, 288, 948 * E.out(cl(t / 1.2 + .25)), 2); c.globalAlpha = 1; ls.forEach((l, i) => say(c, l, 62, 404 + i * 116, 'n', 112, '#fff', { a: op })); }
  if (mk > 0) { say(c, 'WHAT REMAINS', 64, 172, 's', 24, acc, { a: mk * .9, ls: 6 }); say(c, `${S0.no}. ${S0.title}`, 64, 208, 'i', 30, '#fff', { a: mk * .75 }); }
  // captions
  g = c.createLinearGradient(0, 1200, 0, 1560); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.45, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g; c.fillRect(0, 1200, W, 720);
  const cg = caps.find((k, i) => t >= k[0].start - .08 && t < (caps[i + 1] ? Math.min(caps[i + 1][0].start - .08, k.at(-1).end + .7) : k.at(-1).end + .5));
  if (cg && t < L) { const tot = cg.reduce((a, w) => a + w.w.length + 1, 0), rows = [[]]; let n = 0; cg.forEach(w => { if (tot > 21 && rows.length === 1 && n > 0 && n + w.w.length / 2 > tot * .5) rows.push([]); rows.at(-1).push(w); n += w.w.length + 1; });
    const a = E.out(cl((t - cg[0].start + .08) / .18)); rows.forEach((r, i) => { font(c, 'b', 62); c.letterSpacing = '-0.5px'; c.textAlign = 'left'; const sp = 16, ws = r.map(w => c.measureText(w.w).width), wd = ws.reduce((x, y) => x + y + sp, -sp), k = Math.min(1, 960 / wd); let x = 540 - wd * k / 2; r.forEach((w, j) => { const on = t >= w.start - .04, now = on && t < w.end + .08; c.save(); c.translate(x, 1378 + i * 76 + (1 - a) * 14); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 14; c.fillStyle = now ? acc : '#fff'; c.globalAlpha = a * (on ? 1 : .55); c.fillText(w.w, 0, 0); c.restore(); x += (ws[j] + sp) * k; }); c.letterSpacing = '0px'; }); }
  // lockup
  const r = cl((t - L) / .6); if (r > 0) { c.globalAlpha = E.io(r) * .93; c.fillStyle = '#060608'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; const z = E.out(cl((t - L - .2) / .8)), y = 780 + (1 - z) * 30; say(c, 'WHAT REMAINS', 540, y - 130, 's', 32, acc, { a: z, al: 'center', ls: 10 }); c.globalAlpha = z * .7; c.fillStyle = acc; c.fillRect(540 - 60 * z, y - 96, 120 * z, 3); c.globalAlpha = 1; say(c, 'Residual', 540, y + 40, 'n', 136, '#fff', { a: z, al: 'center' }); say(c, 'Continuum', 540, y + 170, 'n', 136, '#fff', { a: z, al: 'center' }); say(c, 'residualcontinuum.com', 540, y + 268, 's', 42, acc, { a: z, al: 'center' }); lines(c, 'Sources: ' + [].concat(S0.sources).map(x => x.short || x.name || x).join('; ').replace(/ \(?doi:[^ )]*\)?/g, '').replace(/https?:\/\/(www\.)?([^\/\s;,]+)[^\s;,)]*/g, '$2').replace(/(\S+\.[a-z]{2,4})\/[^\s;,)]*/g, '$1'), 's', 25, 820).slice(0, 6).forEach((l, i) => say(c, l, 540, y + 400 + i * 35, 's', 25, '#fff', { a: z * .6, al: 'center' })); }
  // grain, progress
  const f = Math.floor(t * 12); c.globalCompositeOperation = 'overlay'; for (let x = -(f * 97 % 300); x < W; x += 300) for (let y = -(f * 61 % 300); y < H; y += 300) c.drawImage(GRAIN, x, y); c.globalCompositeOperation = 'source-over';
  c.fillStyle = acc; c.fillRect(0, 0, W * t / DUR, 5);
}
// ---- particles: kind[:strength], a pure function of time
function FX(c, spec, t, s) { for (const one of [].concat(spec)) { const [k, m = 1] = one.split(':'), n = { snow: 260, rain: 220, dust: 90, embers: 90, bubbles: 60, ash: 140, spray: 80 }[k] * m, r = rng(77); c.save();
    for (let i = 0; i < n; i++) { const a = r(), b = r(), z = .35 + r() * .65, w = r(); let x, y; const wrap = (v, M) => ((v % M) + M) % M - 60;
      if (k === 'snow') { x = wrap(a * 1200 + Math.sin(t * .8 + w * 9) * 30 - t * 60 * z, 1200); y = wrap(b * 2040 + t * 210 * z, 2040); c.globalAlpha = .75 * z; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 1 + 4.4 * z * w, 0, TAU); c.fill(); }
      if (k === 'rain') { x = wrap(a * 1200 - t * 380 * z, 1200); y = wrap(b * 2040 + t * 1900 * z, 2040); c.globalAlpha = .26 * z; c.strokeStyle = '#dfeaf0'; c.lineWidth = 2 * z; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 13 * z, y + 66 * z); c.stroke(); }
      if (k === 'dust') { x = wrap(a * 1200 + Math.sin(t * .3 + w * 20) * 50 + t * 8, 1200); y = wrap(b * 1500 - t * 9 * z, 1500); c.globalAlpha = (.18 + .32 * Math.sin(t * .9 + w * 40) ** 2) * z; c.fillStyle = s.g.light; c.beginPath(); c.arc(x, y, .8 + 2.6 * w * z, 0, TAU); c.fill(); }
      if (k === 'embers') { x = wrap(a * 1200 + Math.sin(t * 1.4 + w * 20) * 40 + t * 40 * z, 1200); y = wrap(b * 1900 - t * 200 * z, 1900); c.globalAlpha = (.4 + .6 * Math.sin(t * 5 + w * 60) ** 2) * z; c.fillStyle = w > .5 ? '#ffb347' : '#ff7a2f'; c.beginPath(); c.arc(x, y, 1 + 3.4 * w * z, 0, TAU); c.fill(); }
      if (k === 'ash') { x = wrap(a * 1200 - t * 50 * z + Math.sin(t + w * 9) * 20, 1200); y = wrap(b * 2040 + t * 90 * z, 2040); c.globalAlpha = .5 * z; c.fillStyle = '#b9aca2'; c.fillRect(x, y, 2 + 5 * w * z, 2 + 3 * z); }
      if (k === 'bubbles') { x = wrap(a * 1200 + Math.sin(t * 2 + w * 9) * 14, 1200); y = wrap(b * 1900 - t * 150 * z, 1900); c.globalAlpha = .4 * z; c.strokeStyle = '#e8fffb'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, 2 + 8 * w * z, 0, TAU); c.stroke(); }
      if (k === 'spray') { const p = (t * .5 * z + a) % 1; x = b * 1080; y = 1150 - Math.sin(p * Math.PI) * 180 * w; c.globalAlpha = .4 * (1 - p); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + p * 80, y, 1 + 3 * z, 0, TAU); c.fill(); } }
    c.restore(); } }
