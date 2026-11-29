import hashlib
from pathlib import Path

def fingerprint(path):
    with Path(path).open('rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()

def verify(path, expected):
    return fingerprint(path) == expected
