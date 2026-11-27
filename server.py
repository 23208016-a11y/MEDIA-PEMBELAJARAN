# Jalankan: python server.py  -> buka http://localhost:8000
import http.server, socketserver, webbrowser
PORT = 8000
with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as s:
    print(f"Buka http://localhost:{PORT}  (Ctrl+C untuk berhenti)")
    webbrowser.open(f"http://localhost:{PORT}")
    s.serve_forever()
