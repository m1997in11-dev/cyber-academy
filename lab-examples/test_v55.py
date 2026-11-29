import unittest,json
from datetime import date
from p27_lab import normalize
from p28_lab import correlate
from p29_lab import evaluate
from p30_lab import match_ip

def event(s,kind='LOGIN_FAILED',user='a'):
    return dict(time=f'2026-01-01T00:00:{s:02d}+00:00',user=user,event=kind)
class Tests(unittest.TestCase):
    def test_normalize(self):
        e=event(0);e['time']='2026-01-01T03:00:00+03:00';e['password']='demo'
        rows,bad=normalize([json.dumps(e),'bad']);self.assertEqual(rows,[event(0)]);self.assertEqual(bad,[2])
    def test_schema(self): self.assertEqual(normalize(['[]','{}']),([],[1,2]))
    def test_order(self): self.assertEqual(normalize([json.dumps(event(2)),json.dumps(event(1))])[0],[event(1),event(2)])
    def test_correlation(self): self.assertEqual(correlate([event(i) for i in range(5)]+[event(6,'LOGIN_SUCCESS')]),[('a','REPEATED_FAILURES'),('a','SUCCESS_AFTER_FAILURES')])
    def test_isolation(self): self.assertEqual(correlate([event(i,user=str(i)) for i in range(5)]),[])
    def test_audit(self): self.assertEqual(correlate([event(1,'AUDIT_DISABLED')]),[('a','AUDIT_DISABLED')])
    def test_metrics(self): self.assertEqual(evaluate([('AUDIT_DISABLED',True),('AUDIT_DISABLED',False),('LOGIN',True),('LOGIN',False)]),dict(tp=1,fp=1,fn=1,tn=1,precision=.5,recall=.5))
    def test_empty(self): self.assertIsNone(evaluate([])['precision'])
    def test_ioc(self):
        i=dict(type='ip',value='192.0.2.1',expires='2026-12-31',source='training',confidence='low');self.assertEqual(len(match_ip(i['value'],[i],date(2026,1,1))),1);self.assertEqual(match_ip(i['value'],[i],date(2027,1,1)),[])
    def test_invalid_ioc(self): self.assertEqual(match_ip('192.0.2.1',[{}],date(2026,1,1)),[])
