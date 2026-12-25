"""review.py <out folder> [--films <folder of finished mp4 and timeline.json>] [--thumbs <folder>] [--stills <folder>]: the review page for the long films.
One Artifact holds at most 256 MB, so the films go on three pages of seven: <out folder>/p1, p2 and p3, linked by review_pages.json.
A film whose mp4 is in the films folder plays as a small copy (under 32 MB); the others show thumbnail and stills. YouTube text = description, chapters, sources, picture credits."""
import argparse, json, os, re, shutil, subprocess
L = os.path.dirname(os.path.abspath(__file__)); a = argparse.ArgumentParser(); a.add_argument('out'); a.add_argument('--films', default='/tmp/fin'); a.add_argument('--thumbs', default='/tmp/th/t'); a.add_argument('--stills', default='/tmp/ov'); a = a.parse_args()
for d in 'tsv': os.makedirs(f'{a.out}/{d}', exist_ok=True)
shutil.copy(f'{L}/review.html', f'{a.out}/index.html'); F = []; ff = ['ffmpeg', '-v', 'error', '-y']
clock = lambda s: f'{int(s) // 60}:{int(s) % 60:02d}'
for t in json.load(open(f'{L}/topics.json'))['films']:
    i = t['id']; s = json.load(open(f'{L}/films/{i}/script.json')); src, v = f'{a.films}/{i}.mp4', f'{a.out}/v/{i}.mp4'; real = f'{a.films}/{i}.timeline.json'; done = os.path.exists(src) and os.path.exists(real); sec = 0
    subprocess.run(['convert', f'{a.thumbs}/{i}.png', '-resize', '1280x720', '-quality', '86', f'{a.out}/t/{i}.jpg'], check=True)
    if not os.path.exists(f'{a.out}/s/{i}.jpg'):
        n = sorted(x for x in os.listdir(f'{a.stills}/{i}') if x.endswith('.jpg')); pick = [n[round(len(n) * k)] for k in (.06, .22, .38, .54, .7, .84)]
        subprocess.run(['montage', *[f'{a.stills}/{i}/{x}' for x in pick], '-tile', '3x2', '-geometry', '400x225+2+2', '-background', 'none', '-quality', '82', f'{a.out}/s/{i}.jpg'], check=True)
    d = s['description'].strip(); chap = '(added after the render)'
    if done:
        if not os.path.exists(v) or os.path.getmtime(v) < os.path.getmtime(src): subprocess.run(ff + ['-i', src, '-vf', 'scale=1280:-2', '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-maxrate', f'{int(28e6 * 8 / json.load(open(real))["duration"] / 1000) - 70}k', '-bufsize', '3M', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', v], check=True)
        sec = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
        chap = '\n'.join(f"{clock(c['start'])} {c['title']}" for c in json.load(open(real))['chapters'])
    cred = json.load(open(f'{L}/../pics/{i}/credits.json')); names = sorted({c['credit'] for c in cred.values()}, key=str.lower)
    if '{chapters}' not in d: d += '\n\nChapters\n{chapters}'
    yt = d.replace('{chapters}', chap) + ('' if re.search(r'^Sources', d, re.M) else '\n\nSources\n' + '\n'.join(s['sources']))
    yt += '\n\nPictures\n' + '; '.join(names) + '\n\n' + s['hashtags']
    assert len(yt) <= 5000 or print(i, 'YouTube text is', len(yt), 'characters, over 5,000') is None
    assert not re.search(r'[<>]', yt), i + ': YouTube refuses < and >'
    F.append(dict(id=i, code=s['code'], yt_title=s['yt_title'], lead=s['claim'], sec=round(sec), ready=done, ledger=s['ledger'], youtube=yt, pin=s['comment_prompt'], caption=s['caption'] + '\n\n' + s['hashtags'], sources='\n'.join(s['sources'])))
F.sort(key=lambda f: f['code']); open(f'{a.out}/films.json', 'w').write('[\n' + ',\n'.join(json.dumps(f, ensure_ascii=False) for f in F) + '\n]\n')
print(len(F), 'films,', sum(f['ready'] for f in F), 'ready; YouTube text up to', max(len(f['youtube']) for f in F))
pages = json.load(open(f'{L}/review_pages.json')); size = -(-len(F) // len(pages))
for k, url in enumerate(pages):
    d, part = f'{a.out}/p{k + 1}', F[k * size:(k + 1) * size]; shutil.rmtree(d, ignore_errors=True)
    for x in 'tsv': os.makedirs(f'{d}/{x}')
    for f in part:
        for x in [f"t/{f['id']}.jpg", f"s/{f['id']}.jpg"] + ([f"v/{f['id']}.mp4"] if f['ready'] else []): shutil.copy(f'{a.out}/{x}', f'{d}/{x}')
    shutil.copy(f'{a.out}/index.html', d); open(f'{d}/films.json', 'w').write('[\n' + ',\n'.join(json.dumps(f, ensure_ascii=False) for f in part) + '\n]\n')
    json.dump(dict(here=k, list=[dict(name=f"{F[j * size]['code']} to {F[min(len(F), (j + 1) * size) - 1]['code']}", url=u) for j, u in enumerate(pages)]), open(f'{d}/parts.json', 'w'))
