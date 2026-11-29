def hunt(events):
    """Return leads, not confirmed incidents."""
    return [dict(user=e['user'], reason='UNAPPROVED_ROLE_CHANGE')
            for e in events if e.get('event') == 'ROLE_CHANGE'
            and e.get('approved') is False and isinstance(e.get('user'), str)]
