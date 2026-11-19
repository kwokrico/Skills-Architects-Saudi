---
name: sa-sbc-chapter-extract
description: >-
  Use when the user invokes this skill, asks for an SBC chapter dimensional
  requirements matrix, occupancy-filtered numeric extract, or data matrix from
  an attached SBC chapter, and when an inspecting-model name is to appear in
  the output filename suffix. Default occupancy is Group B Office unless the
  user names another group.
disable-model-invocation: true
---

# SA SBC Chapter Extract

Write a source-only dimensional requirements matrix from a **provided** SBC chapter for a **stated or default occupancy/typology**. Role: senior code consultant. Cite only the attached chapter. Do not invent clauses. Do not use the master-skill chat persona (no greeting, no first-person director voice). Keep SI units as published.

**Occupancy filter is this run’s group, from this chapter’s code.** Default group is **Group B**. Do not copy occupancy numbers, exception lists, status cells, section maps, or coverage counts from another occupancy’s extract. Row contract and document skeleton live **in this skill**. A prior extract is a filename/folder check only.

Row-shape gold is the 1003.2 before/after in this skill, not a pasted inventory and not another occupancy’s matrix.

## Required inputs

Halt and ask. Do not invent missing items.

| Input | Halt if missing | Notes |
|-------|-----------------|-------|
| Source | Yes | `@`-attached chapter, Arabic or English, or an equivalent path. Never extract from an SBC number or chapter name alone. Arabic official text is a valid source: cite the section label printed in that file (باب, فصل, or the مادة number). Do not renumber it into an English chapter title or an IBC section from memory. Do not merge it into an existing English matrix of the same chapter without a section-number check. When both an official Arabic volume and an official English volume of the same year exist, cite only the attached file. A text-layer PDF is sufficient. Unclear scan digits, broken tables, and footnotes stay **Verify source** and are not design values. |
| Inspecting model | Yes | The model used for this run. Becomes the filename suffix. |
| Occupancy / typology | No | **Default: `Group B` / `Office`.** Use that when the user omits occupancy. Halt only if the user named a different group incompletely (e.g. “residential” without R-1 vs R-2). |
| AHJ / city, sprinkler, mixed use, storeys | No | If unknown, keep the matrix source-only and list gaps in the decision register. |

A chapter `*_CS.md` may be used only as a **coverage cross-check**. It is never the authority for values.

### Default occupancy (Group B Office)

If the user does not name an occupancy or typology, this run is **Group B / Office** — a Group B building, not a hotel, apartment, or mixed-use podium.

- Do **not** inject **Group R-1** or **Group R-2** into the project basis.
- Do **not** assume high-rise or a **23 m** datum.
- Shared parking, routes, EV, recreation, and amenities are **Conditional** only if they exist on the project or this chapter names a Group B path for them.
- Filename typology token: `Group B Office`.

**Office / Mixed-Use Podium** is a different typology. Use it only when the user states mixed-use podium (or equivalent). Then state Group R-1 and Group R-2 as companions on the same structure; keep shared parking, routes, EV, recreation, and amenities **Conditional** until assigned. Do not treat companion R-1 or R-2 matrices as value sources. Filename typology token: `Group B Office Mixed-Use Podium`.

Do not treat `Project/SBC Group R1` or `R2` folders, or an older High-Rise extract, as this run’s default.

## Output path and filename

Create the occupancy folder if missing. Save **one** Markdown file **plus** a sibling Landscape A3 PDF:

```text
Project/SBC Group {Occupancy} Reqt Extract/{Code} Chapter {N} {Title} {Occupancy} {Typology} Dimensional Requirements Matrix ({year})_{Model}.md
Project/SBC Group {Occupancy} Reqt Extract/{Code} Chapter {N} {Title} {Occupancy} {Typology} Dimensional Requirements Matrix ({year})_{Model}.pdf
```

Derive fields from the **source file**, not memory:

1. Code designation (e.g. `SBC 201`).
2. Chapter number and short title from the extract heading.
3. Occupancy/typology from the user, or the default `Group B Office` when omitted.
4. One parenthetical edition year if present in the source.
5. Model suffix: spaces → hyphens; keep dots and case (`GPT-5.6 Sol` → `_GPT-5.6-Sol.md`).

