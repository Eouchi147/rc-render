"""Voice takes with the owner's picked narrators (narrators.json) through OpenRouter. Free models only: a model id that
does not end in ":free" is refused, and every request carries a price cap of zero.
    python3 say.py job.json outdir
job.json: {"release": "rc-voices", "models": true, "takes": [{"out": "troy_f_1", "narrator": "f", "text": "..."}]}
The key comes from the environment (a GitHub secret); it is never printed or written."""
import base64, json, os, re, subprocess, sys, time, urllib.request, urllib.error

API, KEY = 'https://openrouter.ai/api/v1', os.environ.get('OPENROUTER_API_KEY', '')
HERE = os.path.dirname(os.path.abspath(__file__))
job, out = json.load(open(sys.argv[1])), sys.argv[2]
os.makedirs(out, exist_ok=True)
N = json.load(open(os.path.join(HERE, 'narrators.json')))
print('key present:', bool(KEY), flush=True)


def call(path, body=None, timeout=300):
    q = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None,
                               headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=timeout) as r:
            return r.status, r.headers.get('Content-Type', ''), r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('Content-Type', ''), e.read()
    except Exception as e:
        return 0, '', str(e).encode()


def clean(raw):                       # an error body may carry the account's id: keep it out of public logs
    return re.sub(r'"user_id"\s*:\s*"[^"]*"', '"user_id":"(removed)"', raw[:400].decode('utf-8', 'replace'))


if job.get('models'):
    st, ct, raw = call('/models?output_modalities=speech', timeout=60)
    ms = json.loads(raw).get('data', []) if st == 200 else []
    print('speech models listed:', len(ms), st)
    for m in ms:
        if m.get('id', '').endswith(':free'):
            print('  free:', m['id'], '|', (m.get('description') or '')[:200].replace('\n', ' '), '|', json.dumps(m.get('supported_voices'))[:900])
bad, log = 0, []
for t in job.get('takes', []):
    n = dict(N[t['narrator']])
    if not n['model'].endswith(':free'):
        raise SystemExit('refused: not a free model: ' + n['model'])
    fmt = n.get('format', 'mp3')
    body = {'model': n['model'], 'input': t['text'], 'response_format': fmt, 'provider': {'max_price': {'prompt': 0, 'completion': 0}}}
    if n.get('voice'):
        body['voice'] = n['voice']
    if n.get('ref_audio'):
        clip = base64.b64encode(open(os.path.join(HERE, n['ref_audio']), 'rb').read()).decode()
        body['input_references'] = [{'type': 'input_audio', 'input_audio': {'data': 'data:audio/mpeg;base64,' + clip}}, {'type': 'text', 'text': n['ref_text']}]
    for k in range(5):
        t0 = time.time(); st, ct, raw = call('/audio/speech', body)
        if st == 200 and len(raw) > 2000 and 'json' not in ct:
            break
        print('retry', t['out'], st, clean(raw), flush=True)
        if st in (400, 401, 402, 403, 404) or not KEY:
            break
        time.sleep(8 * (k + 1))
    rec = {'out': t['out'], 'status': st, 'secs': round(time.time() - t0, 1)}
    if st == 200 and len(raw) > 2000 and 'json' not in ct:
        p = os.path.join(out, t['out'] + '.flac')
        inp = ['-f', 's16le', '-ar', str(n.get('pcm_rate', 24000)), '-ac', '1'] if fmt == 'pcm' else []
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', *inp, '-i', 'pipe:0', '-ac', '1', p], input=raw, check=True)
        rec['dur'] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
    else:
        rec['error'] = clean(raw); bad += 1
    log.append(rec); print(rec, flush=True)
json.dump(log, open(os.path.join(out, os.path.basename(sys.argv[1]).replace('.json', '') + '_log.json'), 'w'), indent=1)
sys.exit(1 if bad and bad == len(job.get('takes', [])) else 0)
