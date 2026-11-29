# Saudi Architecture Revision Atlas Implementation Plan

> **For agentic workers** Use `superpowers:executing-plans` for native execution or `superpowers:subagent-driven-development` for delegated execution. The checkboxes apply to a future build.

**Goal** Build a pilot that lets a beginner browse 43 Saudi architecture topics, study 12 short lessons, explore four maps and resume practice on the same browser.

**Architecture** Generate linked HTML from one reviewed content catalogue. Use browser JavaScript for search, visual selections and revision state. Package the static site in `HTML/public/`.

**Tech stack** Python 3.10+ standard library, HTML, CSS and browser JavaScript modules. Use `unittest` and Node’s test runner for automated checks, and Playwright with Chromium for browser journeys. Playwright is a development dependency only.

**Spec** [Approved pilot specification](SPEC.md)

## Global constraints

- Index 43 subskill folders in six subject groups, including `sa-architect-foundations`. Offer eight Saudi-adapted project stages, numbered 0–7, and the nine page types in the spec.
- Publish 12 lessons, two per group, aimed at three to five minutes of reading each. Each has a worked example or diagram, one recall card, one scored fictional scenario, and source references. Write in English and include reviewed Arabic terms or transliterations where available.
- Keep the site static, with local revision progress per browser profile and site origin. The pilot scope excludes accounts, cross-device sync, a full Arabic edition, exam mapping, live permit integrations, real-project assessments and calculators.
- Use the Hong Kong atlas as a reference for navigation and study flows. Derive the lessons, cases, glossary and relationships from the Saudi suite, with original fictional project material.
- Use the master’s code-family map and applicable compliance rules. Verify official sources, jurisdiction, applicability and edition before publishing precise regulatory claims. Without confirmed facts, teach the conditional workflow and identify what to verify. Keep private client material and licensed standards text out of the export. [Master skill](../saudi-architect-master/SKILL.md) · [Compliance rules](../saudi-architect-master/references/compliance.md) · [Strict-mode settings](../saudi-architect-master/references/config.json)
- Serve the export over HTTP. Resolve pages and assets under both an origin root and a project subdirectory. Core reading, citations and text alternatives are linked HTML and remain usable with scripting disabled.

## Files and interfaces

Paths in this table and in the tasks are relative to `HTML/`.

| Files | Responsibility |
| --- | --- |
| `content/curriculum.json` | Six groups, all topic records, eight stage records and fixed starter lesson. |
| `content/lessons.json` | Lesson text, example, topic/stage relationships and practice items with revisions. |
| `content/reference.json` | Reviewed source, glossary and document records. |
| `content/maps.json` | Four authored maps, their contexts, lanes, selections and source links. |
| `catalogue.py`, `build_site.py`, `render_pages.py` | Load and validate authored data, project approved public fields and render pages and data. |
| `assets/site.css`, `assets/browse.mjs`, `assets/search.mjs`, `assets/maps.mjs` | Layout, navigation and source inspection, search, and map selections. |
| `assets/progress.mjs`, `assets/practice.mjs` | Testable state transitions, storage, practice, and revision controls. |
| `tests/test_catalogue.py`, `tests/test_site.py`, `tests/search.test.mjs`, `tests/progress.test.mjs`, `tests/maps.test.mjs`, `tests/browser.test.mjs` | Content integrity, generated pages, interaction and browser journeys. |
| `package.json`, `package-lock.json`, `.gitignore`, `README.md`, `public/` | Browser-test tooling, generated-file exclusions, build instructions and static output. |

### Shared data and navigation contracts

