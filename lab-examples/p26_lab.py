from collections import Counter

LEVELS = {'LOGIN_SUCCESS':'INFO', 'LOGIN_FAILED':'LOW',
          'ADMIN_ACCESS_DENIED':'MEDIUM', 'UNEXPECTED_ROLE_CHANGE':'HIGH',
          'AUDIT_DISABLED':'CRITICAL'}

def analyze(events):
    rows = [dict(event, severity=LEVELS.get(event['event'], 'UNCLASSIFIED')) for event in events]
    return {'counts': dict(Counter(r['severity'] for r in rows)),
            'alerts': [r for r in rows if r['severity'] in ('MEDIUM','HIGH','CRITICAL')]}

if __name__ == '__main__':
    print(analyze([{'event': e} for e in LEVELS]))
