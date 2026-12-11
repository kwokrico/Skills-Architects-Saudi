
"""Validate the atlas catalogue against the Saudi skill sources."""
import hashlib
import json
import re
from collections import Counter
from datetime import date
from pathlib import Path

from statutory import MAP_ID, load_views

SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*\Z")
REVIEWED = "reviewed"
PILOT_LESSONS = {
    "reading-a-project-brief", "why-building-form-matters", "who-has-jurisdiction",
    "when-a-fit-out-changes-the-use", "detailing-for-heat-dust-and-coastal-exposure",
    "energy-evidence-and-mostadam", "what-a-fire-strategy-coordinates", "three-questions-at-handover",
    "what-technical-design-produces", "recording-a-change-on-site",
    "who-takes-design-responsibility", "what-to-check-before-a-contract-notice",
}
PILOT_MAPS = {"from-brief-to-use", "who-reviews-what", "how-the-facade-deals-with-climate",
              "what-evidence-supports-handover", MAP_ID}


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def source_fingerprint(path: Path) -> str:
    return hashlib.sha256(path.read_bytes().replace(b"\r\n", b"\n")).hexdigest()


def index(records, name, numeric=False):
    result = {}
    for record in records:
        key = record.get("id")
        valid = type(key) is int if numeric else isinstance(key, str) and SLUG.fullmatch(key)
        if not valid or key in result:
            raise ValueError(f"{name}: invalid or duplicate ID {key!r}")
        result[key] = record
    return result


def require_fields(record, fields):
    for field in fields:
        if not record.get(field):
            raise ValueError(f"{record['id']}: missing {field}")


def require_links(owner, keys, registry):
    for key in keys:
        if key not in registry:
            raise ValueError(f"{owner}: unknown or unreviewed linked record {key}")


def validate_scored_set(owner, ids, questions):
    if not isinstance(ids, list) or not ids:
        raise ValueError(f"{owner}: missing scored scenarios")
    require_links(owner, ids, questions)
    if len(set(ids)) != len(ids) or any(questions[q]["type"] != "scenario" for q in ids):
        raise ValueError(f"{owner}: expected distinct scored scenarios")


def validate_maps(maps, lessons, sources, release):
    registry = index(maps, "map")
    if release and registry.keys() != PILOT_MAPS:
        raise ValueError("pilot map inventory differs: " + ", ".join(sorted(PILOT_MAPS ^ registry.keys())))
    selections = []
    for item in registry.values():
        key = item["id"]
        if key == MAP_ID:
            require_fields(item, ["title", "intro", "sourceIds"])
            if set(item["sourceIds"]) != {"statutory-graph", "statutory-mermaid"}:
                raise ValueError(f"{key}: the reviewed graph and Mermaid are required")
            selections.append(item)
            continue
        require_fields(item, ["title", "intro", "defaultContextId", "contexts", "lanes", "selections"])
        contexts = index(item["contexts"], f"{key} context")
        lanes = index(item["lanes"], f"{key} lane")
        entries = index(item["selections"], f"{key} selection")
        require_links(key, [item["defaultContextId"]], contexts)
        for context in contexts.values():
            require_fields(context, ["title", "summary"])
        for lane in lanes.values():
            require_fields(lane, ["title"])
        for selection in entries.values():
            owner = selection["id"]
            require_fields(selection, ["label", "explanation", "evidence", "sourceIds",
                                       "destination", "contextIds", "laneId"])
            require_links(owner, selection["contextIds"], contexts)
            require_links(owner, [selection["laneId"]], lanes)
            destination = selection["destination"]
            targets = {"lesson": lessons, "source": sources}.get(destination.get("kind"), {})
            require_links(owner, [destination.get("id")], targets)
        selections.extend(entries.values())
        if release and key == "from-brief-to-use":
            if not ({f"stage-{n}" for n in range(8)} |
                    {"permit-review", "tender-release", "construction-release"}) <= entries.keys():
                raise ValueError(f"{key}: stage and separate release entries are required")
        if release and key == "who-reviews-what":
            if contexts.keys() != {"authority-unknown", "municipal-example", "special-authority-example"}:
                raise ValueError(f"{key}: three authority contexts are required")
        if release and key == "how-the-facade-deals-with-climate":
            pairs = {(selection.get("feature"), context) for selection in entries.values()
                     for context in selection["contextIds"]}
            if pairs != {(feature, context) for feature in ("shading", "joint", "air-intake", "fixing")
                         for context in ("inland", "coastal")}:
                raise ValueError(f"{key}: four details are required in each climate context")
        if release and key == "what-evidence-supports-handover":
            if lanes.keys() != {"contract-completion", "fire-acceptance-licensing", "building-completion-occupation"}:
                raise ValueError(f"{key}: three handover lanes are required")
    return selections


