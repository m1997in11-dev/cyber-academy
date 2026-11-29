from collections import defaultdict
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path

def analyze(events):
    failures = defaultdict(list)
    alerts = []
    def timestamp(e):
        return datetime.fromisoformat(e['time'].replace('Z', '+00:00'))
    for e in sorted(events, key=timestamp):
        now = timestamp(e)
        key = (e['user'], e['ip'])
        failures[key] = [t for t in failures[key] if (now-t).total_seconds() <= 60]
        if e['event'] == 'LOGIN_FAILED':
            failures[key].append(now)
            if len(failures[key]) == 5:
                alerts.append('LOGIN_FAILURES')
        elif e['event'] == 'LOGIN_SUCCESS':
            if len(failures[key]) >= 5:
                alerts.append('SUCCESS_AFTER_FAILURES')
            failures[key].clear()
        elif e['event'] == 'AUDIT_DISABLED':
            alerts.append('AUDIT_TAMPERING')
    return alerts

if __name__ == '__main__':
    start = datetime.now(timezone.utc)
    events = [dict(time=(start+timedelta(seconds=i*5)).isoformat(), user='admin_lab', ip='192.0.2.50', event=e) for i,e in enumerate(['LOGIN_FAILED']*5+['LOGIN_SUCCESS','AUDIT_DISABLED'])]
    alerts = analyze(events)
    assert len(alerts) == 3
    report = dict(events=len(events), alerts=alerts)
    out = Path.home() / 'cyberlab-pro/reports/p05-correlation.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
