
import json
import re
import shutil
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urljoin

from build_site import build_site

HTML = Path(__file__).resolve().parents[1]
SUITE = HTML.parent / "saudi-architect-master"


class Links(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.urls = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.urls.extend(value for key, value in attrs if key in {"href", "src"} and value)


class SiteTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.output = Path(folder.name) / "site"
        self.content = HTML / "content"
        build_site(self.content, SUITE, self.output)

    def read(self, route):
        return (self.output / route).read_text(encoding="utf-8")

    def links(self, route, base="https://example.org/"):
        return {urljoin(base + route, url) for url in Links(self.read(route)).urls}

    def test_technical_design_routes_share_one_target(self):
        root = self.links("index.html")
        self.assertIn("https://example.org/topics/index.html", root)
        self.assertIn("https://example.org/stages/index.html", root)
        topic = "topics/sa-deliverables-workstages/index.html"
        stage = "stages/4/index.html"
        lesson = "https://example.org/lessons/what-technical-design-produces/index.html"
        self.assertIn("https://example.org/" + topic, self.links("topics/index.html"))
        self.assertIn(lesson, self.links(topic))
        self.assertIn(lesson, self.links(stage))
        stages = self.links("stages/index.html")
        for stage_id in range(8):
            self.assertIn(f"https://example.org/stages/{stage_id}/index.html", stages)

    def test_nested_static_export(self):
        base = "https://example.org/atlas-preview/"
        route = "lessons/reading-a-project-brief/index.html"
        links = self.links(route, base)
        for target in ("assets/site.css", "reference/sources/briefing/index.html",
                       "topics/sa-building-programming/index.html", "stages/1/index.html"):
            self.assertIn(base + target, links)
            self.assertTrue((self.output / target).is_file())
        self.assertIn("A neighbourhood visitor centre", self.read(route))
        self.assertIn("Lesson available", self.read("topics/sa-architect-calculator/index.html"))

    def test_topic_pages_distinguish_dedicated_and_related_lessons(self):
        topics = json.loads((self.content / "curriculum.json").read_text(encoding="utf-8"))["topics"]
        lessons = json.loads((self.content / "lessons.json").read_text(encoding="utf-8"))
        reviewed = [lesson for lesson in lessons if lesson["reviewStatus"] == "reviewed"]
        for topic in topics:
            key = topic["id"]
            with self.subTest(topic=key):
                page = self.read(f"topics/{key}/index.html")
                dedicated = [lesson["id"] for lesson in reviewed if lesson["primaryTopicId"] == key]
                related = [lesson["id"] for lesson in reviewed if key in lesson["relatedTopicIds"]
                           and lesson["primaryTopicId"] != key]
                before, heading, after = page.partition("<h2>Related lessons</h2>")
                self.assertTrue(dedicated)
                self.assertIn("<h2>Topic lesson", before)
                self.assertEqual(bool(heading), bool(related))
                for section, expected in [(before, dedicated), (after, related)]:
                    self.assertEqual(re.findall(r'id="open-([^"]+)" data-lesson-link', section), expected)

    def test_references_export_public_fields_and_reverse_links(self):
        source = self.read("reference/sources/briefing/index.html")
        self.assertIn("Sections 1–3", source)
        document = "reference/documents/brief-schedule/index.html"
        self.assertIn("Schedule of Accommodation", self.read(document))
        self.assertIn("https://example.org/stages/1/index.html", self.links(document))
        entries = json.loads(self.read("search/index.json"))
        self.assertIn("scd-noc", {entry["id"] for entry in entries if entry["kind"] == "term"})
        self.assertNotIn("inputSha256", self.read("search/index.json"))

    def test_unreviewed_source_stays_out_of_export(self):
        content = self.output.parent / "content"
        shutil.copytree(self.content, content)
        path = content / "reference.json"
        reference = json.loads(path.read_text(encoding="utf-8"))
        reference["sources"].append({"id": "private-draft", "reviewStatus": "draft", "summary": "PRIVATE_MARKER"})
        path.write_text(json.dumps(reference), encoding="utf-8")
        build_site(content, SUITE, self.output, release=False)
        self.assertFalse((self.output / "reference/sources/private-draft/index.html").exists())
        self.assertNotIn("PRIVATE_MARKER", self.read("search/index.json"))

    def test_practice_export_excludes_authoring_notes(self):
        content = self.output.parent / "content"
        shutil.copytree(self.content, content)
        path = content / "lessons.json"
        lessons = json.loads(path.read_text(encoding="utf-8"))
        hotel = next(lesson for lesson in lessons if lesson["id"] == "three-questions-at-handover")
        question = hotel["questions"][1]
        for record in (question, question["choices"][0], question["evidenceCards"][0], question["checks"][0]):
            record["reviewNote"] = "PRIVATE_MARKER"
        path.write_text(json.dumps(lessons), encoding="utf-8")
        build_site(content, SUITE, self.output, release=True)
        payload = self.read("data/study.json")
        self.assertFalse("PRIVATE_MARKER" in payload, "an authoring field reached the practice export")
        self.assertIn(question["prompt"], payload)

    def test_practice_stages_can_differ_from_the_lesson(self):
        bank = json.loads(self.read("data/study.json"))["questions"]
        self.assertEqual(bank["in-use-track-safety-licence-renewal"]["stageIds"], [7])
        self.assertEqual(bank["when-a-fit-out-changes-the-use-scenario"]["stageIds"], [2, 3, 7])
        self.assertEqual(bank["when-a-fit-out-changes-the-use-recall"]["stageIds"], [2, 3])

    def test_output_cannot_be_nested_under_render_inputs(self):
        with patch("build_site.render_site", side_effect=AssertionError("render started")):
            with self.assertRaisesRegex(ValueError, "dedicated output"):
                build_site(self.content, SUITE, HTML / "assets" / "preview")

    def test_maps_have_matching_controls_and_text_targets(self):
        for name in ("from-brief-to-use", "who-reviews-what",
                     "how-the-facade-deals-with-climate", "what-evidence-supports-handover"):
            page = self.read(f"atlas/{name}/index.html")
            controls = set(re.findall(r'data-select="([a-z0-9-]+)"', page))
            targets = set(re.findall(r'id="([a-z0-9-]+)" data-selection-panel', page))
            self.assertEqual(controls, targets)
            self.assertTrue(controls)

    def test_release_validation_reports_broken_page_target(self):
        from build_site import validate_export

        page = self.output / "index.html"
        page.write_text(page.read_text(encoding="utf-8") +
                        '<a href="lessons/missing/index.html">Broken</a>', encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "index.html.*lessons/missing/index.html"):
            validate_export(self.output)

    def test_rebuild_removes_withdrawn_generated_pages_only(self):
        content = self.output.parent / "content"
        shutil.copytree(self.content, content)
        path = content / "reference.json"
        reference = json.loads(path.read_text(encoding="utf-8"))
        obsolete = {**reference["sources"][0], "id": "obsolete-reading"}
        reference["sources"].append(obsolete)
        path.write_text(json.dumps(reference), encoding="utf-8")
        build_site(content, SUITE, self.output, release=True)
        old_page = self.output / "reference/sources/obsolete-reading/index.html"
        self.assertTrue(old_page.is_file())
        owned_by_user = old_page.with_name("unrelated.txt")
        owned_by_user.write_text("keep", encoding="utf-8")
        reference["sources"].pop()
        path.write_text(json.dumps(reference), encoding="utf-8")
        build_site(content, SUITE, self.output, release=True)
        self.assertFalse(old_page.exists())
        self.assertEqual(owned_by_user.read_text(encoding="utf-8"), "keep")
