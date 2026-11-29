import unittest
from p39_lab import decide
from p40_lab import review, REQUIRED
class Labs(unittest.TestCase):
    def setUp(self):
        self.u = dict(authenticated=True, managed_device=True, mfa=True, risk=10, tenant='lab', role='analyst')
        self.r = dict(tenant='lab', kind='security_report')
    def test_allowed(self): self.assertTrue(decide(self.u,self.r))
    def test_mfa(self): self.assertFalse(decide(dict(self.u,mfa=False),self.r))
    def test_device(self): self.assertFalse(decide(dict(self.u,managed_device=False),self.r))
    def test_risk(self): self.assertFalse(decide(dict(self.u,risk=70),self.r))
    def test_tenant(self): self.assertFalse(decide(self.u,dict(self.r,tenant='other')))
    def test_role(self): self.assertFalse(decide(dict(self.u,role='guest'),self.r))
    def test_invalid(self): self.assertFalse(decide(dict(self.u,risk=True),self.r))
    def test_complete(self): self.assertTrue(review(dict.fromkeys(REQUIRED,'PASS'))['ready_for_review'])
    def test_missing(self): self.assertEqual(review({})['passed'],0)
    def test_failed(self): self.assertFalse(review(dict(dict.fromkeys(REQUIRED,'PASS'),restore='FAIL'))['ready_for_review'])
