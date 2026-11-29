import secrets
import hmac

class Session:
    def __init__(self, now):
        self.csrf = secrets.token_urlsafe(32)
        self.created = self.last = now
        self.revoked = False

    def authorize(self, now, origin, token):
        if self.revoked or now < self.last or now-self.created >= 7200 or now-self.last >= 900:
            return False
        if origin != 'http://127.0.0.1:9020' or not isinstance(token, str) or not token.isascii() or len(token)>128:
            return False
        if not hmac.compare_digest(self.csrf, token):
            return False
        self.last = now
        return True

if __name__ == '__main__':
    s = Session(0)
    print(s.authorize(10, 'http://127.0.0.1:9020', s.csrf))
    print(s.authorize(11, 'http://127.0.0.1:9020', 'wrong'))
