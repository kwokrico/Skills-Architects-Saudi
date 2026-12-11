
"""Render the reviewed atlas as linked, portable HTML."""
import json
import posixpath
import shutil
from html import escape
from pathlib import Path
from urllib.parse import urlencode

from statutory import MAP_ID, VIEWS, write_figures

ASSETS = Path(__file__).resolve().parent / "assets"
SITE_NAME = "Saudi Architecture Revision Atlas"
COVERAGE = {"lesson": "Lesson available", "reading": "Reading available", "planned": "Planned"}


def page_path(directory=""):
    return f"{directory}/index.html" if directory else "index.html"


def route(kind, key=""):
    return page_path(f"{kind}/{key}" if key != "" else kind)


def relative(from_page, target):
    return posixpath.relpath(target, posixpath.dirname(from_page) or ".")


def lines(items, tag="ul", class_name=""):
    return f'<{tag} class="{class_name}">' + "".join(f"<li>{item}</li>" for item in items) + f"</{tag}>"


def e(value):
    return escape(str(value), quote=True)


def facade_board(selections, default_context):
    # Marker centres in the drawing's 320 × 224 viewBox.
    markers = {"shading": (1, 28, 87), "joint": (2, 279, 26),
               "air-intake": (3, 29, 193), "fixing": (4, 288, 156)}
    drawing = (Path(__file__).parent / "templates/facade-section.svg").read_text(encoding="utf-8")
    pins, labels = [], []
    for selection in sorted(selections, key=lambda item: markers[item["feature"]][0]):
        number, x, y = markers[selection["feature"]]
        context = selection["contextIds"][0]
        hidden = "" if context == default_context else " hidden"
        key, label = e(selection["id"]), e(selection["label"])
        attrs = f'href="?context={e(context)}#{key}" data-select="{key}" aria-controls="{key}"'
        badge = f'<span class="facade-number" aria-hidden="true">{number}</span>'
        pins.append(f'<li{hidden} style="left:{100*x/320:g}%;top:{100*y/224:g}%">'
                    f'<a {attrs} aria-label="Marker {number}, {label}">{badge}</a></li>')
        labels.append(f'<li{hidden}><a {attrs}>{badge}{label}</a></li>')
    return (f'<div class="facade-drawing">{drawing}<ul class="facade-pins" aria-label="Numbered markers">'
            + "".join(pins) + '</ul></div><ol class="facade-key" aria-label="Façade components">'
            + "".join(labels) + "</ol>")


def build_search_index(catalogue: dict) -> list[dict]:
    entries = []
    groups = {group["id"]: group["title"] for group in catalogue["groups"]}
    topics = {topic["id"]: topic for topic in catalogue["topics"]}
    lessons = catalogue["lessons"]

    def lesson_topics(lesson):
        return [lesson["primaryTopicId"], *lesson["relatedTopicIds"]]

    def add(record, kind, path, excerpt, aliases=(), linked=(), topic_ids=(), stage_ids=(), coverage="reading"):
        linked = list(linked)
        entries.append({
            "id": record["id"], "kind": kind, "title": record["title"], "aliases": list(aliases),
            "excerpt": excerpt, "route": route(path, record["id"]),
            "topicIds": sorted(set(topic_ids).union(*(lesson_topics(lesson) for lesson in linked))),
            "stageIds": sorted(set(stage_ids).union(*(lesson["stageIds"] for lesson in linked))),
            "coverage": "lesson" if linked else coverage,
        })

    for lesson in lessons:
        add(lesson, "lesson", "lessons", lesson["objective"], linked=[lesson])
    for topic in topics.values():
        linked = [lesson for lesson in lessons if topic["id"] in lesson_topics(lesson)]
        add(topic, "topic", "topics", topic["question"], aliases=[groups[topic["groupId"]]],
            linked=linked, topic_ids=[topic["id"]], coverage=topic["coverage"])
    for term in catalogue["terms"]:
        add(term, "term", "reference/glossary", term["explanation"], aliases=term["aliases"],
            linked=[lesson for lesson in lessons if term["id"] in lesson["termIds"]])
    for document in catalogue["documents"]:
        add(document, "document", "reference/documents", document["purpose"], aliases=document["templateIds"],
            linked=[lesson for lesson in lessons if set(document["sourceIds"]).intersection(lesson["sourceIds"])],
            stage_ids=document["stageIds"])
    for source in catalogue["sources"]:
        add(source, "source", "reference/sources", source["summary"], aliases=[source["section"], source["issuer"]],
            linked=[lesson for lesson in lessons if source["id"] in lesson["sourceIds"]],
            topic_ids=[topic["id"] for topic in topics.values() if topic.get("readingSourceId") == source["id"]],
            stage_ids=[stage["id"] for stage in catalogue["stages"] if source["id"] in stage["sourceIds"]])
    return entries


