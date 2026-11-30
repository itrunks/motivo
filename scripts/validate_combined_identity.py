import json
from pathlib import Path
from collections import Counter,defaultdict
import re,sys
root=Path(__file__).resolve().parents[1]/'research/india'
def read(n): return json.loads((root/n).read_text())
def key(r): return (r['brand'],r['model'])
def norm(s): return ' '.join(s.lower().split())
a=read('stage3-dry-run-catalogue.json')['records']
b=read('vehiclesdb-identity-mapping.json')['rows']
inv=read('consolidated-inventory-2026-11-28.json')['models']
assert len(a)==len(b)==len(inv)==251
assert len({key(r) for r in a})==len({key(r) for r in b})==len({key(r) for r in inv})==251
assert {key(r) for r in a}=={key(r) for r in b}=={key(r) for r in inv}
idx={key(r):r for r in b}
rows=[]; counts=Counter(); qids=defaultdict(list); vids=defaultdict(list)
for x in a:
 y=idx[key(x)]; w=x['wikidata_research']; ids=w['matched_ids']; matches=y['matches']
 assert w['status'] in ('matched','ambiguous','unmatched')
 assert y['status'] in ('matched','ambiguous','unmatched')
 assert (len(ids)==1 if w['status']=='matched' else len(ids)>1 if w['status']=='ambiguous' else not ids)
 assert (len(matches)==1 if y['status']=='matched' else len(matches)>1 if y['status']=='ambiguous' else not matches)
 assert all(re.fullmatch(r'Q[1-9][0-9]*',i) for i in ids)
 assert all(norm(m['make'])==norm(x['brand']) and norm(m['model'])==norm(x['model']) for m in matches)
 assert x['publication_status']==y['publicationStatus']=='quarantined'
 assert y['indiaAvailability'] is None and y['indiaSpecifications'] is None
 assert all(f['value'] is None for f in x['fields'].values())
 wm=w['status']=='matched'; vm=y['status']=='matched'
 group='both' if wm and vm else 'wikidataOnly' if wm else 'vehiclesdbOnly' if vm else 'neither'
 counts[group]+=1
 if w['status']=='ambiguous': counts['ambiguousWikidata']+=1
 if wm: qids[ids[0]].append(x['id'])
 if vm: vids[(matches[0]['makeId'],matches[0]['modelId'])].append(x['id'])
 rows.append({'id':x['id'],'brand':x['brand'],'model':x['model'],'group':group,'wikidataStatus':w['status'],'wikidataIds':ids,'vehiclesdbStatus':y['status'],'vehiclesdbMatches':matches,'crossSourceEquivalence':'not_verified','indiaAvailability':None,'indiaSpecifications':None,'publicationStatus':'quarantined'})
collisions={'wikidata':[v for v in qids.values() if len(v)>1],'vehiclesdb':[v for v in vids.values() if len(v)>1]}
report={'counts':dict(counts),'uniqueMatched':counts['both']+counts['wikidataOnly']+counts['vehiclesdbOnly'],'collisions':collisions,'rows':rows,'publicationApproved':False}
assert report['uniqueMatched']==131 and counts['both']==57 and counts['neither']==120
out=root/'combined-identity-mapping.json'
if '--write' in sys.argv: out.write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
else: assert read(out.name)==report
print(json.dumps({k:v for k,v in report.items() if k!='rows'}))
