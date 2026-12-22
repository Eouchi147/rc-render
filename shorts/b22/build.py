"""python3 build.py [id ...]: run every s_*.py, check the rules, write films/<id>/script.json and a stand-in timeline, print lengths."""
import glob, importlib.util, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import lib
sys.path.insert(0, os.path.join(lib.HERE, "..")); import provisional
for p in sorted(glob.glob(os.path.join(lib.HERE, "s_*.py"))):
    s = importlib.util.spec_from_file_location(os.path.basename(p)[:-3], p); m = importlib.util.module_from_spec(s)
    try: s.loader.exec_module(m)
    except Exception as ex: lib.ERR.append(f"{os.path.basename(p)}: {type(ex).__name__}: {ex}")
old = set()
try:
    plan = json.load(open(os.path.join(lib.HERE, "catalogue.json"))); old = set(plan)
except Exception: pass
want = set(sys.argv[1:])
for id, f in sorted(lib.F.items(), key=lambda kv: kv[1]["code"]):
    if id in old: lib.ERR.append(f"{id}: an existing film already has this id")
    if want and id not in want: continue
    w = f.pop("_words"); d = os.path.join(lib.FILMS, id); os.makedirs(d, exist_ok=True)
    json.dump(f, open(os.path.join(d, "script.json"), "w"), indent=1, ensure_ascii=False)
    tl = provisional.build(f)
    if not os.path.exists(os.path.join(d, "voice.txt")): json.dump(tl, open(os.path.join(d, "timeline.json"), "w"))
    print(f["code"], id.ljust(30), f["narrator"], f["mood"].ljust(6), f["verdict"].ljust(18), w, "words", f"{tl['duration']:.0f} s stand-in", "" if os.path.exists(os.path.join(d, "film.js")) else "  (no film.js yet)")
print(len(lib.F), "films;", len(lib.ERR), "errors"); [print("  ERROR", x) for x in lib.ERR]; sys.exit(1 if lib.ERR else 0)
