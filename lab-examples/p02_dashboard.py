"""Local browser dashboard for the six training services."""
import atexit
import json
import secrets
from http.server import BaseHTTPRequestHandler, HTTPServer
from p02_control import Controller, PORTS

HOST = '127.0.0.1:9090'
ORIGIN = 'http://' + HOST
TOKEN = secrets.token_urlsafe(32)
controller = Controller()
NAMES = ['Travel Booking', 'API Security', 'Identity', 'Mini SIEM', 'Network Control', 'Forensics']
HTML = '''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cyber Lab</title><style>body{background:#0b1220;color:white;font:16px sans-serif;padding:20px}article{background:#172437;padding:16px;margin:12px 0;border-radius:12px}button{padding:10px;margin:5px;background:#19b5c5;border:0;border-radius:6px}h1{color:#19b5c5}</style><h1>Cyber Lab Controller</h1><p>Local training only</p><main id="services"></main><p id="error"></p><script>const token=TOKEN_PLACEHOLDER; async function refresh(){try{const r=await fetch('/api/status');if(!r.ok)throw Error('Status failed');const data=await r.json();const main=document.getElementById('services');main.replaceChildren();for(const s of data){const a=document.createElement('article');const h=document.createElement('p');h.textContent=s.name+' | '+s.port+' | '+s.status;a.append(h);for(const action of ['start','stop']){const b=document.createElement('button');b.textContent=action.toUpperCase();b.onclick=async()=>{try{const r=await fetch('/api/'+action+'/'+s.port,{method:'POST',headers:{'X-Control-Token':token}});if(!r.ok)throw Error('Action failed');await refresh()}catch(e){document.getElementById('error').textContent=e.message}};a.append(b)}main.append(a)}document.getElementById('error').textContent=''}catch(e){document.getElementById('error').textContent=e.message}}refresh();setInterval(refresh,4000);</script>'''

def permitted(host, origin=None, token=None, write=False):
    return host == HOST and (not write or (origin == ORIGIN and secrets.compare_digest(token or '', TOKEN)))

class Handler(BaseHTTPRequestHandler):
    def reply(self, status, body, kind='application/json'):
        if not isinstance(body, str):
            body = json.dumps(body)
        data = body.encode()
        self.send_response(status)
        self.send_header('Content-Type', kind + '; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if not permitted(self.headers.get('Host')):
            return self.reply(403, {'error':'denied'})
        if self.path == '/':
            return self.reply(200, HTML.replace('TOKEN_PLACEHOLDER', json.dumps(TOKEN)), 'text/html')
        if self.path == '/api/status':
            return self.reply(200, [{'name':n,'port':p,'status':controller.status(p)} for p,n in zip(PORTS,NAMES)])
        self.reply(404, {'error':'not found'})

    def do_POST(self):
        if not permitted(self.headers.get('Host'), self.headers.get('Origin'), self.headers.get('X-Control-Token'), True):
            return self.reply(403, {'error':'denied'})
        parts = self.path.split('/')
        if len(parts) != 4 or parts[1] != 'api' or parts[2] not in ('start','stop') or parts[3] not in map(str, PORTS):
            return self.reply(404, {'error':'not found'})
        try:
            getattr(controller, parts[2])(int(parts[3]))
        except OSError:
            return self.reply(500, {'error':'service action failed'})
        self.reply(200, {'status':'requested'})

if __name__ == '__main__':
    atexit.register(controller.close)
    with HTTPServer(('127.0.0.1',9090), Handler) as server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
