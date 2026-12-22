// node render.mjs <film dir> <pics dir> stills <out dir> [t,t,...]   |   node render.mjs <film dir> <pics dir> video <out.mp4> [pages]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { pathToFileURL } from 'url';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); const [dir, pics, mode, out, extra, one] = process.argv.slice(2), FPS = 30;
const sc = JSON.parse(fs.readFileSync(path.join(dir, 'script.json'))), tl = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'))); tl.sources = sc.sources; tl.script = sc;
// script.json may name another look ("engine": a folder beside engine/ with its own page.html) and another frame ("size": [1920, 1080])
const [W, H] = sc.size || [1080, 1920], ENG = (sc.engine || 'engine') + '/page.html';
// credits: pics/credits.json, plus one credits.json in any topic folder (keys "topic/name")
const cred = Object.assign({}, ...['.', ...fs.readdirSync(pics)].map(d => path.join(pics, d, 'credits.json')).filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f))));
const b = await chromium.launch(process.env.CHROME ? { channel: process.env.CHROME } : {}), here = path.dirname(new URL(import.meta.url).pathname);
async function open() { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto(pathToFileURL(path.join(here, ENG)).href); await p.addScriptTag({ path: path.join(dir, 'film.js') });
  const info = await p.evaluate(([tl, u, c]) => boot(FILM, tl, u, c), [tl, pathToFileURL(path.resolve(pics)).href, cred]); return [p, info]; }
const shot = async (p, t, q) => { await p.evaluate(t => seek(t), t); return p.screenshot({ type: 'jpeg', quality: q }); };
const [p0, info] = await open(); if (info.miss.length) { console.error(dir, 'MISSING', info.miss); if (mode === 'video') process.exit(1); }
if (mode === 'stills') { fs.mkdirSync(out, { recursive: true }); const ts = extra ? extra.split(',').map(Number) : one ? info.scenes.map(([a, z]) => a + (Math.min(z, info.duration - 3.6) - a) * .72).concat(info.duration - .5) : info.scenes.flatMap(([a, z]) => [a + (z - a) * .45, z - .15]).concat(info.duration - .5);
  let i = 0; for (const t of ts) fs.writeFileSync(path.join(out, String(i++).padStart(2, '0') + '.jpg'), await shot(p0, t, 85)); const late = (await p0.evaluate(() => [...new Set(window.MISS || [])])).filter(m => !info.miss.includes(m)); if (late.length) console.error(dir, 'MISSING while drawing', late); }
else { const N = Math.round(info.duration * FPS), K = +extra || 3, pages = [p0]; for (let i = 1; i < K; i++) pages.push((await open())[0]);
  fs.writeFileSync(out.replace(/\.mp4$/, '.events.json'), JSON.stringify(info));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=out_range=tv:out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise(r => ff.on('close', r)); for (let i = 0; i < N; i += K) { const fr = await Promise.all(pages.map((p, j) => i + j < N ? shot(p, (i + j) / FPS, 93) : null)); for (const f of fr) if (f && !ff.stdin.write(f)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 300 < K) console.log(i, '/', N); }
  ff.stdin.end(); if (await done) process.exitCode = 1; }
await b.close(); console.log(dir, info.duration.toFixed(1) + ' s', info.scenes.length, 'scenes');
