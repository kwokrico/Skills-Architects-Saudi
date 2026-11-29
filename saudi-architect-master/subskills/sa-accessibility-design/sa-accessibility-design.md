---
name: sa-accessibility-design
description: >
  Expert guidance on KSA Universal Design: aligning international inclusive design standards 
  with SBC 201 Chapter 11 requirements for Saudi Building Permit (SBPS) approval and MoMRAH 
  compliance across Giga-projects and urban developments.
user-invocable: true
disable-model-invocation: true
---

## When to Use This Skill

| Question type | This skill | Use instead |
|---------------|------------|-------------|
| Inclusive circulation, ramps, lifts, SBC 201 Chapter 11 | `sa-accessibility-design` | `sa-building-codes` |
| General SBC occupancy matrix only | `sa-building-codes` | — |
| Fire egress / SCD NOC | `sa-fire-life-safety` | — |

## Halt conditions

- Stop and request data if **AHJ**, occupancy, or approval status is unknown (see `../../references/compliance.md`).
- Do not assert regulatory compliance without verified code edition and authority pathway.
- Do not treat ICC A117.1 paraphrases in this skill as stamped compliance — verify against the licensed A117.1-2017 PDF and project SBC edition.

## References

| File | Use |
|------|-----|
| [`references/icc-a1171-2017-sbc-crosswalk.md`](references/icc-a1171-2017-sbc-crosswalk.md) | SBC 201 Chapter 11 topics → A117.1-2017 section map |
| [`references/accessibility-dims-quickref.md`](references/accessibility-dims-quickref.md) | Practice mm values with A117.1 citations |
| Licensed PDF (gitignored) | `reference/private/icc-a117.1-2017.pdf` — drop official purchase here; see `reference/private/README.md` |

# KSA Accessibility Design (SBC 201 Chapter 11 & Universal Design)

## 1. Core Compliance Pillars
- **SBC 201 Chapter 11 Technical Rigor:** Ensuring all "Accessible Routes" meet the minimum clear width of 915mm and slope gradients (max 1:12 for ramps) per the accessible-route criteria adopted from SBC 201 Chapter 11 and its referenced standard.
- **The "Continuous Path":** Prioritizing an uninterrupted accessible journey from the site boundary (parking/drop-off) through the "Principal Entrance" to all functional floor areas.
- **Sanitary facilities (confirm the edition SBC 201 Chapter 11 adopts):** Precise coordination of lateral transfer spaces, grab bar heights (840mm-915mm), and turning circles ($1525mm$ diameter) for SBC-compliant WCs.
- **Vertical Circulation:** Ensuring lift car dimensions and call button placements align with both SBC 201 Chapter 11 and Saudi Civil Defence evacuation requirements.

## 2. Critical Saudi-Specific Challenges
- **Threshold Management:** Avoiding the "20mm trap" where floor finish transitions at balconies or entrances exceed SBC limits, often requiring recessed sub-slabs.
- **Extreme Climate Buffers:** Ensuring that sand-mitigation measures (vestibules/mats) do not impede the 450mm-600mm "pull-side" latch clearance for wheelchair users.
- **Wayfinding & Signage:** Integration of Arabic/English tactile and Braille signage as mandated by the Ministry of Municipalities and Rural Affairs and Housing (MoMRAH).
- **Public Realm Integration:** Coordinating R.O.W. (Right of Way) levels between the private plot and municipal sidewalks to avoid steep "boundary ramps."

## 3. Common Failure Modes in KSA Submissions
- **Value Engineering (VE):** Late-stage removal of automated door operators or high-spec tactile paving, leading to rejection during the Final Occupancy Certificate inspection.
- **M&E Conflicts:** Placing fire hose cabinets (FHC) or thermostats in locations that protrude into the 2050mm clear headroom or obstruct the accessible path.
- **Ramp Over-reliance:** Designing long ramps that meet the 1:12 gradient but lack the required 1525mm level landings every 9 meters of horizontal run.

## 4. Required Inputs for Review
- **Building Typology:** (e.g., Assembly, Business, Mercantile) to determine the "Scoping" requirements under SBC 201 Chapter 11.
- **GA Plans & Site Plan:** Showing the path from the disabled parking stalls to the primary entrance.
- **Vertical Transport Strategy:** Lift schedules and stair nosing details.
- **Current Project Stage:** (Concept, Schematic, or Detailed Design for SBPS submission).