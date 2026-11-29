import unittest
from p19_lab import render_comment
from p20_lab import Session
from p21_lab import can_read
from p22_lab import validate
from hashlib import sha256

class Labs(unittest.TestCase):
    def test_escape(self): self.assertEqual(render_comment('<b>Hi</b>'), '<p>&lt;b&gt;Hi&lt;/b&gt;</p>')
    def test_empty(self):
        with self.assertRaises(ValueError): render_comment('')
    def test_session(self):
        s=Session(0); self.assertTrue(s.authorize(1,'http://127.0.0.1:9020',s.csrf))
    def test_csrf(self):
        s=Session(0); self.assertFalse(s.authorize(1,'http://127.0.0.1:9020','wrong'))
    def test_origin(self):
        s=Session(0); self.assertFalse(s.authorize(1,'https://example.com',s.csrf))
    def test_expiry(self):
        s=Session(0); self.assertFalse(s.authorize(900,'http://127.0.0.1:9020',s.csrf))
    def test_revoked(self):
        s=Session(0); s.revoked=True; self.assertFalse(s.authorize(1,'http://127.0.0.1:9020',s.csrf))
    def test_owner(self): self.assertTrue(can_read(dict(tenant=10,id=1,role='customer'),dict(tenant=10,owner=1,agent=3)))
    def test_other(self): self.assertFalse(can_read(dict(tenant=10,id=2,role='customer'),dict(tenant=10,owner=1,agent=3)))
    def test_tenant(self): self.assertFalse(can_read(dict(tenant=20,id=1,role='customer'),dict(tenant=10,owner=1,agent=3)))
    def test_admin_mfa(self): self.assertFalse(can_read(dict(tenant=10,id=4,role='admin',mfa=False),dict(tenant=10,owner=1,agent=3)))
    def test_file(self): self.assertEqual(validate('a.txt','text/plain',b'abc'),sha256(b'abc').hexdigest())
    def test_size(self):
        with self.assertRaises(ValueError): validate('a.txt','text/plain',b'a'*4097)
    def test_type(self):
        with self.assertRaises(ValueError): validate('a.pdf','text/plain',b'abc')
    def test_control(self):
        with self.assertRaises(ValueError): validate('a.txt','text/plain',b'\x00')