class Site:
    def __init__(self, catalogue):
        self.data = catalogue
        self.pages = {}
        self.nav = [("Topics", route("topics")), ("Project Stages", route("stages"))]
        for kind in ("groups", "topics", "stages", "lessons", "sources", "terms", "documents", "maps"):
            setattr(self, kind, {item["id"]: item for item in catalogue[kind]})
        self.statutory_views = self.maps.get(MAP_ID, {}).get("views", [])
        self.map_sets = {key: {"title": item["title"], "questionIds": item["questionIds"]}
                         for key, item in self.maps.items() if key != MAP_ID}

    def save(self, name, title, body, *, kind="", modules=()):
        if name in self.pages:
            raise ValueError(f"duplicate generated route {name}")
        self.pages[name] = (title, body, kind, modules)

    @staticmethod
    def href(page, target):
        return e(relative(page, target))

    def link(self, page, target, title, *, attrs=""):
        return f'<a href="{self.href(page, target)}"{attrs}>{e(title)}</a>'

    def cite(self, page, source_id):
        source = self.sources[source_id]
        return self.link(page, route("reference/sources", source_id), source["title"],
                         attrs=f' data-source="{source_id}"')

    def citations(self, page, ids):
        return lines(self.cite(page, key) for key in ids)

    def lesson_links(self, page, lessons):
        return lines([
            self.link(page, route("lessons", lesson["id"]), lesson["title"],
                      attrs=f' id="open-{lesson["id"]}" data-lesson-link')
            + f'<span class="saved-mark" data-saved="{lesson["id"]}" hidden>Bookmarked</span>'
            for lesson in lessons
        ], class_name="lesson-list")

    def lessons_for_topic(self, topic_id):
        return [lesson for lesson in self.lessons.values()
                if topic_id == lesson["primaryTopicId"] or topic_id in lesson["relatedTopicIds"]]

    def shell(self, page, content):
        title, body, kind, modules = content
        root = relative(page, "index.html").removesuffix("index.html") or "./"
        links = []
        for label, target in self.nav:
            current = ' aria-current="page"' if page == target else ""
            links.append(f"<li>{self.link(page, target, label, attrs=current)}</li>")
        nav = "".join(links)
        scripts = "".join(
            f'<script type="module" src="{self.href(page, f"assets/{name}.mjs")}"></script>'
            for name in ("browse", "practice", *modules)
        )
        label = SITE_NAME if page == "index.html" else f"{title} | {SITE_NAME}"
        return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(label)}</title>
<link rel="stylesheet" href="{self.href(page, 'assets/site.css')}">
{scripts}
</head>
<body data-root="{root}" data-page="{e(kind)}">
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="frame masthead">
<a class="wordmark" href="{self.href(page, 'index.html')}"><span class="mark" aria-hidden="true"></span><span>Saudi Architecture<small>Revision Atlas</small></span></a>
<nav aria-label="Main"><ul>{nav}</ul></nav>
</div></header>
<main id="main" class="frame"><p class="storage-notice" data-storage-notice role="status" hidden>
Progress is temporary in this browser and will be lost when you reload or leave this page.</p>
<div class="storage-notice" data-unreadable-notice hidden><p role="status">This version of the atlas can’t read your saved progress. Your original record is preserved. New progress is temporary on this page.</p>
<button type="button" class="button secondary" data-reset-progress>Reset unreadable progress</button></div>{body}</main>
<footer class="site-footer"><div class="frame"><a href="{self.href(page, 'index.html')}">Saudi Architecture Revision Atlas</a><span>Study guide based on the Saudi Architect skill suite</span></div></footer>
</body>
</html>
"""

    def home(self):
        page = "index.html"
        starter = self.lessons[self.data["starterLessonId"]]
        preview = "".join(f'<li>{self.link(page, route("stages", n), self.stages[n]["title"], attrs=f""" data-stage="{n}" """)}</li>'
                          for n in (1, 4, 6))
        guides = [
            ("Topics", "Explore architecture, approvals, building systems and the work of delivering a project.", "topics", "six subject groups"),
            ("Project Stages", "Follow a project from the first client brief through design, construction and use.", "stages", "stages 0–7"),
        ]
        cards = "".join(f"""<a class="guide-card" href="{self.href(page, route(target))}">
              <span class="guide-detail">{detail}</span><h2>{label}</h2><p>{summary}</p><span class="arrow" aria-hidden="true">↗</span></a>"""
                        for label, summary, target, detail in guides)
        body = f"""<section class="hero">
