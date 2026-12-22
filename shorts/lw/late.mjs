import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
// late.mjs <film>...: headline and note lines that come up less than 0.9 s before their scene ends (too late to read) and are not also in the spoken words, with the scene's end time.
const { chromium } = createRequire(import.meta.url)(process.env.PW || '/opt/node22/lib/node_modules/playwright'); const LATE = +process.env.LATE || .9, S = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); const b = await chromium.launch();
for (const id of process.argv.slice(2)) { const d = S + '/films/' + id, p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const sc = JSON.parse(fs.readFileSync(d + '/script.json')); let errs = [];
  if (!fs.existsSync(d + '/timeline.json')) { console.log(id, 'no timeline.json: run provisional.py'); continue; }
  const tl = JSON.parse(fs.readFileSync(d + '/timeline.json')); tl.sources = sc.sources; p.on('pageerror', e => errs.push(e.message));
  await p.goto(pathToFileURL(S + '/' + (sc.engine || 'engine') + '/page.html').href); await p.addScriptTag({ path: d + '/film.js' });
  let info; try { info = await p.evaluate(([t, u, c]) => boot(FILM, t, u, c), [tl, pathToFileURL(S + '/pics').href, Object.assign({}, ...['.', ...fs.readdirSync(S + '/pics')].map(d => S + '/pics/' + d + '/credits.json').filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f))))]); } catch (e) { console.log(id, 'BOOT ERROR', e.message.split('\n')[0], errs.join(' | ')); await p.close(); process.exitCode = 1; continue; }
  const hid = t => p.evaluate(t => { seek(t); return [...document.querySelectorAll('.ln>span')].filter(e => getComputedStyle(e.closest('.sc')).visibility === 'visible').map(e => { const r = e.getBoundingClientRect(), q = e.parentElement.getBoundingClientRect(); return [e.textContent, r.top > q.top + q.height * .35]; }); }, t);
  const nz = x => x.toLowerCase().replace(/\{([^|}]*)\|[^}]*\}/g, '$1').replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim(), said = ' ' + sc.beats.map(b => nz(b.say)).join(' ') + ' ';
  const out = []; for (const [a, z] of info.scenes) { const x = await hid(z - LATE), y = await hid(z - .12); for (const [w, h] of x) if (h && nz(w) && !said.includes(' ' + nz(w) + ' ')) { const e = y.find(q => q[0] === w); out.push(z.toFixed(1) + ' "' + w + '"' + (e && e[1] ? ' NEVER' : '')); } }
  console.log(id, out.length ? out.join(' | ') : 'ok'); await p.close(); }
await b.close();
