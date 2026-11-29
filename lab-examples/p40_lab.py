"""Final capstone evidence review; does not certify real security."""
import json
REQUIRED = ('scope', 'access', 'pricing', 'logs', 'response', 'restore')

def review(results):
    if not isinstance(results, dict):
        raise ValueError('Expected a dictionary')
    missing = [k for k in REQUIRED if results.get(k) != 'PASS']
    return {'passed': len(REQUIRED)-len(missing), 'total': len(REQUIRED),
            'missing_or_failed': missing, 'ready_for_review': not missing}

if __name__ == '__main__':
    print(json.dumps(review(dict.fromkeys(REQUIRED, 'PASS')), indent=2))
