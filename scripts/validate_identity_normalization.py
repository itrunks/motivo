import json, re, unicodedata
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]/'research/india'
def read(n): return json.loads((root/n).read_text())
def normalize(s):
    return re.sub('[^a-z0-9]','', ''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c)).lower())
def candidate_rule(brand,model,make,name,aliases):
    if normalize(model)!=normalize(name): return None
    if normalize(brand)==normalize(make): return 'punctuation_diacritic'
    if (brand,make) in aliases: return 'manufacturer_alias_hypothesis'
    return None
def main():
    registry=read('manufacturer-alias-registry.json')
    aliases={(r['inventoryMake'],r['sourceMake']) for r in registry['aliases']}
    assert all(r['scope']=='candidate discovery only' and r['variantEquivalence'] is False and r['evidence'] for r in registry['aliases'])
    baseline=read('combined-identity-mapping.json')
    report=read('identity-normalization-candidates.json')
    expected={r['id']:r for r in baseline['rows'] if r['group']=='neither'}
    rows=report['rows']
    assert len(rows)==len(expected)==120 and {r['id'] for r in rows}==set(expected)
    for r in rows:
        b=expected[r['id']]
        assert (r['brand'],r['model'])==(b['brand'],b['model'])
        assert r['indiaSpecifications'] is None and r['publicationStatus']=='quarantined'
        assert r['status']==('candidate' if len(r['candidates'])==1 else 'ambiguous_candidate' if r['candidates'] else 'unmatched')
        seen=set()
        for c in r['candidates']:
            assert candidate_rule(r['brand'],r['model'],c['make'],c['model'],aliases)==c['rule']
            k=(c['makeId'],c['modelId'])
            assert k not in seen
            seen.add(k)
    counts=Counter(r['status'] for r in rows)
    assert counts==report['counts']=={'candidate':8,'unmatched':112}
    assert baseline['uniqueMatched']==registry['exactCoverage']==131
    assert registry['potentialCoverage']==131+counts['candidate']==139
    assert report['publicationApproved'] is False
    assert candidate_rule('Maruti Suzuki','eVitara','Suzuki','E Vitara',aliases)
    assert candidate_rule('Maruti Suzuki','Swift','Suzuki','Swift Sport',aliases) is None
    assert candidate_rule('Toyota','Swift','Suzuki','Swift',aliases) is None
    assert normalize('Škoda')=='skoda'
    print('120 rows, 8 candidates, 112 unmatched; no promotion')
if __name__=='__main__': main()
