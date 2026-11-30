# Saudi Architecture Revision Atlas

**Draft for review · 30 November 2026**

## 1. Purpose

Help a reader with little architecture or Saudi project experience understand what happens on a building project, why it matters, and what to study next. A reader should be able to look up a term, follow a project stage, or practise a decision in a fictional case. Each route leads to a short explanation and the evidence behind it.

The future site lives under `HTML/` in this repository. The Saudi Architect master skill and its subskills supply the subject matter. The Hong Kong Revision Atlas supplies interaction precedents: alternate routes to a shared lesson, diagrams linked to sources, and a dashboard for revisiting missed questions.

### Approaches considered

| Approach | Trade-off |
| --- | --- |
| Topic library | Easy to maintain and fast to consult when the reader already knows a term. Beginners need more help seeing how topics fit together. |
| Guided project walkthrough | Gives first-time learners a clear sequence. Quick lookups and cross-stage subjects such as fire safety or energy take more navigation. |
| **Two routes into one lesson library** | Gives lookup and guided learning equal weight. Requires authored stage-to-lesson links and one shared content catalogue. **Proposed for this draft.** |

The draft assumes an English-first pilot, selected Arabic terms and transliterations where reviewed, a static site, and revision progress stored in the current browser. The pilot teaches Saudi project delivery through fictional examples. Accounts, cross-device sync, a full Arabic edition, exam mapping, live permit integrations, real-project assessments and calculators are outside pilot scope.

## 2. Site structure

Top navigation: **Topics · Project Stages · Visual Atlas · Practise · Reference · My Revision**. Search is available throughout. The home page gives Topics and Project Stages equal prominence and offers one short starting lesson. Returning learners see their last lesson and unfinished practice when available.

| Page and proposed route | What a reader can do |
| --- | --- |
| **Home** `/` | Choose a route, open the beginner lesson, search an unfamiliar term or resume revision. |
| **Topics** `/topics/` → `/topics/<skill>/` | Browse six subject groups, scan beginner questions, filter lesson availability and open a lesson or reviewed reading pointer. Each skill has one primary home. |
| **Project Stages** `/stages/` → `/stages/<0–7>/` | Explore the RIBA 0–7 structure as adapted by the Saudi skill. Each stage shows what is decided, who is involved, example documents and lessons. An overlay shows parallel authority, design, procurement/construction and commissioning work where relevant. |
| **Lesson** `/lessons/<lesson>/` | Read a short explanation, view one diagram or worked example, answer a quick recall prompt, and inspect sources. Show linked terms, topics and stages, and actions to bookmark, mark studied or start practice. |
| **Visual Atlas** `/atlas/` → `/atlas/<map>/` | Explore stage relationships, authority pathways, climate detailing and handover evidence. Every selectable item has text, a source and a route to a lesson or reviewed reading. |
| **Practise** `/practice/` | Start a set from a topic, stage, pilot case or review queue. Reveal a recall answer or submit a scenario choice, read feedback and open the source. Review results or resume later. |
| **Reference** `/reference/` → `/reference/glossary/`, `/reference/sources/`, `/reference/documents/` | Look up acronyms, inspect sources and see what documents such as a Material Approval Request are for. Documents show purpose, typical owner and stage, evidence relationships and linked template IDs where reviewed. |
| **Search** `/search/` | Find lessons, topics, terms and reference items in one place. Use filters and open a result directly. |
| **My Revision** `/revision/` | Resume the last lesson or active set, reopen bookmarks, view topics studied, retry missed scenarios or re-review recall cards. |

Readers can arrive at the same lesson from a topic, stage, map or search result. Restore the originating list and its filters on return. Lesson links remain shareable on their own.

## 3. Saudi knowledge map

The working tree has **43 subskill folders**, including Architect Foundations, which the master identifies as a discovery reference outside the 42 dispatcher routes. The groups below are an editorial map for learners. Use each `sa-*` folder slug as its topic ID. Each topic gets one coverage label based on what readers can open today: **Lesson available** for a published lesson, **Reading available** for a reviewed source pointer, or **Planned** when the catalogue entry is the only published material. [Master router](../saudi-architect-master/SKILL.md) · [Subskill index](../saudi-architect-master/subskills/)

