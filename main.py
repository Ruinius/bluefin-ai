import os
import http.server
import socketserver

def main():
    PORT = 8000
    # Path to the wireframe directory relative to the project root
    DIRECTORY = os.path.join("docs", "design-docs", "wireframe")
    
    if not os.path.exists(DIRECTORY):
        print(f"Warning: Directory '{DIRECTORY}' does not exist yet.")
        print("Creating it now with a placeholder index.html...")
        os.makedirs(DIRECTORY, exist_ok=True)
        
        index_path = os.path.join(DIRECTORY, "index.html")
        if not os.path.exists(index_path):
            with open(index_path, "w") as f:
                f.write("""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe Placeholder</title>
    <style>
        body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #f0f2f5; }
        .card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: center; }
        h1 { color: #1a73e8; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Wireframe Placeholder</h1>
        <p>The wireframe files have not been generated yet.</p>
        <p>Please follow the plan in <code>docs/PLANS.md</code> to build the wireframe.</p>
    </div>
</body>
</html>""")

    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=DIRECTORY, **kwargs)

    print(f"Serving wireframe at http://localhost:{PORT}")
    print("Press Ctrl+C to stop.")
    
    # Allow address reuse to avoid "Address already in use" errors on restart
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
            httpd.server_close()

if __name__ == "__main__":
    main()
