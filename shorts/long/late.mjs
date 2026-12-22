// late.mjs <film id>...: words that finish arriving with less than NEED seconds left in their scene, so nobody can read them. Put their cue earlier, or give the scene more time.
import { createRequire } from 'module'; import { open } from './page.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); const b = await chromium.launch(), NEED = +(process.env.NEED || .7);
for (const id of process.argv.slice(2)) { const { p } = await open(b, id);
  const r = await p.evaluate(NEED => { const IN = /^(fade|up|rise|left|pop|scale|grow|growx)$/, bad = [];
    SC.forEach((s, i) => { const end = s.t1 > 1e8 ? DUR : s.t1, own = new Map(s.items.map(it => [it.n, it])), seen = new Set(); if (!own.size) return;
      const w = document.createTreeWalker(s.el, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const x = w.currentNode.textContent.trim(); if (!x || w.currentNode.parentElement.closest('style,defs')) continue; let on = -1e9, off = 1e9;
        for (let n = w.currentNode.parentElement; n && n !== s.el; n = n.parentElement) for (const a of own.get(n)?.acts || []) { if (IN.test(a.k)) on = Math.max(on, a.t + a.d * .5); if (a.k === 'fadeo') off = Math.min(off, a.t); }
        const left = Math.min(end, off) - on, k = i + x; if (left < NEED && !seen.has(k)) { seen.add(k); bad.push(`  scene ${i} [${s.b}] ${Math.floor(end / 60)}:${(end % 60).toFixed(1).padStart(4, '0')} "${x.slice(0, 40)}" ${left.toFixed(2)} s`); } } }); return bad; }, NEED);
  console.log(id, r.length ? r.length + ' late\n' + r.join('\n') : 'nothing late'); await p.close(); }
await b.close();
