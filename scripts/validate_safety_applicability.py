import unittest
def applicable(record, variant):
    # Exact stable identifiers only; no inference from model or trim names.
    if record.get('market')!='IN' or variant.get('market')!='IN': return False
    if record.get('publicationApproved') is not True or record.get('factualUseApproved') is not True: return False
    if not record.get('sourceUrl','').startswith('https://') or not record.get('applicabilityEvidenceUrl','').startswith('https://'): return False
    if not record.get('modelId') or record['modelId']!=variant.get('modelId'): return False
    ids=record.get('applicableVariantIds')
    return isinstance(ids,list) and bool(variant.get('id')) and variant['id'] in ids and bool(record.get('protocol')) and bool(record.get('ratingDate'))
class Tests(unittest.TestCase):
    def test_gates(self):
        r=dict(market='IN',publicationApproved=True,factualUseApproved=True,sourceUrl='https://example.invalid/test',applicabilityEvidenceUrl='https://example.invalid/annex',modelId='qa-model',applicableVariantIds=['qa-a'],protocol='qa',ratingDate='2026-01-01')
        v=dict(market='IN',modelId='qa-model',id='qa-a')
        self.assertTrue(applicable(r,v))
        for k in ['publicationApproved','factualUseApproved','sourceUrl','applicabilityEvidenceUrl','protocol','ratingDate','applicableVariantIds']:
            self.assertFalse(applicable(dict(r,**{k:None}),v))
        self.assertFalse(applicable(r,dict(v,id='qa-b')))
        self.assertFalse(applicable(r,dict(v,market='US')))
        self.assertFalse(applicable(r,dict(v,modelId='other')))
if __name__=='__main__': unittest.main()
