---
name: sa-deliverables-workstages
description: >
  KSA deliverables discipline: issue packs, transmittals, RACI, stage freeze, drawing scales, status codes,
  and lead-consultant coordination across RIBA-aligned workstages.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| Deliverables register, issue pack, transmittal, RACI, stage freeze | `sa-deliverables-workstages` | `sa-plan-of-work` |
| RIBA stage gates and KSA authority mapping | `sa-plan-of-work` | — |
| Named artifact templates (T-01–T-24) | `../../references/templates/deliverables.md` | — |
| Tender / IFC drawing content | `sa-construction-documentation` | — |

## Halt conditions

- If **AHJ**, occupancy, or approval status is unknown, defer project-specific regulatory conclusions and authority-release advice; request the missing inputs (see `../../references/compliance.md`). Continue with a generic issue-pack checklist and indicative roles, subject to the appointment and project approval matrix.
- Do not assert regulatory compliance without verified code edition and authority pathway.
- Authority submissions require registered professional sign-off — provide templates and checklists only.

# KSA Deliverables & Workstages

## 0. Issue-pack ready rule

No issue pack leaves the consultant team unless:

1. Cover sheet lists revision, status code, and recipient group.
2. Drawing index matches files in the transmittal.
3. Compliance gaps are logged (T-02) or explicitly deferred with owner.
4. Stage freeze log updated if the issue locks design parameters.

Template catalog: [`../../references/templates/deliverables.md`](../../references/templates/deliverables.md) (T-01–T-24).  
Stage gate shell: [`../../references/templates/stage-gate-checklist.md`](../../references/templates/stage-gate-checklist.md).

## 1. Stakeholder groups (recipient matrix)

| Group | Typical receive at | Format |
|-------|-------------------|--------|
| Client / developer | All stages | PDF + native where contracted |
| PMO (giga-project) | Gate reviews | Client portal + transmittal |
| AOR / QSCP | Permit stages | SBPS-ready sets |
| SCD / fire consultant | DD onward | Fire strategy + drawings |
| Contractor / CM | Tender onward | Tender package or separately authorised construction package + specs |
| QS | DD, tender, construction | BoQ-linked indices |
| Landlord / asset manager | Handover | O&M + as-built index |

## 2. Workstage deliverable definitions (RIBA-aligned)

| Stage | Architectural core | Multi-discipline |
|-------|-------------------|------------------|
| 0–1 | Brief, SOA, options | Feasibility services load |
| 2 | Concept report, massing | Early structural/MEP schematics |
| 3 — Spatial Coordination | Coordinated layouts, elevations and sections | Coordinated structure, plant and services strategies |
| 4 — Technical Design | Technical drawings, schedules and specifications | Specialist interfaces, calculations and coordinated technical information |
| 5 — Manufacturing and Construction | Site clarifications and controlled design changes | Submittal reviews, inspections and construction records |
| 6 — Handover | Record-information review and handover support | O&M information, commissioning and closeout evidence |
| 7 — Use | In-use review and feedback | Performance evaluation and asset-management information |

