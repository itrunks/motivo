import json,hashlib,urllib.request
from pathlib import Path
from validate_identity_normalization import normalize
root=Path(__file__).resolve().parents[1]/'research/india'
def read(p): return json.loads((root/p).read_text())
r=read('extended-name-candidates.json')
with urllib.request.urlopen('https://raw.githubusercontent.com/vehiclesdb/vehiclesdb/v2026.11.16/dist/vehicles.min.json',timeout=30) as f: raw=f.read(2000001)
assert len(raw)<=2000000
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==r['sourceBlob']
d=json.loads(raw)
assert d['v']=='2026.11.16'
makes={m[0]:m[1] for m in d['makes']}
rows=[]
for x in read('identity-normalization-candidates.json')['rows']:
    if x['status']!='unmatched': continue
    c=[dict(make=makes[m[0]],makeId=m[0],model=m[2],modelId=m[1],rule='manufacturer_name_candidate') for m in d['models'] if m[3]=='car' and normalize(m[2])==normalize(x['model']) and r['aliases'].get(x['brand'])==makes[m[0]]]
    rows.append(dict(id=x['id'],brand=x['brand'],model=x['model'],candidates=c,indiaSpecifications=None,publicationStatus='quarantined'))
assert rows==r['rows'] and len(rows)==112
assert len({x['id'] for x in rows})==112
assert sum(bool(x['candidates']) for x in rows)==8
assert r['publicationApproved'] is False
assert r['counts']==dict(analyzed=112,newCandidates=8,remaining=104,exact=131,allCandidates=16)
print('112 rows reproduced; 8 candidates; zero promotions')