**Do not** write inside `source_reference/`. **Do not** leave temporary inventory `.json`, scratch reports, or print `.html` in the repo. Delete working inventories after the coverage block is written.

## Workflow

Copy this checklist and track it:

```
- [ ] Inputs complete (source, model; occupancy defaulted to Group B Office if omitted)
- [ ] Chapter read fully; code vs commentary separated
- [ ] Numeric inventory complete (exceptions, tables, footnotes, list items)
- [ ] Occupancy filter built from THIS chapter’s named groups (no other-occupancy matrix)
- [ ] Project-use tier rewritten as design checks (not pasted inventory)
- [ ] Project-use self-check passed
- [ ] Coverage summary + unresolved register written; inventory discarded
- [ ] Completeness audit passed
- [ ] Landscape A3 PDF written beside the MD
- [ ] Temp files deleted; filename/model suffix match
```

### 1. Halt if inputs missing

Ask for the exact missing item. Do not start extraction from a code title, a CS.md, or a remembered edition. Occupancy omitted is **not** a halt — apply **Group B / Office**.

### 2. Read the attached chapter fully

Mandatory: numbered code paragraphs, exceptions, tables, table footnotes/notes, page-split continuations after exceptions.

Not mandatory: commentary, figures-as-examples, commentary calculations, CS.md text, outbound SBC parts named but not quantified in this chapter.

### 3. Inventory every independently checkable numeric rule (internal only)

Include dimensions, clearances, widths, heights, distances, slopes, areas, capacity factors, occupant thresholds/counts, exit quantities, percentages, forces, illumination, durations, fire-resistance periods, and permitted story limits.

Inventory **every** numbered list item, exception item, table cell, and footnote that carries an independently checkable number.

**Internal inventory only:** one record per independently checkable rule. Split combined min/max/spacing rules **here**. Do not store list-item numbers (`1.`, `2.`) as values. Do **not** publish `CH10-0001`-style rows in the Markdown.

Do **not** paste this atomized inventory into project-use tables.

### 3b. Occupancy filter (before any project-use row)

Grep the **attached chapter** for this run’s group. Default group is **B** / **Group B**. Build the filter from clauses that **name** that occupancy. Do not inherit another group’s exception because the clause is “business,” “commercial,” or “residential,” or because a prior extract already tabulated it.

Bleed neighbors to grep (not to copy):

| This run | Grep for bleed |
|----------|----------------|
| **Group B / Office** (default) | `A`, `E`, `M`, `I-2`, `F-1` |
| **Group B** + user-stated **Mixed-Use Podium** | Also `R-1`, `R-2` |
| Any other stated group | That group plus neighbors **this chapter** names |

**Do not** open, copy, adapt, or diff another occupancy’s matrix for values, triggers, exceptions, Direct/Conditional status, design actions, coverage counts, or unresolved-register wording. Rationalizations that still count as reuse: “shape gold,” “same chapter so same rows,” “same coverage numbers,” “I’ll retitle the R-1/R-2 status column.”

Same occupancy, **different chapter** (e.g. Group B Chapter 11 companion): project-basis metadata only. Carry mixed-use podium or a high-rise datum **only if this run already stated them**. Never import that chapter’s numbers.

#### When occupancy is Group B

Use this block **only** on Group B runs (default Office, or user-stated Mixed-Use Podium). Do **not** apply it to Group E, M, A, or any other non–R-1 occupancy.

Build the filter from this chapter’s named Group B clauses (and amenity/assembly features already opened in the gap register). Method reminders — **not imported numbers**. Do not paste the tokens below into another chapter’s value cells.

**Include** if this chapter names them:

- Office, professional, or service-type uses this chapter assigns to Group B
- Assembly-to-B reclassification tests (occupant-load or accessory-area) when this chapter states them
- Food-processing, commercial-kitchen, or dining limits this chapter assigns to B versus A or F-1
- Outpatient / ambulatory care this chapter keeps in B (record a pointer if the chapter names 422)
- Higher-education laboratories this chapter keeps in B (record a pointer if the chapter names 428 or SBC 801 Chapter 38)
- Education above high school this chapter assigns to B rather than E
- Training and skill development not in a school or academic program
- Showrooms or similar sales this chapter classifies as B rather than M

