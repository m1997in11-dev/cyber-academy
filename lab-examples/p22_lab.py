from pathlib import PurePath
from hashlib import sha256

def validate(name, mime, data):
    if not isinstance(name, str) or PurePath(name).suffix.lower() != '.txt' or mime != 'text/plain':
        raise ValueError('File type')
    if not isinstance(data, bytes) or not 1 <= len(data) <= 4096:
        raise ValueError('File size')
    text = data.decode('utf-8')
    if any(ord(c)<32 and c not in '\r\n\t' for c in text):
        raise ValueError('Control character')
    return sha256(data).hexdigest()

if __name__ == '__main__':
    print(validate('note.txt', 'text/plain', b'Training'))
