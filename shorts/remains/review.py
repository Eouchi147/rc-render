"""review.py <out folder>: the private review page of What Remains. Films already fetched by tools/final.py to /tmp/fin get a small copy (v/); the
others show their pictures only. Pictures (p/) come from remains/stills.mjs. Publish the folder as a private page; nothing here is public."""
import concurrent.futures as cf, glob, json, os, shutil, subprocess, sys
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = sys.argv[1]; os.makedirs(out + '/v', exist_ok=True); shutil.copy(S + '/remains/review/index.html', out)
def one(p):
    s = json.load(open(p)); i = s['id']; src, v = f'/tmp/fin/{i}.mp4', f'{out}/v/{i}.mp4'; sec = 0
    if os.path.exists(src):
        if not os.path.exists(v) or os.path.getmtime(v) < os.path.getmtime(src):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '2', '-i', src, '-vf', 'scale=480:-2,fps=24', '-c:v', 'libx264', '-preset', 'fast', '-crf', '28', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', v], check=True)
        sec = round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout))
    h = s['hashtags']; return dict(id=i, code=s['code'], title=s['title'], verdict=s['verdict'], ready=os.path.exists(v), sec=sec, what=s['remains']['what'], where=s['remains']['where'], caption=s['caption'], hashtags=h if isinstance(h, str) else ' '.join(h), sources=s['sources'] if isinstance(s['sources'], list) else s['sources'].split(' · '))
with cf.ThreadPoolExecutor(2) as ex: F = sorted(ex.map(one, glob.glob(S + '/films/wr-*/script.json')), key=lambda f: f['code'])
open(out + '/films.json', 'w').write('[\n' + ',\n'.join(json.dumps(f, ensure_ascii=False) for f in F) + '\n]\n'); print(len(F), 'films,', sum(f['ready'] for f in F), 'ready')
