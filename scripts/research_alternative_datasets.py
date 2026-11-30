import json, urllib.request, urllib.error, time
from pathlib import Path
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'research-output'
OUT.mkdir(exist_ok=True)
def metadata_once(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Motivo-research/1.0'}),timeout=25) as r:
            raw=r.read(2_000_001)
            if len(raw)>2_000_000: raise ValueError('Metadata exceeds limit')
            return {'status':'retrieved','data':json.loads(raw)}
    except Exception as e:
        return {'status':'unavailable','error':str(e)}
def metadata(url):
    for attempt in range(3):
        result=metadata_once(url)
        if result['status']=='retrieved' or not any(code in result.get('error','') for code in ('HTTP Error 503','HTTP Error 502','HTTP Error 429')): return result
        if attempt<2: time.sleep(2**attempt)
    return result
hf=metadata('https://huggingface.co/api/datasets/bhavabhuthi/tco-india')
tree=metadata('https://huggingface.co/api/datasets/bhavabhuthi/tco-india/tree/main/car')
ogd=metadata('https://www.data.gov.in/api/3/action/package_search?q=vehicle%20registration&rows=10')
dry=json.loads((ROOT/'research/india/stage3-dry-run-catalogue.json').read_text())
records=dry['records']
# Existing TCO rights conflict and OGD resource-level rights are unresolved.
# Metadata is not a grant of rights. No raw dataset download is authorized.
report={'mode':'metadata_only','sources':{'tco':{'metadata':hf,'file_listing':tree,'decision':'hold_upstream_rights_and_usage_notice'},'ogd':{'metadata':ogd,'decision':'hold_resource_specific_licence_and_scope'}},'rawRecordsRetrieved':0,'approvedRecords':0,'newMappings':0,'existingIdentityCounts':dict(Counter(r.get('wikidata_research',{}).get('status','unknown') for r in records)),'existingNullCoverage':{k:sum(r['fields'].get(k,{}).get('value') is None for r in records) for k in sorted({k for r in records for k in r['fields']})},'quarantined':sum(r['publication_status']=='quarantined' for r in records),'activationAllowed':False,'productionWrites':0}
(OUT/'alternative-research-report.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print(json.dumps({k:v for k,v in report.items() if k!='sources'},indent=2))
