---
name: sa-building-codes
description: >
  Expert guidance on Saudi Building Code (SBC) compliance, SBPS (Saudi Building Permit System) workflows, 
  and AHJ (Authority Having Jurisdiction) coordination to mitigate redesign risks in KSA fast-track projects.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| SBC matrix, occupancy, SBPS code basis | `sa-building-codes` | `sa-fire-life-safety` |
| SCD licensing closeout only | `sa-scd-licensing-compliance` | — |
| Permit packaging / OP pathway | `sa-op-submission-strategy` | — |

## Halt conditions

- Request missing **AHJ**, occupancy and approval evidence before project-specific compliance conclusions. Continue with conditional checklists or draft artifacts, clearly labelled advisory (see `../../references/compliance.md`).
- Do not assert regulatory compliance without verified code edition and authority pathway.



# KSA Building Codes & Authority Compliance (SBC + SBPS)

## 1. Summary
This module governs the technical alignment of design deliverables with the **SBC National Committee (SBCNC)** standards and the **Saudi Building Permit System (SBPS)**. It ensures that the "Golden Thread" of compliance is maintained from Concept through to the **Occupancy Certificate (Is’har)**, preventing late-stage Civil Defence (998) or Municipality (Baladiya) rejections.

## 2. Essential Project Parameters
To provide a precise compliance roadmap, the following must be defined:
- **Location & AHJ:** Is this a standard Municipality (Riyadh, Jeddah, DMA) or a Special Authority (NEOM, RSG, DGDA, Royal Commission)?
- **Occupancy Classification:** Primary and secondary uses per **SBC 201** (e.g., Assembly A-3, Business B, High-Rise Residential R-2).
- **Construction Type:** (e.g., Type I-A Fire-Resistive) and total built-up area (BUA).
- **Current Milestone:** Concept (Pre-consultation), Schematic (Preliminary Approval), or Detailed Design (Final Building Permit).

## 3. Core SBC Regulatory Framework
*Confirm the edition named on the permit and applicable transition rules with the AHJ. The 2024 catalogue in [the statutory source register](../../references/statutory/source-register.md) identifies the volumes. Verify clause text in the official adopted edition.*
- **SBC 201 (general building code):** Occupancy, heights and areas, construction type, means of egress, passive fire and smoke features, and accessibility (Chapter 11).
- **SBC 801 (fire protection):** The fire-code critical path for Saudi Civil Defence (SCD, الدفاع المدني). Coordinate means of egress under chapter 10 of both SBC 201 and SBC 801.
- **SBC 501 (mechanical), SBC 401 (electrical), SBC 701 (plumbing):** Discipline codes. Do not call SBC 501 the fire code.
- **SBC 601 / SBC 602 (energy):** Nonresidential and residential envelope performance, coordinated with Mostadam (مستدام) where the project requires that rating.
- **SBC 1001 (green building):** The green code. It is not the accessibility volume.
- **SBC 901 / SBC 902:** Existing buildings and historical buildings.
- **SBC 301:** Loads, seismic, and wind. Member design is SBC 302–312.

## 4. Professional Delivery Workflow
1. **AHJ Pre-Consultation:** Validate the "Code Basis" with the AHJ before finishing Schematic Design. Avoid "designing in a vacuum."
2. **Unified Code Narrative:** Generate a single **Statement of Compliance** document. Architecture, MEP, and Structure must sign off on the same fire/life safety strategy to avoid conflicting architectural, mechanical (SBC 501) and fire (SBC 801) assumptions.
3. **SBPS Portal Management:** Ensure the **Qualified Saudi Consultant (Local Consultant)** is engaged early for the portal upload to avoid administrative bottlenecks.
4. **Change Management:** Any Design Change (Variation) must be re-vetted against the issued **Preliminary Approval** to ensure the Building Permit remains valid.

## 5. Sub-Specialty Routing
- **Life Safety & Fire Engineering:** → `sa-fire-life-safety` (Focus on SBC 801, smoke management, and Civil Defence NOCs).
- **Sustainability & Energy:** → `sa-building-sustainability` (Focus on SBC 601 and Mostadam certification).
- **Permit Sequencing:** → `sa-op-submission-strategy` (Managing phased permits: Excavation & Shoring vs. Full Building Permit).

## References

Load deep material from `references/sbc-submission-checklist.md` when packaging SBPS submissions or closing compliance gaps.