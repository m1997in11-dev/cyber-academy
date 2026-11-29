import unittest
from p03_api import API
class TestAPI(unittest.TestCase):
    def test_flow(self):
        a=API()
        def call(m,p,d=None,t=''): return a.handle(m,p,d or {},t)
        self.assertEqual(call('GET','/api/bookings')[0],401)
        self.assertEqual(call('POST','/api/login',{'username':'customer_a','password':'wrong'})[0],401)
        tokens={n:call('POST','/api/login',{'username':n,'password':p})[1]['token'] for n,p in a.credentials.items()}
        c,b,g,admin=tokens.values()
        self.assertEqual(call('POST','/api/bookings',{'flight_id':1,'quantity':1,'price':1},c)[0],400)
        status,booking=call('POST','/api/bookings',{'flight_id':1,'quantity':2},c)
        self.assertEqual(status,201)
        self.assertEqual(call('GET','/api/bookings',t=c)[1][0]['total'],50000)
        self.assertEqual(call('GET','/api/bookings',t=b)[1],[])
        self.assertEqual(call('GET','/api/bookings',t=g)[1],[])
        path='/api/payments/'+str(booking['id'])
        self.assertEqual(call('POST',path,t=c)[0],403)
        self.assertEqual(call('POST',path,t=admin)[1]['amount'],50000)
        self.assertEqual(call('POST',path,t=admin)[0],409)
        self.assertEqual(call('POST','/api/logout',t=c)[0],200)
        self.assertEqual(call('GET','/api/bookings',t=c)[0],401)
if __name__=='__main__': unittest.main()