<div class="hero-copy"><h1>Saudi Architecture Revision Atlas</h1>
<p>Explore how building projects in Saudi Arabia are planned, designed, reviewed and handed over.</p>
<a class="button hero-button" href="{self.href(page, route('lessons', starter['id']))}">Start with a project brief</a></div>
<div class="hero-diagram"><div class="massing" aria-hidden="true"><span></span><span></span><span></span></div>
<ol aria-label="Project stage preview">{preview}</ol></div>
</section>
<div class="guide-grid">{cards}</div>
<section data-resume hidden></section>"""
        self.save(page, SITE_NAME, body, kind="home")

    def add_topics(self):
        page = route("topics")
        sections = []
        for group in self.groups.values():
            rows = []
            for topic in self.topics.values():
                if topic["groupId"] != group["id"]:
                    continue
                topic_page = route("topics", topic["id"])
                label = COVERAGE[topic["coverage"]]
                rows.append(f"""<li data-topic-coverage="{topic['coverage']}">
{self.link(page, topic_page, topic['title'], attrs=f' id="open-{topic["id"]}" ')}
<span class="status {topic['coverage']}">{label}</span><p>{e(topic['question'])}</p></li>""")
                lessons = self.lessons_for_topic(topic["id"])
                reading = topic.get("readingSourceId")
                primary = [lesson for lesson in lessons if lesson["primaryTopicId"] == topic["id"]]
                related = [lesson for lesson in lessons if lesson["primaryTopicId"] != topic["id"]]
                available = ""
                if primary:
                    heading = "Topic lesson" if len(primary) == 1 else "Topic lessons"
                    available = f"<h2>{heading}</h2>{self.lesson_links(topic_page, primary)}"
                if related:
                    available += f"<h2>Related lessons</h2>{self.lesson_links(topic_page, related)}"
                if reading:
                    available += f"<h2>Reading</h2>{self.citations(topic_page, [reading])}"
                if not available:
                    available = "<p>A lesson is planned for this topic.</p>"
                self.save(topic_page, topic["title"],
                          f"""<div class="reading">{self.link(topic_page, page, 'All topics')}
<h1>{e(topic['title'])}</h1><p class="intro">{e(topic['question'])}</p>
<p class="status {topic['coverage']}">{label}</p>{available}
{self.practice_link(topic_page, 'topic:' + topic['id'], 'Practise this topic') if lessons else ''}</div>""", kind="topic")
            sections.append(f'<section class="topic-group" id="{group["id"]}"><h2>{e(group["title"])}</h2>'
                            f'<ul class="topic-list">{"".join(rows)}</ul></section>')
        groups = lines([f'<a href="#{group["id"]}">{e(group["title"])}</a>' for group in self.groups.values()], class_name="group-links")
        options = "".join(f'<option value="{key}">{label}</option>' for key, label in COVERAGE.items())
        self.save(page, "Topics", f"""<div class="page-head"><h1>Topics</h1><p>Browse the Saudi skill suite by subject.</p></div>
{groups}<label for="topic-coverage">Coverage</label><select id="topic-coverage" data-topic-filter>
<option value="">All topics</option>{options}</select><p data-topic-empty hidden>No topics match this filter.</p>{"".join(sections)}""", kind="topics")

    def add_stages(self):
        page = route("stages")
        cards = []
        for stage in self.stages.values():
            key = stage["id"]
            detail_page = route("stages", key)
            cards.append(f"""<li class="stage-card"><span class="stage-number">{key}</span><div>
<h2>{self.link(page, detail_page, stage['title'], attrs=f' id="open-stage-{key}" ')}</h2><p>{e(stage['decisions'])}</p></div></li>""")
            lessons = [lesson for lesson in self.lessons.values() if key in lesson["stageIds"]]
            documents = lines(
                self.link(detail_page, route("reference/documents", doc), self.documents[doc]["title"])
                if route("reference/documents", doc) in self.pages else e(self.documents[doc]["title"])
                for doc in stage["documentIds"]
            )
            self.save(detail_page, stage["title"], f"""<div class="reading">{self.link(detail_page, page, 'All project stages')}
