from pathlib import Path

DOCUMENTS = {'help': 'help.txt', 'terms': 'terms.txt'}
PROVIDERS = {'airline': 'https://airline.example/api'}

def document(root, key):
    if not isinstance(key, str) or key not in DOCUMENTS:
        return None
    root = Path(root).resolve()
    path = (root / DOCUMENTS[key]).resolve()
    return path if path.is_relative_to(root) and path.is_file() else None

def provider(key):
    return PROVIDERS.get(key) if isinstance(key, str) else None

if __name__ == '__main__':
    print(provider('airline'), provider('unknown'))
