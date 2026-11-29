from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class Handler(BaseHTTPRequestHandler):
    server_version = "TrainingServer/1.0"
    sys_version = ""
    def do_GET(self):
        routes = {"/": {"service": "Enumeration Lab", "environment": "training"}, "/health": {"status": "healthy"}, "/api/version": {"version": "1.0.0"}}
        body = json.dumps(routes.get(self.path, {"error": "Not found"})).encode()
        self.send_response(200 if self.path in routes else 404)
        for k,v in {"Content-Type":"application/json", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff", "Content-Length":str(len(body))}.items():
            self.send_header(k,v)
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    HTTPServer(("127.0.0.1",9006), Handler).serve_forever()