<h1><span class="stage-number">{key}</span> {e(stage['title'])}</h1><p class="intro">{e(stage['decisions'])}</p>
<dl class="lanes"><div><dt>People involved</dt><dd>{e(stage['parties'])}</dd></div>
<div><dt>Parallel project decisions</dt><dd>{e(stage['overlay'])}</dd></div>
<div><dt>Example documents</dt><dd>{documents}</dd></div></dl>
<h2>Lessons and reading</h2>{self.lesson_links(detail_page, lessons) if lessons else ""}
{self.citations(detail_page, stage['sourceIds'])}
{self.practice_link(detail_page, f'stage:{key}', 'Practise this stage') if lessons else ''}</div>""", kind="stage")
        visual = self.link(page, route("atlas", "from-brief-to-use"), "Explore the stage map") if "from-brief-to-use" in self.maps else ""
        self.save(page, "Project Stages", f"""<div class="page-head"><h1>Project Stages</h1>
<p>Follow stages 0–7. Design, authority reviews and site activities can overlap, especially on fast-track projects.</p>{visual}</div>
<ol class="stage-list" start="0">{"".join(cards)}</ol>""", kind="stages")

    def add_lessons(self):
        handover_id = "three-questions-at-handover"
        for lesson in self.lessons.values():
            key = lesson["id"]
            page = route("lessons", key)
            explanation = "".join(f"<h2>{e(item['heading'])}</h2><p>{e(item['text'])}</p>"
                                  for item in lesson["explanation"])
            example = lesson["example"]
            recall = next(q for q in lesson["questions"] if q["type"] == "recall")
            related_links = [
                self.link(page, route("topics", topic), self.topics[topic]["title"])
                for topic in [lesson["primaryTopicId"], *lesson["relatedTopicIds"]]
            ] + [self.link(page, route("stages", stage), self.stages[stage]["title"])
                 for stage in lesson["stageIds"]]
            glossary = ""
            if lesson["termIds"]:
                terms = lines(self.link(page, route("reference/glossary", term), self.terms[term]["title"])
                              for term in lesson["termIds"])
                glossary = f"<h2>Glossary</h2>{terms}"
            map_for_lesson = {
                "three-questions-at-handover": "what-evidence-supports-handover",
                "what-technical-design-produces": "from-brief-to-use",
                "detailing-for-heat-dust-and-coastal-exposure": "how-the-facade-deals-with-climate",
                "who-has-jurisdiction": "who-reviews-what",
            }.get(key)
            map_link = self.link(page, route("atlas", map_for_lesson), self.maps[map_for_lesson]["title"]) if map_for_lesson in self.maps else ""
            next_step = ""
            if key == self.data["starterLessonId"] and handover_id in self.lessons:
                next_step = f"""<section class="lesson-next">
<h2>From brief to handover</h2>
<p>You’ve seen how a project starts. Now see what a hotel team checks before the building can open.</p>
{self.link(page, route('lessons', handover_id), 'Read what handover means')}
</section>"""
            elif key == handover_id:
                next_step = f"""<section class="lesson-next">
<h2>Try it with a fictional hotel</h2>
<p>Open three short records and decide what the team should check before the hotel can welcome guests.</p>
{self.practice_link(page, 'case:handover', 'Start the hotel handover case')}
</section>"""
            self.save(page, lesson["title"], f"""<div class="lesson-layout">
<article class="reading lesson" data-lesson="{key}">
<a hidden data-return>Back to your list</a>
<p class="trail">{self.link(page, route('topics', lesson['primaryTopicId']), self.topics[lesson['primaryTopicId']]['title'])}</p>
<h1>{e(lesson['title'])}</h1><p class="intro">{e(lesson['objective'])}</p>
<a class="recall-jump" href="#quick-recall">Jump to quick recall</a>
<div class="study-actions" data-lesson-actions hidden></div>
{explanation}
<section class="worked-example"><h2>{e(example['title'])}</h2><p>{e(example['text'])}</p>{lines(map(e, example['steps']), 'ol')}</section>
<h2 id="quick-recall">Quick recall</h2><p>{e(recall['prompt'])}</p><details data-lesson-recall><summary>Reveal answer</summary><p>{e(recall['reveal'])}</p></details>
<p data-lesson-practice="{key}"></p>
{next_step}
</article><aside class="lesson-aside"><h2>Sources</h2>{self.citations(page, lesson['sourceIds'])}
<h2>Related study</h2>{lines(related_links)}{map_link}{glossary}</aside>
</div>""", kind="lesson")

    def add_source_pages(self):
        for source in self.sources.values():
            page = route("reference/sources", source["id"])
            metadata = [("Issuer", source["issuer"]), ("Type", source["type"]),
                        ("Suite locator", f"{source['inputPath']} · {source['section']}"),
                        ("Scope", source["scope"]), ("Jurisdiction", source.get("jurisdiction")),
                        ("Edition", source.get("edition")), ("Publication date", source.get("issuedOn")),
                        ("Review", f"Reviewed {source['reviewedOn']}")]
            details = "".join(f"<div><dt>{e(key)}</dt><dd>{e(val)}</dd></div>" for key, val in metadata if val)
            external = "".join(f'<p><a href="{e(source[field])}">{label}</a></p>'
                               for field, label in [("officialUrl", "Official publication"), ("publicRevisionUrl", "Suite revision")]
                               if source.get(field, "").startswith("https://"))
            lessons = [lesson for lesson in self.lessons.values() if source["id"] in lesson["sourceIds"]]
            self.save(page, source["title"], f"""<article class="reading">
