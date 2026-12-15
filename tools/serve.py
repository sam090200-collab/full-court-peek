# Tiny static server for Full-Court Peek (fallback when Node.js is not installed).
# Usage: python tools/serve.py [port]
# Python's own "http.server" can send .js files with the wrong type on Windows, which stops the game from loading; this one sets the types itself.
import http.server, os, socketserver, sys, webbrowser

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {'': 'application/octet-stream', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
                      '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg',
                      '.webp': 'image/webp', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8'}
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
for _ in range(20):
    try:
        httpd = socketserver.ThreadingTCPServer(('127.0.0.1', port), Handler); break
    except OSError:
        port += 1
else:
    sys.exit('Could not start the server: no free port')
url = 'http://localhost:%d/' % port
print('\n  Full-Court Peek is running at  %s\n  Keep this window open while you play. Close it to stop.\n' % url, flush=True)
if not os.environ.get('FCP_NO_OPEN'): webbrowser.open(url)
try: httpd.serve_forever()
except KeyboardInterrupt: pass
