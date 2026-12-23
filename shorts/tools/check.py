"""check.py <film>...: fetch every take of each film (KINOFORGE release rc-voices), word-check it, and pick the best one:
writes films/<id>/voice.txt and films/<id>/timeline.json (real word times for the stills). Read every "script -> heard" line:
numbers and British spellings differ harmlessly; a wrong name or a changed word needs "say_as" in script.json and a new take.
Force a take with <film>:<label>, e.g. otzi:d2. "replace" respellings show up as differences too."""
import concurrent.futures as cf, json, os, re, shutil, subprocess, sys
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); BASE = 'https://github.com/Eouchi147/kinoforge/releases/download/rc-voices/'
def sh(*a): return subprocess.run(a, capture_output=True, text=True)
rid = sh('gh', 'api', 'repos/Eouchi147/kinoforge/releases/tags/rc-voices', '-q', '.id').stdout.strip(); names = {}
for p in range(1, 11):
    t = sh('gh', 'api', f'repos/Eouchi147/kinoforge/releases/{rid}/assets?per_page=100&page={p}', '-q', '.[]|[.id,.name]|@tsv').stdout.split('\n')[:-1]
    names.update({x.split('\t')[1]: x.split('\t')[0] for x in t})
    if len(t) < 100: break
BR = os.environ.get('VOICE_BRANCH', 'claude/project-thread-dlfpks'); RAW = f'https://raw.githubusercontent.com/Eouchi147/kinoforge/{BR}/social/busier-stories/rc/takes/'
# rc-voices is full (GitHub allows 1,000 files a release): newer takes are kept in the KINOFORGE branch itself, and win over an old take of the same film
kept = [x for x in sh('gh', 'api', f'repos/Eouchi147/kinoforge/contents/social/busier-stories/rc/takes?ref={BR}', '-q', '.[]|.name').stdout.split('\n') if '__' in x]
new = {n.split('__')[0] for n in kept}; names = {n: k for n, k in names.items() if n.split('__')[0] not in new}; names.update({n: RAW + n for n in kept})
def one(job):
    i, n = job; lab = n.rsplit('.', 1)[0].split('__')[1]; d = f'/tmp/chk/{i}-{lab}'; os.makedirs(d, exist_ok=True); shutil.copy(f'{S}/films/{i}/script.json', d); f = f'{d}/{n}'
    if names[n].startswith('http'): subprocess.run(['curl', '-fsSL', '--retry', '4', '-o', f, names[n]])
    else:
      with open(f, 'wb') as o: subprocess.run(['gh', 'api', '-H', 'Accept: application/octet-stream', f'repos/Eouchi147/kinoforge/releases/assets/{names[n]}'], stdout=o)
    r = sh('python3', f'{S}/align.py', d, '--model', '/tmp/asr/m', '--audio', f); m = re.search(r'(\d+)% of the spoken', r.stdout)
    return i, lab, n, int(m[1]) if m else 0, [l.strip() for l in r.stdout.split('\n') if 'script:' in l], d, r.stderr[-300:] if not m else ''
want = dict((a.split(':') + [None])[:2] for a in sys.argv[1:]); jobs = [(i, n) for i in want for n in names if n.startswith(i + '__') and n.endswith(('.mp3', '.wav'))]
with cf.ThreadPoolExecutor(3) as ex: R = list(ex.map(one, jobs))
for i, force in want.items():
    rs = [r for r in R if r[0] == i]
    if not rs: print('==', i, 'NO TAKES YET'); continue
    best = next((r for r in rs if r[1] == force), None) or max(rs, key=lambda r: r[3])
    for r in rs: print('==', i, r[1], f'{r[3]}%', '<- picked' if r is best else '', r[6]); [print('    ', x) for x in r[4]]
    if best[3] >= 70: open(f'{S}/films/{i}/voice.txt', 'w').write((names[best[2]] if names[best[2]].startswith('http') else BASE + best[2]) + '\n'); shutil.copy(best[5] + '/timeline.json', f'{S}/films/{i}/timeline.json'); shutil.copy(best[5] + '/voice.wav', f'/tmp/chk/{i}.wav'); print('   ', json.load(open(best[5] + '/timeline.json'))['duration'], 's')
