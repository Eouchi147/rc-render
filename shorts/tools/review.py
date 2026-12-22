"""review.py <out folder> <film>...: build a review page (review/index.html) for finished films already fetched by final.py to /tmp/fin:
small copies (v/), posters (p/) and films.json with title, verdict and caption from script.json. Publish the folder as a private page."""
import concurrent.futures as cf, json, os, re, shutil, subprocess, sys
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out, ids = sys.argv[1], sys.argv[2:]
for d in ('v', 'p'): os.makedirs(f'{out}/{d}', exist_ok=True)
shutil.copy(f'{S}/review/index.html', f'{out}/index.html'); ff = ['ffmpeg', '-v', 'error', '-y']
def lum(c): r, g, b = (int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)); return .3 * r + .59 * g + .11 * b
def one(i):
    src, v = f'/tmp/fin/{i}.mp4', f'{out}/v/{i}.mp4'
    if not os.path.exists(v) or os.path.getmtime(v) < os.path.getmtime(src):
        subprocess.run(ff + ['-threads', '2', '-i', src, '-vf', 'scale=432:-2,fps=24', '-c:v', 'libx264', '-preset', 'fast', '-crf', '29', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', v], check=True)
        subprocess.run(ff + ['-ss', '2.6', '-i', src, '-frames:v', '1', '-vf', 'scale=432:-2', '-q:v', '5', f'{out}/p/{i}.jpg'], check=True)
    s = json.load(open(f'{S}/films/{i}/script.json')); pal = re.search(r'pal:\s*\{(.*?)\}', open(f'{S}/films/{i}/film.js').read()); src_js = open(f'{S}/films/{i}/film.js').read()
    m = re.search(r"hot:\s*('#[0-9A-Fa-f]{6}'|\w+)", pal.group(1)) if pal else None; c = m.group(1).strip("'") if m else '#FFC62B'
    if not c.startswith('#'): k = re.search(r"\b" + c + r"\s*=\s*'(#[0-9A-Fa-f]{6})'", src_js); c = k.group(1) if k else '#FFC62B'
    sec = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
    return dict(id=i, code=s['code'], series=s['series'], title=s['title'], verdict=s['verdict'], sec=round(sec), bg=c, fg='#15130f' if lum(c) > .45 else '#ffffff', caption=s['caption'], hashtags=s['hashtags'] if isinstance(s['hashtags'], str) else ' '.join(s['hashtags']))
with cf.ThreadPoolExecutor(2) as ex: F = sorted(ex.map(one, ids), key=lambda f: [int(x) for x in f['code'].split('.')])
open(f'{out}/films.json', 'w').write('[\n' + ',\n'.join(json.dumps(f, ensure_ascii=False) for f in F) + '\n]\n'); print(len(F), 'films', sum(os.path.getsize(f'{out}/v/{f["id"]}.mp4') for f in F) // 10**6, 'MB')