Stage names follow the [RIBA Plan of Work 2020 Overview](https://www.riba.org/media/syneeeto/2020ribaplanofworkoverviewpdf.pdf). Deliverables above are indicative: the appointment defines scope and ownership. Confirm what the project means by “DD”; do not equate a DD freeze with completion of Stage 4. Tender timing follows procurement, and permit/IFC release requires its own project checks and authorisation.

## 3. Status codes

Use the approved project document-control/BIM standard for status codes and their meanings. Do not invent an S1–S5 mapping or treat a code as proof of portal eligibility, authority approval or construction authorisation. If the scheme is missing, request it and describe the intended use in plain language pending assignment of the agreed code.

| Purpose of issue | Release check |
|------------------|---------------|
| Review / coordination | Identify reviewers, scope and outstanding items |
| Tender | Confirm tender scope, exclusions and delegated tender-release approval |
| Permit submission | Confirm applicable authority package, professional signatories and submission requirements; submission is not approval |
| Construction / IFC | Confirm technical release, applicable approvals and contractual authorisation for the specific works |
| Record / as-built | Confirm record basis and review responsibility |

Keep purpose, revision, review status and authority approval status distinct. Client DD acceptance does not itself authorise permit submission or construction.

## 4. Drawing scales (metric — KSA practice)

| Drawing type | Typical scale |
|--------------|---------------|
| Site / masterplan | 1:500 – 1:2000 |
| Plans / elevations | 1:100 – 1:200 |
| Large floor plates | 1:200 – 1:500 |
| Details | 1:5 – 1:20 |
| Sections | 1:50 – 1:100 |

State scale bar and north point on every sheet; Arabic/English title block per client standard.

## 5. Lead consultant coordination

### 5.1 RACI (indicative allocation — confirm appointments)

Assign one accountable role and at least one responsible role per activity. Split technical release and client acceptance into separate decisions; do not infer statutory signing authority from this matrix.

| Activity | Responsible (R) | Accountable (A) | Consulted (C) | Informed (I) |
|----------|-----------------|-----------------|---------------|--------------|
| Assemble pack / transmittal | Package coordinator / document control | Lead consultant | Discipline leads | Client PM |
| Check discipline content | Assigned discipline checker | Respective discipline lead | Interface disciplines | Lead consultant |
| Approve coordinated technical release | Coordination lead | Authorised lead-consultant signatory | Discipline leads | Client PM / document control |
| Accept DD stage freeze | Lead consultant prepares recommendation | Authorised client representative | Discipline leads, QS, PM | Document control |
| Prepare authority submission index | Package coordinator | Appointed submission lead / AOR | Discipline leads | Client PM |
| Prepare fire submission package | Fire design team | Appointed fire design lead | Architect, MEP, AOR | Client PM |

R = performs the work; A = owns the decision; C = consulted; I = informed. For the transmittal, record **prepared by** (package coordinator), **checked by** (discipline/coordination reviewers) and **approved by** (authorised release signatory). Document control transmits after approval; its administrative issue is not technical approval. Record client stage acceptance in the gate minutes separately. Confirm statutory signatories against the actual authority pathway and professional appointments.

### 5.2 Meeting cadence

- **Weekly** coordination during Stages 3–5 on fast-track.
- **Gate workshops** at Stage 2, 4, and pre-tender.
- **Authority comment** meetings within 48h of receipt where programme critical.

### 5.3 Stage freeze & change control

- Freeze registers: parameter, value, date, approver.
- Post-freeze changes → DCN / variation pathway (`sa-alterations-additions`, `sa-tender-contract-administration`).
- Reissue controlled packages with the agreed revision/change identification and transmittal, using the project's status scheme.
- Distinguish circulation for gate review from final approved release; record the gate decision and any restrictions before releasing the freeze baseline.

### 5.4 VM integration

VE options documented with SBC / SCD / Mostadam impact before client decision (T-16 in deliverables catalog).

## 6. Transmittal minimum fields

- Project name, plot ref, issue date, revision
- Prepared by / checked by / approved by
- Purpose of issue (review / tender / permit / construction)
- File list with SHA or version ID where BIM
- Exclusions and pending items

## 7. Output checklist

Every issue-pack answer includes a short **purpose-of-issue distinction** naming review, tender, permit submission and construction release. State which purpose is requested, what its approval covers, and that DD/client acceptance alone does not authorize the other releases.

- [ ] Recipient group and stage identified
- [ ] Status code applied consistently
- [ ] RACI or named owners for each deliverable
- [ ] Cross-reference to T-XX template if formal artifact required
- [ ] Freeze log updated if applicable
- [ ] Secondary route noted (e.g. `sa-op-submission-strategy` for SBPS)
