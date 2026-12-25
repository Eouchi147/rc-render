"""fetch.py <film dir> <out dir>: the voice takes of one film, one file a part, from KINOFORGE (public): first its branch, then the release
rc-voices, which is full (GitHub: 1,000 files). The newest take of a part wins, because a part is only voiced again when the last take was wrong; films/<id>/takes.json {"p03": "d1"} overrules that. Stops if a part has none."""
import concurrent.futures as cf, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import parts
d, out = sys.argv[1:3]; s = json.load(open(d + '/script.json', encoding='utf-8')); os.makedirs(out, exist_ok=True); R = 'repos/Eouchi147/kinoforge/releases'
want = json.load(open(d + '/takes.json')) if os.path.exists(d + '/takes.json') else {}
gh = lambda p, q: subprocess.run(['gh', 'api', p, '-q', q], capture_output=True, text=True, check=True).stdout.split('\n')
rid, A = gh(R + '/tags/rc-voices', '.id')[0], []
for p in range(1, 11):
    t = [x.split('\t') + ['https://github.com/Eouchi147/kinoforge/releases/download/rc-voices/' + x.split('\t')[0]] for x in gh(f'{R}/{rid}/assets?per_page=100&page={p}', '.[]|[.name,.updated_at]|@tsv') if x]; A += t
    if len(t) < 100: break
B = 'claude/project-thread-7fu5d3'; K = 'social/busier-stories/rc/takes'; sha = gh(f'repos/Eouchi147/kinoforge/commits/{B}', '.sha')[0]      # a take on the branch is newer than any in the release
A += [[f, '9', f'https://raw.githubusercontent.com/Eouchi147/kinoforge/{sha}/{K}/{f}'] for f in gh(f'repos/Eouchi147/kinoforge/git/trees/{sha}?recursive=1', f'.tree[]|select(.path|startswith("{K}/lf-"))|.path|split("/")|last') if f]
B2 = 'claude/project-thread-kzr0ky'; sha = gh(f'repos/Eouchi147/kinoforge/commits/{B2}', '.sha')[0]      # the pyramid rule of 25 Dec 2026: takes with a sentence cut or voiced again, newer than all others
A += [[f, '99', f'https://raw.githubusercontent.com/Eouchi147/kinoforge/{sha}/{K}/{f}'] for f in gh(f'repos/Eouchi147/kinoforge/git/trees/{sha}?recursive=1', f'.tree[]|select(.path|startswith("{K}/lf-"))|.path|split("/")|last') if f]
pick, gone = [], []
for p in parts(s):
    c = [a for a in A if a[0].startswith(p['id'] + '__')]; w = want.get(p['id'][-3:]); c = [a for a in c if a[0].rsplit('.', 1)[0].endswith('__' + w)] if w else c
    pick.append(max(c, key=lambda a: a[1])) if c else gone.append(p['id'])
if gone: raise SystemExit('NO TAKE YET: ' + ' '.join(gone))
def get(a): subprocess.run(['curl', '-fsSL', '--retry', '5', '--retry-all-errors', '-o', f'{out}/{a[0]}', a[2]], check=True)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(get, pick))
print(len(pick), 'parts'); [print(' ', *a) for a in pick]
