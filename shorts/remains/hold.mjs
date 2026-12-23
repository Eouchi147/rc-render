// hold.mjs <shorts folder> <film>...: the end photograph must be seen for 4.6 s before the lockup. Where the last words leave less, writes
// "hold" (seconds of quiet, music only) into script.json, which align.py, sound.py and the engine read. Run after check.py, on the real voice times. Needs PW.
import { createRequire } from 'module'; import fs from 'fs'; import { pathToFileURL } from 'url';
const { chromium } = createRequire(import.meta.url)(process.env.PW), b = await chromium.launch(), [S, ...ids] = process.argv.slice(2), p = await b.newPage(), WANT = 4.6, MAX = 89.4;
const cred = JSON.parse(fs.readFileSync(S + '/pics/wr/credits.json'));
for (const id of ids) {
  const d = `${S}/films/${id}`, tl = JSON.parse(fs.readFileSync(d + '/timeline.json')), txt = fs.readFileSync(d + '/script.json', 'utf8'), sc = JSON.parse(txt), old = sc.hold || 0; delete sc.hold; tl.script = sc; tl.sources = sc.sources; tl.duration -= old;
  await p.goto(pathToFileURL(S + '/engine-remains/page.html').href); await p.addScriptTag({ path: d + '/film.js' });
  const f = await p.evaluate(([tl, u, c]) => boot(FILM, tl, u, c), [tl, pathToFileURL(S + '/pics').href, cred]), seen = tl.words.at(-1).end + .55 - f.scenes.at(-1)[0];
  const hold = Math.max(0, Math.round(Math.min(WANT - seen, MAX - tl.duration) * 10) / 10);
  let t = txt.replace(/\n *"hold": [\d.]+,/, ''); if (hold) t = t.replace(/(\n *)("mood": )/, `$1"hold": ${hold},$1$2`);
  if (hold !== (JSON.parse(t).hold || 0)) throw Error(id + ': could not write hold'); fs.writeFileSync(d + '/script.json', t);
  delete tl.script; delete tl.sources; tl.duration = Math.round((tl.duration + hold) * 1000) / 1000; fs.writeFileSync(d + '/timeline.json', JSON.stringify(tl, null, 1));
  console.log(id, 'photograph seen', seen.toFixed(1), 'hold', hold, 'film', tl.duration, seen + hold < 4 ? 'SHORT' : '', f.miss.length ? f.miss : '');
} await b.close();