| Subject group | Subskills with a primary home here |
| --- | --- |
| **Architecture basics and design** | Architect Foundations, Design Theory, Building Programming, Building Typology, Concept Design |
| **Land, permits and existing buildings** | Spatial Planning, Lease Compliance, Building Codes, Authority Submissions and Permitting, Consent Scheduling, Minor Works, Alterations and Additions, Unauthorised Building Works, Heritage Conservation |
| **Building systems, climate and accessibility** | Accessibility Design, Building Sustainability, Building Envelope, Building Services, Structural Systems, Acoustic Design, Daylighting Design, Material Selection, MiC/DfMA, Architect Calculator |
| **Fire safety, completion and occupancy** | Fire and Life Safety, SCD Licensing Compliance, Certificate of Compliance, Practical Completion and Snagging |
| **Project stages, documentation and construction** | Plan of Work, Deliverables by Workstage, Construction Documentation, Project Management, Site Establishment, Construction Programme, Site Supervision, Construction Health and Safety |
| **Procurement, contracts and practice** | Procurement Strategy, Tender and Contract Administration, Cost Consultancy, Fee Proposal Strategy, Cashflow and Debt Recovery, Professional Indemnity, Project Resource Levelling |

The stage spine is **0 Strategic Definition · 1 Preparation and Brief · 2 Concept Design · 3 Spatial Coordination · 4 Technical Design · 5 Manufacturing and Construction · 6 Handover · 7 Use**. Use the skill’s Saudi adaptation for the stage cards. Show an illustrative sequence and explicitly mark gates that depend on the project, procurement or authority. [Saudi Plan of Work](../saudi-architect-master/subskills/sa-plan-of-work/sa-plan-of-work.md)

## 4. Required interactive systems

| System | Required behaviour |
| --- | --- |
| **Shared lesson catalogue and navigation** | Use stable IDs for lessons, topics and practice items. A lesson can appear across multiple stages and topics. Bookmarks and study marks follow the ID. Each topic exposes its coverage and links to available material. |
| **Search, filters and glossary** | Match case-insensitively across titles, common names, acronyms and aliases. Recognise forms such as `SBC 601` / `SBC601` and `Is'har` / `Is’har`. Expand acronyms in context and list alternate meanings only where sourced. Group results by lesson, topic, term, and document or source. Combine topic, stage and coverage filters, keep them in the URL and offer a clear reset. |
| **Project stages and visual maps** | Select a stage, label or relationship to reveal a short explanation, the responsible party where applicable, evidence and links. Preserve the selected item in a shareable URL. Provide an equivalent text list or table and visible keyboard focus. Diagram meaning remains readable in monochrome. |
| **Authority pathway explorer** | Use authored examples for “Authority unknown,” “Municipal example,” and “Special-authority example.” Show possible roles and the questions to confirm locally, with municipal and special-authority examples clearly labelled. Unknown authority or occupancy leaves the learner with the generic workflow and a short list of missing facts. Changing example context replaces the prior pathway and its assumptions. |
| **Source and document inspection** | Open citations from a lesson, map, glossary entry or answer. Show the source title, issuer, type, section, edition or date where known, context and verification status. Each citation opens a self-contained public source page with a short reviewed summary and the suite file and section locator. Add a link to the official publication or a revision-pinned suite link when publicly accessible. Return to the same question or map selection. |
| **Recall and scenarios** | Support reveal-and-self-rate cards and single-choice fictional scenarios. After a scored answer, explain the expected reasoning, why the selected wrong answer fails when applicable, and link the source. A skipped question is unscored. Results show correct out of attempted, skipped items separately, and separate recall self-ratings. |
| **Revision and persistence** | Save bookmarks, study marks, the last lesson, answers and the next unanswered position in the browser. Keep missed scenario questions and cards marked “Review again” in distinct queues. A successful retry clears that item from its queue while preserving the earlier session result. Resuming survives a reload. If browser storage is unavailable, allow the current session to proceed and visibly indicate that progress will not survive a reload. |
| **Accessible reading and interaction** | Support narrow screens and keyboard-only operation. Use semantic controls, visible focus, text equivalents for visuals and text feedback for answers. Core lesson text and source navigation remain readable as HTML when scripting is unavailable. |

### Atlas maps

