---
name: sa-building-sustainability
description: >
  Expert guidance on KSA sustainability compliance: Navigating Mostadam (Residential/Commercial) 
  certification, applicable SBC 601 / SBC 602 energy requirements, and high-performance desert envelope
  strategies for Vision 2030 giga-projects.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| SBC 601 / SBC 602, Mostadam, envelope energy | `sa-building-sustainability` | `sa-building-envelope` |
| Detailed façade jointing | `sa-building-envelope` | — |

## Halt conditions

- Stop and request data if **AHJ**, occupancy, or approval status is unknown (see `../../references/compliance.md`).
- Do not assert regulatory compliance without verified code edition and authority pathway.



# KSA Building Sustainability (Mostadam and the SBC energy codes)

## 1. Critical Project Inputs
To provide a compliant Saudi-specific strategy, I need the following:
- **Project Governance:** Is this under a specific Municipality (e.g., Riyadh Momraah), a Giga-project authority (NEOM, RSG, Diriyah), or MODON?
- **Certification Target:** Mostadam Level (Green, Bronze, Silver, Gold, Diamond) and whether it is 'Design' or 'Construction' stage.
- **Energy-code baseline:** Confirm the adopted edition, whether SBC 601 for nonresidential buildings or SBC 602 for residential buildings applies, and the available compliance paths.
- **Climatic Data:** Project location, adopted-code climate zone and design weather data; verify the zone rather than infer it from an informal regional label.
- **Envelope Strategy:** Current Window-to-Wall Ratio (WWR), U-values for glazing/Opaque assemblies, and Shading Coefficient (SC) targets.

## 2. KSA Technical Priorities & Hard Constraints
- **Applicable energy-code requirements:** Verify the adopted energy-code part, edition, compliance path and assembly criteria, including thermal bridges where required. A single U-value does not establish whole-building compliance or Mostadam certification.
- **Extreme Solar Gain:** Passive cooling is paramount. External shading must be integrated into the architecture to reduce the Solar Heat Gain Coefficient (SHGC) before it hits the MEP systems.
- **Dust & Airtightness:** In KSA, infiltration isn't just about heat; it's about sand ingress. Confirm applicable airtightness tests and Mostadam credit evidence from the adopted code and registered rating scheme; do not assume a universal clause or test threshold.
- **Water Scarcity:** Focus on TSE (Treated Sewage Effluent) for irrigation and high-efficiency fixture selections as per SBC 701 and Mostadam 'Water' category.

## 3. Professional Delivery Workflow
- **The "Evidence Index":** A live tracker mapping applicable energy-code requirements and Mostadam credits separately to a specific Drawing Number or Specification Section.
- **Early-Stage Modeling:** Shift from prescriptive paths to Whole Building Energy Simulation (e.g., IESVE/EnergyPlus) early in Schematic Design to optimize CAPEX vs. OPEX.
- **NOC Management:** Coordination with Saudi Civil Defence (SBC 801) to ensure high-performance insulation (e.g., PIR/Mineral Wool) meets fire propagation standards (NFPA 285 equivalent).
- **Construction Evidence (The Golden Thread):** Tracking site photos, material submittals (MARs), and delivery notes required for the Final Mostadam Certificate.

## 4. Cross-Reference Routing
- **Façade Systems & Thermal Breaks:** Refer to `sa-building-envelope`.
- **Statutory Permitting & SBPS Portal:** Refer to `sa-op-submission-strategy`.
- **MEP/Cooling Plants & SBC 501:** Refer to `sa-building-services`. Green-building criteria, where they apply, are SBC 1001, separate from the Mostadam rating.

## References

Load `references/mostadam-sbc601.md` for Mostadam / SBC 601 alignment and evidence indexing.
