import unittest
from p11_validation import classify
from p12_password import enroll, verify
from p13_access import allowed
from p14_report import summarize

class Labs(unittest.TestCase):
    def test_baseline(self): self.assertEqual(classify(401,401),'VERIFIED')
    def test_finding(self): self.assertEqual(classify(401,200),'FINDING')
    def test_scope(self): self.assertEqual(classify(401,200,False),'INCONCLUSIVE')
    def test_password(self):
        r=enroll('demo'); self.assertTrue(verify('demo',r)); self.assertFalse(verify('wrong',r))
    def test_salt(self): self.assertNotEqual(enroll('demo')[0],enroll('demo')[0])
    def test_owner(self): self.assertTrue(allowed(dict(tenant=1,id=1,role='customer'),dict(tenant=1,owner=1)))
    def test_other(self): self.assertFalse(allowed(dict(tenant=1,id=2,role='customer'),dict(tenant=1,owner=1)))
    def test_tenant(self): self.assertFalse(allowed(dict(tenant=2,id=1,role='admin'),dict(tenant=1,owner=1)))
    def test_report(self): self.assertEqual(summarize([{'status':'OPEN'},{'status':'VERIFIED'}]),dict(total=2,open=1,verified=1))
