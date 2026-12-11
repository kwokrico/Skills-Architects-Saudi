"""Run the mobile comparison locally with: python preview.py"""
import argparse
import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1] / "HTML" / "public"
VERSIONS = {"before", "after"}


class Preview(BaseHTTPRequestHandler):
    def do_GET(self):
        route = unquote(urlsplit(self.path).path).strip("/")
        if route in {"", "compare.html", "variant.mjs", "variant.css"}:
            file = HERE / (route or "compare.html")
            variant = ""
        else:
            variant, _, name = route.partition("/")
            file = (SITE / name).resolve()
            if variant not in VERSIONS or not file.is_relative_to(SITE):
                self.send_error(404)
                return
            if file.is_dir():
                file = file / "index.html"
        if not file.is_file():
            self.send_error(404)
            return
        body = file.read_bytes()
        if variant and file.suffix == ".html":
            bank = json.loads((SITE / "data/study.json").read_text(encoding="utf-8"))
            question = next(q for q in bank["questions"].values()
                            if q["type"] == "scenario" and q["lessonId"] == "three-questions-at-handover")
            seed = {"version": 1, "lastLesson": "reading-a-project-brief", "bookmarks": [],
                    "studied": [], "missed": {}, "recallReview": {}, "sessions": [
                        {"id": "demo-hotel", "setKey": "case:handover", "cursor": 0,
                         "items": [{"questionId": question["id"], "revision": question["revision"]}]}]}
            key = f"atlas-prototype-{variant}-progress"
            startup = (f"<script>if(localStorage.getItem('{key}')===null){{const demo={json.dumps(seed)};"
                       f"demo.sessions[0].id=crypto.randomUUID();localStorage.setItem('{key}',JSON.stringify(demo));}}</script>")
            startup += '<script type="module" src="/variant.mjs"></script>'
            if variant == "after":
                startup += '<link rel="stylesheet" href="/variant.css">'
            body = body.replace(b"</head>", startup.encode() + b"</head>")
        if variant and file.suffix == ".mjs":
            for original, replacement in [(b"saudi-atlas-progress", f"atlas-prototype-{variant}-progress"),
                                          (b"saudi-atlas-practice", f"atlas-prototype-{variant}-practice")]:
                body = body.replace(original, replacement.encode())
        content_type = "text/javascript" if file.suffix == ".mjs" else mimetypes.guess_type(file.name)[0]
        self.send_response(200)
        self.send_header("Content-Type", (content_type or "application/octet-stream") + "; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_):
        pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8778)
    options = parser.parse_args()
    if not (SITE / "index.html").exists():
        parser.exit(1, "Build HTML/public with HTML/build_site.py --release before starting.\n")
    with ThreadingHTTPServer(("127.0.0.1", options.port), Preview) as server:
        print(f"http://127.0.0.1:{server.server_port}/", flush=True)
        server.serve_forever()
