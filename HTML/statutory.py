"""Read the reviewed statutory graph and render its four figures for static export."""
import base64
import hashlib
import json
import re
import subprocess
from pathlib import Path

MAP_ID = "statutory-relationships"
VIEWS = {
    "code_stack": "code-law-and-volumes",
    "municipal_permit": "municipal-building-permits",
    "parallel_approvals": "other-project-approvals",
    "conflict_order": "how-to-resolve-conflicting-texts",
}


def load_views(graph, markdown, source_record):
    blocks = {key: (body, payload) for key, body, payload in re.findall(
        r"<!-- mermaid:id=(\w+) -->\n```mermaid\n(.*?)%% portable-canonical-v2:([\w-]+)\n```",
        markdown, re.DOTALL)}
    if [view["id"] for view in graph["diagrams"]] != list(VIEWS) or blocks.keys() != VIEWS.keys():
        raise ValueError("statutory graph: expected four matching Mermaid views")
    sources = graph["sources"]
    summaries = {}
    for view in graph["diagrams"]:
        key, data = view["id"], view["data"]
        labels = {node["id"]: node["label"] for node in data["nodes"]}
        if len(labels) != len(data["nodes"]) or not all(re.fullmatch(r"[a-z][a-z0-9_]*", n) for n in labels):
            raise ValueError(f"{key}: invalid or duplicate node")
        pairs = set()
        for edge in data["edges"]:
            start, end, label = edge["from"], edge["to"], edge["label"]
            refs = edge.get("sourceIds", [])
            arrow = edge.get("arrow", "-->")
            if (start not in labels or end not in labels or (start, end) in pairs or not label
                    or arrow not in {"-->", "-.->"} or not refs or set(refs) - sources.keys()):
                raise ValueError(f"{key}: invalid relationship or missing citation for {start} → {end}")
            pairs.add((start, end))
            for ref in refs:
                summaries.setdefault(ref, edge.get("note") or f"{labels[start]} {label} {labels[end]}.")
        body, encoded = blocks[key]
        portable = json.loads(base64.urlsafe_b64decode(encoded + "=" * (-len(encoded) % 4)))
        if (portable.get("sourceSha256") != hashlib.sha256(body.encode()).hexdigest()
                or any(portable.get(field) != value for field, value in view.items())):
            raise ValueError(f"{key}: regenerate the skill Mermaid from the reviewed graph")
        view["slug"] = VIEWS[key]
        # The image's HTML alternative uses the skill accessibility description.
        view["mermaid"] = "\n".join(line for line in body.splitlines()
                                   if not line.lstrip().startswith(("accTitle:", "accDescr:")))

    readings = []
    for key, ref in sources.items():
        if (not all(ref.get(field) for field in ("title", "issuer", "section", "url"))
                or not ref["url"].startswith("https://") or key not in summaries):
            raise ValueError(f"statutory graph: incomplete or unused source {key}")
        readings.append({**source_record, "id": "statute-" + key,
                         "title": ref["title"], "issuer": ref["issuer"], "type": "Official publication",
                         "section": ref["section"], "officialUrl": ref["url"], "summary": summaries[key],
                         "reviewedOn": graph["reviewedOn"]})
    return graph["diagrams"], readings


def write_figures(views, output):
    script = Path(__file__).with_name("render_statutory.mjs")
    sources = {view["slug"]: view["mermaid"] for view in views}
    run = subprocess.run(["node", str(script)], input=json.dumps(sources),
                         capture_output=True, encoding="utf-8")
    if run.returncode:
        raise ValueError(f"Statutory SVG rendering failed (install HTML dependencies with npm ci): {run.stderr.strip()}")
    figures = json.loads(run.stdout)
    output.mkdir(parents=True, exist_ok=True)
    for slug in sources:
        (output / f"{slug}.svg").write_text(figures[slug], encoding="utf-8")
