import json,re,sys,urllib.request,time
sys.path.insert(0,'shorts')
import scripts
for id,f in scripts.F.items():
    for d in re.findall(r'doi:([^)\s]+)',f['sources']):
        try: m=json.load(urllib.request.urlopen('https://api.crossref.org/works/'+d,timeout=30))['message']; print('DOI',id,d,'|',m['title'][0],'|',m['author'][0]['family'],'|',(m.get('container-title') or [''])[0],m['issued']['date-parts'][0], '|', re.sub('<[^>]+>','',m.get('abstract',''))[:900].replace('\n',' '))
        except Exception as e: print('DOI',id,d,'FAILED',e)
        time.sleep(.5)
for d in ('10.1007/s11457-026-09532-3',):
    m=json.load(urllib.request.urlopen('https://api.crossref.org/works/'+d,timeout=30))['message']; print('DOI wreck',d,m['title'],[a.get('family') for a in m['author']],re.sub('<[^>]+>','',m.get('abstract',''))[:1500].replace('\n',' '))
