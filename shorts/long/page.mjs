// Opens a long film in the browser exactly as shorts/render.mjs does (same page, pictures and credits), for still.mjs and thin.mjs.
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
export const here = path.dirname(new URL(import.meta.url).pathname), shorts = path.join(here, '..'), pics = path.join(shorts, 'pics');
export async function open(b, id) { const dir = fs.existsSync(id + '/film.js') ? id : path.join(here, 'films', id), sc = JSON.parse(fs.readFileSync(path.join(dir, 'script.json'))), tl = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'))); tl.sources = sc.sources;
  const cred = Object.assign({}, ...['.', ...fs.readdirSync(pics)].map(d => path.join(pics, d, 'credits.json')).filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f)))), [width, height] = sc.size || [1920, 1080];
  const p = await b.newPage({ viewport: { width, height } }); p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; }); await p.goto(pathToFileURL(path.join(shorts, sc.engine || 'engine-long', 'page.html')).href); await p.addScriptTag({ path: path.join(dir, 'film.js') });
  const info = await p.evaluate(([tl, u, c]) => boot(FILM, tl, u, c), [tl, pathToFileURL(path.resolve(pics)).href, cred]); return { p, info, tl, sc, dir }; }
