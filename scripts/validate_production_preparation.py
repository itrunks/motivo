import json,csv,subprocess,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
base=root/'research/india'
def read(name): return json.loads((base/name).read_text())
inv=read('consolidated-inventory-2026-11-28.json')
dry=read('stage3-dry-run-catalogue.json')
report=read('production-preparation-report.json')
candidate=base/'production-catalogue-candidate.json'
assert len(inv['models'])==report['inventoryModels']==251
assert len(inv['candidates'])==report['inventoryCandidates']
assert len({r['brand_id'] for r in inv['models']})==report['brands']
assert len({r['id'] for r in dry['records']})==len(dry['records'])==251
assert {(r['brand'],r['model']) for r in inv['models']}=={(r['brand'],r['model']) for r in dry['records']}
assert all(r['publication_status']=='quarantined' for r in dry['records'])
assert all(f['value'] is None and f['status']=='not_available' for r in dry['records'] for f in r['fields'].values())
assert sum(len(r['fields']) for r in dry['records'])==report['unknownFields']
with (root/'data/source-registry.csv').open(encoding='utf-8-sig') as f:
 approved=[r for r in csv.DictReader(f) if (r.get('factual_use_review') or '').strip().lower()=='approved']
assert not approved, 'Source approvals changed: explicit review required'
d=json.loads(candidate.read_text())
assert all(not d[k] for k in ('brands','models','variants','specifications','prices','safetyRatings'))
assert report['approvedProductionVehicles']==0 and report['activationAllowed'] is False
subprocess.run([sys.executable,str(root/'scripts/validate_stage6_normalized.py'),str(candidate)],check=True)
print('Production preparation reconciled; empty candidate only; activation blocked.')