- **Curriculum** `Group {id, title}` · `Topic {id, groupId, title, question, readingSourceId?}` · `Stage {id: integer 0–7, title, decisions, parties, documentIds, sourceIds}`. Topic IDs are existing `sa-*` folder slugs. Derive coverage in this order from public records: **Lesson available**, **Reading available**, **Planned**.
- **Lessons** `Lesson {id, title, primaryTopicId, relatedTopicIds, stageIds, objective, explanation, example, termIds, sourceIds, reviewStatus, questions}`. Lesson IDs are permanent slugs. `Question {id, revision: positive integer, type: recall|scenario, prompt, sourceIds}`. A recall item carries `reveal`. A scenario adds `choices` with stable choice IDs, `correctChoiceId`, `reasoning`, `wrongChoiceFeedback` keyed by incorrect choice ID, and optional `evidenceCards`. A release lesson has one item of each type.
- **Reference** `Source {id, title, issuer, type, section, edition?, issuedOn?, scope, jurisdiction?, reviewedOn, reviewStatus, summary, officialUrl?, publicRevisionUrl?, inputPath, inputSha256}`. Store review locators relative to the Saudi suite, and include the approved file/section locator in the public record. A glossary `Term` has `id, title, aliases, explanation, sourceIds`; a `Document` has `id, title, purpose, typicalOwner, stageIds, evidenceLinks, sourceIds, templateIds`. Generate reverse links. Publish reviewed summaries and bibliographic fields through an allowlist. Exclude build paths, fingerprints, and unpublished records. [Glossary data](../saudi-architect-master/references/domain_terms.json) · [Deliverables catalogue](../saudi-architect-master/references/templates/deliverables.md)
- **Maps** `Map {id, title, defaultContextId, contexts, lanes, selections}`. `Selection {id, contextIds, laneId?, label, explanation, party?, evidence, sourceIds, destination}`. A destination identifies its type and ID, either a lesson or a reviewed reading source. Across each map, selections support both the visual and text controls.
- **Routes** Give each generated page a relative `index.html` link. Use `?q=&topic=&stage=&coverage=` for search, `?coverage=` for Topics, and `?context=<id>#<selection-id>` for map state. Use `?set=topic:<id>|stage:<id>|case:handover|missed|recall` or `?session=<id>` for practice. Treat `|` as alternatives. Derive links from the generated page manifest and preserve the originating list URL and focused row where available. A fresh lesson link has its own related topic and stage links.
- **Citations** Render an ordinary link to the source page. In maps and practice, enhance the link with an accessible in-page inspection dialog using the same reviewed summary, with a link to the full source page. Dismissal restores focus and leaves the current question and selection intact, including during an in-memory practice session.

### Execution preflight

Run commands from `HTML/` during implementation. Resolve `$AtlasPython` to a working Python 3.10+ interpreter and confirm `& $AtlasPython --version` and `node --version`. The repo’s existing `.venv` launcher points to a Python installation unavailable in this session. Leave that environment alone and use a working interpreter during the build. Keep generated `public/`, `node_modules/` and Python caches ignored. Use `.\public` as the normal output directory and temporary paths inside the test runner for test builds.

## Review focus

| Input or condition | Expected behaviour | Owner |
| --- | --- | --- |
| An approved source changes after review | Build identifies the affected source and its dependent content and blocks export until reviewed. | 1 |
| A learner opens a nested site or a directly shared lesson | Assets and links stay inside the deployed site and the lesson offers related indexes. | 2 |
| A search uses an alternate spelling with restrictive filters | Equivalent terms still match after filters are cleared. | 3 |
| A saved question is withdrawn, or the browser rejects storage | Historical outcomes remain readable, stale retries disappear and a storage notice accompanies temporary progress. | 4 |
| A learner switches from a municipal example to unknown authority or occupancy | The prior route clears. The generic workflow and missing facts are visible. | 6 |

## Task 1 — Establish the catalogue and three seed lessons

**Files** `catalogue.py`, `content/curriculum.json`, `content/lessons.json`, `content/reference.json`, `tests/test_catalogue.py`

**Interface** `load_catalogue(content_dir: Path, suite_dir: Path, *, release: bool = False) -> dict` returns validated `groups`, `topics`, `stages`, `starterLessonId`, `lessons`, `sources`, `terms`, `documents` and `maps` collections. Raise `ValueError` with the affected IDs for inconsistent data. Until Task 6, `maps` can be empty in staged builds. The release flag will enforce final inventories in Tasks 5 and 6. Source review and link integrity apply to every build.

