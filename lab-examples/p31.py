def hunt(events):
    return [e for e in events if e.get('event') == 'ROLE_CHANGE' and e.get('approved') is False]