| View | Example interaction | Saudi skill basis |
| --- | --- | --- |
| **From brief to use** | Select Stage 4 Technical Design to see coordinated design evidence. Show tender, permit and construction releases as separately labelled events whose timing depends on the route. | Plan of Work, Deliverables by Workstage, Consent Scheduling |
| **Who reviews what?** | Compare a municipal and a special-authority teaching example. Select the fire review or a permit entry to see its role, the documents involved and facts a project team would need to confirm. | Authority Submissions, Building Codes, Fire and Life Safety |
| **How the façade deals with climate** | Switch between illustrative inland and coastal exposures. Select shading, a joint, an air intake or a fixing to see the heat, dust, movement or corrosion issue and the relevant design question. | Building Envelope, Building Sustainability, Building Services, Material Selection |
| **What evidence supports handover?** | Follow three lanes for contract completion, fire acceptance/licensing and building completion/occupation. Select a missing record and follow the link from design intent through material approval, inspection and test evidence. | Practical Completion, SCD Licensing, Certificate of Compliance, T-24 closeout pack |
| **Statutory relationships** | Follow four linked views from an instrument to a cited relationship. Read the diagram or its equivalent text and inspect the official publication. | Statutory graph and reviewed Mermaid source |

## 5. Pilot lesson and practice scope

Publish **12 short lessons**, two per subject group, each with an objective, a plain-language explanation, a worked example or diagram, one recall card, one scored scenario and source references. Target three to five minutes of reading per lesson. Teach acronyms on first use and link the glossary. Use original fictional project details and diagrams.

| Subject group | Pilot lessons |
| --- | --- |
| Architecture basics and design | **Reading a project brief** — turn a schedule of accommodation into room and adjacency decisions. **Why building form matters** — compare orientation, privacy and shading in an early concept. |
| Land, permits and existing buildings | **Who has jurisdiction?** — identify the Authority Having Jurisdiction (AHJ) and what facts establish the route. **When a fit-out changes the use** — recognise when to verify the approved use and project constraints. |
| Building systems, climate and accessibility | **Detailing for heat, dust and coastal exposure** — see how exposure changes design and maintenance questions. **Energy evidence and Mostadam** — trace how one façade decision affects an energy review and a rating evidence file. |
| Fire safety, completion and occupancy | **What a fire strategy coordinates** — connect escape routes, compartmentation, building services and review. **Three questions at handover** — trace the evidence for contractual completion, fire acceptance and occupation. |
| Project stages, documentation and construction | **What Technical Design produces** — read the Stage 4 issue pack and identify its intended release. **Recording a change on site** — follow a drawing revision, inspection record and acceptance evidence. |
| Procurement, contracts and practice | **Who takes design responsibility?** — compare Design–Bid–Build, Design and Build, and Engineering, Procurement and Construction as learning examples. **What to check before a contract notice** — find the executed terms, edition, Particular Conditions and supporting records. |

### Anchor case

A fictional hotel is preparing for handover. The stamped fire strategy and No Objection Certificate (NOC) status have yet to be confirmed, an escape route moved on site without a recorded amendment, and an integrated smoke-control test result is missing. One scored question asks which information must be resolved or confirmed and who to involve. The learner can inspect three optional evidence cards before answering: contract and snag record, drawings and change record, and testing and authority evidence. The explanation identifies the open evidence and amendment questions and withholds a readiness recommendation for occupation, the Safety License and Taking-Over Certificate (TOC). Any contractual taking-over entitlement depends on the executed contract and proper review. The case links to T-03, T-07 and T-24 as study references. [Compliance rules](../saudi-architect-master/references/compliance.md) · [Golden questions](../saudi-architect-master/VERIFICATION.md) · [Deliverables catalogue](../saudi-architect-master/references/templates/deliverables.md)

## 6. Content provenance and publishing rules

