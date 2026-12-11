
import json
import shutil
import tempfile
import unittest
from pathlib import Path

from catalogue import load_catalogue

HTML = Path(__file__).resolve().parents[1]
SUITE = HTML.parent / "saudi-architect-master"


class CatalogueTest(unittest.TestCase):
    def test_registry_and_stage_ids(self):
        data = load_catalogue(HTML / "content", SUITE)
        self.assertEqual({p.name for p in (SUITE / "subskills").glob("sa-*") if p.is_dir()},
                         {record["id"] for record in data["topics"]})
        self.assertEqual(len(data["topics"]), 43)
        self.assertEqual(len(data["groups"]), 6)
        self.assertEqual([record["id"] for record in data["stages"]], list(range(8)))
        self.assertEqual(data["starterLessonId"], "reading-a-project-brief")
        self.assertEqual({q["type"] for q in data["lessons"][0]["questions"]}, {"recall", "scenario"})

    def test_rejects_invalid_or_stale_content(self):
        changes = {
            "duplicate": ("lessons", lambda data: data.append(data[0]), "reading-a-project-brief"),
            "missing topic": ("lessons", lambda data: data[0].update(primaryTopicId="sa-missing"), "sa-missing"),
            "missing locator": ("reference", lambda data: data["sources"][0].update(section=""), "briefing"),
            "stale source": ("reference", lambda data: data["sources"][0].update(inputSha256="0" * 64),
                             "briefing.*reading-a-project-brief"),
        }
        for name, (file, change, message) in changes.items():
            with self.subTest(name=name), tempfile.TemporaryDirectory() as folder:
                content = Path(folder) / "content"
                shutil.copytree(HTML / "content", content)
                path = content / (file + ".json")
                data = json.loads(path.read_text(encoding="utf-8"))
                change(data)
                path.write_text(json.dumps(data), encoding="utf-8")
                with self.assertRaisesRegex(ValueError, message):
                    load_catalogue(content, SUITE)

    def test_review_fingerprints_accept_checkout_line_endings(self):
        content = HTML / "content"
        sources = json.loads((content / "reference.json").read_text(encoding="utf-8"))["sources"]
        for ending in (b"\n", b"\r\n"):
            with self.subTest(ending=ending), tempfile.TemporaryDirectory() as folder:
                checkout_suite = Path(folder)
                for module in (SUITE / "subskills").iterdir():
                    if module.is_dir():
                        (checkout_suite / "subskills" / module.name).mkdir(parents=True)
                for source in sources:
                    relative = source["inputPath"]
                    target = checkout_suite / relative
                    target.parent.mkdir(parents=True, exist_ok=True)
                    canonical = (SUITE / relative).read_bytes().replace(b"\r\n", b"\n")
                    target.write_bytes(canonical.replace(b"\n", ending))
                data = load_catalogue(content, checkout_suite, release=True)
                self.assertTrue(all(topic["coverage"] == "lesson" for topic in data["topics"]))
                edited = checkout_suite / sources[0]["inputPath"]
                edited.write_bytes(edited.read_bytes() + ending + b"Unreviewed text.")
                with self.assertRaisesRegex(ValueError, "briefing: source changed since review"):
                    load_catalogue(content, checkout_suite, release=True)

    def test_release_covers_every_topic_and_preserves_the_pilot(self):
        data = load_catalogue(HTML / "content", SUITE, release=True)
        expected = {
            "reading-a-project-brief", "why-building-form-matters", "who-has-jurisdiction",
            "when-a-fit-out-changes-the-use", "detailing-for-heat-dust-and-coastal-exposure",
            "energy-evidence-and-mostadam", "what-a-fire-strategy-coordinates",
            "three-questions-at-handover", "what-technical-design-produces",
            "recording-a-change-on-site", "who-takes-design-responsibility",
            "what-to-check-before-a-contract-notice",
        }
        self.assertTrue(expected <= {lesson["id"] for lesson in data["lessons"]})
        self.assertEqual({lesson["primaryTopicId"] for lesson in data["lessons"]},
                         {topic["id"] for topic in data["topics"]})
        self.assertEqual(len(data["lessons"]), 43)
        counts = [len(lesson["questions"]) for lesson in data["lessons"]]
        self.assertEqual(sum(counts), 167)
        self.assertEqual(sum(count > 2 for count in counts), 43)

    def test_release_requires_five_complete_maps(self):
        data = load_catalogue(HTML / "content", SUITE, release=True)
        maps = {record["id"]: record for record in data["maps"]}
        self.assertEqual(set(maps), {"from-brief-to-use", "who-reviews-what",
                                     "how-the-facade-deals-with-climate", "what-evidence-supports-handover",
                                     "statutory-relationships"})
        self.assertEqual(sum(item["id"].startswith("stage-") for item in maps["from-brief-to-use"]["selections"]), 8)
        self.assertEqual(len(maps["who-reviews-what"]["contexts"]), 3)
        self.assertEqual({item["feature"] for item in maps["how-the-facade-deals-with-climate"]["selections"]},
                         {"shading", "joint", "air-intake", "fixing"})
        self.assertEqual(len(maps["what-evidence-supports-handover"]["lanes"]), 3)

    def test_map_rejects_missing_text_source_or_destination(self):
        for field, value in [("explanation", ""), ("sourceIds", []),
                             ("destination", {"kind": "lesson", "id": "unpublished"})]:
            with self.subTest(field=field), tempfile.TemporaryDirectory() as folder:
                content = Path(folder) / "content"
                shutil.copytree(HTML / "content", content)
                path = content / "maps.json"
                maps = json.loads(path.read_text(encoding="utf-8"))
                maps[0]["selections"][0][field] = value
                path.write_text(json.dumps(maps), encoding="utf-8")
                with self.assertRaisesRegex(ValueError, "stage-0"):
                    load_catalogue(content, SUITE)

    def test_release_rejects_missing_lesson_and_invalid_evidence(self):
        def remove_foundations_lesson(lessons):
            lessons[:] = [lesson for lesson in lessons if lesson["primaryTopicId"] != "sa-architect-foundations"]

        changes = {
            "missing pilot lesson": (lambda lessons: lessons.pop(1), "missing pilot lessons: why-building-form-matters"),
            "related lesson only": (remove_foundations_lesson, "without a dedicated reviewed lesson: sa-architect-foundations"),
            "extra recall": (lambda lessons: lessons[0]["questions"].append(
                {**lessons[0]["questions"][0], "id": "extra-recall"}), "reading-a-project-brief"),
            "missing scenario": (lambda lessons: lessons[0].update(
                questions=[lessons[0]["questions"][0]]), "reading-a-project-brief"),
            "unreviewed answer source": (lambda lessons: lessons[0]["questions"][0].update(
                sourceIds=["unreviewed"]), "reading-a-project-brief.*unreviewed"),
            "missing stage": (lambda lessons: lessons[0].update(stageIds=[]), "reading-a-project-brief.*stageIds"),
            "unknown practice stage": (lambda lessons: lessons[0]["questions"][0].update(stageIds=[8]),
                                       "reading-a-project-brief-recall.*stage IDs"),
        }
        for name, (change, message) in changes.items():
            with self.subTest(name=name), tempfile.TemporaryDirectory() as folder:
                content = Path(folder) / "content"
                shutil.copytree(HTML / "content", content)
                path = content / "lessons.json"
                lessons = json.loads(path.read_text(encoding="utf-8"))
                change(lessons)
                path.write_text(json.dumps(lessons), encoding="utf-8")
                with self.assertRaisesRegex(ValueError, message):
                    load_catalogue(content, SUITE, release=True)
