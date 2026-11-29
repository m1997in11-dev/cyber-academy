import argparse
import os
from flask import Flask, jsonify

PORTS = tuple(range(9000, 9006))

def create_app(port):
    if port not in PORTS:
        raise ValueError('Outside training scope')
    app = Flask(__name__)
    @app.get('/')
    def index():
        return jsonify(service='Training service', port=port, environment='training')
    @app.get('/health')
    def health():
        return jsonify(status='healthy', pid=os.getpid(), port=port)
    return app

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, choices=PORTS, required=True)
    port = parser.parse_args().port
    create_app(port).run(host='127.0.0.1', port=port, debug=False, threaded=False)
