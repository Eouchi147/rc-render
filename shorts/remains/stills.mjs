// stills.mjs <shorts folder> <out folder> <film>...: two pictures a film for the review page, the opening (a-<id>.jpg) and the ending photograph (z-<id>.jpg). Needs PW.
import { createRequire } from 'module'; import fs from 'fs'; import { pathToFileURL } from 'url';
const { chromium } = createRequire(import.meta.url)(process.env.PW), b = await chromium.launch(), [S, out, ...ids] = process.argv.slice(2);
const cred = JSON.parse(fs.readFileSync(S + '/pics/wr/credits.json'));
await Promise.all([0, 1, 2, 3].map(async k => { for (let i = k; i < ids.length; i += 4) {
  const d = `${S}/films/${ids[i]}`, tl = JSON.parse(fs.readFileSync(d + '/timeline.json')), sc = JSON.parse(fs.readFileSync(d + '/script.json')); tl.script = sc; tl.sources = sc.sources;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto(pathToFileURL(S + '/engine-remains/page.html').href); await p.addScriptTag({ path: d + '/film.js' });
  const f = await p.evaluate(([tl, u, c]) => boot(FILM, tl, u, c), [tl, pathToFileURL(S + '/pics').href, cred]), [t0, t1] = f.scenes.at(-1);
  for (const [n, t] of [['a', 2.2], ['z', t1 - 3.5]]) { await p.evaluate(t => seek(t), t); await p.screenshot({ type: 'jpeg', quality: 82, path: `${out}/${n}-${ids[i]}.jpg` }); }
  await p.close(); } })); await b.close();