def load_catalogue(content_dir: Path, suite_dir: Path, *, release: bool = False) -> dict:
    curriculum = read_json(content_dir / "curriculum.json")
    reference = read_json(content_dir / "reference.json")
    lessons = [item for item in read_json(content_dir / "lessons.json")
               if item.get("reviewStatus") == REVIEWED]
    maps_file = content_dir / "maps.json"
    maps = read_json(maps_file) if maps_file.exists() else []

    groups = index(curriculum["groups"], "group")
    topics = index(curriculum["topics"], "topic")
    stages = index(curriculum["stages"], "stage", numeric=True)
    registry = {p.name for p in (suite_dir / "subskills").glob("sa-*") if p.is_dir()}
    if len(groups) != 6 or len(topics) != 43 or topics.keys() != registry or list(stages) != list(range(8)):
        raise ValueError("curriculum: expected six groups, all 43 suite topic IDs and stages 0–7")

    lesson_index = index(lessons, "lesson")
    question_index = index([item for lesson in lessons for item in lesson["questions"]], "question")
    sources = index([item for item in reference["sources"] if item.get("reviewStatus") == REVIEWED], "source")
    terms = index(reference["terms"], "term")
    documents = index(reference["documents"], "document")
    require_links("starter lesson", [curriculum["starterLessonId"]], lesson_index)

    for group in groups.values():
        require_fields(group, ["title"])
    for topic in topics.values():
        require_fields(topic, ["title", "question", "groupId"])
        require_links(topic["id"], [topic["groupId"]], groups)
        if topic.get("readingSourceId"):
            require_links(topic["id"], [topic["readingSourceId"]], sources)
        has_lesson = any(topic["id"] in [lesson["primaryTopicId"], *lesson["relatedTopicIds"]] for lesson in lessons)
        topic["coverage"] = "lesson" if has_lesson else "reading" if topic.get("readingSourceId") else "planned"

    for stage in stages.values():
        require_fields(stage, ["title", "decisions", "parties", "overlay", "sourceIds"])
        require_links(f"stage {stage['id']}", stage["documentIds"], documents)

    for lesson in lessons:
        require_fields(lesson, ["title", "objective", "explanation", "example", "stageIds", "sourceIds"])
        require_links(lesson["id"], [lesson["primaryTopicId"], *lesson["relatedTopicIds"]], topics)
        require_links(lesson["id"], lesson["stageIds"], stages)
        require_links(lesson["id"], lesson["termIds"], terms)
        types = Counter(q["type"] for q in lesson["questions"])
        if types.keys() != {"recall", "scenario"} or types["recall"] != 1:
            raise ValueError(f"{lesson['id']}: expected one recall and at least one scenario")

    for question in question_index.values():
        require_fields(question, ["prompt", "sourceIds"])
        if "stageIds" in question:
            ids = question["stageIds"]
            if (not isinstance(ids, list) or not ids or any(type(i) is not int or i not in stages for i in ids)
                    or len(ids) != len(set(ids))):
                raise ValueError(f"{question['id']}: expected distinct project stage IDs")
        revision = question.get("revision")
        if type(revision) is not int or revision < 1:
            raise ValueError(f"{question['id']}: expected positive revision")
        if question["type"] == "recall":
            require_fields(question, ["reveal"])
        else:
            require_fields(question, ["choices", "reasoning", "wrongChoiceFeedback"])
            choices = index(question["choices"], f"{question['id']} choices")
            correct = question.get("correctChoiceId")
            if len(choices) < 2 or correct not in choices or question["wrongChoiceFeedback"].keys() != choices.keys() - {correct}:
                raise ValueError(f"{question['id']}: invalid choice or feedback mapping")
            for choice in choices.values():
                require_fields(choice, ["text"])
            for field in ("evidenceCards", "checks"):
                for item in question.get(field, []):
                    require_fields({**item, "id": question["id"]}, ["title", "text"])

    if release:
        missing = PILOT_LESSONS - lesson_index.keys()
        if missing:
            raise ValueError("missing pilot lessons: " + ", ".join(sorted(missing)))
        distribution = Counter(topics[lesson_index[key]["primaryTopicId"]]["groupId"] for key in PILOT_LESSONS)
        if distribution != {key: 2 for key in groups}:
            raise ValueError("pilot lesson inventory requires two lessons in each subject group")
        primary_topics = {lesson["primaryTopicId"] for lesson in lessons}
        uncovered = sorted(topics.keys() - primary_topics)
        if uncovered:
            raise ValueError("topics without a dedicated reviewed lesson: " + ", ".join(uncovered))

    selections = validate_maps(maps, lesson_index, sources, release)
    for term in terms.values():
        require_fields(term, ["title", "explanation", "sourceIds"])
    for document in documents.values():
        require_fields(document, ["title", "purpose", "typicalOwner", "sourceIds"])
        require_links(document["id"], document["stageIds"], stages)
        require_links(document["id"], document["evidenceLinks"], documents)
        for template in document["templateIds"]:
            if not re.fullmatch(r"T-(?:0[1-9]|1[0-9]|2[0-4])", template):
                raise ValueError(f"{document['id']}: unknown template {template}")

    dependents = {key: set() for key in sources}
    cited_records = [*stages.values(), *lessons, *question_index.values(), *terms.values(), *documents.values(), *selections]
    for record in cited_records:
        owner = str(record["id"])
        for key in record["sourceIds"]:
            dependents.setdefault(key, set()).add(owner)
    for topic in topics.values():
        if "readingSourceId" in topic:
            dependents[topic["readingSourceId"]].add(topic["id"])

    suite_dir = suite_dir.resolve()
    for source in sources.values():
        require_fields(source, ["title", "issuer", "type", "section", "scope", "reviewedOn",
                                "summary", "inputPath", "inputSha256"])
        date.fromisoformat(source["reviewedOn"])
        path = (suite_dir / source["inputPath"]).resolve()
        if not path.is_relative_to(suite_dir) or not path.is_file():
            raise ValueError(f"{source['id']}: source locator is outside the suite or missing")
        if source["inputSha256"] != source_fingerprint(path):
            affected = ", ".join(sorted(dependents[source["id"]]))
            raise ValueError(f"{source['id']}: source changed since review. Dependent records: {affected}")

    for item in maps:
        if item["id"] == MAP_ID:
            require_links(MAP_ID, item["sourceIds"], sources)
            graph = sources["statutory-graph"]
            markdown = suite_dir / sources["statutory-mermaid"]["inputPath"]
            item["views"], publications = load_views(read_json(suite_dir / graph["inputPath"]),
                                                     markdown.read_text(encoding="utf-8"), graph)
            sources = index([*sources.values(), *publications], "source")
            sets = item.get("practiceByView", {})
            if set(sets) != {view["slug"] for view in item["views"]}:
                raise ValueError(f"{MAP_ID}: expected practice questions for each statutory view")
            for view in item["views"]:
                slug = view["slug"]
                ids = sets[slug]
                validate_scored_set(slug, ids, question_index)
                view["questionIds"] = ids
        else:
            validate_scored_set(item["id"], item.get("questionIds"), question_index)

    for record in cited_records:
        require_links(str(record["id"]), record["sourceIds"], sources)

    return {**curriculum, "lessons": lessons, "sources": list(sources.values()),
            "terms": list(terms.values()), "documents": list(documents.values()), "maps": maps}
