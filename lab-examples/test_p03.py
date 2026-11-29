import unittest
from p03_booking import BookingLab
class Tests(unittest.TestCase):
    def setUp(self): self.lab=BookingLab(); self.b=self.lab.book(1,1,2)
    def tearDown(self): self.lab.db.close()
    def test_price(self): self.assertEqual(self.lab.bookings(1)[0]['total'],50000)
    def test_isolation(self): self.assertEqual(self.lab.bookings(2),[])
    def test_agent(self): self.assertEqual(self.lab.bookings(3),[])
    def test_admin(self): self.assertEqual(len(self.lab.bookings(4)),1)
    def test_quantity(self):
        with self.assertRaises(ValueError): self.lab.book(1,1,True)
    def test_seats(self): self.assertEqual(self.lab.db.execute('SELECT seats FROM flights WHERE id=1').fetchone()[0],18)
    def test_denied(self):
        with self.assertRaises(PermissionError): self.lab.pay(1,self.b)
    def test_payment(self): self.assertEqual(self.lab.pay(4,self.b),50000)
    def test_duplicate(self):
        self.lab.pay(4,self.b)
        with self.assertRaises(ValueError): self.lab.pay(4,self.b)
    def test_guest(self):
        with self.assertRaises(PermissionError): self.lab.bookings(99)
if __name__=='__main__': unittest.main()
