"""Local training service controller; no arbitrary commands or targets."""
import atexit
import json
import subprocess
import sys
from pathlib import Path
from urllib.request import build_opener, ProxyHandler

BASE = Path(__file__).resolve().parent
PORTS = tuple(range(9000, 9006))

class Controller:
    def __init__(self):
        self.children = {}
        self.opener = build_opener(ProxyHandler({}))

    def check(self, port):
        if type(port) is not int or port not in PORTS:
            raise ValueError('Outside training scope')

    def start(self, port):
        self.check(port)
        child = self.children.get(port)
        if child is not None and child.poll() is None:
            return
        logs = BASE / 'logs'
        logs.mkdir(exist_ok=True, mode=0o700)
        with (logs / f'server-{port}.log').open('ab') as log:
            self.children[port] = subprocess.Popen(
                [sys.executable, str(BASE / 'p02_service.py'), '--port', str(port)],
                cwd=BASE, stdout=log, stderr=subprocess.STDOUT, shell=False)

    def status(self, port):
        self.check(port)
        child = self.children.get(port)
        if child is None or child.poll() is not None:
            return 'OFFLINE'
        try:
            with self.opener.open(f'http://127.0.0.1:{port}/health', timeout=1) as r:
                data = json.loads(r.read(4096))
            if data.get('pid') == child.pid and data.get('port') == port and data.get('status') == 'healthy':
                return 'ONLINE'
        except (OSError, ValueError, AttributeError):
            pass
        return 'STARTING'

    def stop(self, port):
        self.check(port)
        child = self.children.get(port)
        if child is not None and child.poll() is None:
            child.terminate()
            try:
                child.wait(timeout=3)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
        self.children.pop(port, None)

    def close(self):
        for port in list(self.children):
            self.stop(port)

if __name__ == '__main__':
    controller = Controller()
    atexit.register(controller.close)
    while True:
        try:
            command = input('start PORT / stop PORT / status / quit: ').split()
            if command == ['quit']:
                break
            if command == ['status']:
                for port in PORTS:
                    print(port, controller.status(port))
            elif len(command) == 2 and command[0] in ('start', 'stop'):
                getattr(controller, command[0])(int(command[1]))
            else:
                print('Invalid command')
        except (EOFError, KeyboardInterrupt):
            break
        except (ValueError, OSError) as exc:
            print(exc)
