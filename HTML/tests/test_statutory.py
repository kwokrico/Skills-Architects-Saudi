import json
import runpy
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

from build_site import HTML_DIR, build_site
from statutory import VIEWS, load_views

SUITE = HTML_DIR.parent / "saudi-architect-master"
FOLDER = SUITE / "references/statutory"
CANONICAL = FOLDER / "statutory-relationships.canonical.json"
MARKDOWN = FOLDER / "statutory-relationships.md"


class StatutoryTest(unittest.TestCase):
    def test_skill_and_export_match_every_relationship(self):
        graph = json.loads(CANONICAL.read_text(encoding="utf-8"))
        renderer = runpy.run_path(str(SUITE / "scripts/render_statutory.py"))
        self.assertEqual(renderer["render_markdown"](graph), MARKDOWN.read_text(encoding="utf-8"))
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "site"
            build_site(HTML_DIR / "content", SUITE, output, release=True)
            for view in graph["diagrams"]:
                slug = VIEWS[view["id"]]
                svg = ET.parse(output / "assets/statutory" / (slug + ".svg")).getroot()
                nodes = {n.get("data-id"): n.get("data-label") for n in svg.iter() if n.get("class") == "node"}
                self.assertEqual(nodes, {n["id"]: n["label"] for n in view["data"]["nodes"]})
                arrows = {(n.get("data-from"), n.get("data-to"), n.get("data-label"), n.get("data-style"))
                          for n in svg.iter() if n.get("class") == "edge" and n.get("data-arrow-end") == "true"}
                expected = {(e["from"], e["to"], e["label"], "dotted" if e.get("arrow") else "solid")
                            for e in view["data"]["edges"]}
                self.assertEqual(arrows, expected)
                page = (output / "atlas/statutory-relationships" / slug / "index.html").read_text(encoding="utf-8")
                for edge in view["data"]["edges"]:
                    start, end = edge["from"], edge["to"]
                    row = page.split(f'<li id="{start}-{end}">', 1)[1].split("</li>", 1)[0]
                    self.assertIn(f"{nodes[start]}</strong> {edge['label']} <strong>{nodes[end]}", row)
                    for ref in edge["sourceIds"]:
                        self.assertIn(f'reference/sources/statute-{ref}/index.html', row)

    def test_rejects_unknown_endpoint_and_uncited_edge(self):
        for field, value in [("to", "unknown"), ("sourceIds", []), ("sourceIds", ["missing"])]:
            graph = json.loads(CANONICAL.read_text(encoding="utf-8"))
            graph["diagrams"][0]["data"]["edges"][0][field] = value
            with self.subTest(field=field, value=value), self.assertRaisesRegex(ValueError, "code_stack"):
                load_views(graph, MARKDOWN.read_text(encoding="utf-8"), {})
