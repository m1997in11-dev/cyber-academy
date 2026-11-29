"""Local-only training API. Restart resets all bookings and accounts."""
import hashlib
import hmac
import secrets
import time
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from p03_booking import BookingLab

class API:
    def __init__(self):
        self.lab = BookingLab()
        self.credentials = {name: secrets.token_urlsafe(18) for name in ('customer_a','customer_b','agent_a','admin_a')}
        self.users = {}
        for uid, (name, password) in enumerate(self.credentials.items(), 1):
            salt = secrets.token_bytes(16)
            self.users[name] = (uid, salt, self.digest(password, salt))
        self.sessions = {}
        self.attempts = []
    @staticmethod
    def digest(password, salt):
        return hashlib.scrypt(password.encode(), salt=salt, n=16384, r=8, p=1)
    def handle(self, method, path, data, token=''):
        now = time.monotonic()
        self.sessions = {k:v for k,v in self.sessions.items() if v[1]>now}
        if method == 'POST' and path == '/api/login':
            self.attempts = [t for t in self.attempts if now-t<60]
            if len(self.attempts)>=10: return 429, {'error':'Rate limit'}
            self.attempts.append(now)
            name, password = data.get('username'), data.get('password')
            if not isinstance(name,str) or not isinstance(password,str) or len(name)>64 or len(password)>128: return 400, {'error':'Invalid input'}
            uid,salt,digest = self.users.get(name,(None,b'0'*16,b'0'*64))
            if not hmac.compare_digest(self.digest(password,salt),digest) or uid is None: return 401, {'error':'Invalid credentials'}
            token=secrets.token_urlsafe(32)
            self.sessions[token]=(uid,now+1800)
            return 200, {'token':token,'role':self.lab.role(uid)}
        if method=='GET' and path=='/health': return 200, {'status':'healthy'}
        if method=='GET' and path=='/api/flights': return 200, [dict(r) for r in self.lab.db.execute('SELECT * FROM flights')]
        if token not in self.sessions: return 401, {'error':'Authentication required'}
        uid=self.sessions[token][0]
        try:
            if method=='POST' and path=='/api/logout':
                del self.sessions[token]
                return 200, {'status':'logged out'}
            if method=='GET' and path=='/api/bookings': return 200,self.lab.bookings(uid)
            if method=='POST' and path=='/api/bookings':
                if set(data)!={'flight_id','quantity'} or type(data['flight_id']) is not int: return 400, {'error':'Invalid fields'}
                return 201, {'id':self.lab.book(uid,data['flight_id'],data['quantity'])}
            if method=='POST' and path.startswith('/api/payments/'):
                return 200, {'amount':self.lab.pay(uid,int(path.rsplit('/',1)[1])),'simulated':True}
        except PermissionError: return 403, {'error':'Forbidden'}
        except ValueError: return 409, {'error':'Invalid operation'}
        return 404, {'error':'Not found'}

def serve():
    api=API()
    class Handler(BaseHTTPRequestHandler):
        def run_request(self):
            try:
                size=int(self.headers.get('Content-Length','0'))
                if not 0<=size<=4096: raise ValueError()
                data=json.loads(self.rfile.read(size)) if size else {}
                if not isinstance(data,dict): raise ValueError()
                auth=self.headers.get('Authorization','')
                status,result=api.handle(self.command,self.path,data,auth[7:] if auth.startswith('Bearer ') else '')
            except (ValueError,UnicodeError): status,result=400,{'error':'Invalid request'}
            body=json.dumps(result).encode()
            self.send_response(status)
            for k,v in [('Content-Type','application/json'),('Cache-Control','no-store'),('X-Content-Type-Options','nosniff'),('Content-Length',str(len(body)))]: self.send_header(k,v)
            self.end_headers(); self.wfile.write(body)
        do_GET=do_POST=run_request
    print('Temporary local training credentials:',api.credentials,flush=True)
    HTTPServer(('127.0.0.1',9000),Handler).serve_forever()
if __name__=='__main__': serve()