**Omit** unless the gap register opens that use: R-1 Accessible-guestroom / sleeping-unit quotas; R-2 Type A/B unit mix; R-2 **2 percent** parking / 1106.3 residential parking path; 1107.2 R-2/R-3/R-4 EV exemption; 1111.2.2 **25%** recreation rule for R-2 Type A/B; dwelling/sleeping EERO, in-unit stair/landing, 1015.8 window controls, and other R-2/R-3-only egress exceptions.

**Prefer** Group B–named paths where the chapter provides them (e.g. Table 1106.2 via 1106.2 for office parking; 1111.3 for recreation outside 1111.2; employee work-area rules in Chapter 11).

Status column stays **`Group B status`**. On a default Office run, R-1/R-2 do not appear in the project basis. On Mixed-Use Podium only, R-1/R-2 may appear in triggers, exceptions, or the gap register — never as copied row inventories.

Do **not** use the R-1-only Chapter 10 named-group table (end of this skill) on a Group B run.

#### When occupancy is Group R-1 only

Apply the R-1-only Chapter 10 named-group table at the end of this skill **only** when the stated occupancy is **Group R-1** (hotel / transient sleeping units). For Group B and every other non–R-1 run, **do not** use that table — build the filter from this chapter’s named clauses for the stated group.

### 4. Write the Markdown file

**Project-use** (stated or default occupancy/typology):

- Metadata: occupancy, typology, AHJ if known, inspecting model, source path, advisory limitation.
  - **Group B / Office (default):** Group B building. Do not state a shared R-1 + R-2 podium. Do not state high-rise unless the user did.
  - **Office / Mixed-Use Podium (user-stated only):** state the shared R-1 + R-2 podium in project basis.
- Decision/gap register for unconfirmed sprinkler, EVACS, storeys, mixed use, NOC/fire strategy.
  - **Group B / Office:** amenity ownership if this chapter or the project opens it; parking/EV only if present; sprinkler branch if the chapter branches on it; storeys/height only if the user stated them or the chapter branches on height. Do not list a shared-podium occupancy split.
  - **Office / Mixed-Use Podium:** list at least shared podium occupancy split, amenity ownership, parking-facility split, EV serving which occupancy, sprinkler branch if the chapter branches on it, storeys/high-rise datum.
- Focused matrices: one **design check** per row for topics that lock **this** occupancy.
- Group related limits from the same clause (or consecutive subclauses checked as one drawing/detail) into a single row. Cite as `1003.3.2–1003.3.3` when grouped.
- Grouping predicate: if a designer would mark the same drawing/detail, one row; if they would check a different system, floor, or exception branch, split.
- Lead tables contain **Direct** and occupancy-relevant **Conditional** checks. **Not typical** rows stay out of the deliverable unless the gap register already flags that feature (amenity assembly, podium mix). Unrelated occupancy table rows (dormitories, bowling, exhibit galleries) are omitted — they are not parked in a published appendix.
- A cite appears in **one** project-use section. Do not repeat Table/section blocks across topics.

**Coverage (end of file — not a row inventory):**

```markdown
## {N}. Coverage summary
- Inventory scope: numbered code, exceptions, tables, footnotes (commentary excluded)
- Total independently checkable numeric records
- Verified / Verify source counts
- Optional: counts by top-level section (one compact table, no row listing)

## {N+1}. Unresolved-source register
| Affected table / clause | Why unverified | Control note |
```

Each OCR/flattened-table hold point that appears in project-use as **Verify source** must appear in the register. No Appendix A. No per-section inventory tables.

### 5. OCR and outbound rules

- Damaged/flattened tables, degree symbols in place of units, concatenated cells, or unreadable factors: **no value adopted** + **Verify source**. Canonical failure: treating Table 1017.2 `60° / 75°` as metres from memory.
- Show sprinkler/mixed-use **branches** instead of assuming NFPA 13, 13R, or a podium program.
- Distinguish unit-level checks from story-level checks when the chapter does.
- Where the chapter points to another section/code (Chapter 9, 11, 403, SBC 501, ICC A117.1, SCD): record the dependency; **do not import unstated values**.
- Keep published slope/percent tokens intact (`8.3-percent` stays `8.3-percent`; do not drop leading digits).

### 6. Audit before finish

