import hashlib,json,urllib.request
from collections import Counter
from pathlib import Path
from validate_identity_normalization import candidate_rule
root=Path(__file__).resolve().parents[1]/'research/india'
def read(n): return json.loads((root/n).read_text())
report=read('identity-regeneration-report.json')
url='https://raw.githubusercontent.com/vehiclesdb/vehiclesdb/v2026.11.16/dist/vehicles.min.json'
with urllib.request.urlopen(url,timeout=30) as response:
    raw=response.read(2000001)
assert len(raw)<=2000000
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==report['sourceBlob']
d=json.loads(raw)
assert d['v']==report['version']
makes={x[0]:x[1] for x in d['makes']}
aliases={(r['inventoryMake'],r['sourceMake']) for r in read('manufacturer-alias-registry.json')['aliases']}
rows=[]
for x in read('combined-identity-mapping.json')['rows']:
    if x['group']!='neither': continue
    candidates=[]
    for m in d['models']:
        if m[3]!='car': continue
        rule=candidate_rule(x['brand'],x['model'],makes[m[0]],m[2],aliases)
        if rule: candidates.append(dict(make=makes[m[0]],makeId=m[0],model=m[2],modelId=m[1],rule=rule))
    rows.append(dict(id=x['id'],brand=x['brand'],model=x['model'],candidates=candidates,status='candidate' if len(candidates)==1 else 'ambiguous_candidate' if candidates else 'unmatched',indiaSpecifications=None,publicationStatus='quarantined'))
assert len(rows)==120
assert rows==read('identity-normalization-candidates.json')['rows']
assert Counter(r['brand'] for r in rows if r['status']=='unmatched')==report['unmatchedByBrand']
print('Pinned Git blob checksum verified; all 120 rows reproduced')
