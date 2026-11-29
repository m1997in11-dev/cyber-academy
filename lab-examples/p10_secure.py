import hashlib
import os
DEBUG = False
def get_password():
    return os.environ["LAB_PASSWORD"]
def file_hash(data):
    return hashlib.sha256(data).hexdigest()
