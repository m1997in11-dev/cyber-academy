import json
import argparse
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
policy = json.loads((BASE / 'config/scope.json').read_text())

def allowed(host, port):
    return host in policy['allowed_hosts'] and port in policy['allowed_ports']

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('host')
    parser.add_argument('port', type=int)
    args = parser.parse_args()
    if allowed(args.host, args.port):
        print('ALLOWED: Training scope')
    else:
        print('DENIED: Outside training scope')
        raise SystemExit(1)
