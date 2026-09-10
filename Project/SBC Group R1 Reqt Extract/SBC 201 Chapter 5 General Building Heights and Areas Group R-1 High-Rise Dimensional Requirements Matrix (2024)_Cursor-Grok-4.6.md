# SBC 201 Chapter 5 General Building Heights and Areas — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 5 for the **Group R-1 hotel** portion. Construction type is **not locked**.
- **Deliverable tier:** Project-use matrices in Sections 4–15 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 5, source file `Reference\SBC 201 2024\source_reference\Source\Chapter_05 — GENERAL BUILDING HEIGHTS AND AREAS.txt`. Twin dump `source_reference\Chapter_05 — GENERAL BUILDING HEIGHTS AND AREAS.txt` was compared for appended tables; both are equally concatenated.
- **Extraction audit:** Internal inventory: **289** independently checkable numeric records (**103** Verified, **186** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Chapter 4, 6, 7, 9, 10, 15, Section 403, Section 420, Section 706, Section 716, Table 601, Table 406.5.4, SBC 801, SBC 901, commentary examples, or the chapter summary. Where Chapter 5 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications.
2. The mixed-use podium with Group R-2 and Group B is a project statement. Height, stories and area are applied independently (503.1). Shared mixed-use paths follow Section 508; R-2 live/work (508.5) is **not** applied to hotel sleeping units.
3. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Construction type (IA / IB / IIA / IIB / III / IV / V) is unconfirmed. Typical high-rise hotel structure is Types I or II; Type IIIA and IIA height increases in 510.5–510.6 are Conditional.
5. Automatic sprinkler protection is not selected. **NFPA 13 / Section 903.3.1.1 (S / S1 / SM)** and **NFPA 13R / Section 903.3.1.2 (S13R)** are shown as separate branches. Table 504.3 / 506.2 **S13D** is not used for this R-1 hotel. New Group R NS table values are for **SBC 901** existing-building evaluation only (Note h / Note d).
6. Grade plane, building height in metres, storey count, frontage, occupied-roof program, basement area, mezzanines and fire-wall splits are unconfirmed.
7. Tables 504.3, 504.4, 506.2, 506.3.3, 506.3.3.1 and 508.4 are concatenated OCR. **No type-column height, story count, tabular area \(A_t\), frontage factor or occupancy-pair hour is adopted.**
8. Section 507 unlimited-area occupancies do not name Group R-1 and are omitted from project-use tables.
9. Commentary figures and worked examples (motel Type III area, Type VA R-2 podium metres) are not used as values.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and construction type. |
| **Conditional** | Governs only when the stated feature, mixed-use path, sprinkler branch or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 5 points to another section/code/standard, or the project/AHJ basis must be confirmed before use. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 5 source text. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 5 application | Required project action |
|---|---|---|---|
| Construction type | Unconfirmed | Tables 504.3, 504.4 and 506.2 are occupancy × type × sprinkler; 510.5 / 510.6 open only for IIIA / IIA | Freeze IA/IB/IIA/IIB (or other) on the code sheet before height/area is calculated |
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | Selects S vs S13R rows; 506.2.1 \(S_a = 4\) is 903.3.1.2 only; 510.2 Item 6 below-slab requires **903.3.1.1** | Fire engineer to lock Chapter 9; do not take an S13R height/area row for a floor stated above 23 m until Table 504.3 is verified |
| Height, grade plane and storeys | Occupied floor stated above 23 m; exact values unconfirmed | Controls Table 504.3/504.4, 510.2 Item 7, occupied-roof story test, and whether 13R geometry can exist | Issue a signed code datum sheet with grade plane, building height, occupied-floor elevations, basements, mezzanines and storey count |
| Mixed-use path | Podium with R-2 and Group B stated; 508.2 / 508.3 / 508.4 / 510.2 not locked | Nonseparated uses the most restrictive occupancy for H/S/A; separated uses ratio ≤ **1**; 510.2 treats the slab as a building split | Freeze accessory vs nonseparated vs separated vs podium on the code sheet; tag every hotel/office/parking fire area |
| Occupied roof | Unconfirmed | 503.1.4 occupancy must be allowed by Table 504.4 on the story below unless Exception 1 (sprinkler + 907 notification) applies | Classify rooftop F&B / pool / terrace; confirm 903.3.1.1 or 903.3.1.2 throughout and 907.5.2.1 / 907.5.2.3 on the roof |
| Frontage | Unconfirmed | Area increase needs **≥ 25%** perimeter on a public way or open space **≥ 6 m** | Plot perpendicular open-space widths; do not use Table 506.3.3 factors until the published table is verified |
| Banquet / Group A on the upper building | Configuration unconfirmed | 510.2 Item 5 allows Group A above the slab only where each A use has occupant load **less 300** (OCR) | If a banquet/A-2 sits above the 3-hour plate, confirm occupant load and Item 5 before claiming podium split |
| Type IIIA / IIA specials | Not the stated Type I high-rise default | 510.5 and 510.6 name **R-1** and change metres/stories | Reopen only if Type IIIA or IIA is locked |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Height, area, podium and mixed-use cannot be concluded from Chapter 5 alone | Align code sheet, fire strategy, SBPS and SCD comments before design freeze |

## 4. Scope, address and independent limits

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 501.1 | Chapter height/area scope | This chapter controls the height and area of structures hereafter erected and additions to existing structures | New hotel and any addition not split by a fire wall | Additions without fire walls are evaluated with the existing building as one new structure | Direct | Evaluate the whole unseparated hotel volume against Sections 504 and 506 | Verified |
| 502.1 | Address identification | Characters **not less than 100 mm** high with stroke width **not less than 12.5 mm**; Arabic numbers or letters; contrast; visible from the street | New and existing buildings | Additional approved locations where required by the fire code official; private-road monument/pole where the address cannot be viewed from the public way | Direct | Place contrasting hotel address numbers on the street frontage and any SCD-required secondary face | Verified |
| 503.1 | Independent H / S / A tests | Building height, number of stories and building area shall not exceed Sections 504 and 506 and shall be applied **independently** | Occupancy per 302 and construction type per 602 | Modified by Chapter 4 and this chapter, including Sections 507 and 510 | Direct | Pass metres, stories and area as three separate tests; do not trade one against another | Verified |
| 503.1 | Fire-wall separate buildings | Each portion separated by one or more fire walls complying with Section 706 is a separate building for area, height and construction type | Fire wall used to split a massing that exceeds one tabular building | Section 706 construction is outbound | Conditional | If a fire wall is used, run 504/506 per side; do not import 706 millimetres here | Verified |
| 503.1.2 | Buildings on the same lot | Two or more buildings on the same lot are separate, or may be treated as one building where each building’s height and stories and the **aggregate** area are within Sections 504 and 506 | Multiple buildings or wings on one lot | Treating them as one building applies the aggregate-building provisions to each | Conditional | Decide whether hotel and an annex share one tabular building before dropping imaginary-lot-line walls | Verified |
| 503.1.3 | Type I unlimited tabular size | Type I buildings permitted unlimited tabular height and area are not subject to Section 507, 503.1.1 or 504.3 unlimited/increase specials | Type I with unlimited tabular H/A | High-rise sprinkler (Section 403.3) is not released by this section | Direct | If Type IA/IB unlimited tabular cells are later verified, do not also force a 507 yard; still check high-rise Chapter 4 | Verified |
| 504.1 | Height and story basis | Height in metres and number of stories are determined from construction type, occupancy and whether sprinklers are installed throughout | Every building | Aircraft-hangar exception is not this hotel | Direct | Lock occupancy, type and 903.3.1.1 vs 903.3.1.2 before reading Tables 504.3 and 504.4 | Verified |
| 504.1.2 / 506.1.2 | Section 510 pointer | Section 510 may exempt from or modify this chapter’s height and area rules where its special condition is met | Podium, parking-under-R, Type IIIA/IIA R-1 specials | 510.2 through 510.8 are independent of each other | Conditional | Use 510 only with a documented special-condition checklist; otherwise stay on 504/506 | Verified |

## 5. Occupied roofs

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 503.1.4 | Occupied-roof occupancy | Roof occupancy shall be an occupancy permitted by Table 504.4 for the story immediately below; occupied-roof area is **not** building area (506); occupied roof is **not** a story or height increment where penthouses and enclosed rooftop structures comply with Section 1511 | Occupied roof (terrace, F&B, pool deck) | Exception 1: occupancy not limited to the story below where the building is sprinkled throughout per **903.3.1.1 or 903.3.1.2** and occupant notification per **907.5.2.1 and 907.5.2.3** is provided on the occupied roof; EVACS per **907.5.2.2** where such a system is required elsewhere in the building. Exception 2: assembly on Type I or II open parking per 903.2.1.6 exception | Direct | Classify the roof use; if it is not allowed on the hotel floor below, take Exception 1 or keep the use off the roof | Verified |
| 503.1.4.1 | Occupied-roof enclosure height | Enclosing elements shall not extend more than **1200 mm** above the occupied-roof surface | Walls, screens or structures enclosing an occupied roof | Penthouses per 1511.2 and towers, domes, spires and cupolas per 1511.5; other 1511 screens/bulkheads are not in the exception | Direct | Keep terrace screens ≤ **1200 mm** unless a listed 1511 penthouse/tower; shade structures/kiosks/toilets risk creating a story | Verified |

## 6. Height in metres

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 504.2 | Mixed-occupancy height cap | No individual occupancy shall exceed the height and story limits of this section for that occupancy | Mixed occupancies under Section 508 | Actual building height depends on 508.2 / 508.3 / 508.4 | Direct | Do not place hotel sleeping floors above the R-1 story cap even if office/assembly would allow more | Verified |
| 504.3 | Tabular height in metres | Maximum height in metres shall not exceed Table 504.3 | Occupancy × construction type × sprinkler row | Rooftop-structure exception below | Direct | Read the Group R row with the locked type and S vs S13R branch; do not use an A/B/E/F/M/S/U cell for the hotel | Verified |
| Table 504.3 | Group R height row | Group **R** metres by type for NS / S13D / S13R / S are **not adopted** (headers fused; cells concatenated) | Group R including R-1 | **S13D** is not the R-1 hotel branch. Note **h:** new Group R shall be protected per **903.2.8**. Note **d:** NS values are for existing-building evaluation per **SBC 901** only | Direct | Hold the code-sheet metre limit until the published Group R row is verified; do not reconstruct Type IA UL or S13R **18 m** from this OCR | Verify source |
| Table 504.3 Notes | Sprinkler-row tags | NS = not sprinkled throughout; **S** = sprinkled throughout per **903.3.1.1**; **S13R** = **903.3.1.2**; **S13R** and **S** are different height rows | Selecting a Table 504.3 row | S13D = 903.3.1.3 (not this occupancy) | Direct | Show both S and S13R until Chapter 9 is locked; new-build hotel cannot sit on the NS row | Verified |
| 504.3 Exception | Combustible rooftop structures | Towers, spires, steeples and other rooftop structures shall not be used for habitation or storage; **unlimited** height if noncombustible; combustible such structures **not more than 6 m** above allowable building height | Rooftop structures per 1511.2.4 | Habitation or storage makes the structure a story / height increment | Conditional | Keep decorative spires off guest use; cap combustible rooftop structure at **6 m** above the Table 504.3 height | Verified |

## 7. Number of stories

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 504.4 | Tabular stories above grade plane | Maximum stories above grade plane shall not exceed Table 504.4 | Occupancy × construction type × sprinkler row | Table 504.4 in this extract is truncated after Group **A-1**; **no R-1 story count is present** | Direct | Do not adopt an A-1 or commentary story count for the hotel; verify the published Group R / R-1 row | Verify source |
| Table 504.4 Notes | New Group R sprinklers | Note **h:** new Group R occupancies are required to be protected by an automatic sprinkler system in accordance with Section **903.2.8**. Note **d:** NS is for SBC 901 existing-building evaluation | New R-1 hotel | NS story cells are not a new-build hotel row | Direct | Design on an S or S13R story row, not NS | Verified |

## 8. Mezzanines and equipment platforms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 505.2 | Mezzanine clear height | Clear height above and below the mezzanine floor construction **not less than 2.1 m**; a complying mezzanine is a portion of the story below and does not add building area or a story, but **does** count in fire area | Mezzanine complying with 505.2 | Means of egress per Chapter 10 (outbound) | Conditional | If a lobby/BOH/amenity mezzanine is used, keep **2.1 m** clear both ways and add its area to the fire area | Verified |
| 505.2.1 | Mezzanine area limit | Aggregate mezzanine area within a room **not greater than one-third** of that room; enclosed portions of the room are excluded from the denominator; mezzanine area is not included in the room area | Mezzanine in a room | Ex. 1: Type I/II special industrial — **two-thirds** (not this hotel). Ex. 2: Type I or II + **903.3.1.1** + EVACS **907.5.2.2** — **one-half**. Ex. 3: mezzanine within a **dwelling unit** in a 903.3.1.1 or 903.3.1.2 building — **one-half**, with listed openness; **1050 mm** maximum walls at the opening; 505.2.3 exceptions not permitted | Conditional | Keep hotel common-room mezzanines ≤ **one-third** unless Ex. 2 is documented; do not apply Ex. 3 to sleeping units unless the unit is a dwelling unit | Verified |
| 505.2.1.1–505.3.1 | Mezzanine plus equipment platform | Where both occur in one room, aggregate raised area **not greater than two-thirds** of the room; mezzanine still limited by 505.2.1; equipment platforms alone **not greater than two-thirds** of the room | Equipment platform and/or mezzanine | Equipment platforms are not a story or building area and are not in the fire area (903) | Conditional | Limit BOH plant platforms plus any mezzanine to **two-thirds** of the room | Verified |
| 505.2.3 | Mezzanine openness | Mezzanine shall be open and unobstructed to the room except walls **not more than 1 m** high, columns and posts | Mezzanine | Ex. 1: enclosed occupant load **not greater than 10**. Ex. 2: two or more exits or access to exits. Ex. 3: enclosed portion **not greater than 10 percent** of the mezzanine. Ex. 4: industrial control glazing. Ex. 5: other than Groups H and I, **not more than two stories** above grade plane, 903.3.1.1 throughout, two or more exits or access to exits | Conditional | Default to open mezzanines with ≤ **1 m** perimeter walls; Ex. 5 does not fit the stated high-rise storey count | Verified |
| 505.3.2 | Equipment-platform sprinklers | Where the building is required to be sprinkled, platforms shall be protected by sprinklers above and below where required by the standards in Section 903.3 | Equipment platform in a sprinkled building | Does not by itself require sprinklers where Chapter 9 does not | Conditional | Coordinate BOH platform sprinkler coverage above and below the deck | Verified |

## 9. Allowable-area method

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 506.1 | Area basis | Floor area is determined from construction type, occupancy, sprinklers throughout, and frontage on a public way or open space | Every building | Unlimited-area buildings use Section 507 (not named for R-1) | Direct | Assemble type, R-1 \(A_t\), sprinkler tag and frontage before Equation 5-1 | Verified |
| 506.1.3 | Basement area exclusion | Basements need not be included in total allowable floor area provided the **total** basement area does not exceed the area permitted for a **one-story** above-grade-plane building | Basements | Multiple basements are aggregated against the one-story allowance; frontage increase may be used in that comparison | Conditional | Sum all basement levels; if they exceed the one-story allowable, they count toward building area | Verified |
| 506.1.3.1 | Full-site basements | One or more basement floors covering the entire area of the land are permitted where public-safety, ventilation, groundwater drainage and sewage requirements of the relevant executive regulations are met | Basement(s) covering the full site | Technical/environmental regulations are outbound | Conditional | Confirm civil/MEP executive-regulation compliance before a full-footprint basement | Verified |
| 506.2.1 | Single-occupancy area equations | Each story: Equation 5-1 \(A_a = [A_t + (NS \times I_f)]\). Building more than three stories: Equation 5-2 multiplies by \(S_a\); \(S_a = 3\) where stories above grade exceed three, or \(S_a = 4\) where sprinkled throughout per **903.3.1.2**. No individual story shall exceed Equation 5-1 | Single-occupancy building | \(A_t\) from Table 506.2 (NS, S1, S13R, S13D or SM as applicable); NS in the formula is the **nonsprinklered** tabular factor even if the building is sprinkled | Direct | Use \(S_a = 3\) unless 13R is locked; a high-rise hotel is not the 13R \(S_a = 4\) branch | Verified |
| 506.2.2 | Mixed-occupancy area ratios | Each story per 508.3.2 or 508.4.2. For buildings of more than three stories, the aggregate sum of (actual/allowable) story ratios shall **not exceed 3** | Mixed-occupancy building | Exception: separated occupancies (508.4) with **903.3.1.2** throughout — sum of ratios **not exceed 4** | Direct | Until 13R is locked, keep the mixed-use ratio sum ≤ **3**; size each hotel story with Equation 5-3 | Verified |
| 506.2.2 | Equation 5-3 | Allowable area of a story \(A_a = [A_t + (NS \times I_f)]\) | Mixed-occupancy story area | Same \(A_t\) / NS / \(I_f\) definitions as 506.2.1 | Direct | Compute per occupancy path (nonseparated vs separated) before summing ratios | Verified |

## 10. Table 506.2 Group R-1 tabular area

No \(A_t\) cell is adopted. The R-1 row is concatenated; construction-type headers are fused.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| Table 506.2 | R-1 tabular area \(A_t\) | Group **R-1** NS / S13R / SM factors by construction type are **not adopted** | R-1 hotel area calculation | Note **h:** new Group R shall be protected per **903.2.8**. Note **d:** NS is for SBC 901 existing-building area evaluation. S1 (one-story 903.3.1.1) is not a readable R-1 branch in this extract | Direct | Hold allowable-area calculations until the published R-1 row is verified; do not use commentary motel **1485 m²** | Verify source |
| Table 506.2 Notes | Area sprinkler tags | NS = not sprinkled throughout; **S1** = one story above grade plane, 903.3.1.1 throughout; **SM** = two or more stories, 903.3.1.1 throughout; **S13R** = 903.3.1.2; **S13D** = 903.3.1.3 | Selecting a Table 506.2 row | Multi-story hotel uses SM (13) or S13R, not S1 | Direct | For the stated multi-story hotel, read SM vs S13R after the published table is verified | Verified |
| Table 506.2 first page | Non-R occupancy cells | A-1 through H-4 cells are concatenated and occupancy rows appear duplicated/cloned | Podium Group B / A / S tabular area | Do **not** adopt a podium B/A/S \(A_t\) from this page | Conditional | Verify published Table 506.2 for any non-R podium occupancy used in 508.3.2 / 508.4.2 | Verify source |

## 11. Frontage increase

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 506.3.1 | Frontage perimeter threshold | To qualify for a frontage increase, **not less than 25 percent** of the perimeter shall be on a public way or open space (same lot or dedicated public use) accessed from a street or approved fire lane | Seeking \(I_f > 0\) | A fire wall is perimeter for that building and is not open frontage | Direct | Measure hotel (or fire-wall-separated) perimeter; include only sides reached by street or fire lane | Verified |
| 506.3.2 | Minimum open-space width | Public way or open space shall have a minimum distance of **6 m** measured at right angles from the building face to the closest interior lot line, the entire width of a street/alley/public way, or the exterior face of an adjacent building on the same property; \(I_f\) uses the **smallest** qualifying width **6 m or greater** | Frontage increase | Widths under **6 m** do not count as open frontage | Direct | Dimension the controlling (smallest ≥ **6 m**) open space perpendicular to each hotel face | Verified |
| Table 506.3.3 | Frontage increase factor \(I_f\) | Percent-perimeter × open-space factors are **not adopted** (concatenated HTML) | Building that meets 506.3.1–506.3.2 | Interpolation is stated in the code commentary, not used as a value | Direct | Apply Equation 5-1/5-2 only after the published Table 506.3.3 factor is verified | Verify source |

## 12. Mixed occupancy (Section 508)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 508.1 | Mixed-use options | Each portion is classified per 302.1; the building shall comply with 508.2, 508.3, 508.4, 508.5, or a combination | More than one occupancy group | Ex. 1: occupancies separated per Section 510. Ex. 2: Table 415.6.5 detached H-1/H-2/H-3. 508.5 live/work is **Group R-2** only | Direct | Pick accessory, nonseparated, separated, and/or 510.2 per fire area; do not apply 508.5 to hotel rooms | Verified |
| 508.2.2 | Accessory occupancy height | Allowable height and stories of a building with accessory occupancies follow Section 504 for the **main** occupancy | Accessory occupancies (508.2) | Accessory occupancy location follows the main occupancy’s Table 504.4 envelope | Conditional | If hotel is the main occupancy, accessory F&B location follows R-1 stories, not a stand-alone A-2 story cap | Verified |
| 508.2.3 | Accessory occupancy area | Building area follows Section 506 for the **main** occupancy; aggregate accessory occupancies **not more than 10 percent** of the story floor area and not more than the **NS** Table 506.2 tabular value for each accessory occupancy | Accessory occupancies | Frontage increase is not applied to the accessory occupancy’s NS cap | Conditional | Keep each story’s accessory uses ≤ **10%** and ≤ the accessory group’s NS \(A_t\) (once Table 506.2 is verified) | Verified |
| 508.2.4 Ex. 2 | Accessory path — R-1 unit separation | No occupancy separation is required between accessory occupancies and the main occupancy, **except** Group I-1, **R-1**, R-2 and R-3 dwelling units and sleeping units shall be separated from other dwelling or sleeping units and from accessory occupancies contiguous to them per **Section 420** | Accessory occupancies adjoining hotel sleeping units | Ex. 1: Group H-2 through H-5 still use 508.4. Section 420 ratings are outbound | Direct | Separate guestrooms from contiguous accessory lounges/offices per Section 420; do not waive 420 because 508.2 needs no occupancy separation | Verified |
| 508.3.1 | Nonseparated classification | Each occupancy is classified; this code applies to each portion based on that occupancy; the **most restrictive Chapter 9** provisions of the nonseparated occupancies apply to the **total** nonseparated area | Nonseparated occupancies (508.3) | Other code chapters apply per space (e.g. egress) | Direct | If hotel and office/amenities are nonseparated, apply the stricter Chapter 9 package to the whole nonseparated volume | Verified |
| 508.3.1.1 | Nonseparated high-rise | Where nonseparated occupancies occur in a high-rise building, the most restrictive **Section 403** requirements that apply to those occupancies apply **throughout** the high-rise | Nonseparated occupancies in a high-rise | Section 403 values are outbound | Direct | If the hotel is nonseparated with B/A/R-2, apply the strictest 403 occupancy rule to the entire high-rise; extract 403 separately | Verified |
| 508.3.2 | Nonseparated H / S / A | Allowable area, height and stories are based on the **most restrictive** allowances among the occupancy groups under consideration for the construction type (503.1) | Nonseparated occupancies | Frontage increase may still apply to that governing occupancy | Direct | Size the nonseparated mix using the worst of R-1, B and any A/S in the mix against Tables 504.3, 504.4 and 506.2 | Verified |
| 508.3.3 Ex. 2 | Nonseparated path — R-1 unit separation | No occupancy separation is required between nonseparated occupancies, **except** Group I-1, **R-1**, R-2 and R-3 dwelling units and sleeping units shall be separated from other dwelling or sleeping units and from other occupancies contiguous to them per **Section 420** | Nonseparated mixed use with hotel sleeping units | Ex. 1: H-2 through H-5 still use 508.4 | Direct | Keep Section 420 guestroom separations even on a nonseparated mixed-use floor plate | Verified |
| 508.4.2 | Separated occupancy area ratios | In each story, the sum of (actual area / allowable area) of each separated occupancy shall **not exceed 1** | Separated occupancies (508.4) | Allowable areas include frontage increase using the **building** perimeter, not occupancy perimeters | Direct | Run the ratio test on every mixed story; intervening same-occupancy fire barriers do not split the occupancy area | Verified |
| 508.4.3 | Separated occupancy height | Each separated occupancy shall comply with height and story limits for the building’s construction type (503.1) | Separated occupancies | Exception: Section 510 may permit other heights/stories | Direct | Keep R-1 sleeping floors within the R-1 Table 504.4 envelope measured from grade plane unless a 510 special is documented | Verified |
| 508.4.4.1 | Occupancy-separation construction | Required separations shall be fire barriers (707) or horizontal assemblies (711), or both, completely separating adjacent occupancies | Table 508.4 requires a rated split | Type IV-B/IV-C mass timber: thermal barrier of gypsum **not less than 12.5 mm** or NFPA 275 material | Conditional | Detail 707/711 assemblies from Chapter 7; if mass timber IV-B/C, add the **12.5 mm** thermal barrier | Verified |

## 13. Table 508.4 occupancy separation

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 508.4.4 / Table 508.4 | R vs other occupancy hours | Required hours between **R** and A/E, I, F-2/S-2/U, B/F-1/M/S-1, and H groups are **not adopted** (occupancy-pair cells concatenated) | Separated occupancies including hotel | **S** column = 903.3.1.1 throughout; **NS** = not 903.3.1.1 throughout (13R/13D count as NS for this table). **N** = no separation; **NP** = not permitted | Direct | Hold R–B, R–S-2 and R–A hour schedules until the published table is verified | Verify source |
| Table 508.4 Note a | Sleeping-unit separation overlay | See Section **420** for dwelling-unit and sleeping-unit separation in Groups I-1, **R-1**, R-2, R-3 and R-4 | Table 508.4 R row | 420 hours are outbound | Direct | Do not treat a Table 508.4 **N** as a waiver of Section 420 guestroom separations | Verified |
| Table 508.4 Note b | Private-vehicle reduction | Separation from areas used only for private or pleasure vehicles shall be reduced by **1 hour** but **not less than 1 hour** | Parking used only for private/pleasure vehicles | Notes c, e, f point to 406.3.2, 406.6.4, 422.2, 707.3.10 / 901.7 (outbound) | Conditional | If hotel/S-2 parking is private vehicles only, apply the **1-hour** floor after verifying Table 508.4 | Verified |
| Table 508.4 Note f | Fire-area overlay | Occupancy separations that also define Chapter 9 fire-area limits shall also comply with Section 707.3.10 and Table 707.3.10 per Section 901.7 | Occupancy wall also used as a fire-area boundary | Table 707.3.10 values are outbound | Direct | If the R/B or R/S-2 wall is also a fire-area wall, take the higher of Table 508.4 (once verified) and Table 707.3.10 | Verified |

## 14. Incidental uses

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 509.1 | Incidental-use list | Only uses in Table 509.1 are incidental uses; they are ancillary functions with a greater risk and are not a separate occupancy | Table 509.1 room in a single- or mixed-occupancy building | Exception: incidental uses **within and serving a dwelling unit** need not comply. Hotel sleeping units are not that exception unless they are dwelling units | Direct | Classify BOH laundry, linen, plant and waste rooms on Table 509.1; do not call them accessory occupancies | Verified |
| 509.3 | Incidental-use area cap | Incidental uses shall **not occupy more than 10 percent** of the building area of the story | Each incidental use | Ancillary cap; does not convert the room to a different occupancy (509.2) | Direct | Keep each incidental room ≤ **10%** of its story (or tenant floor plate if multi-tenant) | Verified |
| 509.4.1 | Rated incidental enclosure | Where Table 509.1 specifies a fire-resistance-rated separation, use fire barriers (707) and/or horizontal assemblies (711) | Rated Table 509.1 row | Supporting construction for **1-hour** incidental separations in Types **IIB, IIIB and VB** need not be rated unless required elsewhere | Conditional | Rate the room envelope; in IIB/IIIB/VB, 1-hour incidental walls need not force rated supporting structure | Verified |
| 509.4.1.1 | IV-B / IV-C thermal barrier | Mass timber fire barriers/horizontal assemblies in Type IV-B or IV-C: thermal barrier of gypsum **not less than 12.5 mm** or NFPA 275 material, on the incidental-use interior | Type IV-B or IV-C incidental separation | Applies even if other sections would allow exposed mass timber | Conditional | If the hotel is IV-B/C, encapsulate the incidental-room face with **12.5 mm** gypsum or listed NFPA 275 | Verified |
| 509.4.2–509.4.2.1 | Smoke-tight option | Where Table 509.1 permits sprinklers without a fire barrier, enclose the room with construction resisting the passage of smoke; sprinklers need only protect the incidental room | Sprinkler-only Table 509.1 option | Doors self-/auto-closing on smoke; no excess undercut; smoke dampers at air transfers (710.8 / 716.2.6.6 outbound) | Conditional | If using the sprinkler-only branch, still draw a smoke-tight room; do not sprinkle the whole story solely for 509 | Verified |
| Table 509.1 | Hotel laundry | Laundry rooms over **9 m²**: **1 hour** or provide an automatic sprinkler system | Laundry room **> 9 m²** (not the I-2-only row) | I-2 laundry over **9 m²** is 1 hour without the sprinkler option — not this occupancy | Direct | Enclose hotel laundry **> 9 m²** with a 1-hour envelope or a room sprinkler | Verified |
| Table 509.1 | Hotel waste and linen | Waste and linen collection rooms over **9 m²** (other than ambulatory care and Group I-2): **1 hour** or provide an automatic sprinkler system | Hotel waste/linen room **> 9 m²** | I-2 / ambulatory rows with **0.28 m³** containers are not this occupancy | Direct | Enclose house-keeping linen/waste rooms **> 9 m²** with 1 hour or a room sprinkler | Verified |
| Table 509.1 | Furnace / boiler rooms | Furnace room with equipment over **117 kW** per hour input: **1 hour** or sprinkler. Rooms with a boiler over **103.5 kPa** and **7.5 kW**: **1 hour** or sprinkler. Refrigerant machinery rooms: **1 hour** or sprinkler | Plant rooms matching those thresholds | Sprinkler option is room-only (509.4.2.1) | Conditional | Apply to hotel central plant rooms that exceed the stated kW / kPa thresholds | Verified |
| Table 509.1 | Hydrogen fuel-gas rooms | Hydrogen fuel gas rooms not classified as Group H: **1 hour** in Groups B, F, H, M, S and U; **2 hours** in Groups A, E, I and **R** | Hydrogen fuel-gas room in a Group R building | Not classified as Group H | Conditional | If provided, use a **2-hour** envelope in the hotel (Group R), not the 1-hour B/F/M/S/U row | Verified |
| Table 509.1 | Incinerator / paint shop | Incinerator rooms: **2 hours and** automatic sprinkler. Paint shops not Group H, other than Group F: **2 hours**, or **1 hour and** sprinkler | Incinerator or paint shop | Group E / I-2 / ambulatory laboratory rows omitted | Conditional | Do not use I-2 or Group E laboratory rows for hotel BOH | Verified |
| Table 509.1 | Electrical rooms | Electrical installations and transformers: see NFPA 70 Sections 110.26–110.34 and 450.8–450.48, or equivalent in **SBC 401** | Electrical / transformer rooms | Values in NFPA 70 / SBC 401 are outbound | External verification | Record the SBC 401 / NFPA 70 dependency; do not invent a Chapter 5 hour | Verified |

## 15. Special provisions (Section 510)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 510.1 | Independent specials | 510.2 through 510.8 are independent of each other; each special condition must meet its own list | Claiming a Chapter 5 special | Cannot mix conditions from two subsections as one path | Conditional | Pick 510.2, 510.4, 510.5, 510.6 or 510.7 explicitly; do not combine lists | Verified |
| 510.2 Item 1 | Podium 3-hour plate | Horizontal assembly **not less than 3 hours**; vertical offsets and their supporting structure **not less than 3 hours** | 510.2 podium / pedestal | Page-split after “the structure”; continuation confirms the **3-hour** supporting structure | Conditional | Draw a continuous **3-hour** Type IA plate, including any stepped offset | Verified |
| 510.2 Item 2 | Podium construction below | Building below, including the horizontal assembly, shall be **Type IA** | 510.2 | None stated | Conditional | Classify parking/retail below the plate as Type IA, including the slab | Verified |
| 510.2 Item 3 | Shafts through the plate | Shaft, stair, ramp and escalator enclosures through the horizontal assembly **not less than 2 hours**, opening protectives per Section 716 | Vertical openings through the 3-hour plate | Exception: **3-hour** enclosure below with 716 protectives allows **1-hour** enclosure **above** if (1) the building above is not required to be Type I, (2) the enclosure connects **fewer than four stories**, and (3) opening protectives above are **not less than 1 hour**. Table 716 hours are outbound | Conditional | Default to **2-hour** shafts through the plate; use the 1-hour-above branch only if all three exception items are true | Verified |
| 510.2 Item 4 | Combustible exit stairs in Type IA | Interior exit stairways in the Type IA building may be combustible where the building above is Type **III, IV or V** and the stair in the Type IA building is enclosed by **3-hour** construction with 716 protectives | Combustible upper building on a Type IA podium | Not applicable if the hotel above is Type I or II | Conditional | Do not use combustible stairs in the IA podium unless the hotel above is III/IV/V and the IA enclosure is **3 hours** | Verified |
| 510.2 Item 5 | Occupancies above the plate | Buildings above the horizontal assembly: multiple Group A uses each with occupant load of **less 300**, or Groups **B, M, R or S** | Occupied floors above the 3-hour plate | OCR reads “less 300” (word “than” missing). Group **R** includes R-1. Group H is not listed above | Conditional | Hotel (Group R) is a listed upper occupancy; keep each A use above the plate under occupant load **300** until the published wording is confirmed | Verify source |
| 510.2 Item 6 | Sprinklers and occupancies below | Building below protected throughout per **903.3.1.1**; any occupancy except **Group H** | Volume below the 3-hour plate | 13R is not written as the below-slab system | Conditional | Sprinkle the podium with **903.3.1.1**; exclude Group H from below-slab uses | Verified |
| 510.2 Item 7 | Combined height from grade | Maximum building height in **mm** shall not exceed Section 504.3 for the building having the smaller allowable height, measured from the **grade plane** | 510.2 podium | Unit token **mm** is OCR-suspect; do not convert to metres from memory. Commentary metre examples are not used | Conditional | Measure overall height from grade plane using the **smaller** Table 504.3 allowance of the two buildings; verify the published unit | Verify source |
| 510.4 | Parking beneath Group R | Where a **maximum one-story** above-grade-plane Group S-2 parking garage (enclosed or open, or combination), Type **I**, or **open Type IV**, with grade entrance, is under a Group **R** building, stories for minimum construction type are measured from the **floor above** that parking; the floor assembly shall meet the garage construction type and **not less than** Section 508.4 mixed-occupancy separation | One-story S-2 parking under Group R (includes R-1) | Table 504.3 height in metres is **not** increased. Table 508.4 / Table 601 hours outbound or held | Conditional | If used, start the hotel story count above the garage; still check metres from grade plane; take the higher of 508.4 (once verified) and the garage type rating | Verified |
| 510.5 | R-1 Type IIIA height increase | For Type **IIIA** Groups **R-1** and R-2: Table 504.3 height increased by **3 m** and Table 504.4 stories increased by **one**, where the first-floor assembly above the basement is **not less than 3 hours** and floor area is subdivided by **2-hour** fire walls into areas **not more than 279 m²** | Type IIIA R-1 | Fire walls per Section 706 (outbound). Not the stated Type I high-rise default | Conditional | Reopen only if Type IIIA is locked; compartment each floor to **≤ 279 m²** with **2-hour** fire walls and a **3-hour** first floor over basement | Verified |
| 510.6 | R-1 Type IIA height increase | Type **IIA** Groups **R-1** and R-2: height increased to **nine stories** and **30 m** where separated **not less than 15 m** from other buildings on the lot and from lot lines, exits are segregated in a **2-hour** fire-wall enclosure, and the first-floor assembly is **not less than 1.5 hours** | Type IIA R-1 | Commentary states NFPA 13 / 903.2.8; high-rise Section 403 still applies if the definition is met | Conditional | Reopen only if Type IIA is locked; plot **15 m** yards, **2-hour** exit fire walls and a **1.5-hour** first floor; **30 m** / nine stories still need a verified Table 504.3/504.4 baseline | Verified |
| 510.7–510.7.1 | Open parking under Group R | Open parking garage under Groups A, I, B, M and **R** shall not exceed Section 406.5; the upper occupancy shall not exceed Section 503; height in metres **and** stories of the upper occupancy is measured from **grade plane** and **includes** the open parking. Occupancy split per Table 508.4; supporting members take the more restrictive Table 601 rating; upper-occupancy egress separated from parking by **not less than 2-hour** fire barriers or horizontal assemblies with 716 self-closing doors | Open parking garage beneath the hotel | Table 406.5.4 and Table 601 are outbound; Table 508.4 hours held | Conditional | If open parking sits under the hotel, measure height from grade through the garage; protect hotel egress through the garage at **2 hours** | Verified |
| 510.9 | Multiple buildings on a podium | Where two or more buildings sit above a 510.2, 510.3 or 510.8 horizontal assembly, they are separate buildings from each other | Hotel and another tower on one plate | 510.3 / 510.8 paths are not this hotel’s typical claim | Conditional | If hotel and R-2/office towers share one 510.2 plate, run 504/506 per tower above the slab | Verified |

## 16. Project-use controls

- **Verified** rows may be coordinated on drawings using the published SI number in the value cell.
- **Verify source** rows are hold points. Do not use them as design-release dimensions, hours, \(A_t\) values or frontage factors.
- Do not reconstruct Table 504.3 / 504.4 / 506.2 type-column cells from commentary (including Type IV-A **81 m**, motel **1485 m²**, or Type VA podium **18 m / 21 m**).
- Do not assume NFPA 13. Show **903.3.1.1** and **903.3.1.2** branches until the fire strategy locks one. Do not use S13D.
- Do not import Section 420, 403, 706, 716, Table 601 or Table 406.5.4 numbers.
- Group R-2 live/work (508.5) and Section 507 unlimited-area occupancies that do not name R-1 are omitted.

## 17. Coverage summary

- Inventory scope: numbered code, exceptions, tables, footnotes (commentary excluded).
- Total independently checkable numeric records: **289**
- Verified: **103**
- Verify source: **186**

| Top-level section | Records |
|---|---:|
| 501–504 body (including 502.1, 503.1.4.1, 504.3 exception, 504.1 hangar) | 5 |
| Table 504.3 occupancy × sprinkler rows | 16 |
| Table 504.4 (visible A-1 rows + unread remainder flag) | 3 |
| 505 | 12 |
| 506 body (equations, 25%, 6 m) | 6 |
| Table 506.2 occupancy × sprinkler rows (including duplicated OCR rows and truncated H-4) | 67 |
| Table 506.2 Note i | 1 |
| Table 506.3.3 | 16 |
| Table 506.3.3.1 | 24 |
| 507 | 33 |
| 508 body (including 508.5 live/work, inventoried not published) | 8 |
| Table 508.4 fused pair tokens | 51 |
| 509 body | 2 |
| Table 509.1 | 17 |
| 510 | 28 |

### Appended-table coverage

| Appended table | Records | Verify source records |
|---|---:|---:|
| Table 504.3 | 16 | 16 |
| Table 504.4 | 3 | 3 |
| Table 506.2 | 67 | 67 |
| Table 506.3.3 | 16 | 16 |
| Table 506.3.3.1 | 24 | 24 |
| Table 508.4 | 51 | 51 |
| Table 509.1 | 17 | 6 |

Coverage cross-check against `SBC 201 Chapter 5 General Building Heights and Areas (2024)_CS.md` was topics-only: independent H/S/A; occupied roofs; Table 504.3/504.4/506.2 sprinkler rows; mezzanines; frontage; 508 mixed-use; incidental uses; 510.2 podium. No CS.md value was copied into a matrix cell.

## 18. Unresolved-source register

Hold points for the 186 **Verify source** inventory records. Counts are record counts, not distinct numeric values. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 504.3 Group R and other occupancy rows | 16 occupancy × sprinkler rows. Headers fused (`TYPE IVTYPE VABABABABCHTAB`); metres concatenated (`S13R1818…`, `SUL5425.5…`) | **No type-column height adopted.** Do not reconstruct Type IA UL or S13R **18 m** from OCR or commentary |
| Table 504.4 | Truncated after Group A-1 NS/S; remaining occupancy rows including **R-1** are not in this extract | **No R-1 story count adopted.** Verify the published table |
| Table 506.2 first page | Occupancy rows duplicated/cloned (A-5, F-2); cells concatenated; H-4 truncated | Do not use A/B/E/F/H \(A_t\) cells for podium occupancies |
| Table 506.2 continued R-1 / R-2 / R-3 / R-4 | R-1h NS / S13R / SM cells present but columns fused | **No R-1 \(A_t\) adopted.** Do not use commentary motel **1485 m²** |
| Table 506.3.3 | Percent × open-space factors concatenated | Keep 506.3.1 **25%** and 506.3.2 **6 m** from body text; do not adopt \(I_f\) |
| Table 506.3.3.1 | Concatenated; heading fused with “SECTION 507 BUILDINGS” | Not an R-1 unlimited-area path; factors not adopted |
| Table 508.4 | Occupancy-pair S/NS hours fused (`Ra121NP2NPNN…`) | **No R–B / R–S-2 / R–A hour adopted.** Notes a–f are readable |
| Table 509.1 | Room names concatenated with ratings; I-2 / E / ambulatory rows fused into the same blob | Hotel laundry **> 9 m²**, waste/linen **> 9 m²**, furnace **117 kW**, boiler **103.5 kPa / 7.5 kW**, and hydrogen **2 hours in Group R** were read as sequential pairs; remaining I-2/E pairings stay held |
| 510.2 Item 5 | “occupant load of less 300” — word **than** missing | Do not treat **300** as a design-release banquet cap until the published sentence is confirmed |
| 510.2 Item 7 | “maximum building height in **mm**” | OCR unit. Do not convert to metres from memory; verify published unit and the “smaller allowable height” rule |
| 507.8.1.1.1 | “46. m²” (truncated decimal) | Unlimited-area H-room; omitted from project-use; not a hotel value |
| Table 506.2 Note i vs commentary | Table footnote **435 m²** Group U greenhouse; commentary elsewhere says 835 m² | Note i **435 m²** is the table text (not used for R-1); do not mix commentary |
