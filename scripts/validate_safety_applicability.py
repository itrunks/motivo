import unittest
from datetime import date
from urllib.parse import urlsplit
def valid_url(v):
    if not isinstance(v,str) or any(c.isspace() for c in v): return False
    try:
        u=urlsplit(v)
        return u.scheme=='https' and bool(u.hostname) and not u.username and not u.password
    except ValueError: return False
def valid_date(v):
    try: return isinstance(v,str) and date.fromisoformat(v).isoformat()==v
    except ValueError: return False
def applicable(record, variant):
    # Exact stable identifiers only; no inference from model or trim names.
    if not isinstance(record,dict) or not isinstance(variant,dict): return False
    if record.get('market')!='IN' or variant.get('market')!='IN': return False
    if record.get('publicationApproved') is not True or record.get('factualUseApproved') is not True: return False
    if not valid_url(record.get('sourceUrl')) or not valid_url(record.get('applicabilityEvidenceUrl')): return False
    if not record.get('modelId') or record['modelId']!=variant.get('modelId'): return False
    ids=record.get('applicableVariantIds')
    return isinstance(ids,list) and all(isinstance(i,str) and i.strip() for i in ids) and len(set(ids))==len(ids) and bool(variant.get('id')) and variant['id'] in ids and isinstance(record.get('protocol'),str) and bool(record['protocol'].strip()) and valid_date(record.get('ratingDate'))
class Tests(unittest.TestCase):
    def test_gates(self):
        r=dict(market='IN',publicationApproved=True,factualUseApproved=True,sourceUrl='https://example.invalid/test',applicabilityEvidenceUrl='https://example.invalid/annex',modelId='qa-model',applicableVariantIds=['qa-a'],protocol='qa',ratingDate='2026-01-01')
        v=dict(market='IN',modelId='qa-model',id='qa-a')
        self.assertTrue(applicable(r,v))
        for k in ['publicationApproved','factualUseApproved','sourceUrl','applicabilityEvidenceUrl','protocol','ratingDate','applicableVariantIds']:
            self.assertFalse(applicable(dict(r,**{k:None}),v))
        for k,val in [('sourceUrl','https://'),('sourceUrl',123),('ratingDate','2026-02-30'),('applicableVariantIds',['qa-a','qa-a']),('applicableVariantIds',[{}])]:
            self.assertFalse(applicable(dict(r,**{k:val}),v))
        self.assertFalse(applicable(r,dict(v,id='qa-b')))
        self.assertFalse(applicable(r,dict(v,market='US')))
        self.assertFalse(applicable(r,dict(v,modelId='other')))
if __name__=='__main__': unittest.main()
