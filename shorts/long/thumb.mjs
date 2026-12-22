// thumb.mjs <out dir> [film id]...: the YouTube thumbnail of a long film (1280 x 720), from thumbs.json: two to four huge words that make a
// stranger ask something, one strong picture. Not the title again. The bottom right corner stays free: YouTube puts the length there.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { open, pics, here } from './page.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); const T = JSON.parse(fs.readFileSync(path.join(here, 'thumbs.json'))), [out, ...ids] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch();
for (const id of ids.length ? ids : Object.keys(T)) { const z = T[id], { p } = await open(b, id), src = pathToFileURL(path.join(pics, id, z.ph + '.jpg')).href;
  await p.evaluate(async ([z, src]) => { const hot = z.hot ?? z.t.length - 1, x = z.x || 0;
    document.body.innerHTML = `<div style="position:absolute;inset:0;overflow:hidden;background:var(--cap)"><img src="${src}" style="position:absolute;left:${x * 1.5}px;top:0;width:${1920 - x * 1.5}px;height:1080px;object-fit:cover;object-position:${z.pos};filter:contrast(1.08) saturate(1.15) ${z.f || ''}">
      <div style="position:absolute;inset:0;background:linear-gradient(97deg,var(--cap) ${x ? 30 : 16}%,color-mix(in srgb,var(--cap) 72%,transparent) ${x ? 44 : 40}%,transparent ${x ? 62 : 68}%)"></div>
      <div id="w" style="position:absolute;left:84px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center;font:800 100px/.88 Bri;font-stretch:75%;letter-spacing:-.025em;color:var(--capink);text-shadow:0 4px 40px #000a,0 2px 6px #0006;white-space:pre">${z.t.map((l, i) => `<div${i === hot ? ' style="color:var(--caphot,var(--hot))"' : ''}>${l}</div>`).join('')}</div></div>`;
    await document.images[0].decode(); const w = document.getElementById('w'), W = w.getBoundingClientRect().width; w.style.fontSize = Math.min(100 * 1060 / W, 960 / z.t.length / .88) + 'px'; }, [z, src]);
  await p.setViewportSize({ width: 1920, height: 1080 }); const f = path.join(out, id + '.png'); await p.screenshot({ path: f }); await p.close(); }
await b.close();
