import json,re,sys,urllib.request,time
sys.path.insert(0,'shorts')
import glob
F={p.split('/')[-2]:json.load(open(p)) for p in glob.glob('shorts/films/*/script.json')}
ONLY=[l.strip() for l in open('research/doi_check.txt')] if __import__('os').path.exists('research/doi_check.txt') else []
for id,f in F.items():
    if ONLY and id not in ONLY: continue
    for d in re.findall(r'doi:([^)\s]+)',f['sources']):
        try: m=json.load(urllib.request.urlopen('https://api.crossref.org/works/'+d,timeout=30))['message']; print('DOI',id,d,'|',m['title'][0],'|',m['author'][0]['family'],'|',(m.get('container-title') or [''])[0],m['issued']['date-parts'][0], '|', re.sub('<[^>]+>','',m.get('abstract',''))[:900].replace('\n',' '))
        except Exception as e: print('DOI',id,d,'FAILED',e)
        time.sleep(.5)
