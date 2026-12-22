"""review.py <out folder>: the review page for all 100 Lost Worlds films. Films that final.py fetched to /tmp/fin play as small copies;
the others show their opening frame until they are rendered. Posters come from /tmp/post/<id>.jpg (a still at 1.7 s) or from the finished film."""
import base64, concurrent.futures as cf, json, os, re, shutil, subprocess, sys
L = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(L); out = sys.argv[1]
for d in ('v', 'p'): os.makedirs(f'{out}/{d}', exist_ok=True)
shutil.copy(f'{L}/review.html', f'{out}/index.html'); ff = ['ffmpeg', '-v', 'error', '-y', '-threads', '2']
def one(x):
    i = x['id']; src, v, p = f'/tmp/fin/{i}.mp4', f'{out}/v/{i}.mp4', f'{out}/p/{i}.jpg'; done = os.path.exists(src); sec = 0
    if done:
        if not os.path.exists(v) or os.path.getmtime(v) < os.path.getmtime(src):
            subprocess.run(ff + ['-i', src, '-vf', 'scale=432:-2,fps=24', '-c:v', 'libx264', '-preset', 'fast', '-crf', '29', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', v], check=True)
            subprocess.run(ff + ['-ss', '1.7', '-i', src, '-frames:v', '1', '-vf', 'scale=432:-2', '-q:v', '5', p], check=True)
        sec = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
    elif not os.path.exists(p): shutil.copy(f'/tmp/post/{i}.jpg', p)
    s = json.load(open(f'{S}/films/{i}/script.json'))
    return dict(id=i, code=s['code'], series=s['series'], title=s['title'], verdict=s['verdict'], sec=round(sec), ready=done, caption=s['caption'], hashtags=s['hashtags'], sources=s['sources'])
with cf.ThreadPoolExecutor(2) as ex: F = list(ex.map(one, json.load(open(f'{L}/topics.json'))['films']))
open(f'{out}/films.json', 'w').write('[\n' + ',\n'.join(json.dumps(f, ensure_ascii=False) for f in F) + '\n]\n')
open(f'{out}/posters.json', 'w').write('{\n' + ',\n'.join(f'"{f["id"]}":"data:image/jpeg;base64,{base64.b64encode(open(out + "/p/" + f["id"] + ".jpg", "rb").read()).decode()}"' for f in F) + '\n}\n')  # one file instead of 100
print(len(F), 'films,', sum(f['ready'] for f in F), 'ready,', sum(os.path.getsize(f'{r}/{n}') for r, _, ns in os.walk(out) for n in ns) // 10**6, 'MB')
