import json
from collections import Counter
from pathlib import Path

BASE = Path(__file__).parent

def summarize(findings):
    return {'total_findings': len(findings), 'severity': dict(Counter(f['severity'] for f in findings)), 'status': dict(Counter(f['status'] for f in findings)), 'findings': findings}

if __name__ == '__main__':
    report = summarize(json.loads((BASE / 'p10_findings.json').read_text()))
    out = BASE / 'reports'
    out.mkdir(exist_ok=True)
    (out / 'p10-summary.json').write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
