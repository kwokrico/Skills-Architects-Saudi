---
name: sa-plan-of-work
description: >
  KSA plan-of-work: RIBA Stages 0–7 mapped to Saudi fast-track gates, SBPS milestones, giga-project PMO overrides,
  and stage-gate checklists for Vision 2030 delivery.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| RIBA stage, plan of work, stage gate, Stage 0–7 tasks | `sa-plan-of-work` | `sa-deliverables-workstages` |
| Issue pack, RACI, transmittal, drawing scales | `sa-deliverables-workstages` | — |
| Approval programme / permit sequencing | `sa-consent-scheduling` | — |
| Project delivery plan, disputes, client reporting | `sa-project-management` | — |

## Halt conditions

- Halt project-specific compliance conclusions and approval/readiness recommendations if **AHJ**, occupancy, or approval status is unknown (see `../../references/compliance.md`). Request the missing inputs; a clearly provisional, generic internal checklist may still be provided.
- Do not assert regulatory compliance without verified code edition and authority pathway.
- Do not apply UK RIBA PSC or UK Building Regulations by default — substitute KSA authorities and SBC.

# KSA Plan of Work (RIBA 0–7 Adaptation)

## 1. Core position

- **RIBA Stages 0–7** provide the neutral workstage spine; **KSA delivery** overlays SBPS/Baladiya gates, SCD NOC cycles, and giga-project PMO gateways.
- Fast-track programmes **overlap stages** — document which gates are frozen vs concurrent.
- Stage names follow the [RIBA Plan of Work 2020 overview](https://www.riba.org/media/syneeeto/2020ribaplanofworkoverviewpdf.pdf). The KSA overlays below are planning prompts, not universal statutory milestones. Tender timing depends on procurement route; Stage 4 is Technical Design and Stage 5 is Manufacturing and Construction.
- Full per-stage checklists: `references/sa-pow-stages-0-7.md`. Stage-gate shell: `../../references/templates/stage-gate-checklist.md`.

## 2. Stage mapping (RIBA ↔ KSA ↔ deliverables)

| RIBA | KSA typical gate | Primary authority touchpoint | Key sub-skill |
|------|------------------|------------------------------|---------------|
| **0** Strategic Definition | Business case, AHJ confirmation | Client / land authority | `sa-project-management` |
| **1** Preparation & Brief | SOA, code basis, procurement route | Internal + `sa-building-programming` | `sa-building-codes` |
| **2** Concept Design | Preliminary massing, fire strategy | Early engagement per confirmed AHJ pathway | `sa-concept-design` |
| **3** Spatial Coordination | Spatial coordination freeze, sustainability brief | Submission milestones per confirmed pathway | `sa-spatial-planning` |
| **4** Technical Design | Coordinated technical design, applicable energy basis, tender package where scheduled | Fire/NOC application, comments and approval status evidenced against verified requirements | `sa-construction-documentation` |
| **5** Manufacturing & Construction | Construction release, manufacture and site works | Applicable permits/clearances verified before the activities they authorize | `sa-op-submission-strategy` |
| **6** Handover | Contractual completion, commissioning, handover and operational-readiness evidence | Required completion/occupancy and fire approvals before occupation or operation | `sa-practical-completion-snagging` |
| **7** Use | Operation, maintenance, performance evaluation and defects follow-up | Maintain applicable licences and approvals; no deferral of pre-occupation requirements | `sa-scd-licensing-compliance` |

## 3. KSA substitution guide (never apply UK defaults)

| UK term | KSA substitute |
|---------|----------------|
| Building Control Full Plans | SBPS building permit / special-authority design gate |
| Planning permission | Municipal masterplan / subdivision / organizational survey |
| FSO / Approved Doc B | Applicable SBC 201 / SBC 801 provisions and verified fire-authority pathway |
| Part L | Applicable SBC energy code and project-mandated Mostadam requirements |
| CC (completion certificate) | Verify local completion/occupancy certificate and fire licensing requirements; no automatic one-to-one equivalence |

## 4. Stage gate procedure

1. **Inputs complete** per `sa-pow-stages-0-7.md` for the target stage.
2. **Compliance check** — `../../references/compliance.md`; occupancy and AHJ confirmed.
3. **Issue pack** — `sa-deliverables-workstages` transmittal with status codes.
4. **Approver sign-off** — client gateway + AOR where statutory.
5. **Freeze log** — record what is locked; route changes via DCN (`sa-alterations-additions`).

## 5. Role routing by stage

| Role | Stages 0–2 | Stages 3–4 | Stages 5–6 | Stage 7 |
|------|------------|------------|------------|---------|
| Lead consultant | Brief, RACI | Coordination freeze | Construction information quality, handover index | Performance review |
| Architect / AOR | Concept, code basis | Technical design, submissions | Site supervision, as-built/completion evidence | Defect and change follow-up |
| PM | Programme, risk | Gateway workshops | Construction reporting | DLP admin |
| QS | Feasibility budget | Cost plan update | Valuations | Final account |
| Fire engineer | Early strategy | Verified fire submission / approval pathway | IST support, required fire approval evidence before operation | Ongoing fire compliance support |

## 6. Per-stage KSA reminders

- **Stage 2:** Lock FAR/coverage against organizational survey or masterplan — not planning alone on lease plots (`sa-lease-compliance`).
- **Stage 3:** Applicable SBC 201 / SBC 801 fire coordination workshop before façade freeze; sand/dust detailing (`sa-building-envelope`).
- **Stage 4:** Verify applicable SBC energy code/edition (SBC 601 / SBC 602, as applicable); align envelope targets and any mandated Mostadam credits. Record tender design completeness and outstanding specialist design responsibilities by procurement route.
- **Stage 5:** Continue the design-to-construction evidence chain through MAR/IR records and product conformity evidence. Verify required permits before each affected activity; a tender release is not construction authorization.
- **Stage 6:** Keep contractual PC/TOC separate from statutory occupation/operation approval. Confirm with the AHJ before planning any partial occupation. Record required commissioning, inspections, approved as-builts and certificates before the relevant use; do not move unresolved required approvals into Stage 7 merely to meet a date.
- **Stage 7:** Maintain applicable licences, operating records and fire systems; follow up defects and building performance.

## 7. Giga-project overrides

NEOM, RSG, DGDA, Qiddiya, ROSHN often impose **additional design gates** (envelope, landscape, ICT) that run parallel to RIBA stages. Map client PMO gate IDs to RIBA stage in the project execution plan.

## 8. Output checklist

- [ ] Stage ID and RIBA mapping stated
- [ ] AHJ and procurement route confirmed
- [ ] Gate inputs / outputs listed with owners
- [ ] Frozen vs concurrent workstreams documented
- [ ] Cross-links to `sa-deliverables-workstages` and `sa-consent-scheduling`
- [ ] Assumptions declared where AHJ pathway unverified
