import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { execFileSync } from 'child_process';
// look.mjs <film>...: one pass that does still.sh and thin.mjs for any look: a sheet at /tmp/st/<film>.jpg (two moments a scene) and `miss` (must be 0).
// It works with the film's own "engine". Three films at a time.
const { chromium } = createRequire(import.meta.url)(process.env.PW || '/opt/node22/lib/node_modules/playwright'); const S = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cred = Object.assign({}, ...['.', ...fs.readdirSync(S + '/pics')].map(d => `${S}/pics/${d}/credits.json`).filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f)))), b = await chromium.launch(), ids = process.argv.slice(2);
const one = async id => { const d = S + '/films/' + id, sc = JSON.parse(fs.readFileSync(d + '/script.json')), [w, h] = sc.size || [1080, 1920], p = await b.newPage({ viewport: { width: w, height: h } }), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
  await p.goto(pathToFileURL(`${S}/${sc.engine || 'engine'}/page.html`).href); await p.addScriptTag({ path: d + '/film.js' });
  const info = await p.evaluate(([t, u, c]) => boot(FILM, t, u, c), [JSON.parse(fs.readFileSync(d + '/timeline.json')), pathToFileURL(S + '/pics').href, cred]); const o = '/tmp/st/' + id; fs.rmSync(o, { recursive: true, force: true }); fs.mkdirSync(o, { recursive: true });
  const T = info.scenes.flatMap(([a, z]) => [a + (z - a) * .4, z - .12]).concat(info.duration - .5), F = []; let k = 0;
  for (const t of T) { await p.evaluate(t => seek(t), t); const f = `${o}/${String(k++).padStart(2, '0')}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 78 }); F.push(f); }
  execFileSync('montage', [...F, '-tile', '10x', '-geometry', '330x587+4+4', '-background', '#444', '-quality', '82', `/tmp/st/${id}.jpg`]); console.log(id, info.duration.toFixed(1) + ' s', info.scenes.length, 'scenes | miss', info.miss.length, info.miss.join(' '), errs.join(' | ')); await p.close(); };
const q = [...ids]; await Promise.all([1, 2, 3].map(async () => { while (q.length) { const i = q.shift(); await one(i).catch(e => console.log(i, 'FAILED', e.message.slice(0, 300))); } })); await b.close();
