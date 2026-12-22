"""pick.py picks.json: copy chosen pictures into pics/ with their credit lines, one credits.json per topic folder.
picks.json: {"titanic/bow": "titanic/3"}: picture 3 of topic titanic becomes pics/titanic/bow.jpg, used as ph('titanic/bow', ...).
Fetch a topic first: pick.py --get titanic pompeii  (from release rc-assets to /tmp/pics/<topic>; look at /tmp/pics/<topic>/sheet_<topic>.jpg)."""
import json, os, re, subprocess, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../pics')
if sys.argv[1] == '--get':
    rid = subprocess.run(['gh', 'api', 'repos/Eouchi147/rc-render/releases?per_page=100', '-q', '.[]|select(.name=="rc-assets" or .tag_name=="rc-assets")|.id'], capture_output=True, text=True).stdout.split()[0]; A = {}
    for p in range(1, 11):
        t = subprocess.run(['gh', 'api', f'repos/Eouchi147/rc-render/releases/{rid}/assets?per_page=100&page={p}', '-q', '.[]|[.name,.id]|@tsv'], capture_output=True, text=True).stdout.split('\n')[:-1]; A.update(x.split('\t') for x in t)
        if len(t) < 100: break
    for t in sys.argv[2:]:
        if f'pics_{t}.tgz' not in A: print(t, 'not there yet'); continue
        os.makedirs(f'/tmp/pics/{t}', exist_ok=True); b = subprocess.run(['gh', 'api', '-H', 'Accept: application/octet-stream', f"repos/Eouchi147/rc-render/releases/assets/{A[f'pics_{t}.tgz']}"], capture_output=True).stdout; subprocess.run(['tar', 'xz', '-C', f'/tmp/pics/{t}'], input=b, check=True); print(t, len(os.listdir(f'/tmp/pics/{t}/{t}')), 'pictures')
    sys.exit()
for name, src in json.load(open(sys.argv[1])).items():
    t, i = src.split('/'); m = json.load(open(f'/tmp/pics/{t}/meta_{t}.json'))[src]; d = f'{R}/{name}.jpg'; os.makedirs(os.path.dirname(d), exist_ok=True)
    subprocess.run(['convert', f'/tmp/pics/{t}/{t}/{i}.jpg', '-resize', '1700x1700>', '-quality', '84', d], check=True)
    a = re.sub(r'\s*(from .*|https?:.*|\(.*)$', '', m['author']).strip() or 'Wikimedia Commons'; a = 'Wikimedia Commons' if 'unknown' in a.lower() else a
    lic = 'public domain' if re.match('public|pd|no r', m['licence'], re.I) else m['licence']; c = os.path.join(os.path.dirname(d), 'credits.json'); C = json.load(open(c)) if os.path.exists(c) else {}
    C[name] = dict(credit=f'{a[:46]}, {lic}', title=m['title'], url=m['url'], licence=m['licence'], author=m['author']); json.dump(C, open(c, 'w'), indent=1, ensure_ascii=False); print(name, '|', C[name]['credit'], '|', m['title'])
