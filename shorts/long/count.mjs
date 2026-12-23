// count.mjs [film id]...: every counting number must stand on its final value for at least .5 s before its scene ends. Prints those that do not.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { open, here } from './page.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); const ids = process.argv.slice(2).length ? process.argv.slice(2) : JSON.parse(fs.readFileSync(path.join(here, 'topics.json'))).films.map(f => f.id); const b = await chromium.launch();
for (const id of ids) { const { p, info } = await open(b, id); let bad = 0, all = 0;
  for (let i = 0; i < info.scenes.length; i++) { const [t0, t1] = info.scenes[i], e = Math.min(t1, info.duration); const r = await p.evaluate(([i, e]) => SC[i].items.flatMap(it => { const f = it.acts.find(a => a.k === 'fadeo'), end = Math.min(e, f ? f.t : 1e9); return it.acts.filter(a => a.k === 'count').map(a => [a.p[1], +(end - a.t - a.d).toFixed(2)]); }), [i, e]);
    for (const [v, m] of r) { all++; if (m < .5) { bad++; console.log(`  ${id} scene ${i} (${Math.floor(t0 / 60)}:${(t0 % 60).toFixed(0).padStart(2, '0')}): ${v} stands for ${m} s`); } } }
  console.log(`${id}: ${all} counts, ${bad} cut short`); await p.close(); }
await b.close();
