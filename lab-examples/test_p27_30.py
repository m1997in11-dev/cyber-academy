import unittest
from datetime import date
from p27 import parse
from p28 import correlate
from p29 import metrics
from p30 import match
class Tests(unittest.TestCase):
 def test_parse(self):
  e,n=parse(['bad','{"time":"2026-01-01T00:00:00+00:00"}']);self.assertEqual((len(e),n),(1,1))
 def test_naive(self): self.assertEqual(parse(['{"time":"2026-01-01T00:00:00"}']),([],1))
 def test_alert(self): self.assertEqual(correlate([(i,'a','LOGIN_FAILED') for i in range(5)]),['a'])
 def test_window(self): self.assertEqual(correlate([(i*61,'a','LOGIN_FAILED') for i in range(5)]),[])
 def test_metrics(self): self.assertEqual(metrics([('AUDIT_DISABLED',True),('LOGIN',False)]),{'precision':1,'recall':1})
 def test_empty(self): self.assertEqual(metrics([]),{'precision':None,'recall':None})
 def test_match(self): self.assertEqual(len(match('192.0.2.1',[{'value':'192.0.2.1','expires':'2026-12-31'}],date(2026,1,1))),1)
 def test_expired(self): self.assertEqual(match('192.0.2.1',[{'value':'192.0.2.1','expires':'2025-12-31'}],date(2026,1,1)),[])
if __name__=='__main__': unittest.main()
