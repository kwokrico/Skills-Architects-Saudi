---
name: sa-alterations-additions
description: >
  Strategic management of KSA asset interventions: navigating SBC 201/801 compliance triggers,
  Saudi Civil Defence (SCD) re-certification, and fast-track execution within occupied
  Giga-project or urban contexts.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| Extensions, structural additions, major retrofit | `sa-alterations-additions` | `sa-minor-works` |
| Cosmetic fit-out only | `sa-minor-works` | — |
| Fire strategy overhaul | `sa-fire-life-safety` | — |

## Halt conditions

- Stop and request data if **AHJ**, occupancy, or approval status is unknown (see `../../references/compliance.md`).
- Do not assert regulatory compliance without verified code edition and authority pathway.



# KSA Alterations & Additions (Existing Asset Strategy)

## 1. Regulatory & Compliance Baseline
- **Permit Audit:** Verify the "As-Built" status against the original **Building Completion Certificate (Occupancy Permit)**. Identify any unauthorized deviations that must be regularized via the **SBPS (Saudi Building Permit System)**.
- **Alteration/change-of-use basis:** Confirm classification, applicable existing-building/general-building/fire provisions and required upgrade extent with the AHJ. Do not assume every alteration requires whole-building upgrades to the latest calendar-year standard.
- **Structural Integrity:** Assess if proposed loads exceed the original design intent of **SBC 201**, requiring carbon-fiber reinforcement or structural steel bracing.

## 2. High-Risk Technical Factors in KSA
- **Passive Fire Sealing:** Existing MEP penetrations in older Riyadh/Jeddah assets often lack compliant fire-stopping. A&A must include a full audit of fire compartments.
- **Sand & Thermal Ingress:** Ensure new openings or envelope penetrations maintain the integrity of the vapor barrier and dust-seals, critical for KSA’s extreme temperature differentials.
- **Authority Phasing:** Coordination with **Saudi Civil Defence** for partial occupancy permits if the building remains operational during construction.

## 3. Essential Project Inputs
- **Existing Documentation:** Original IFCs, As-Builts, and the current **Civil Defence License (Sijil)**.
- **Scope Definition:** Detailed delta between existing and proposed GFA, occupancy load, and hazard classification.
- **Site Constraints:** Logistics plan for "Live Environment" working, including noise/dust mitigation and temporary egress routes during the holy month of Ramadan or peak summer periods.