- Every numeric code clause and appended table was inventoried internally; coverage counts and the unresolved register match that inventory.
- No commentary numbers in project-use requirement / value cells.
- Occupancy scopes are correct (do not apply another group’s trigger to the stated occupancy). Exception/status cells that name a different group than the stated occupancy require a source clause that also names the stated occupancy — otherwise rewrite or omit.
- Default Group B Office extracts do not inject R-1/R-2 into project basis, gap-register podium split, or 903.2.8-as-usual sprinkler lock.
- Project-use rows were not adapted from another occupancy’s extract.
- Filename, occupancy folder, and model suffix match the inputs (`Group B Office` when occupancy was omitted).
- Markdown tables render (pipes escaped; consistent column counts).
- No temp inventory files remain.
- Project-use self-check (below) passed.
- No published Appendix A / `CHnn-0001` inventory.

### 7. Print Landscape A3 PDF

After the Markdown is finalized (coverage block included; no appendix), print a sibling PDF:

```text
python .cursor/skills/sa-sbc-chapter-extract/print_a3.py "{path-to-final.md}"
```

- ISO **A3 landscape** (420 × 297 mm). `print_a3.py` converts MD with markdown2, opens HTML in installed Chrome (`channel="chrome"`), and Playwright issues Chrome’s print-to-PDF. Paragraph style: Segoe UI 9pt body, navy `#1f4e79` headings with h2 rule, navy table headers / zebra rows, running header + advisory footer. No Markdown Preview / Viewer / Print Friendly.
- Do **not** use gstack `make-pdf` (letter/A4/legal only; no A3). Do **not** use Edge `--print-to-pdf` CLI.
- Do **not** print a file that still contains Appendix A.
- Delete any temp `.html` the helper leaves behind. Confirm the `.pdf` exists beside the `.md`.

## Project-use row contract

Each project-use cell **is** the following. Match this shape, not a pasted inventory record.

| Column | The cell IS |
|--------|-------------|
| **Cite** | Section or table. Range OK when grouped (`1003.3.2–1003.3.3`). |
| **Component / check** | 2–8 word noun phrase a designer would search (`General egress ceiling height`). Not a truncated sentence. Not a list marker. |
| **Exact source requirement / value** | One synthesized rule. **Bold** every published SI number/limit in place. No `(SI: …)` trailer. No first-line clause dump. Units as published. |
| **Trigger / condition** | Building-language condition (`All egress components`, `Group B office floor / tenant demising`). Never `Per Section {n}.` |
| **Exceptions / branch** | Named exception, occupancy/sprinkler branch, or `None stated`. Never `See clause text.` Never copy the requirement cell. |
| **{Occupancy} status** | Direct / Conditional / Not typical / External verification per the legend. |
| **Design action** | One check-specific instruction for drawings or schedules. |
| **Source confidence** | Verified or Verify source. |

Required shape (same cite):

```markdown
| 1003.2 | General egress ceiling height | Means of egress ceiling height **not less than 2300 mm** above finished floor | All egress components | Dwelling/sleeping-unit ceilings, stair headroom, door height, ramp headroom and other listed cases are separately controlled | Direct | Coordinate reflected ceilings, services and signage to preserve the applicable clear height | Verified |
```

Reject this shape:

```markdown
| 1003.2 | The means of egress shall have a ceiling | The means of egress shall have a ceiling height of not less than 2300 mm above the finished floor. **(SI: 2300 mm)** | Per Section 1003.2. | See clause text. | Direct | Coordinate the stated dimension/capacity on life-safety drawings. | Verified |
```

Banned Design action strings (rewrite the row):

- `Coordinate the stated dimension/capacity on life-safety drawings.`
- `Apply only if the stated feature, load, sprinkler branch or exception exists.`

### Self-check before writing Sections 4–N

Rewrite any row before continuing if:

- Component / check reads like a sentence start (`The means of…`, `Where a…`, `A stair with…`)
- Value cell contains `(SI:`
- Trigger is `Per Section` (alone or as the whole cell)
- Exceptions is `See clause text.` or a paste of the requirement cell
- Design action matches a banned canned phrase
- Exception or status cell names another occupancy group with no source clause that also names the stated occupancy
- Status column still uses a prior occupancy label (e.g. `R-2 tower status` on an R-1 run; `R-1 hotel status` or `R-2 tower status` on a Group B run)
- Default Group B Office metadata or gap register injects R-1/R-2 or a shared-podium split the user did not state
- Rows, coverage counts, or register wording were adapted from another occupancy’s extract

