import json
from datetime import datetime

def parse(lines):
    events, errors = [], 0
    for line in lines:
        try:
            e = json.loads(line)
            t = datetime.fromisoformat(e['time'])
            if t.tzinfo is None: raise ValueError()
            events.append((t, e))
        except (ValueError, KeyError, TypeError):
            errors += 1
    return [e for t,e in sorted(events,key=lambda x:x[0])], errors
