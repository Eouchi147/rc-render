// node b22/look.mjs <film> ...: for each film (any look): words or pictures that are missing (miss must be 0), near-empty moments every 0.4 s,
// and a contact sheet /tmp/look/<film>.jpg with two moments of every scene (middle and end) plus the closing card. PW=<playwright folder> if not global.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { execFileSync } from 'child_process';
const { chromium } = createRequire(import.meta.url)(process.env.PW || '/opt/node22/lib/node_modules/playwright'); const S = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); const b = await chromium.launch();
const cred = Object.assign({}, ...['.', ...fs.readdirSync(S + '/pics')].map(d => S + '/pics/' + d + '/credits.json').filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f)))); let bad = 0;
for (const id of process.argv.slice(2)) { const d = S + '/films/' + id, sc = JSON.parse(fs.readFileSync(d + '/script.json')), tl = JSON.parse(fs.readFileSync(d + '/timeline.json')); tl.sources = sc.sources;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(pathToFileURL(S + '/' + (sc.engine || 'engine') + '/page.html').href); await p.addScriptTag({ path: d + '/film.js' });
  let info; try { info = await p.evaluate(([t, u, c]) => boot(FILM, t, u, c), [tl, pathToFileURL(S + '/pics').href, cred]); } catch (e) { console.log(id, 'BOOT ERROR', e.message.split('\n')[0]); bad++; await p.close(); continue; }
  const out = '/tmp/look/' + id; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const ts = process.env.T ? process.env.T.split(',').map(Number) : info.scenes.flatMap(([a, z]) => [a + (z - a) * .5, z - .12]).concat(info.duration - .4); let i = 0;
  for (const t of ts) { await p.evaluate(t => seek(t), t); fs.writeFileSync(out + '/' + String(i++).padStart(2, '0') + '.jpg', await p.screenshot({ type: 'jpeg', quality: 82 })); }
  await p.addStyleTag({ content: '#cap,#grain,#prog{display:none!important}' }); const thin = [];
  for (let t = 0; t < info.duration - 3.5; t += .4) { await p.evaluate(t => seek(t), t); const n = (await p.screenshot({ type: 'jpeg', quality: 40 })).length; if (n < 26000) thin.push(t.toFixed(1)); }
  execFileSync('montage', [...fs.readdirSync(out).sort().map(f => out + '/' + f), '-tile', (process.env.COLS || '6') + 'x', '-geometry', '300x533+4+4', '-background', '#444', '-quality', '84', out + '.jpg']);
  if (info.miss.length || errs.length) bad++;
  console.log(id, '| miss', info.miss.length, info.miss.join(' '), '| thin:', thin.join(' ') || 'none', '|', info.scenes.length, 'scenes', info.duration.toFixed(1), 's', errs.length ? '| PAGE ERRORS ' + errs.join(' ; ') : '', '| sheet', out + '.jpg'); await p.close(); }
await b.close(); process.exit(bad ? 1 : 0);
