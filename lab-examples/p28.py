from collections import defaultdict, deque

def correlate(events):
    windows = defaultdict(deque)
    alerts = []
    for t,user,event in sorted(events):
        if event != 'LOGIN_FAILED': continue
        q = windows[user]
        while q and t-q[0]>60: q.popleft()
        q.append(t)
        if len(q)==5: alerts.append(user)
    return alerts
