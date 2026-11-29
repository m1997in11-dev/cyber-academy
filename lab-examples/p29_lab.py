def evaluate(samples):
    counts = dict(tp=0,fp=0,fn=0,tn=0)
    for event, expected in samples:
        if type(expected) is not bool: raise ValueError('Boolean label required')
        actual = event in ('AUDIT_DISABLED','UNEXPECTED_ROLE_CHANGE')
        counts[('t' if actual==expected else 'f')+('p' if actual else 'n')] += 1
    tp,fp,fn = (counts[k] for k in ('tp','fp','fn'))
    return dict(counts,precision=tp/(tp+fp) if tp+fp else None,recall=tp/(tp+fn) if tp+fn else None)