<h1>{e(source['title'])}</h1><p class="intro">{e(source['summary'])}</p><dl class="lanes">{details}</dl>{external}
{self.lesson_links(page, lessons) if lessons else ""}</article>""", kind="source")

    def add_reference(self):
        index_page = route("reference")
        sections = [
            ("Glossary", "reference/glossary", self.terms, "explanation"),
            ("Sources", "reference/sources", self.sources, "summary"),
            ("Documents", "reference/documents", self.documents, "purpose"),
        ]
        self.save(index_page, "Reference", f"""<div class="page-head"><h1>Reference</h1>
<p>Look up terms, evidence and the documents that support project decisions.</p></div>
{lines(self.link(index_page, route(key), title) for title, key, _, _ in sections)}""")
        for title, location, records, field in sections:
            page = route(location)
            entries = lines([f'{self.link(page, route(location, item["id"]), item["title"])}'
                             f'<p>{e(item[field])}</p>' for item in records.values()], class_name="search-list")
            self.save(page, title, f'<div class="page-head"><h1>{title}</h1></div>{entries}')
        for term in self.terms.values():
            page = route("reference/glossary", term["id"])
            lessons = [lesson for lesson in self.lessons.values() if term["id"] in lesson["termIds"]]
            aliases = " · ".join(e(alias) for alias in term["aliases"])
            self.save(page, term["title"], f"""<article class="reading">
<h1>{e(term['title'])}</h1><p class="intro">{e(term['explanation'])}</p>
<p>{aliases}</p><h2>Sources</h2>{self.citations(page, term['sourceIds'])}
{self.lesson_links(page, lessons) if lessons else ""}</article>""")
        for document in self.documents.values():
            page = route("reference/documents", document["id"])
            stages = lines(self.link(page, route("stages", stage), self.stages[stage]["title"])
                           for stage in document["stageIds"])
            evidence = lines(self.link(page, route("reference/documents", key), self.documents[key]["title"])
                             for key in document["evidenceLinks"])
            templates = ", ".join(document["templateIds"])
            self.save(page, document["title"], f"""<article class="reading">
<h1>{e(document['title'])}</h1><p class="intro">{e(document['purpose'])}</p>
<dl class="lanes"><div><dt>Typical owner</dt><dd>{e(document['typicalOwner'])}</dd></div>
<div><dt>Project stages</dt><dd>{stages}</dd></div>
<div><dt>Related evidence</dt><dd>{evidence}</dd></div>
{f'<div><dt>Template IDs</dt><dd>{e(templates)}</dd></div>' if templates else ''}
</dl><h2>Sources</h2>{self.citations(page, document['sourceIds'])}</article>""")

    def add_search(self):
        def options(records):
            return "".join(f'<option value="{e(key)}">{e(label)}</option>' for key, label in records)

        topic_options = options((item["id"], item["title"]) for item in self.topics.values())
        stage_options = options((key, f"{key} · {item['title']}") for key, item in self.stages.items())
        coverage_options = options(COVERAGE.items())
        page = route("search")
        self.save(page, "Search", f"""<div class="page-head"><h1>Search</h1></div>
