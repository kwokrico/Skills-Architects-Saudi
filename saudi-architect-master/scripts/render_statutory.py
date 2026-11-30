"""Regenerate the skill's cited Mermaid diagrams from its statutory graph."""
import base64
import hashlib
import json
from pathlib import Path

FOLDER = Path(__file__).resolve().parents[1] / "references" / "statutory"


def mermaid(diagram):
    data = diagram["data"]
    lines = [
        f"flowchart {data['direction']}",
        f"  accTitle: {diagram['title']}",
        f"  accDescr: {diagram['accessibility']}",
    ]
    for node in data["nodes"]:
        lines.append(f'  {node["id"]}["{node["label"]}"]')
    for edge in data["edges"]:
        arrow = edge.get("arrow", "-->")
        lines.append(f"  {edge['from']} {arrow}|{edge['label']}| {edge['to']}")
    return "\n".join(lines) + "\n"


def render_markdown(graph):
    sections = [f"# {graph['title']}", graph["description"],
                f"Reviewed {graph['reviewedOn']}. Dashed arrows show relationships with a stated applicability condition."]
    for diagram in graph["diagrams"]:
        source = mermaid(diagram)
        payload = {**diagram, "styles": [], "version": 1,
                   "sourceSha256": hashlib.sha256(source.encode()).hexdigest()}
        portable = base64.urlsafe_b64encode(json.dumps(
            payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")
        ).encode()).decode().rstrip("=")
        sections.extend([
            f"## {diagram['title']}", diagram["description"],
            f"<!-- mermaid:id={diagram['id']} -->\n```mermaid\n{source}%% portable-canonical-v2:{portable}\n```",
        ])
        labels = {node["id"]: node["label"] for node in diagram["data"]["nodes"]}
        rows = []
        for edge in diagram["data"]["edges"]:
            sentence = f"{labels[edge['from']]} {edge['label']} {labels[edge['to']]}."
            links = [f"[{graph['sources'][key]['title']}, {graph['sources'][key]['section']}]({graph['sources'][key]['url']})"
                     for key in edge["sourceIds"]]
            rows.append(" ".join(filter(None, ["-", sentence, edge.get("note"), " · ".join(links)])))
        sections.append("\n".join(rows))
    return "\n\n".join(sections) + "\n"


if __name__ == "__main__":
    graph = json.loads((FOLDER / "statutory-relationships.canonical.json").read_text(encoding="utf-8"))
    (FOLDER / "statutory-relationships.md").write_text(render_markdown(graph), encoding="utf-8", newline="\n")