- [ ] Add `test_registry_and_stage_ids` asserting the topic ID set equals the 43 actual folder slugs, each topic has exactly one of six groups and the stage IDs are `list(range(8))`. Add `test_rejects_invalid_or_stale_content` with isolated fixtures for duplicate IDs, bad foreign keys, a missing source locator and a changed source fingerprint. Assert the stale-source error includes the source ID and dependent lesson ID.
- [ ] Run `& $AtlasPython -m unittest discover -s tests -p test_catalogue.py` and confirm the tests fail before the catalogue exists.
- [ ] Create the curriculum and three reviewed seed lessons from the lesson inventory below. Set `starterLessonId` to `reading-a-project-brief`. Seed the reference catalogue with their glossary terms, source records and document references, including T-03, T-07 and T-24 for the hotel case. Use the [Saudi Plan of Work](../saudi-architect-master/subskills/sa-plan-of-work/sa-plan-of-work.md) for stage records.
- [ ] Implement `load_catalogue` with the shared contracts, including file locators restricted to the Saudi suite, file fingerprint verification, derived coverage, and validation of published practice items and source dependencies.
- [ ] Re-run the catalogue command. Expect both the valid seed and invalid-fixture assertions to pass. Commit the catalogue and seed content together.

## Task 2 — Generate the two reading routes and shared lesson pages

**Files** `build_site.py`, `render_pages.py`, `assets/site.css`, `assets/browse.mjs`, `tests/test_site.py`, `.gitignore`

**Interfaces** `build_site(content_dir: Path, suite_dir: Path, output_dir: Path, *, release: bool = False) -> None` calls the catalogue and writes generated output. `render_site(catalogue: dict, output_dir: Path) -> None` writes pages and static assets. CLI entry point `build_site.py --output <path> [--release]` resolves authoring data and the suite from the script location.

- [ ] Add `test_technical_design_routes_share_one_target`, following generated anchors from Home through the Deliverables by Workstage topic and Stage 4 to `lessons/what-technical-design-produces/index.html`. Add `test_nested_static_export` for a shared lesson reached at a project subdirectory with its CSS, source and related index links intact. Assert every stage is reachable and the starter and a Planned topic are readable in generated HTML.
- [ ] Run `& $AtlasPython -m unittest discover -s tests -p test_site.py` and confirm the absent build entry point fails the checks.
- [ ] Implement Home, group sections and topic pages, stage index and detail pages with parallel activity lanes, lessons and basic source pages. Drive all links from shared IDs. Use a mobile layout with equal prominence for Topics and Project Stages, visible keyboard focus and an ordinary source link. In `browse.mjs`, preserve the invoking list URL and focused row where available. Enable a navigation destination when its page is generated. Later tasks complete the remaining global navigation.
- [ ] Run `& $AtlasPython build_site.py --output public` and the site tests. Expect both paths to reach the same lesson, with its content and citations present in the generated HTML. Commit the reading slice.

## Task 3 — Build search, reference and citation inspection

**Files** `render_pages.py`, `build_site.py`, `content/reference.json`, `assets/search.mjs`, `assets/browse.mjs`, `tests/search.test.mjs`, `tests/test_site.py`

**Interfaces** `build_search_index(catalogue: dict) -> list[dict]` emits `SearchEntry {id, kind, title, aliases, excerpt, route, topicIds, stageIds, coverage}` with `kind` values `lesson`, `topic`, `term`, `document`, or `source`. Trace reference filters through linked topics and lessons. `searchEntries(entries, {q, topic, stage, coverage})` returns matching records grouped under `lesson`, `topic`, `term` and `reference`. `initSourceInspection(root)` attaches dialog interactions to citations with a local summary available.

- [ ] Add `SBC and Is’har aliases resolve identically` and `clearing filters restores an SCD NOC match` to `tests/search.test.mjs`. Assert `SBC 601` equals `SBC601`, `Is'har` equals `Is’har`, and an incompatible topic, stage and coverage combination returns zero before clearing. Extend `test_site.py` to check source locators, document reverse links and exclusion of private or unreviewed records from public HTML and the search payload.
- [ ] Run `node --test tests/search.test.mjs` and `& $AtlasPython -m unittest discover -s tests -p test_site.py`. Confirm the new search and reference checks fail before implementation.
- [ ] Generate Reference, Glossary, Sources, Documents and Search with static citation pages, contextual acronyms and document evidence links. Implement search normalization for case, apostrophe and SBC spacing variants. Keep the query and filters in the URL and offer a clear action when a search has no results. Implement the citation dialog with focus return and the ordinary page link as its fallback.
- [ ] Re-run the search and site checks. Expect repeatable matches for the named queries and source pages that can be read without scripts. Commit the lookup and reference changes.

