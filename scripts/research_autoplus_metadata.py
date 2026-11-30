import json,time,urllib.request,urllib.error
from pathlib import Path
base='https://huggingface.co/api/datasets/kireetialugunulla/India-Auto-Spec-Taxonomy-Sample'
def fetch(url):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Motivo-research/1.0'}),timeout=20) as r:
                raw=r.read(2000001)
                if len(raw)>2000000: raise ValueError('metadata too large')
                return {'status':'retrieved','data':json.loads(raw)}
        except Exception as e:
            error=str(e)
            if i<2: time.sleep(i+1)
    return {'status':'unavailable','error':error}
meta=fetch(base)
revision=meta.get('data',{}).get('sha')
tree=fetch(base+'/tree/'+revision+'?recursive=true') if revision else {'status':'not_attempted_no_revision'}
out=Path('research-output');out.mkdir(exist_ok=True)
report={'metadata':meta,'tree':tree,'revision':revision,'eligibleRecordsRetrieved':0,'productionWrites':0,'decision':'metadata only; field provenance and rights review required'}
(out/'autoplus-metadata.json').write_text(json.dumps(report,indent=2))
print(json.dumps({'metadata':meta['status'],'tree':tree['status'],'revision':revision}))
