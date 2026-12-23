"""takes_dir.py <folder of takes> <film>[:<label>]...: word-check takes kept as files (<film>__<label>.mp3) instead of in the release rc-voices.
The folder is a branch checkout of kinoforge, social/busier-stories/rc/takes; run git pull there first. Picks the best take and writes
films/<id>/voice.txt (its raw address on that branch) and timeline.json, like tools/check.py does for the release."""
import glob, json, os, re, shutil, subprocess, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); D = os.path.abspath(sys.argv[1])
def sh(*a): return subprocess.run(a, capture_output=True, text=True).stdout.strip()
top = sh('git', '-C', D, 'rev-parse', '--show-toplevel'); BASE = f"https://raw.githubusercontent.com/Eouchi147/kinoforge/{sh('git', '-C', D, 'branch', '--show-current')}/{os.path.relpath(D, top)}/"
for i, force in ((a.split(':') + [None])[:2] for a in sys.argv[2:]):
    R = []
    for f in sorted(glob.glob(f'{D}/{i}__*')):
        n = os.path.basename(f); lab = n.rsplit('.', 1)[0].split('__')[1]; d = f'/tmp/chk/{i}-{lab}'; os.makedirs(d, exist_ok=True); shutil.copy(f'{S}/films/{i}/script.json', d); shutil.copy(f, d)
        r = sh('python3', f'{S}/align.py', d, '--model', '/tmp/asr/m', '--audio', f'{d}/{n}'); m = re.search(r'(\d+)% of the spoken', r)
        R.append((int(m[1]) if m else 0, lab, n, d, [l.strip() for l in r.split('\n') if 'script:' in l]))
    if not R: print('==', i, 'NO TAKES YET'); continue
    best = next((r for r in R if r[1] == force), None) or max(R, key=lambda r: r[0])
    for r in R: print('==', i, r[1], f'{r[0]}%', '<- picked' if r is best else ''); [print('    ', x) for x in r[4]]
    if best[0] < 70: continue
    open(f'{S}/films/{i}/voice.txt', 'w').write(BASE + best[2] + '\n'); shutil.copy(best[3] + '/timeline.json', f'{S}/films/{i}/timeline.json'); shutil.copy(best[3] + '/voice.wav', f'/tmp/chk/{i}.wav'); print('   ', json.load(open(best[3] + '/timeline.json'))['duration'], 's')
