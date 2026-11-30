import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
r=json.loads((root/'research/india/government-variant-source-review.json').read_text())
assert len({s['id'] for s in r['sources']})==len(r['sources'])==6
assert all(s['url'].startswith('https://') and s['decision'] for s in r['sources'])
assert r['eligibleRecordsRetrieved']==r['productionApproved']==r['productionWrites']==0
assert 'All drafts are unsent.' in (root/'docs/DATA_PERMISSION_REQUEST_DRAFTS.md').read_text()
print('Source review structural checks passed; no approved data')
