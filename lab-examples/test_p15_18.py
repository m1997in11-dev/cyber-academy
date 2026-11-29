import unittest
from p15_lab import review
from p16_lab import quote
from p17_lab import inspect_response
from p18_lab import lookup
class Labs(unittest.TestCase):
    def test_pass(self): self.assertEqual(review({'a':401},{'a':401}),{'a':'PASS'})
    def test_fail(self): self.assertEqual(review({'a':401},{'a':200}),{'a':'FAIL'})
    def test_missing(self): self.assertEqual(review({'a':401},{}),{'a':'NOT_TESTED'})
    def test_price(self): self.assertEqual(quote({'flight_id':1,'quantity':2}),(200,50000))
    def test_extra(self): self.assertEqual(quote({'flight_id':1,'quantity':2,'price':1}),(400,None))
    def test_bool(self): self.assertEqual(quote({'flight_id':1,'quantity':True}),(400,None))
    def test_headers(self): self.assertTrue(inspect_response(200,{'X-Content-Type-Options':'nosniff'})['nosniff'])
    def test_missing_header(self): self.assertFalse(inspect_response(200,{})['no_store'])
    def test_apostrophe(self): self.assertEqual(lookup("O'Brien"),[("O'Brien",)])
    def test_unknown(self): self.assertEqual(lookup('Unknown'),[])
    def test_invalid(self):
        with self.assertRaises(ValueError): lookup(None)
