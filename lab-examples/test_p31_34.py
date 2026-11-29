import unittest,tempfile
from pathlib import Path
from p31 import hunt
from p32 import fingerprint
from p33 import review
from p34 import advance
class Tests(unittest.TestCase):
    def test_hunt(self): self.assertEqual(len(hunt([{'event':'ROLE_CHANGE','approved':False}])),1)
    def test_approved(self): self.assertEqual(hunt([{'event':'ROLE_CHANGE','approved':True}]),[])
    def test_hash(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'evidence';p.write_bytes(b'abc');self.assertEqual(fingerprint(p),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
    def test_change(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'evidence';p.write_bytes(b'a');h=fingerprint(p);p.write_bytes(b'b');self.assertNotEqual(h,fingerprint(p))
    def test_network(self): self.assertEqual(len(review([{'network':True,'approved':False}])),1)
    def test_empty(self): self.assertEqual(review([]),[])
    def test_approval(self): self.assertEqual(advance('investigate',True),'contain')
    def test_hold(self): self.assertEqual(advance('investigate',False),'investigate')
if __name__=='__main__': unittest.main()
