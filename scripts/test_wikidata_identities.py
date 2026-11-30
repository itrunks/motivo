import unittest
from ingest_wikidata_identities import match
def entity(q,label,manufacturer=None):
    return {"id":q,"labels":{"en":{"value":label}},"claims":{"P176":[{"mainsnak":{"datavalue":{"value":{"id":manufacturer}}}}]} if manufacturer else {}}
class MatchTests(unittest.TestCase):
    def test_exact(self):
        self.assertEqual(match("Example","Car",{"Q1":entity("Q1","Example Car","Q2"),"Q2":entity("Q2","Example")}),["Q1"])
    def test_wrong_manufacturer(self):
        self.assertEqual(match("Example","Car",{"Q1":entity("Q1","Example Car","Q2"),"Q2":entity("Q2","Other")}),[])
    def test_ambiguous(self):
        self.assertEqual(len(match("Example","Car",{"Q1":entity("Q1","Car","Q2"),"Q3":entity("Q3","Example Car","Q2"),"Q2":entity("Q2","Example")})),2)
if __name__=="__main__": unittest.main()