<form data-search class="search-form">
<label for="query">Search the atlas</label><div class="query-row"><input id="query" name="q" type="search" placeholder="e.g. SCD NOC">
<button class="button" type="submit">Search</button></div>
<div class="filters">
<label>Topic<select name="topic"><option value="">All topics</option>{topic_options}</select></label>
<label>Stage<select name="stage"><option value="">All stages</option>{stage_options}</select></label>
<label>Coverage<select name="coverage"><option value="">All coverage</option>{coverage_options}</select></label>
<button class="button secondary" type="button" data-clear-filters>Clear filters</button>
</div></form><p data-search-count role="status"></p><div data-search-results></div>
<noscript><p>Browse {self.link(page, route('topics'), 'Topics')} or {self.link(page, route('reference'), 'Reference')} to find material.</p></noscript>""",
                  kind="search", modules=("search",))

    def practice_link(self, page, key, label, *, styled=True):
        query = urlencode({"set": key})
        css = ' class="button secondary"' if styled else ""
        return self.link(page, f"{route('practice')}?{query}", label, attrs=css)

    def add_practice_pages(self):
        page = route("practice")
        topic_links = lines(self.practice_link(page, f"topic:{key}", topic["title"], styled=False)
                            for key, topic in self.topics.items() if self.lessons_for_topic(key))
        stage_links = lines(self.practice_link(page, f"stage:{key}", stage["title"], styled=False)
                            for key, stage in self.stages.items()
                            if any(key in lesson["stageIds"] for lesson in self.lessons.values()))
        case = self.practice_link(page, "case:handover", "Start the hotel handover case")
        map_links = lines(self.practice_link(page, f"map:{key}", item["title"], styled=False)
                          for key, item in self.map_sets.items())
        map_picker = f"<details><summary>Choose an Atlas map</summary>{map_links}</details>" if map_links else ""
        view_links = lines(self.practice_link(page, f"statutory:{v['slug']}", v["title"], styled=False)
                           for v in self.statutory_views)
        view_picker = f"<details><summary>Choose a statutory view</summary>{view_links}</details>" if view_links else ""
        self.save(page, "Practise", f"""<div class="page-head"><h1>Practise</h1>
<p>Recall a concept or work through a fictional project decision.</p></div>
<div data-practice class="reading"><p>{case}</p>
<div class="practice-pickers"><details><summary>Choose a topic</summary>{topic_links}</details>
<details><summary>Choose a project stage</summary>{stage_links}</details>{map_picker}{view_picker}</div>
<p>{self.link(page, route('revision'), 'Open your review queues in My Revision')}</p></div>
<noscript><p>Enable JavaScript to answer and save practice items.</p></noscript>""", kind="practice")
        page = route("revision")
        indexes = " · ".join(self.link(page, route(target), title) for target, title in
                             [("topics", "Browse Topics"), ("stages", "Browse Project Stages")])
        self.save(page, "My Revision", f"""<div class="page-head"><h1>My Revision</h1>
<p>Reopen lessons and unfinished practice saved in this browser.</p></div>
<div data-revision class="reading"></div><p>{indexes}</p>""", kind="revision")

    def study_payload(self):
        lessons = {}
        questions = {}
        for lesson in self.lessons.values():
            key = lesson["id"]
            topic_ids = [lesson["primaryTopicId"], *lesson["relatedTopicIds"]]
            lessons[key] = {"title": lesson["title"], "topicIds": topic_ids}
            for question in lesson["questions"]:
                public = {
                    field: question[field] for field in ("id", "revision", "type", "prompt", "sourceIds")
                }
                if question["type"] == "recall":
                    public["reveal"] = question["reveal"]
                else:
                    for field in ("correctChoiceId", "reasoning", "wrongChoiceFeedback"):
                        public[field] = question[field]
                    public["choices"] = [{field: item[field] for field in ("id", "text")}
                                         for item in question["choices"]]
                    public["evidenceCards"] = [{field: card[field] for field in ("title", "text")}
                                                for card in question.get("evidenceCards", [])]
                    if "setup" in question:
                        public["setup"] = question["setup"]
                    public["checks"] = [{field: check[field] for field in ("title", "text")}
                                        for check in question.get("checks", [])]
                questions[question["id"]] = {
                    **public, "lessonId": key, "topicIds": topic_ids,
                    "stageIds": question.get("stageIds", lesson["stageIds"]),
                }
        return {
            "lessons": lessons, "questions": questions,
            "topics": {key: {"title": item["title"]} for key, item in self.topics.items()},
            "stages": {key: {"title": item["title"]} for key, item in self.stages.items()},
            "mapSets": self.map_sets,
            "statutoryViews": {v["slug"]: {"title": v["title"], "questionIds": v["questionIds"]}
                               for v in self.statutory_views},
            "sourceTitles": {key: item["title"] for key, item in self.sources.items()},
        }

    def add_statutory_views(self, item):
        root = f"atlas/{MAP_ID}"
        landing = page_path(root)
        views = item["views"]
        cards = [
            f'<li class="atlas-entry"><h2>{self.link(landing, route(root, v["slug"]), v["title"])}</h2>'
            f'<p>{e(v["description"])}</p></li>' for v in views
        ]
        self.save(landing, item["title"], f"""<div class="page-head">
