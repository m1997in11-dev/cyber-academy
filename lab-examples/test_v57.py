import unittest
from p35_lab import closure_ready
from p36_lab import access
from p37_lab import review
from p38_lab import release_allowed
class Labs(unittest.TestCase):
 def test_missing(self): self.assertFalse(closure_ready({})['ready'])
 def test_complete(self): self.assertTrue(closure_ready(dict.fromkeys(('triaged','evidence','contained','recovered','verified'),True))['ready'])
 def test_guest(self): self.assertFalse(access('guest','winbox'))
 def test_management(self): self.assertTrue(access('management','winbox'))
 def test_wan(self): self.assertFalse(access('wan','ssh'))
 def test_unknown(self): self.assertFalse(access('lan','unknown'))
 def test_container_missing(self): self.assertEqual(len(review({})),4)
 def test_container_ready(self): self.assertEqual(review(dict(non_root=True,read_only=True,privileged=False,drop_all=True)),[])
 def test_release_missing(self): self.assertFalse(release_allowed({'tests':'PASS'}))
 def test_release_pass(self): self.assertTrue(release_allowed(dict.fromkeys(('tests','dependencies','secrets','approval'),'PASS')))
 def test_release_fail(self): self.assertFalse(release_allowed(dict(tests='PASS',dependencies='FAIL',secrets='PASS',approval='PASS')))
