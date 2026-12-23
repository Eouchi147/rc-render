"""check.py <film>...: fetch every take of each film (KINOFORGE releases rc-voices, rc-voices-2 ..., or the takes
committed to a branch: KEEP=<kinoforge checkout> or VOICE_BRANCH=<branch>; those win over a release), word-check it, and pick the best one:
writes films/<id>/voice.txt and films/<id>/timeline.json (real word times for the stills). Read every "script -> heard" line:
numbers and British spellings differ harmlessly; a wrong name or a changed word needs "say_as" in script.json and a new take.
Force a take with <film>:<label>, e.g. otzi:d2. "replace" respellings show up as differences too."""
import concurrent.futures as cf, json, os, re, shutil, subprocess, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); T = 'social/busier-stories/rc/takes'
sys.path.insert(0, os.path.join(S, 'tools')); import rel; os.environ['GH_REPO'] = 'Eouchi147/kinoforge'
def sh(*a): return subprocess.run(a, capture_output=True, text=True)
names = rel.assets('rc-voices'); url = {n: a['url'] for n, a in names.items()}; kept, sha = {}, os.environ.get('VOICE_BRANCH')
if os.environ.get('KEEP'): K = os.environ['KEEP']; sha = sh('git', '-C', K, 'log', '-1', '--format=%H', '--', T).stdout.strip(); kept = {n: f'{K}/{T}/{n}' for n in os.listdir(f'{K}/{T}')}
elif sha: kept = {n: None for n in sh('gh', 'api', f'repos/Eouchi147/kinoforge/contents/{T}?ref={sha}', '-q', '.[]|.name').stdout.split('\n') if '__' in n}
new = {n.split('__')[0] for n in kept}; names = {n: a for n, a in names.items() if n.split('__')[0] not in new} | kept
url.update({n: f'https://raw.githubusercontent.com/Eouchi147/kinoforge/{sha}/{T}/{n}' for n in kept})
def one(job):
    i, n = job; lab = n.rsplit('.', 1)[0].split('__')[1]; d = f'/tmp/chk/{i}-{lab}'; os.makedirs(d, exist_ok=True); shutil.copy(f'{S}/films/{i}/script.json', d); f = f'{d}/{n}'
    if n not in kept: rel.fetch(names[n], f)
    elif kept[n]: shutil.copy(kept[n], f)
    else: subprocess.run(['curl', '-fsSL', '--retry', '4', '-o', f, url[n]], check=True)
    r = sh('python3', f'{S}/align.py', d, '--model', '/tmp/asr/m', '--audio', f); m = re.search(r'(\d+)% of the spoken', r.stdout)
    return i, lab, n, int(m[1]) if m else 0, [l.strip() for l in r.stdout.split('\n') if 'script:' in l], d, r.stderr[-300:] if not m else ''
want = dict((a.split(':') + [None])[:2] for a in sys.argv[1:]); jobs = [(i, n) for i in want for n in names if n.startswith(i + '__') and n.endswith(('.mp3', '.wav'))]
with cf.ThreadPoolExecutor(3) as ex: R = list(ex.map(one, jobs))
for i, force in want.items():
    rs = [r for r in R if r[0] == i]
    if not rs: print('==', i, 'NO TAKES YET'); continue
    best = next((r for r in rs if r[1] == force), None) or max(rs, key=lambda r: r[3])
    for r in rs: print('==', i, r[1], f'{r[3]}%', '<- picked' if r is best else '', r[6]); [print('    ', x) for x in r[4]]
    if best[3] >= 70: open(f'{S}/films/{i}/voice.txt', 'w').write(url[best[2]] + '\n'); shutil.copy(best[5] + '/timeline.json', f'{S}/films/{i}/timeline.json'); shutil.copy(best[5] + '/voice.wav', f'/tmp/chk/{i}.wav'); print('   ', json.load(open(best[5] + '/timeline.json'))['duration'], 's')
