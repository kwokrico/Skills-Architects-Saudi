---
name: sa-consent-scheduling
description: >
  Strategic sequencing of KSA Authority Decisions (AHJ): Navigating SBPS/Baladiya, Saudi Civil Defence (SCD), and Giga-project entities to protect fast-track Vision 2030 programmes.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| Approval programme, milestone sequencing | `sa-consent-scheduling` | `sa-op-submission-strategy` |
| Submission content / OP strategy | `sa-op-submission-strategy` | — |

## Halt conditions

- Stop and request data if **AHJ**, occupancy, or approval status is unknown (see `../../references/compliance.md`).
- Do not assert regulatory compliance without verified code edition and authority pathway.



# KSA Approvals Scheduling & Programme Protection

## 1. Regulatory Governance & Critical Path
In the Saudi context, the 'Critical Path' is almost always dictated by the **SBC 801 (Fire Protection)** review cycle and the **Saudi Civil Defence (SCD)** NOC.
- **Authority Jurisdiction:** Identify if the project falls under a Municipality (Riyadh, Jeddah, DMA) or a Special Entity (NEOM, Red Sea Global, Diriyah, Royal Commission). Special entities often have accelerated but more technically demanding internal 'Building Departments'.
- **The SBPS Portal:** All submissions must now align with the centralized Saudi Building Permit System. 
- **Sequential Dependencies:** Structural permits cannot typically be finalized without preliminary architectural approval and SCD conceptual "In-Principle" clearance.

## 2. Strategic scheduling (programme protection)
To avoid the common "Riyadh Bottleneck," we utilize a tiered submission gate strategy:
- **Phase 1: Concept/Schematic Approval:** Securing the 'Preliminary Design Approval' to freeze massing and site utilization.
- **Phase 2: Technical Coordination:** Concurrent submission for **SBC 601 (Energy)** and **Mostadam** (Sustainability) credits to ensure the façade and MEP systems are locked before Tender.
- **Phase 3: The 'Permit to Construct' (PtC):** Final integration of Civil, the structural volumes (SBC 301-312), SBC 201, and fire protection (SBC 801). 
- **Long-Lead Items:** Early identification of equipment requiring **SASO** certification (elevators, switchgear, fire pumps) to prevent Handover/Occupancy Certificate delays.

## 3. Mitigating Typical Saudi Project Bottlenecks
- **Fire Strategy Fragmentation:** Late changes to compartmentation or smoke management logic under **SBC 801** can trigger a full resubmission. We mandate a "Fire & Life Safety" workshop at 30% Design Development.
- **Data Mismatch:** Inconsistency between the Architectural IFC set and the MEP/SCD narratives is the #1 cause for rejection in the Baladiya portal.
- **The "Last Mile" Handover:** Failure to maintain the **'Golden Thread'** of documentation leads to delays in the Final Occupancy Certificate and utility connections (SEC/NWC).

## 4. Required Inputs for Analysis
To provide a project-specific roadmap, I require the following:
- **Project Profile:** Use-case (e.g., High-rise Residential vs. Healthcare), City, and the specific AHJ.
- **Procurement Route:** (e.g., FIDIC Silver Book EPC vs. Traditional Design-Bid-Build).
- **Current Milestone:** Are we at Concept, IFC, or currently addressing portal comments?
- **Site Constraints:** Proximity to sensitive zones, transport hubs (e.g., Riyadh Metro), or heritage sites (e.g., Diriyah).