## Task 4 — Add practice sessions and My Revision

**Files** `assets/progress.mjs`, `assets/practice.mjs`, `assets/browse.mjs`, `render_pages.py`, `tests/progress.test.mjs`, `tests/test_site.py`

**Interfaces** `applyAction(state, action) -> state` handles bookmarks, study marks, last lesson, session creation and item outcomes. `reconcileProgress(state, questionBank) -> state` reconciles saved item revisions against published content. `createProgressStore(storage) -> {load, save, persistent}` wraps storage with an in-memory fallback. `buildSet(questionBank, progress, setKey) -> {questionId, revision}[]` selects current items in catalogue order. Persist under `saudi-atlas-progress`; the initial schema version is `1`. Session records carry `id`, `setKey`, ordered `items`, `cursor`, and item outcomes. Keep `missed` and `recallReview` keyed by question ID with the revision as the value.

- [ ] Add deterministic tests `retry preserves the first incorrect result`, `skip and recall do not change attempted`, `repeat submit records one result`, `reload finds the next unanswered item`, `withdrawn revision clears retry and preserves history`, and `unavailable storage stays usable in memory`. Assert scored outcomes, skipped items and self-ratings separately. In the withdrawal test, assert `updated` or `withdrawn` is displayed, a previously answered result stays counted, and an unanswered superseded item is unscored.
- [ ] Run `node --test tests/progress.test.mjs` and confirm the new state tests fail before the module exists.
- [ ] Implement the state and storage interfaces. Keep a missed scenario in its queue until a correct retry and a recall card in its queue until rated recalled. Persist after each committed action, mark revised and withdrawn items, and skip obsolete unanswered items when resuming. For an answered item whose revision is no longer published, display the saved outcome with its status and leave the old prompt and explanation out of the review view.
- [ ] Generate Practise and My Revision and connect lesson actions, Topic/Stage sets, the hotel case and both review queues. Support reveal and self-rate, radio choices and explicit submission, skip, sourced feedback, question navigation and summaries. The hotel scenario uses three optional evidence cards and one scored answer. Home and My Revision surface the last lesson and active session. Show the temporary-progress notice and keep the current session usable when storage is unavailable.
- [ ] Re-run the progress and site checks. Expect shared bookmarks by lesson ID, separate queues, and source inspection with the active question preserved. Commit the study flow.

## Task 5 — Complete the twelve lessons and editorial checks

**Files** `content/curriculum.json`, `content/lessons.json`, `content/reference.json`, `catalogue.py`, `tests/test_catalogue.py`

**Interface** Extend `load_catalogue(..., release=True)` to require the exact lesson inventory below, two per group, at least one valid stage and one reviewed source per lesson, and precisely 12 recall items and 12 scenarios. Stage assignments below are editorial starting links. Additional applicable stage and topic links can be added during authoring.

| Lesson ID | Spec lesson and starting stage | Primary topic and source candidates |
| --- | --- | --- |
| `reading-a-project-brief` | Reading a project brief · 1 · seed | `sa-building-programming` · schedule of accommodation and adjacency |
| `why-building-form-matters` | Why building form matters · 2 | `sa-concept-design` · orientation, privacy and shading |
| `who-has-jurisdiction` | Who has jurisdiction? · 0 | `sa-op-submission-strategy` + `sa-building-codes` · municipal and special-authority context |
| `when-a-fit-out-changes-the-use` | When a fit-out changes the use · 2 | `sa-minor-works` + `sa-alterations-additions` · approved use and scope |
| `detailing-for-heat-dust-and-coastal-exposure` | Detailing for heat, dust and coastal exposure · 4 | `sa-building-envelope` + `sa-material-selection` · exposure, assembly and maintenance |
| `energy-evidence-and-mostadam` | Energy evidence and Mostadam · 3 | `sa-building-sustainability` + master quick reference · energy review and rating evidence |
| `what-a-fire-strategy-coordinates` | What a fire strategy coordinates · 2 | `sa-fire-life-safety` + `sa-building-services` · coordinated fire design |
| `three-questions-at-handover` | Three questions at handover · 6 · seed | `sa-practical-completion-snagging` + `sa-scd-licensing-compliance` + `sa-certificate-of-compliance` · T-03, T-07, T-24 |
| `what-technical-design-produces` | What Technical Design produces · 4 · seed | `sa-deliverables-workstages` + `sa-plan-of-work` · coordinated issue pack and release status |
| `recording-a-change-on-site` | Recording a change on site · 5 | `sa-construction-documentation` + `sa-site-supervision` · revision, inspection and acceptance |
| `who-takes-design-responsibility` | Who takes design responsibility? · 1 | `sa-procurement-strategy` · Design–Bid–Build, Design and Build, and Engineering, Procurement and Construction |
| `what-to-check-before-a-contract-notice` | What to check before a contract notice · 5 | `sa-tender-contract-administration` · executed form, edition, Particular Conditions and supporting records |

