"""Local website preview. Only serve site assets and the fixed public board query."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import mimetypes
import subprocess

class Preview(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Host") != "127.0.0.1:8193":
            return self.send_error(403)
        name = self.path.split("?")[0][1:] or "index.html"
        if name == "board-posts":
            try:
                data = subprocess.check_output([
                    "gh", "api", "repos/EgorGDPS/EgorGDPS.github.io/issues?creator=EgorGDPS&state=open&per_page=100",
                    "--jq", '[.[] | select(.user.id==85242323 and (.title|test("^\\\\[board\\\\]";"i")) and (.pull_request==null)) | {title,body,created_at,state,user:{id:.user.id}}]'
                ], timeout=8)
            except subprocess.SubprocessError:
                return self.send_error(502)
            mime = "application/json"
        elif name in ("index.html","board.html","style.css","projects.js","activity.js","board.js","landscape.js"):
            data = Path(__file__).with_name(name).read_bytes()
            mime = mimetypes.guess_type(name)[0]
        else:
            return self.send_error(404)
        self.send_response(200)
        self.send_header("Content-Type", mime+"; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

ThreadingHTTPServer(("127.0.0.1",8193), Preview).serve_forever()
