import glob, json
from lib import *
fs = sorted((json.load(open(p)) for p in glob.glob(f'{S}/films/*/script.json')), key=lambda f: float(f['code'].split('.')[1]) if f.get('code', '').startswith('19.') else -1)
bad = 0; k = 0
for f in fs:
    if not f.get('code', '').startswith('19.') or f['id'] == 'x19-demo': continue
    k += 1; w, e = lint(f); bad += bool(e)
    if e: print(f['code'], f['id'], w, '|', '; '.join(e))
print(k, 'films,', bad, 'with faults')
