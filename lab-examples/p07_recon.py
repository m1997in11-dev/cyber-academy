import json
from pathlib import Path
import requests
from tools.scope_check import allowed

HOST = '127.0.0.1'
HEADERS = ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Cache-Control', 'Referrer-Policy']

def collect(session, port, path='/'):
    if not allowed(HOST, port):
        return {'port': port, 'status': 'denied'}
    try:
        with session.get(f'http://{HOST}:{port}{path}', timeout=3, allow_redirects=False, stream=True) as r:
            return {'port': port, 'path': path, 'status': r.status_code, 'server': r.headers.get('Server'), 'headers': {h: r.headers.get(h) for h in HEADERS}}
    except requests.RequestException:
        return {'port': port, 'path': path, 'status': 'unreachable'}

if __name__ == '__main__':
    with requests.Session() as session:
        session.trust_env = False
        results = [collect(session, p) for p in range(9000, 9006)]
    out = Path(__file__).parent / 'reports'
    out.mkdir(exist_ok=True)
    (out / 'p07-recon.json').write_text(json.dumps(results, indent=2))
    print(json.dumps(results, indent=2))
