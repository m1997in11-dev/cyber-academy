STAGES = ('triage', 'investigate', 'contain', 'eradicate', 'recover', 'review')

def advance(stage, approved, evidence_preserved):
    if stage not in STAGES:
        raise ValueError('unknown stage')
    if approved is not True or evidence_preserved is not True:
        return stage
    return STAGES[min(STAGES.index(stage)+1, len(STAGES)-1)]
