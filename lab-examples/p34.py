STAGES = ['triage', 'investigate', 'contain', 'eradicate', 'recover', 'review']
def advance(stage, approved):
    if stage not in STAGES:
        raise ValueError('unknown stage')
    i = STAGES.index(stage)
    return STAGES[min(i+1,len(STAGES)-1)] if approved else stage
