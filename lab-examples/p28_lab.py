from collections import defaultdict, deque
from datetime import datetime

def correlate(events):
    windows = defaultdict(deque)
    alerts = []
    for e in sorted(events,key=lambda e:datetime.fromisoformat(e['time'])):
        t = datetime.fromisoformat(e['time']).timestamp()
        q = windows[e['user']]
        while q and t-q[0]>60: q.popleft()
        if e['event']=='LOGIN_FAILED':
            q.append(t)
            if len(q)==5: alerts.append((e['user'],'REPEATED_FAILURES'))
        elif e['event']=='LOGIN_SUCCESS':
            if len(q)>=5: alerts.append((e['user'],'SUCCESS_AFTER_FAILURES'))
            q.clear()
        elif e['event']=='AUDIT_DISABLED':
            alerts.append((e['user'],'AUDIT_DISABLED'))
    return alerts
