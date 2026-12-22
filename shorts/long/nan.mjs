// nan.mjs <film id>...: movements written with too few numbers (they silently stand still). Prints {} when a film is clean.
import { createRequire } from 'module'; import { open } from './page.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); const b = await chromium.launch();
for (const id of process.argv.slice(2)) { const { p, info } = await open(b, id);
  const r = await p.evaluate(() => { const need = { move: 2, fall: 2, turn: 1, unturn: 1, scale: 2, count: 2, fill: 1 }, nl = { kb: 4, spin: 1, drift: 2, bob: 3, pulse: 1, ping: 1 }, bad = {}; const add = k => bad[k] = (bad[k] || 0) + 1;
    SC.forEach((s, i) => s.el.querySelectorAll('[data-a],[data-l]').forEach(n => { for (const a of (n.dataset.a || '').split(';').map(x => x.trim()).filter(Boolean)) { const w = a.split(/\s+/), k = need[w[0]]; if (k && w.length - 3 < k) add(i + ' ' + a); if (/NaN|undefined/.test(a)) add(i + ' ' + a); } if (n.dataset.l) { const w = n.dataset.l.trim().split(/\s+/); if (w.length - 1 < nl[w[0]]) add(i + ' L ' + n.dataset.l); if (/NaN|undefined/.test(n.dataset.l)) add(i + ' L ' + n.dataset.l); } })); return bad; });
  console.log(id, info.scenes.length, 'miss', info.miss, r); await p.close(); }
await b.close();
