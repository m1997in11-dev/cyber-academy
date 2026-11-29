def detect(event):
    return event == 'AUDIT_DISABLED'

def metrics(samples):
    tp=fp=fn=0
    for event, expected in samples:
        actual=detect(event)
        tp += actual and expected
        fp += actual and not expected
        fn += not actual and expected
    return {'precision':tp/(tp+fp) if tp+fp else None,
            'recall':tp/(tp+fn) if tp+fn else None}