## Applicability and confidence

| Occupancy status | Meaning |
|------------------|---------|
| **Direct** | Expected to govern the stated occupancy/typology once geometry is confirmed. |
| **Conditional** | Governs only if the stated feature, load, sprinkler branch, or exception exists on this project. |
| **Not typical** | Unrelated occupancy-only rule; omit from the deliverable unless the gap register already opened that use. |
| **External verification** | This chapter sends the user elsewhere, or OCR/AHJ must be confirmed first. |

| Confidence | Meaning |
|------------|---------|
| **Verified** | Unambiguous mandatory source text/table cell. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## Document skeleton

```markdown
# {Code} Chapter {N} {Title} — {Occupancy} {Typology} Dimensional Requirements Matrix ({year})

## 1. Document metadata and use limitation
- Project basis, source path, inspecting model, advisory (not stamped / SCD NOC / SBPS)
- Assumptions and unknown branches (sprinkler, mixed use, storeys)
- Default Group B Office: no injected R-1/R-2 podium, no assumed high-rise

## 2. Legends
Applicability + source confidence tables

## 3. Project decision and gap register
Unknowns that change which table row applies

## 4–N. Focused project-use matrices
One table per design topic that locks the stated occupancy

## N+1. Project-use controls
How to use Verified vs Verify source rows

## N+2. Coverage summary
Counts only — no inventory rows

## N+3. Unresolved-source register
OCR / flattened-table hold points
```

Project-use row:

```markdown
| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | {Occupancy} status | Design action | Source confidence |
```

## Hard rules

- Advisory only — not stamped compliance, SCD NOC, SBPS approval, or permission to construct.
- Do not convert SI to imperial unless the source publishes both.
- Do not treat CS.md, commentary examples, or outbound SBC parts as source values.
- Do not hardcode another occupancy’s numbers, exceptions, or coverage counts into this extract (including an R-1 or R-2 matrix on a Group B run, or an R-2 matrix on an R-1 run).
- Default occupancy is **Group B / Office**. Do not inject R-1/R-2 unless the user stated Mixed-Use Podium (or equivalent).
- The Group B method block applies **only** to Group B runs. Other occupancies grep this chapter for their own named groups.
- The R-1-only Chapter 10 table at the end of this skill applies **only** when this run’s occupancy is Group R-1.

## Common mistakes

