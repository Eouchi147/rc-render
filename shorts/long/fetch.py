"""fetch.py <film dir> <out dir>: the voice takes of one film, one file a part, from KINOFORGE's release rc-voices (public). The newest take of a part
wins, because a part is only voiced again when the last take was wrong; films/<id>/takes.json {"p03": "d1"} overrules that. Stops if a part has none."""
import concurrent.futures as cf, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import parts
d, out = sys.argv[1:3]; s = json.load(open(d + '/script.json', encoding='utf-8')); os.makedirs(out, exist_ok=True); R = 'repos/Eouchi147/kinoforge/releases'
want = json.load(open(d + '/takes.json')) if os.path.exists(d + '/takes.json') else {}
gh = lambda p, q: subprocess.run(['gh', 'api', p, '-q', q], capture_output=True, text=True, check=True).stdout.split('\n')
rid, A = gh(R + '/tags/rc-voices', '.id')[0], []
for p in range(1, 101):
    t = [x.split('\t') for x in gh(f'{R}/{rid}/assets?per_page=100&page={p}', '.[]|[.name,.updated_at]|@tsv') if x]; A += t
    if len(t) < 100: break
pick, gone = [], []
for p in parts(s):
    c = [a for a in A if a[0].startswith(p['id'] + '__')]; w = want.get(p['id'][-3:]); c = [a for a in c if a[0].rsplit('.', 1)[0].endswith('__' + w)] if w else c
    pick.append(max(c, key=lambda a: a[1])) if c else gone.append(p['id'])
if gone: raise SystemExit('NO TAKE YET: ' + ' '.join(gone))
def get(a): subprocess.run(['curl', '-fsSL', '--retry', '5', '--retry-all-errors', '-o', f'{out}/{a[0]}', 'https://github.com/Eouchi147/kinoforge/releases/download/rc-voices/' + a[0]], check=True)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(get, pick))
print(len(pick), 'parts'); [print(' ', *a) for a in pick]