- [ ] Add `test_release_requires_exact_lesson_inventory` for the 12 IDs, two lessons per group, one recall and one scenario per lesson and coverage at a valid stage. Add fixtures for a missing lesson, multiple scored scenarios, an unreviewed answer source, and a lesson with no stage link. Assert the relevant IDs occur in each error.
- [ ] Run the catalogue tests. Confirm the seed catalogue fails the release inventory check.
- [ ] Author the nine remaining lessons and their examples, sources and practice items. Keep the starter and the pilot order in the curriculum. Use reviewed source cards to expand glossary and document coverage where the lessons use them. Review each answer for plain language, factually supported reasoning and a source locator.
- [ ] Apply the release inventory checks. Review the three hotel evidence cards and their feedback using the suite’s failed smoke test, unrecorded egress and closeout-evidence cases. Confirm the feedback lists the unresolved fire and material/inspection/test records, withholds occupation, Safety License and TOC readiness, and leaves contractual entitlement to the executed terms. Record editorial verification dates. [Golden questions](../saudi-architect-master/VERIFICATION.md) · [Behavioural cases](../saudi-architect-master/evals/evals.json)
- [ ] Re-run `& $AtlasPython -m unittest discover -s tests -p test_catalogue.py`. Expect all fixtures and the pilot lesson inventory to pass. Commit the editorial batch.

## Task 6 — Deliver the four visual maps

**Files** `content/maps.json`, `content/reference.json`, `catalogue.py`, `render_pages.py`, `assets/maps.mjs`, `assets/site.css`, `tests/test_catalogue.py`, `tests/test_site.py`, `tests/maps.test.mjs`

**Interface** `resolveMapSelection(map, {contextId, selectionId}) -> {contextId, selectionId, visibleSelectionIds}` uses the map’s default context for invalid context IDs, and clears selections unavailable in the new context. `selectionId` can be `null`. Both the diagram and text controls use this same resolution. Atlas links use the context query and selection fragment from the route contract.

| Map ID | Required interaction |
| --- | --- |
| `from-brief-to-use` | Select any of eight stages. Stage 4 exposes coordinated evidence. Tender, permit and construction releases are separately labelled with route-dependent timing. |
| `who-reviews-what` | Start in `authority-unknown`. Select `municipal-example` or `special-authority-example` to see authored routes and possible actors. Missing AHJ or building use shows verification questions and a generic workflow. Replacing a context removes the former route and selection. |
| `how-the-facade-deals-with-climate` | Compare `inland` and `coastal` exposure. Offer selectable shading, joint, air-intake and fixing details with equivalent text. |
| `what-evidence-supports-handover` | Follow `contract-completion`, `fire-acceptance-licensing`, and `building-completion-occupation` lanes. Link missing evidence and the design intent → material approval → inspection → test chain to the hotel case lesson. |

- [ ] Add `test_release_requires_four_complete_maps` for the four IDs, eight Stage selections, three authority contexts, four climate details and three handover lanes. Add invalid fixtures for a selection without a text equivalent, reviewed source or usable destination. In `test_site.py`, assert the diagram and text controls have the same addressable selection IDs and that all four map pages render their text sections.
- [ ] In `tests/maps.test.mjs`, assert a valid direct link resolves to its selection. Assert an old municipal permit selection resolves to `null` after switching to `authority-unknown`, with only generic entries and the missing AHJ and approved-use facts shown. Test an unknown context ID falling back to the default.
- [ ] Run the catalogue and site tests and `node --test tests/maps.test.mjs`. Confirm they fail with the maps and selection logic absent.
- [ ] Author the four maps with reviewed source IDs and a lesson or reviewed reading for every selection. Generate each visual and its text alternative from the same authored record. Implement context and selection switching in `maps.mjs`, including direct links, browser history, and access by keyboard and touch. Preserve authority and handover distinctions in text and monochrome.
- [ ] Re-run the catalogue, site and map tests and `& $AtlasPython build_site.py --output public --release`. Expect all four maps, 12 lessons and their dependent source pages in the output. Commit the atlas views.

