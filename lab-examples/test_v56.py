import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from p31_lab import hunt
from p32_lab import fingerprint, verify
from p33_lab import review
from p34_lab import advance
class Tests(unittest.TestCase):
    def test_hunt(self): self.assertEqual(hunt([dict(event='ROLE_CHANGE',approved=False,user='a')]),[dict(user='a',reason='UNAPPROVED_ROLE_CHANGE')])
    def test_approved(self): self.assertEqual(hunt([dict(event='ROLE_CHANGE',approved=True,user='a')]),[])
    def test_unknown(self): self.assertEqual(hunt([dict(event='ROLE_CHANGE',user='a')]),[])
    def test_file(self):
        with TemporaryDirectory() as d:
            p=Path(d)/'sample.txt';p.write_text('demo');h=fingerprint(p);self.assertTrue(verify(p,h));p.write_text('changed');self.assertFalse(verify(p,h))
    def test_network(self): self.assertEqual(review([dict(pid=2,destination='192.0.2.1')],set()),[dict(pid=2,destination='192.0.2.1')])
    def test_allowlist(self): self.assertEqual(review([dict(pid=2,destination='192.0.2.1')],{'192.0.2.1'}),[])
    def test_invalid(self): self.assertEqual(review([{},dict(pid=0,destination='192.0.2.1')],set()),[])
    def test_transition(self): self.assertEqual(advance('investigate',True,True),'contain')
    def test_evidence(self): self.assertEqual(advance('investigate',True,False),'investigate')
    def test_approval(self): self.assertEqual(advance('investigate',False,True),'investigate')
    def test_final(self): self.assertEqual(advance('review',True,True),'review')
if __name__=='__main__': unittest.main()
