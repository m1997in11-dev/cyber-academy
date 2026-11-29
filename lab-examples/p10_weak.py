import hashlib
DEBUG = True
PASSWORD = "DEMO_PASSWORD_ONLY"
def file_hash(data):
    return hashlib.md5(data).hexdigest()
