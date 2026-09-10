# SBC 201 Chapter 6 Types of Construction — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 6 for the **Group R-1 hotel** portion. Construction type is **not locked**.
- **Deliverable tier:** Project-use matrices in Sections 4–11 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 6, source file `Reference\SBC 201 2024\source_reference\Chapter_06 — TYPES OF CONSTRUCTION.txt`. Twin OCR `source_reference\Source\Chapter_06 — TYPES OF CONSTRUCTION.txt` was compared for Table 601 only; it is equally flattened.
- **Extraction audit:** Internal inventory: **149** independently checkable numeric records (**51** Verified, **98** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Table 705.5, Section 703, Section 704.10, Section 711, Section 722.7, Chapter 5, Section 403, Section 510, Chapter 23 / Table 2304.11, SBC 501, Chapter 8/14/15/26, commentary examples, or the chapter summary. Where Chapter 6 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 6 does not name Group R-1.
2. The mixed-use podium with Group R-2 and Group B is a project statement. Construction type is assigned per building or fire-wall-separated portion (602.1), not per occupancy label.
3. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Construction type (IA / IB / IIA / IIB / III / IV / V) is unconfirmed. Typical high-rise hotel structure is Types I or II; Type III is Conditional; Type V is not treated as a lead Direct check for an occupied floor above 23 m.
5. Automatic sprinkler protection is not selected. Where Chapter 6 names **Section 903.3.1.1**, that branch is shown and **not** assumed. NFPA 13R is not a Chapter 6 construction-type substitute.
6. Fire separation distance, Table 705.5 exterior-wall ratings, and Section 510 mixed-type podiums are outbound.
7. Table 601 in this extract is concatenated OCR, truncated after the first building-element row. **No hourly cell is adopted.** Commentary examples (including primary-frame hour illustrations) are not used as values.
8. Group I-2 FRTW / Class A roof branches, and 603.1 Item 1.4 three-storey balcony/porch FRTW, are omitted from project-use tables. Groups F-1, H, M and S-1 are not applied as hotel rules.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and construction type. |
| **Conditional** | Governs only when the stated feature, construction type, sprinkler branch or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 6 points to another section/code/standard, or the project/AHJ basis must be confirmed before use. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 6 source text. |
| **Verify source** | OCR, flattened table, page-split, missing section number, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 6 application | Required project action |
|---|---|---|---|
| Construction type | Unconfirmed | Table 601 ratings, combustible allowances and Type IV protection all key off the selected type | Freeze IA/IB/IIA/IIB (or other) on the code sheet; do not infer type from height/area until Chapter 5 is run against a declared type |
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | 602.4.4.3 concealed-space option 1 and 603.1 Item 26 require **903.3.1.1**; 13R is not written as a substitute here | Fire engineer to lock Chapter 9; until then do not take 903.3.1.1-only combustible or concealed-space reliefs |
| Fire separation distance | Unconfirmed | Exterior-wall rating is the higher of Table 601 and Table 705.5 (602.1); Table 705.5 values are not in this chapter | Plot FSD on the site plan; extract Table 705.5 from Chapter 7 |
| Mixed construction types | Shared podium with R-2 and Group B stated; Section 510 not confirmed | 602.1 allows multiple types only where the code expressly provides (commentary names Section 510); otherwise one type per fire-separated building | Confirm fire walls vs Section 510 podium before assigning Type III/V to any hotel portion |
| Mass timber | Not selected | Type IV-A/B/C/HT rows apply only if mass timber is the hotel structure | If CLT/HT is later proposed, lock IV-A vs IV-B vs IV-C vs IV-HT before exposed-timber percentages |
| Type V | Not the stated >23 m hotel basis | 602.5 permits combustible structure; not used as a Direct high-rise hotel check | Do not design the guest tower as Type V unless Chapter 5 and the AHJ later open that type |
| 603.1 Item 1.4 three-storey projections | High-rise guest tower stated | FRTW balconies/porches/decks/non-required exterior stairs are limited to buildings **three stories or less** | Do not apply Item 1.4 to the hotel tower; reopen only for a confirmed ≤3-storey annex |
| Group I-2 FRTW / Class A roof | Not this occupancy | 603.1 Item 1.1 shaft exclusion and Item 1.3 Exception 2 name Group I-2, not R-1 | Omit those branches from hotel drawings |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Construction type, encapsulation and combustible substitutions cannot be concluded from Chapter 6 alone | Align structure type, fireproofing schedules, SBPS and SCD comments before design freeze |

## 4. Construction classification

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 601.1 | Chapter construction-type scope | This chapter controls classification of buildings as to type of construction | Every building and structure | None stated | Direct | Place the selected type on the SD code sheet before height/area and fireproofing proceed | Verified |
| 602.1 | Construction-type assignment | Classify each building as one of the five types in 602.2–602.5; building elements not less than Table 601; exterior walls not less than Table **705.5** | Buildings erected, altered, or extended in height or area | Opening, duct and air-transfer protection in Table 601 elements is not required by this section unless required by other provisions | Direct | Assign one type per fire-separated building; do not mix types unless another chapter expressly allows it | Verified |
| 602.1 | Table 601 opening protectives | A Table 601 fire-resistance rating does not, by itself, require protected openings | Rated building elements listed in Table 601 | Protection is required only when other code provisions also apply | Direct | When a rated wall is also a fire barrier, shaft, corridor or sleeping-unit separation, take opening protectives from Chapter 7 — do not invent hours here | Verified |
| 602.1.1 | Higher-type features | A building or portion need not conform to a higher construction type than the occupancy-based minimum even if some features already meet a higher type | Mixed construction quality in one building | None stated | Direct | Classify by the type the whole hotel portion fully meets, not by isolated superior members | Verified |
| 602.2 | Types I and II materials | Table 601 building elements shall be noncombustible except as permitted in Section 603 and elsewhere in this code | Type I or II classification | Section 603 combustible list | Direct | Keep structure, floors, roofs and walls noncombustible unless a documented 603.1 line item applies | Verified |
| 602.3 | Type III exterior walls | Exterior walls of noncombustible materials; interior elements of any material permitted by this code; FRTW framing and sheathing permitted within exterior wall assemblies of a **2-hour** rating or less | Type III classification | None stated | Conditional | Use only if a hotel or fire-wall-separated annex is classified Type III; confirm the required wall rating is **2 hours or less** before FRTW | Verified |
| 602.5 | Type V materials | Structural elements, exterior walls and interior walls may be of any materials permitted by this code | Type V classification | None stated | Conditional | Not the stated high-rise hotel basis; reopen only if Chapter 5 and the AHJ lock Type V for a low annex | Verified |

## 5. Table 601 building-element ratings

No hourly cell is adopted. The appended Table 601 is concatenated HTML truncated after “Bearing walls.” Headers are fused (`TYPE VABABABABABCHTAB`). Do not reconstruct IA/IB/IIA hours from commentary or memory.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| Table 601 | Primary structural frame rating | Minimum hourly fire-resistance for the primary structural frame by construction type is **not adopted** from this extract | Primary structural frame (see Section 202) | Superscripts **a, b, c, f** appear on the concatenated first row; footnote text is missing | Direct | Hold fireproofing schedules for columns, girders and frame bracing until the published table is verified | Verify source |
| Table 601 | Exterior bearing-wall rating | Minimum hourly fire-resistance for exterior bearing walls is **not adopted** from this extract | Exterior walls supporting load other than self-weight | 602.1 still requires the wall to meet Table **705.5**; use the **higher** of the two once both are verified | Direct | Coordinate FSD-based Chapter 7 ratings with the unpublished Table 601 cell; do not guess hours | Verify source |
| Table 601 | Interior bearing-wall rating | Minimum hourly fire-resistance for interior bearing walls is **not adopted** from this extract | Interior load-bearing walls | Remaining table rows after the first are missing from the extract | Direct | Rate interior bearing walls from the published table, not from this OCR fragment | Verify source |
| Table 601 | Exterior nonbearing-wall rating | Minimum hourly fire-resistance for exterior nonbearing walls is **not adopted** from this extract | Exterior walls supporting self-weight only | 602.1 still sends exterior walls to Table **705.5** | Direct | Size nonbearing curtain wall fire resistance from Chapter 7 FSD, then confirm any Table 601 overlay against the published table | Verify source |
| Table 601 | Interior nonbearing-wall rating | Minimum hourly fire-resistance for interior nonbearing walls and partitions is **not adopted** from this extract | Interior nonload-bearing walls | Other chapters may still require a rating (corridors, sleeping-unit separation, incidental uses) | Direct | Do not treat a 0-hour Table 601 cell as a waiver of corridor or guestroom-separation ratings | Verify source |
| Table 601 | Floor construction rating | Minimum hourly fire-resistance for floor construction and associated secondary members is **not adopted** from this extract | Floor assemblies including secondary structural members | Section 711 assemblies are outbound | Direct | Hold floor-assembly UL/listed designs until the published Table 601 cell is verified | Verify source |
| Table 601 | Roof construction rating | Minimum hourly fire-resistance for roof construction and associated secondary members is **not adopted** from this extract | Roof assemblies including secondary structural members | Notes **a–c** (roof-only reduction, high-volume unprotected roof, heavy-timber substitute) are not readable as published footnotes | Direct | Do not drop roof fireproofing on a high hotel atrium until Note b is verified in the published table | Verify source |

## 6. Table 601 notes and roof-rating reliefs

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| Table 601 Notes a–g | Table footnote text | Footnotes **a** through **g** are described only in commentary; the published table’s note block is not in this extract | Table 601 cells that carry superscripts | First-row OCR shows **a, b, c, f** on the primary-frame line; other notes are not attached to readable cells | Direct | Verify the published footnote block before any 1-hour roof-only reduction, unprotected high roof, or heavy-timber roof substitute | Verify source |
| Table 601 Note b | Occupancy exclusion for unprotected roofs | Occupancy groups excluded from an unprotected-roof note are **not adopted** from commentary | Roof construction claiming an unprotected-roof footnote | Commentary names Groups F-1, H, M and S-1 as excluded; those groups are not this hotel, but the note text is unpublished | Direct | Do not take an unprotected roof on the hotel from commentary; confirm Note b in the published table (R-1 is not a named exclusion in the commentary paraphrase) | Verify source |
| 603.1 Item 19 | Heavy timber in Types I and II | Heavy timber is permitted as allowed by Note **c** to Table 601 and Sections **602.4.4.4** and **705.2.3.1** | Types I and II where Item 19 is used | Note c text is unread; 705.2.3.1 values are outbound | Conditional | Do not substitute heavy timber for a 1-hour roof until Note c is verified | Verify source |

## 7. Type IV-A protection

Apply only if the hotel (or a fire-separated portion) is classified Type IV-A.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 602.4 | Type IV materials | Building elements are mass timber or noncombustible and rated per Table 601; CLT labelled to ANSI/APA PRG 320; exterior and interior elements mass timber or noncombustible | Type IV classification | Type IV-HT walls and interiors follow 602.4.4; combustible concealed spaces only as 602.4.1–602.4.4 | Conditional | Exclude light-frame wood from IV-A/B/C; take member sizes from Section 2304.11 (outbound) | Verified |
| 602.4.1.1 | IV-A exterior protection | Outside face of exterior mass-timber walls: noncombustible protection with a minimum assigned time of **40 minutes** (Table 722.7.1(1)); coverings noncombustible except a complying water-resistive barrier | Type IV-A exterior mass-timber walls | WRB: peak heat release **less than 150 kW/m²**, total heat release **less than 20 MJ/m²**, effective heat of combustion **less than 18 MJ/kg** (ASTM E1354 at **50 kW/m²**); flame spread **25 or less** and smoke-developed **450 or less** (ASTM E84 or UL 723) | Conditional | Detail exterior gypsum/encapsulation and WRB test reports on wall sections; do not import Table 722.7.1 hours beyond the **40-minute** floor stated here | Verified |
| 602.4.1.2–602.4.1.2.1 | IV-A interior protection time | Interior faces of all mass timber, including inside faces of exterior walls and roofs, protected with Section 703.3 materials contributing not less than times in Table 722.7.1(1), and **not less than 80 minutes** | Type IV-A interior mass-timber faces | Table 722.7.1(2) materials may be used for 722.7.1 compliance; Table 722.7.1 values otherwise outbound | Conditional | Specify interior encapsulation to at least **80 minutes**; do not reduce from commentary “two-thirds” examples | Verified |
| 602.4.1.3 | IV-A floor topping | Floor assembly contains a noncombustible material **not less than 25 mm** thick above the mass timber; underside protected per 602.4.1.2 | Type IV-A floors | Section 804 floor finishes permitted on top of the noncombustible material | Conditional | Show the **25 mm** noncombustible topping on typical hotel floor details | Verified |
| 602.4.1.4 | IV-A roof interior | Interior surfaces of roof assemblies protected per 602.4.1.2; exterior roof coverings per Chapter 15 | Type IV-A roofs | Chapter 15 values not imported | Conditional | Protect the underside of mass-timber roofs as interior faces; take covering class from Chapter 15 | Verified |
| 602.4.1.5 | IV-A concealed spaces | Combustibles limited to electrical, mechanical, fire-protection or plumbing materials permitted in plenums per SBC 501 Section 602; comply with Section 718; combustible construction forming concealed spaces protected per 602.4.1.2 | Type IV-A concealed spaces | SBC 501 / Section 718 values not imported | Conditional | Coordinate plenum contents with mechanical; encapsulate mass timber in voids | External verification |
| 602.4.1.6 | IV-A shaft faces | Shafts per Sections 713 and 718; both shaft side and room side of mass timber protected per 602.4.1.2 | Type IV-A shafts | 713 / 718 ratings outbound | Conditional | Encapsulate both faces of mass-timber shaft walls; take shaft ratings from Chapter 7 | Verified |

## 8. Type IV-B exposed mass timber

Apply only if the hotel (or a fire-separated portion) is classified Type IV-B. Limits are per **dwelling unit or fire area** (guestroom fire areas included; this is not an R-2-only rule).

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 602.4.2.1 | IV-B exterior protection | Outside face of exterior mass-timber walls: noncombustible protection with a minimum assigned time of **40 minutes**; WRB and covering limits match 602.4.1.1 (**150 kW/m²**, **20 MJ/m²**, **18 MJ/kg**, flame spread **25**, smoke-developed **450**, flux **50 kW/m²**) | Type IV-B exterior mass-timber walls | Section number **602.4.2.1** is missing in the extract (heading reads “Exterior protection” only); page-split mid-sentence | Conditional | Treat as the IV-B exterior analogue of 602.4.1.1 only after confirming the published section number | Verify source |
| 602.4.2.2 | IV-B interior protection cite | Interior faces of mass timber protected with materials complying with Section **707.3** as printed | Type IV-B interior mass-timber faces | Printed cite **707.3** may be OCR (602.4.1.2 uses **703.3**); do not silently correct | Conditional | Confirm the published materials section before specifying encapsulation products | Verify source |
| 602.4.2.2.1 | IV-B interior protection time | Noncombustible protection not less than Table 722.7.1(1) times and **not less than 80 minutes** | Protected Type IV-B interior faces | Table 722.7.1(2) permitted for 722.7.1 compliance | Conditional | Keep encapsulated faces at ≥ **80 minutes** except where 602.4.2.2.2 allows exposure | Verified |
| 602.4.2.2.2 | IV-B unprotected ceiling or wall area | Unprotected mass-timber ceilings (including attached beams) limited to **20 percent** of the floor area in any dwelling unit or fire area; unprotected walls (including attached columns) limited to **40 percent** of that floor area | Type IV-B exposed timber in a guestroom or fire area | Mixed walls and ceilings use 602.4.2.2.3; freestanding columns and beams that are not integral to walls or ceilings may be unprotected without area or separation limits | Conditional | Calculate exposed CLT per hotel fire area or suite, not per whole floor plate | Verified |
| 602.4.2.2.3 | IV-B mixed exposure equation | Where both ceilings and walls are unprotected in a dwelling unit or fire area, Utc/Uac + Utw/Uaw shall not exceed **1** (Equation 6-1) | Combined exposed walls and ceilings in the same unit or fire area | Uac from Exception 1.1; Uaw from Exception 1.2 | Conditional | Check Equation 6-1 on each exposed guestroom/fire area; commentary worked examples are not requirements | Verified |
| 602.4.2.2.4 | IV-B exposed-timber separation | Unprotected portions of mass-timber walls and ceilings **not less than 4.5 m** from other unprotected wall and ceiling portions, measured horizontally along the ceiling and along the floor | Type IV-B dwelling unit or fire area with more than one exposed patch | Freestanding columns/beams under Exception 2 of 602.4.2.2.2 are outside this spacing rule | Conditional | Dimension exposed-CLT patches on RCP and interior elevations with a **4.5 m** clear gap | Verified |
| 602.4.2.3 | IV-B floor topping | Noncombustible material **not less than 25 mm** thick above the mass timber; underside protected per 602.4.1.2 | Type IV-B floors | Section 804 finishes permitted on top | Conditional | Match the IV-A **25 mm** topping on IV-B hotel floors | Verified |
| 602.4.2.4 | IV-B roof interior | Interior roof surfaces protected per 602.4.2.2 except nonoccupiable spaces, which are treated as concealed spaces with **no unprotected portion** | Type IV-B roofs | Chapter 15 coverings outbound | Conditional | Do not leave exposed timber in attic/plant voids | Verified |
| 602.4.2.5–602.4.2.6 | IV-B concealed spaces and shafts | Concealed-space combustibles limited as 602.4.1.5; both faces of mass-timber shafts protected per 602.4.1.2 | Type IV-B voids and shafts | Sections 713, 718 and SBC 501 outbound | Conditional | Encapsulate shaft and void faces; confirm plenum contents against SBC 501 | External verification |

## 9. Type IV-C and Type IV-HT

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 602.4.3.1 | IV-C exterior protection | Exterior side of combustible walls: noncombustible protection **40 minutes** (Table 722.7.1(1)); same WRB/covering limits as 602.4.1.1 | Type IV-C combustible exterior walls | WRB heat-release and flame-spread limits as 602.4.1.1 | Conditional | Encapsulate the exterior face even if interiors are exposed | Verified |
| 602.4.3.2 | IV-C interior exposure | Mass timber elements are permitted to be unprotected | Type IV-C interiors | Other sections (occupancy separation, incidental use) may still require protection; those values are outbound | Conditional | If timber is left exposed, the Table 601 rating must be achieved by the timber alone | Verified |
| 602.4.3.5 | IV-C concealed-space protection | Combustible construction forming concealed spaces protected with noncombustible protection **40 minutes** (Table 722.7.1(1)); plenum contents as SBC 501 Section 602 | Type IV-C concealed spaces | Section 718 outbound | Conditional | Do not leave mass timber raw inside hotel voids | Verified |
| 602.4.3.6 | IV-C shaft and enclosure protection | Shafts, elevator hoistways and interior exit stairway enclosures protected **40 minutes** (Table 722.7.1(1)) on both the inside and the outside of the shaft | Type IV-C shafts and exit/elevator enclosures | Sections 713 and 718 outbound | Conditional | Encapsulate both faces of timber stair/lift shafts; do not take the **40-minute** layer as the full enclosure rating | Verified |
| 602.4.4 | IV-HT interior partitions | Interior walls and partitions **not less than 1-hour** fire-resistance-rated or heavy timber conforming with Section 2304.11.2.2 | Type IV-HT interiors | 2304.11 sizes outbound | Conditional | Rate or size hotel partitions; do not use light-frame cavities except as 602.4.4.3 allows | Verified |
| 602.4.4.1 | IV-HT FRTW exterior walls | FRTW framing and sheathing permitted within exterior wall assemblies with a **2-hour** rating or less | Type IV-HT exterior walls | None stated | Conditional | Confirm the required exterior rating is **≤ 2 hours** before FRTW | Verified |
| 602.4.4.2 | IV-HT CLT exterior walls | CLT **not less than 100 mm** thick in exterior walls rated **2 hours or less**; exterior face protected by FRTW sheathing **not less than 12.5 mm**, gypsum **not less than 12.5 mm**, or a noncombustible material | Type IV-HT CLT exterior walls | Appurtenant heavy-timber members per Table 2304.11 (outbound) and rated as required for the wall | Conditional | Specify **100 mm** minimum CLT and **12.5 mm** face protection on exterior wall types | Verified |
| 602.4.4.3 | IV-HT concealed-space protection | Protect concealed spaces by **903.3.1.1** sprinklers throughout **and** in the concealed space; or fill completely with noncombustible insulation; or fully sheath with **not less than 16 mm** Type X gypsum | Type IV-HT concealed spaces | Exception: interior walls/partitions with **1-hour or greater** rating complying with 2304.11.2.2 need no additional protection. **903.3.1.2 / 13R is not listed** | Conditional | Pick one listed protection method; do not substitute 13R for option 1 | Verified |
| 602.4.4.4 | IV-HT exterior wood columns | Wood columns and arches of heavy-timber sizes permitted externally where horizontal separation is **6 m or more** | Type IV-HT exterior timber columns/arches | Member sizes per 2304.11 (outbound); if separation is less than **6 m**, keep wood on the interior side of the exterior wall | Conditional | Check lot-line FSD before exposing HT columns on the hotel façade | Verified |

## 10. Type IV high-rise enclosures

Applies to Types IV-A, IV-B and IV-C when mass timber is used and the stated occupied-floor datum is more than 23 m above fire-department access. Do not import Section 403 high-rise values.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 602.4 | Mass-timber exit and hoistway enclosures | Where an occupied floor is more than **23 m** above the lowest level of fire-department access, up to and including **12 stories** or **54 m** above grade plane, mass-timber interior exit and elevator hoistway enclosures shall be protected in accordance with 602.4.1.2 | Type IV-A, IV-B or IV-C hotel with the stated high-rise datum | In buildings **greater than 12 stories or 54 m** above grade plane, those enclosures shall be **noncombustible** for the building | Conditional | If mass timber is selected, lock storey count and height against **12 stories / 54 m** before allowing timber stair/lift shafts | Verified |

## 11. Combustibles in Types I and II

Typical high-rise hotel structure. Group I-2 branches and 603.1 Item 1.4 (three-storey projections) are omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 603.1 Items 1.1–1.2 | FRTW partitions and nonrated exterior walls | FRTW permitted in nonbearing partitions where the required rating is **2 hours or less**, and in nonbearing exterior walls where fire-resistance-rated construction is not required | Types I and II | Item 1.1 excludes shaft enclosures in Group I-2 and ambulatory care (not this occupancy). No R-1-named exception | Direct | Limit FRTW hotel partitions to nonbearing, **≤ 2-hour** locations; keep shafts noncombustible | Verified |
| 603.1 Item 1.3 | FRTW roof construction | FRTW permitted in roof construction, including girders, trusses, framing and decking | Types I and II roofs | Exception 1: Type IA exceeding **two stories** above grade plane — FRTW not permitted where the vertical distance from the upper floor to the roof is **less than 6 m**. Exception 2 (Group I-2 Class A roof) omitted | Conditional | On a Type IA hotel, allow FRTW roofs only if the top-floor-to-roof clear height is **6 m or more**; Type IB and Type II have no such height ban in this item | Verified |
| 603.1 Item 2 | Insulation flame spread | Thermal and acoustical insulation other than foam plastics: flame spread index **not more than 25** | Insulation in Types I and II | Exception 1: between two noncombustible layers with no airspace, index **not more than 100**. Exception 2: between finished floor and solid decking with no airspace, index **not more than 200**. Foam plastics go to Chapter 26 | Direct | Specify insulation FSI on the interior-finish/insulation schedule; keep foam on the Chapter 26 path | Verified |
| 603.1 Item 4 | Combustible roof coverings | Roof coverings with an **A, B or C** classification are permitted | Types I and II roofs | Structural roof rating still from Table 601 (unread here) | Direct | Select a classified membrane; do not treat covering class as the Table 601 roof rating | Verified |
| 603.1 Items 5–8, 10, 14, 18, 27 | Finishes, millwork, blocking, nailers | Interior floor finish (804), millwork, wall/ceiling finishes (801/803), trim (806), finish flooring (805), blocking, nailing/furring (803.15), and wood nailers for parapet flashing/roof cants are permitted combustibles | Types I and II | Outbound chapter limits not imported (including any 803.15 furring size) | Direct | Keep wood to listed blocking/finish/nailer uses; do not frame hotel corridors in untreated wood | Verified |
| 603.1 Item 9 | Show-window wood | Show windows, nailing or furring strips and wooden bulkheads below show windows, including frames, aprons and show cases, where **not installed greater than 4500 mm above grade** | Types I and II storefronts | None stated | Conditional | Limit combustible lobby/retail storefront wood to **4500 mm** above grade | Verified |
| 603.1 Item 11 | One-tenant low partitions | Partitions dividing portions of stores, offices or similar places occupied by one tenant only, that do not establish a corridor serving an occupant load of **30 or more**, may be FRTW, **1-hour** construction, or wood panels / similar light construction up to **1.8 m** high | Single-tenant hotel BOH, offices or podium shops | Not for corridors serving **30** or more occupants | Conditional | Keep light wood screens ≤ **1.8 m** and off required hotel corridors | Verified |
| 603.1 Item 13 | Combustible exterior coverings and projections | Combustible exterior wall coverings, balconies and similar projections and bay or oriel windows in accordance with Chapter 14 and Section 705.2.3.1 | Types I and II façades | Chapter 14 / 705.2.3.1 values not imported. Item 1.4 three-storey FRTW projections are **not** used on the high-rise tower | Conditional | Take balcony/cladding combustibility from Chapters 7 and 14; do not use Item 1.4 on the guest tower | External verification |
| 603.1 Item 26 | Freezer and cooler walls | Wall construction of freezers and coolers of **less than 100 m²**, lined on both sides with noncombustible materials, in a building protected throughout per **903.3.1.1** | Hotel F&B cold rooms in Types I and II | **903.3.1.1 only**; 13R is not listed | Conditional | Keep each cold-room enclosure under **100 m²** and on the NFPA 13 / 903.3.1.1 branch | Verified |
| 603.1.1–603.1.3 | Combustible ducts, piping, electrical | Nonmetallic ducts per SBC 501; combustible piping per SBC 501 and SBC 701; combustible electrical insulation/tubing/raceways per this code | Types I and II services | No millimetre limits in this chapter | Direct | Do not ban listed plastic ducts/pipes from Type I/II; take limits from SBC 501/701/401 | External verification |

## 12. Project-use controls

1. Use **Verified** rows as design-coordination checks. They are not a stamped determination.
2. Do not issue fireproofing, encapsulation or combustible-substitution values from any **Verify source** row. Table 601 hours in this extract are empty on purpose.
3. Construction type must be locked before Table 601, Section 603 or Type IV rows are treated as governing.
4. Show sprinkler branches as written. Do not assume 903.3.1.1 or 13R.
5. Type IV rows are inactive until mass timber is selected. The **23 m / 12 stories / 54 m** enclosure rule does not change a Type I/II hotel to timber.
6. Shared podium structure with R-2 or Group B still needs one construction type (or a code-permitted mixed-type device). Occupancy labels do not split Table 601.
7. Outbound chapters remain unverified here: Table 705.5, 703, 704.10, 711, 713, 718, 722.7, Chapter 5, Section 403, Section 510, Chapter 23, SBC 501, Chapters 8/14/15/26.

## 13. Coverage summary

- Inventory scope: numbered code, exceptions, tables, footnotes (commentary excluded)
- Total independently checkable numeric records: **149**
- Verified: **51**
- Verify source: **98**

### Counts by top-level section

| Top-level section | Records |
|---|---:|
| 601 (including Table 601 cells and unread notes a–g) | 91 |
| 602 | 44 |
| 603 | 14 |

### Appended-table coverage

| Appended table | Records | Verify source records |
|---|---:|---:|
| Table 601 hourly cells | 84 | 84 |
| Table 601 notes a–g | 7 | 7 |

Coverage cross-check against `SBC 201 Chapter 6 Types of Construction (2024)_CS.md` was topics-only: construction-type menu; Table 601 vs Table 705.5; roof-rating reliefs; Type IV encapsulation and high-rise shafts; 603 combustibles. No CS.md value was copied into a matrix cell.

## 14. Unresolved-source register

Hold points for the 98 **Verify source** inventory records. Counts are record counts, not distinct numeric values. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 601 hourly grid | 84 cells. Concatenated HTML; headers fused (`TYPE VABABABABABCHTAB`); truncated after “Bearing walls”; remaining element rows missing | **No hourly rating adopted.** Verify the published table before fireproofing. Do not reconstruct IA 3 h / IB 2 h / IIA 1 h from commentary |
| Table 601 Notes a–g | 7 footnote records. Note block not published; only commentary paraphrase and first-row superscripts **a, b, c, f** | Verify published notes before roof-only reductions, unprotected high roofs, heavy-timber roof substitute, or occupancy exclusions |
| Table 601 Note c via 603.1 Item 19 | Note c unread; heavy-timber substitute in Types I/II cannot be quantified | Do not substitute HT for a 1-hour roof from this extract |
| 602.4.2.1 | Section number missing (“Exterior protection.”); page-split through the ASTM E1354 sentence | Confirm published numbering; numeric WRB/40-minute text is parallel to 602.4.1.1 but is not released until the cite is confirmed |
| 602.4.2.2 | Interior protection materials cited as Section **707.3**; 602.4.1.2 cites **703.3** | Do not silently correct 707.3 to 703.3; verify the published section |
