import json
from datetime import datetime, timezone

def normalize(lines):
    events, rejected = [], []
    for number, line in enumerate(lines, 1):
        try:
            e = json.loads(line)
            if not isinstance(e, dict): raise ValueError()
            for key in ('time','user','event'):
                if not isinstance(e.get(key), str) or not e[key].strip(): raise ValueError()
            t = datetime.fromisoformat(e['time'])
            if t.tzinfo is None: raise ValueError()
            events.append(dict(time=t.astimezone(timezone.utc).isoformat(), user=e['user'], event=e['event']))
        except (ValueError, TypeError, OverflowError):
            rejected.append(number)
    return sorted(events,key=lambda e:e['time']), rejected