- **Source hierarchy.** Use the master quick reference for the overview, the routed subskill for depth, `domain_terms.json` for glossary mappings, and the T-01–T-24 catalogue for document definitions. For regulatory wording, verify the primary official publication, applicability and edition before publishing exact claims. Follow the master’s code-family map when older subskill labels conflict. If a conflict remains unresolved, publish a verification prompt or hold the affected detail. [Master skill](../saudi-architect-master/SKILL.md) · [Glossary data](../saudi-architect-master/references/domain_terms.json)
- **Context attached to claims.** Store jurisdiction, building use or scope, edition where applicable, review date and source locator; omit exact clauses, dimensions, trigger values and procedural deadlines when the required verification is missing. Label typical practice and fictional examples where learners encounter them. Keep private/client records and licensed standards text out of the published site. [Compliance rules](../saudi-architect-master/references/compliance.md) · [Strict-mode settings](../saudi-architect-master/references/config.json)
- **Conditional pathways.** Without confirmed AHJ, occupancy, adopted edition and applicable approval evidence, show educational workflows and missing facts. For closeout, surface missing fire strategy/NOC status, unrecorded egress or compartmentation changes, unresolved Integrated Systems Testing (IST) or cause-and-effect records, and gaps in material approval, inspection and test evidence. Published states and feedback describe what to check. Any edition, licence or release decision belongs to the relevant authority or appointed professional. [Compliance rules](../saudi-architect-master/references/compliance.md) · [Operational references](../saudi-architect-master/references/operational.md)
- **Content maintenance.** Each lesson and scenario records stable IDs, topic and stage links, glossary/source IDs and a review status. Track the revision or fingerprint of relied-on skill sources so changes flag affected lessons, map tiles and answer explanations for review before republication. Log coverage and unresolved source gaps in the catalogue. Use the public-facing source view to describe the evidence behind each item. [Behavioural scenarios](../saudi-architect-master/evals/evals.json)
- **Release review.** The draft names source candidates. During authoring, the content maintainer records what was checked and when, verifies authority and fire examples against their sources and brings unresolved interpretations to the relevant Saudi practice or fire specialist. Hold affected details until verified. Ask someone new to Saudi architecture to walk through the starter lesson and case before release.

## 7. Proposed delivery model

Use a Python static generator and lightweight browser JavaScript, following the publishing pattern in the Hong Kong repo. Keep authoring data and assets under `HTML/` and generate deployable pages and a search index into `HTML/public/`. Publish that directory as a self-contained site. The generator reads reviewed content and validates source paths against the Saudi skill.

Browser progress is per site origin and browser profile. Store a versioned progress schema and the question ID and revision for each session item. If a question revision is replaced or withdrawn, keep its historical outcome, show the item as updated or withdrawn, and remove any stale retry entry. Resume at the next available unanswered item. An unanswered superseded item is unscored. New sets use the current published revisions.

Page layout, chart rendering and the content file format can be settled during implementation within these constraints. Full lessons for the remaining topic pages and a reviewed Arabic right-to-left edition are candidates for a later release.

## 8. Pilot acceptance

1. All 43 topics appear once in their primary groups and show coverage. The 12 published lessons each expose a citation, two practice items and a link from at least one project stage. All eight stages are accessible from the index.
2. A learner reaches the same Technical Design lesson from Topics and Stage 4. Its bookmark appears in both places. Returning to search restores the query and filters.
3. Searching `SCD NOC`, `SBC 601`, and both apostrophe variants of `Is'har` surfaces relevant lesson or reference entries. A combined filter can be cleared after an empty result.
4. The five maps work by keyboard and touch. Each selectable explanation is available in text, directly linkable, and leads to a published lesson or a reviewed reading. Every published citation resolves to a usable source entry.
5. In the authority explorer, selecting unknown context shows verification questions. Selecting a different authority example clears the previous pathway assumptions. In handover practice, missing fire and evidence records yield feedback identifying the gaps, with distinct contract and authority lanes.
6. A learner can reload partway through a set, resume at the next unanswered item, inspect a source and return to the same question, then retry a missed item. Successful retry clears the queue entry and preserves the earlier score. Recall ratings and skipped questions stay outside the scored total. Revising a question preserves any historical outcome, removes its stale retry entry and advances an unfinished set past the superseded item.
7. On a narrow phone viewport and a desktop, a first-time learner can open the starter lesson, interpret why the case answer is correct and find where the information came from. The lesson and its references are readable with scripting off. Confirm this with a lay-reader walkthrough before release.
8. The publication check catches broken internal links, missing source locations, duplicate IDs, incomplete pilot lessons and changed relied-on sources. Review the authority and fire scenarios against the Saudi compliance rules and verification prompts before release.
