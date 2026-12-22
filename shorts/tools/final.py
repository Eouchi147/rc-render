"""final.py <film>...: fetch the finished films from the draft release rc-shorts to /tmp/fin and check each one: length (3 to 90 s), size
(under 300 MB), loudness (about -14 LUFS), a contact sheet (/tmp/fin/s_<film>.png, ten moments), and whether the voice is still clear in the mix
(the recogniser hears the mix and the bare voice; every difference is printed)."""
import concurrent.futures as cf, difflib, json, os, re, subprocess, sys
os.makedirs('/tmp/fin', exist_ok=True); os.chdir('/tmp/fin'); sh = lambda *a: subprocess.run(a, capture_output=True, text=True); A = {}
rid = [l.split('\t')[1] for l in sh('gh', 'api', 'repos/Eouchi147/rc-render/releases?per_page=100', '-q', '.[]|[.name,.id]|@tsv').stdout.split('\n') if l.startswith('rc-shorts\t')][0]
for p in range(1, 11):
    t = sh('gh', 'api', f'repos/Eouchi147/rc-render/releases/{rid}/assets?per_page=100&page={p}', '-q', '.[]|[.name,.id]|@tsv').stdout.split('\n')[:-1]; A.update(x.split('\t') for x in t)
    if len(t) < 100: break
def one(i):
    if i + '.mp4' not in A: return i + ' NOT RENDERED YET'
    f = i + '.mp4'; open(f, 'wb').write(subprocess.run(['gh', 'api', '-H', 'Accept: application/octet-stream', f'repos/Eouchi147/rc-render/releases/assets/{A[f]}'], capture_output=True).stdout)
    d = float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f).stdout); e = sh('ffmpeg', '-nostats', '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-').stderr
    for k in range(10): sh('ffmpeg', '-v', 'error', '-y', '-ss', str((k + .5) * d / 10), '-i', f, '-frames:v', '1', '-vf', 'scale=190:-2', f'{i}_{k}.png')
    sh('ffmpeg', '-v', 'error', '-y', '-i', i + '_%d.png', '-vf', 'tile=10x1:padding=4', '-frames:v', '1', f's_{i}.png'); mb = os.path.getsize(f) / 1e6; lufs = re.findall(r'I:\s+(-[\d.]+)', e)[-1]
    return f"{i}: {d:.1f} s, {mb:.0f} MB, {lufs} LUFS" + ('' if 3 <= d <= 90 and mb < 300 and -16.5 < float(lufs) < -12.5 else '   <- OUT OF RANGE')
with cf.ThreadPoolExecutor(4) as ex: print('\n'.join(ex.map(one, sys.argv[1:])))
import numpy as np, sherpa_onnx
M = '/tmp/asr/m'; rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f'{M}/encoder.int8.onnx', decoder=f'{M}/decoder.int8.onnx', joiner=f'{M}/joiner.int8.onnx', tokens=f'{M}/tokens.txt', model_type='nemo_transducer', num_threads=4)
def hear(p):
    s = rec.create_stream(); s.accept_waveform(16000, np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768)
    rec.decode_stream(s); return re.sub(r'[^a-z0-9 ]', '', s.result.text.lower()).split()
for i in sys.argv[1:]:
    if os.path.exists(f'/tmp/chk/{i}.wav') and os.path.exists(i + '.mp4'):
        a, b = hear(f'/tmp/chk/{i}.wav'), hear(i + '.mp4'); m = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
        print(i, f'voice in the mix {m.ratio():.0%}', [(' '.join(a[p:q]), ' '.join(b[u:v])) for t, p, q, u, v in m.get_opcodes() if t != 'equal'], flush=True)