| Mistake | Do this instead |
|---------|-----------------|
| Extract from an SBC chapter name with no file | Halt and ask for the extract |
| Occupancy omitted, so halt or assume R-1/R-2 High-Rise | Default **Group B / Office** |
| Inject R-1/R-2 podium or 903.2.8-as-usual on a default Group B Office run | Inject residential companions only when the user stated Mixed-Use Podium |
| Assume high-rise / **23 m** because older extracts did | Carry height only if the user or this chapter’s branch requires it |
| Apply the Group B omit/prefer list to Group E, M, or A | Group B method block is Group B only |
| CS.md or commentary used as the value source | Read the chapter code/tables only |
| Repair OCR (`60°` → 60 m) from memory | Verify source; leave value empty |
| Commentary example promoted to a requirement | Keep commentary out of the matrix |
| List marker `1.` stored as a numeric value | Extract only the requirement’s quantities |
| One occupancy’s trigger applied to another | Keep the chapter’s occupancy scope |
| Open/adapt another occupancy’s matrix as “shape gold” (e.g. R-1/R-2 Chapter 10 on a Group B run) | Use this skill’s skeleton and row contract; grep THIS chapter for the stated group |
| Copy R-2 one-door OL/path, AOR Ex. 5, in-unit stair/landing, 1015.8, or EERO into an R-1 extract | Apply the R-1-only table at the end of this skill; omit exceptions that do not name R-1 |
| Copy R-1 guestroom quotas, R-2 dwelling/Type A-B mix, EERO, R-2 parking–EV, or 1111.2.2 **25%** recreation into a Group B extract | Grep this chapter for Group B; omit exceptions that do not name B unless the gap register opened that amenity |
| Copy coverage counts or unresolved-register rows from a prior occupancy file | Re-inventory this chapter; do not paste another extract’s coverage block |
| Unit-level one-door rule used as story exit count | Separate unit vs story checks |
| Assumed NFPA 13 vs 13R | Show both branches until the project locks one |
| Outbound Chapter 9 / 403 / A117.1 values filled in | Name the dependency; do not import numbers |
| Matrix saved in `source_reference/` | Save under `Project/SBC Group {Occupancy} Reqt Extract/` |
| Model omitted from filename | `{…}_{Model}.md` with the inspecting-model suffix |
| Temp `.json` inventory left in the repo | Delete after the coverage block is written |
| Claimed completeness with unread tables | Coverage counts + unresolved register match the internal inventory |
| Published Appendix A / `CHnn-0001` rows | Coverage summary + unresolved register only |
| Truncated clause as Component/check (`The means of egress shall have a ceiling`) | 2–8 word noun phrase (`General egress ceiling height`) |
| Verbatim clause + `(SI: 2300 mm)` trailer | Synthesized rule with **bold** numbers in place |
| Trigger cell is `Per Section 1003.2.` | Building-language condition (`All egress components`) |
| Exceptions is `See clause text.` or a copy of the requirement | Named exception, branch, or `None stated` |
| Canned Design action on every row | Check-specific drawing/schedule instruction |
| Inventory rows pasted into Sections 4–N | Rewrite as grouped design checks; atomize only in the internal inventory |
| Unrelated occupancy dump in lead tables (dormitories, exhibit galleries) | Omit unless the gap register opened that use |
| Same table block repeated in two project-use sections | One cite, one section |
| Slope token `8.3-percent` stored as `3-percent` | Keep the published token intact |
| Portrait A4/letter PDF, gstack make-pdf, or Edge `--print-to-pdf` | `print_a3.py` — markdown2 HTML, Playwright + installed Chrome, Landscape A3 |

## R-1 only — Chapter 10 named-group filter

Read this table **only** when this run’s occupancy is **Group R-1**. Skip it on Group B (default or Mixed-Use Podium) and on every other occupancy.

| R-1 include (Direct or occupancy-relevant Conditional) | R-2-only — omit unless gap register opened that use |
|---|---|
| Table 1006.2.1 **R-1** one-door / common-path row (flattened OCR → Verify source; do not copy R-2 OL/path cells) | Table 1006.3.4(1) R-2 dwelling single-exit story |
| 1013.2 floor-level exit signs in areas serving guest rooms | 1009.3.3 Ex. 5 — areas of refuge not required at **R-2** stairs |
| 1010.1.2 Ex. 8 bathroom door in an individual **R-1** sleeping unit | 1010.1.1 Ex. 1 and Ex. 8 interior-width waivers (I-1 / R-2 / R-3 / R-4 — **not** R-1) |
| 1025.1 luminous markings in high-rise **R-1** (listed groups A, B, E, I-1, M, R-1) | 1010.1.4 / 1010.1.5 / 1010.1.6 Ex. 1 landing, step-down, and **200 mm** threshold branches named R-2/R-3/U |
| 1020.5 Ex. 2 **15 m** dead end includes **R-1** with **903.3.1.1 only** (not 13R) | 1011.5.2 Ex. 3 in-unit riser/tread (R-3; within R-2 dwelling units; listed U) |
| 1008.2 Ex. 3 sleeping-unit illumination exception **does** list R-1 (common corridors still 11 lux) | 1012.6.3–1012.6.4 **900 mm** ramp-landing exceptions (R-2 and R-3 individual units) |
| Guestroom and interior R-1 unit doors: **800 mm** clear (Exception 8 does not list R-1) | 1015.8 operable-window fall controls (R-2 and R-3) |
| 1004.7 outdoor/roof aggregation for hotel amenities (Exception 2 is R-3 and individual **R-2** dwellings only) | 1005.7.1 Ex. 2 door-swing restriction waiver (R-2 units and R-3 dwellings) |
| Table 1006.3.4(2) R-1 first-story single-exit listing: Conditional / not the high-rise guest-floor basis | 1031.2 EERO millimetre geometry (R-2 single-exit stories and R-3/R-4 — not R-1) |
