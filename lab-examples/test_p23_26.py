import unittest
import tempfile
from pathlib import Path
from p23_lab import document, provider
from p24_lab import run_job
from p25_lab import BookingLab
from p26_lab import analyze

class Labs(unittest.TestCase):
    def test_document(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'help.txt'; p.write_text('help')
            self.assertEqual(document(d,'help'),p)
            self.assertIsNone(document(d,'terms'))
    def test_unknown_document(self):
        self.assertIsNone(document('.', 'unknown'))
    def test_provider(self):
        self.assertEqual(provider('airline'),'https://airline.example/api')
        self.assertIsNone(provider('unknown'))
    def test_job(self):
        self.assertEqual(run_job('health'),'healthy')
    def test_denied_job(self):
        self.assertEqual(run_job('unknown'),'denied')
    def setUp(self):
        self.lab=BookingLab()
    def tearDown(self):
        self.lab.db.close()
    def test_price(self):
        b=self.lab.book('a',2); self.assertEqual(self.lab.read('a',b),(50000,0))
    def test_quantity(self):
        self.assertIsNone(self.lab.book('a',True))
    def test_owner(self):
        self.assertIsNone(self.lab.read('b',self.lab.book('a',1)))
    def test_payment(self):
        b=self.lab.book('a',1)
        self.assertFalse(self.lab.pay('customer',True,b))
        self.assertFalse(self.lab.pay('admin',False,b))
        self.assertTrue(self.lab.pay('admin',True,b))
        self.assertFalse(self.lab.pay('admin',True,b))
    def test_alerts(self):
        self.assertEqual(len(analyze([{'event':'AUDIT_DISABLED'},{'event':'LOGIN_SUCCESS'}])['alerts']),1)
    def test_unknown_event(self):
        self.assertEqual(analyze([{'event':'OTHER'}])['counts'],{'UNCLASSIFIED':1})

if __name__=='__main__': unittest.main()
