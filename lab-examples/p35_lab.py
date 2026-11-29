def closure_ready(record):
    required = ('triaged', 'evidence', 'contained', 'recovered', 'verified')
    missing = [k for k in required if record.get(k) is not True]
    return {'ready': not missing, 'missing': missing}
