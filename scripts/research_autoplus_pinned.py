import json,hashlib,urllib.request
from pathlib import Path
root=Path(__file__).resolve().parents[1]
e=json.loads((root/'research/india/autoplus-metadata-evidence.json').read_text())
base='https://huggingface.co/datasets/kireetialugunulla/India-Auto-Spec-Taxonomy-Sample/resolve/'+e['revision']+'/'
report={'revision':e['revision'],'files':[],'eligibleRecords':0,'productionWrites':0}
for f in e['files']:
    with urllib.request.urlopen(base+f['path'],timeout=25) as response: raw=response.read(100001)
    oid=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
    assert len(raw)==f['size'] and oid==f['oid'], 'Pinned file mismatch: '+f['path']
    item={'path':f['path'],'oid':oid,'size':len(raw),'verified':True}
    if f['path'].endswith('.jsonl'):
        rows=[json.loads(line) for line in raw.decode().splitlines() if line.strip()]
        def keys(x,p=''):
            if isinstance(x,dict):
                for k,v in x.items(): yield from keys(v,p+'.'+k if p else k)
            elif isinstance(x,list):
                for v in x: yield from keys(v,p+'[]')
            else: yield p
        fields=sorted({k for r in rows for k in keys(r)})
        item.update(rowCount=len(rows),fields=fields,provenanceCandidateFields=[k for k in fields if any(t in k.lower() for t in ('source','url','evidence','citation','provenance'))])
    else:
        item['readme']=raw.decode()
    report['files'].append(item)
out=Path('research-output');out.mkdir(exist_ok=True)
(out/'autoplus-pinned-review.json').write_text(json.dumps(report,indent=2))
print('Pinned files verified; research only')