<p>{self.link(landing, route("atlas"), "All maps")}</p><h1>{e(item["title"])}</h1><p>{e(item["intro"])}</p></div>
<ul class="atlas-index">{"".join(cards)}</ul>""", kind="atlas-map")
        for view in views:
            page = route(root, view["slug"])
            navigation = lines(
                self.link(page, route(root, v["slug"]), v["title"],
                          attrs=' aria-current="page"' if v == view else "")
                for v in views)
            labels = {node["id"]: node["label"] for node in view["data"]["nodes"]}
            entries = []
            for edge in view["data"]["edges"]:
                start, end = edge["from"], edge["to"]
                refs = " · ".join(self.cite(page, "statute-" + key) for key in edge["sourceIds"])
                note = f'<p>{e(edge["note"])}</p>' if edge.get("note") else ""
                entries.append(f'<li id="{e(start)}-{e(end)}"><p><strong>{e(labels[start])}</strong> '
                               f'{e(edge["label"])} <strong>{e(labels[end])}</strong>.</p>{note}'
                               f'<p class="relationship-sources">{refs}</p></li>')
            asset = f'assets/statutory/{view["slug"]}.svg'
            self.save(page, view["title"], f"""<div class="page-head">
<p>{self.link(page, landing, item["title"])}</p><h1>{e(view["title"])}</h1><p>{e(view["description"])}</p></div>
<nav class="statutory-nav" aria-label="Statutory views">{navigation}</nav>
<p>{self.practice_link(page, "statutory:" + view["slug"], "Practise this view")}</p>
<p><a href="#relationships">Read relationships and sources</a> · {self.link(page, asset, "Open full-size diagram")}</p>
<figure class="statutory-figure"><input type="checkbox" id="enlarge"><label for="enlarge">Enlarge diagram</label>
<div class="diagram-window" tabindex="0" role="region" aria-label="Diagram, scroll when enlarged">
<img src="{self.href(page, asset)}" alt="{e(view["accessibility"])}"></div>
<figcaption>Read arrows from their origin to the arrowhead. Dashed arrows carry an applicability condition.</figcaption></figure>
<section class="statutory-text" id="relationships"><h2>Relationships and sources</h2>
<ul>{"".join(entries)}</ul></section>""", kind="atlas-map")

    def add_atlas(self):
        index_page = route("atlas")
        cards = []
        for item in self.maps.values():
            key = item["id"]
            page = route("atlas", key)
            cards.append(f"""<li class="atlas-entry"><h2>{self.link(index_page, page, item['title'])}</h2><p>{e(item['intro'])}</p></li>""")
            if key == MAP_ID:
                self.add_statutory_views(item)
                continue
            related = ""
            if key == "who-reviews-what" and MAP_ID in self.maps:
                permit = route(f"atlas/{MAP_ID}", VIEWS["municipal_permit"])
                related = f'<p>{self.link(page, permit, "Legal basis for municipal building permits")}</p>'
            contexts = lines(
                f'<a href="?context={context["id"]}#context-{context["id"]}" data-map-context="{context["id"]}">{e(context["title"])}</a>'
                for context in item["contexts"]
            ) if len(item["contexts"]) > 1 else ""
            descriptions = "".join(
                f'<section id="context-{context["id"]}" data-context-description="{context["id"]}">'
                f'<h2>{e(context["title"])}</h2><p>{e(context["summary"])}</p>'
                + (f'<h3>What to confirm</h3>{lines(map(e, context["missing"]))}' if context.get("missing") else "")
                + "</section>" for context in item["contexts"]
            )
            visual_lanes = []
            detail_panels = []
            text_links = []
            has_facade = any(lane["id"] == "facade" for lane in item["lanes"])
            for lane in item["lanes"]:
                controls = []
                selections = [entry for entry in item["selections"] if entry["laneId"] == lane["id"]]
                for selection in selections:
                    select_id = selection["id"]
                    label = selection["label"]
                    target = f'?context={selection["contextIds"][0]}#{select_id}'
                    feature = f' data-feature="{e(selection["feature"])}"' if selection.get("feature") else ""
                    control = f'<a href="{e(target)}" data-select="{select_id}"{feature}>{e(label)}</a>'
                    controls.append(control)
                    text_links.append(control)
                    destination = selection["destination"]
                    if destination["kind"] == "lesson":
                        lesson = self.lessons[destination["id"]]
                        further = self.link(page, route("lessons", lesson["id"]), lesson["title"],
                                            attrs=f' data-lesson-link id="open-{select_id}"')
                    else:
                        further = self.link(page, route("reference/sources", destination["id"]), "Reviewed reading")
                    party = f'<p><strong>People involved</strong> {e(selection["party"])}</p>' if selection.get("party") else ""
                    detail_panels.append(f"""<section id="{select_id}" data-selection-panel class="map-detail">
