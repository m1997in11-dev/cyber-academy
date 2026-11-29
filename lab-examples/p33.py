def review(snapshot):
    return [p for p in snapshot if p.get('network') and p.get('approved') is False]
