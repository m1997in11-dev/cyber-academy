import socket
import json
from pathlib import Path
from tools.scope_check import allowed

HOST = '127.0.0.1'

def scan(port):
    if not allowed(HOST, port):
        return 'denied'
    try:
        with socket.create_connection((HOST, port), timeout=2):
            return 'open'
    except ConnectionRefusedError:
        return 'closed'
    except TimeoutError:
        return 'no_response'
    except OSError:
        return 'unknown'

if __name__ == '__main__':
    results = [{'port': p, 'state': scan(p)} for p in range(9000, 9006)]
    out = Path(__file__).parent / 'reports'
    out.mkdir(exist_ok=True)
    (out / 'p08-python.json').write_text(json.dumps(results, indent=2))
    print(json.dumps(results, indent=2))