<h3 tabindex="-1">{e(label)}</h3><p>{e(selection['explanation'])}</p>{party}
<h4>Evidence</h4>{lines(map(e, selection['evidence']))}
<h4>Sources</h4>{self.citations(page, selection['sourceIds'])}<p>{further}</p></section>""")
                if lane["id"] == "facade":
                    board = facade_board(selections, item["defaultContextId"])
                else:
                    board = lines(controls, class_name="map-nodes")
                visual_lanes.append(f"""<section data-map-lane class="map-lane"><h3>{e(lane['title'])}</h3>
<div class="lane-board">{board}</div></section>""")
            state = json.dumps({
                "defaultContextId": item["defaultContextId"],
                **({"defaultFeature": "joint"} if has_facade else {}),
                "contexts": [{"id": context["id"]} for context in item["contexts"]],
                "selections": [{field: option[field] for field in ("id", "contextIds", "feature") if field in option}
                               for option in item["selections"]],
            }, ensure_ascii=False).replace("<", "\\u003c")
            text_map = f'<details class="text-map"><summary>Text list of map entries</summary>{lines(text_links)}</details>'
            if has_facade:
                text_map = f"<noscript>{text_map}</noscript>"
            live = ' aria-live="polite"' if has_facade else ""
            self.save(page, item["title"], f"""<div class="page-head">
<p>{self.link(page, index_page, 'All maps')}</p><h1>{e(item['title'])}</h1><p>{e(item['intro'])}</p>
<p>{self.practice_link(page, "map:" + key, "Practise this map")}</p>{related}</div>
<div data-atlas-map data-map-name="{key}">
<script type="application/json" data-map-json>{state}</script>
<div class="map-contexts">{contexts}</div>
<div class="map-descriptions">{"".join(descriptions)}</div>
<div class="map-visual" aria-label="Map">{"".join(visual_lanes)}</div>
{text_map}
<div class="map-details"{live}>{"".join(detail_panels)}</div></div>""", kind="atlas-map", modules=("maps",))
        self.save(index_page, "Visual Atlas", f"""<div class="page-head"><h1>Visual Atlas</h1>
<p>Explore how stages, approvals, building details and handover evidence fit together.</p></div>
<ul class="atlas-index">{"".join(cards)}</ul>""", kind="atlas")


def write_payload(path, contents):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(contents, ensure_ascii=False), encoding="utf-8")


def render_site(catalogue: dict, output_dir: Path) -> None:
    site = Site(catalogue)
    site.nav += [("Practise", route("practice")), ("Reference", route("reference")),
                 ("My Revision", route("revision")), ("Search", route("search"))]
    if site.maps:
        site.nav.insert(2, ("Visual Atlas", route("atlas")))
        site.add_atlas()
    site.add_source_pages()
    site.add_reference()
    site.add_search()
    site.add_practice_pages()
    site.home()
    site.add_topics()
    site.add_stages()
    site.add_lessons()
    for page, content in site.pages.items():
        path = output_dir / page
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(site.shell(page, content), encoding="utf-8")
    shutil.copytree(ASSETS, output_dir / "assets", dirs_exist_ok=True)
    if MAP_ID in site.maps:
        write_figures(site.maps[MAP_ID]["views"], output_dir / "assets" / "statutory")
    write_payload(output_dir / "search/index.json", build_search_index(catalogue))
    write_payload(output_dir / "data/sources.json", {
        source["id"]: {field: source[field] for field in ("title", "issuer", "section", "summary", "reviewedOn")}
        for source in catalogue["sources"]
    })
    write_payload(output_dir / "data/study.json", site.study_payload())
