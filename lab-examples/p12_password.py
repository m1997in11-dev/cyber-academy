import hashlib
import hmac
import secrets

def derive(password, salt):
    return hashlib.pbkdf2_hmac('sha256', password.encode(), salt, 600000)

def enroll(password):
    salt = secrets.token_bytes(16)
    return salt, derive(password, salt)

def verify(password, record):
    salt, digest = record
    return hmac.compare_digest(derive(password, salt), digest)

if __name__ == '__main__':
    password = secrets.token_urlsafe(18)
    record = enroll(password)
    print('Correct:', verify(password, record))
    print('Wrong:', verify('wrong', record))