## Task 7 — Verify the published pilot and document the local workflow

**Files** `build_site.py`, `tests/browser.test.mjs`, `tests/test_site.py`, `package.json`, `package-lock.json`, `README.md`

**Interfaces** `validate_export(output_dir: Path) -> None` checks generated internal page, fragment and asset references and raises `ValueError` naming each unresolved target and its page. `tests/browser.test.mjs` uses a local static fixture server on a random loopback port and tests the same generated export at `/` and `/atlas-preview/`. It closes Chromium and the server after the run. Create the development lockfile with `npm install --save-dev --save-exact playwright` during this task. Subsequent browser setup is `npm ci` followed by `npx playwright install chromium`.

- [ ] Add the browser journeys in the acceptance table. Start with the full 12-lesson export and run the checks. Implement or correct any integration behaviour exposed by a failing journey.
- [ ] Extend `test_site.py` to assert no broken internal targets, private fields, duplicate generated routes or stale citations. Add a deliberately broken internal link fixture and assert `validate_export` reports its page and target. Build twice into a test output, removing a published source with zero inbound links before the second build. Assert the old source page disappears.
- [ ] Call `validate_export` on staged output before publishing a release build. Track generated paths so rebuilding removes obsolete output from previous successful builds. Limit cleanup to paths owned by the prior export inside the output directory.
- [ ] Add README instructions for selecting Python, building, running tests, and previewing with `& $AtlasPython -m http.server 8765 --bind 127.0.0.1 --directory public`. Describe what stays with the browser and how a source change goes through re-review. Use `public/` as the deployment artifact.
- [ ] Run the full verification sequence below. Complete the lay-reader walkthrough and the regulatory-source review. Record unresolved content gaps using coverage labels and review notes. Commit the verification and local workflow.

### Browser and release acceptance

| Spec check | Journey and observable result |
| --- | --- |
| §8.1–2 · catalogue and routes | Home opens both indexes. The Technical Design lesson is the same URL through both. Its bookmark appears in both places. Back from a search result restores query, filters and the initiating row. A freshly opened lesson under `/atlas-preview/` loads its images, CSS and related links. |
| §8.3 · lookup | Search `SCD NOC`, `SBC 601`, `SBC601`, `Is'har`, and `Is’har`. Compare alias results. Apply filters yielding zero and clear them to recover the original results. |
| §8.4–5 · maps and authority | Operate each map in desktop keyboard and phone touch journeys. Reload a direct map link and confirm its text, selection and source. Switch municipal → special → unknown and check that stale assumptions clear. Check that the hotel case surfaces withheld readiness and three evidence lanes. |
| §8.6 · practice and persistence | Start a set, answer incorrectly, inspect a source, return to the same question and reload to resume. Successfully retry and confirm the queue clears while the original result stays. Exercise skip, self-rating, obsolete question revision and blocked storage. |
| §8.7 · accessibility and comprehension | Check 375 px and 1280 px viewports, keyboard focus and text equivalents. With scripts disabled, open the starter lesson and a source from their HTML links. Ask a reader new to Saudi architecture to explain the hotel answer and locate the source after using the site. |
| §8.8 · publication | The release build uses current reviewed content, and automated checks expose bad source locators, stale fingerprints, missing lessons, duplicate IDs and broken internal links. Compare authority and fire examples manually with the suite before exporting. |

```powershell
& $AtlasPython build_site.py --output public --release
& $AtlasPython -m unittest discover -s tests
node --test tests/search.test.mjs tests/progress.test.mjs tests/maps.test.mjs tests/browser.test.mjs
```

Expected result: a self-contained `public/` export with 43 topic entries, eight stages, 12 published lessons, 24 practice items and four maps, plus passing catalogue, generated-output, state and browser checks.
