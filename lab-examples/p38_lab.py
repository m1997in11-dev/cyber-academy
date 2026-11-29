def release_allowed(results):
    required = ('tests', 'dependencies', 'secrets', 'approval')
    return all(results.get(k) == 'PASS' for k in required)
