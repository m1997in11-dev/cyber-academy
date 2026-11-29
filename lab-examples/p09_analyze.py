import json
from pathlib import Path
import requests
from p07_recon import collect

if __name__ == '__main__':
    with requests.Session() as session:
        session.trust_env = False
        results = [collect(session, 9006, path) for path in ['/', '/health', '/api/version', '/missing']]
    out = Path(__file__).parent / 'reports'
    out.mkdir(exist_ok=True)
    (out / 'p09-services.json').write_text(json.dumps(results, indent=2))
    print(json.dumps(results, indent=2))
