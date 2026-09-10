# SBC 201 Chapter 7 Fire and Smoke Protection Features — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 7 for the **Group R-1 hotel** portion. High-rise and mixed-use statements are project-basis metadata only; they do not import numbers from Chapter 4, 5, 6, 9, 10 or 11.
- **Deliverable tier:** Project-use matrices in Sections 1–18 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 7, source file `Reference\SBC 201 2024\source_reference\Source\Chapter_07 — FIRE AND SMOKE PROTECTION FEATURES.txt`. Sibling `source_reference\Chapter_07 — FIRE AND SMOKE PROTECTION FEATURES.txt` was not used as a value set.
- **Extraction audit:** Internal inventory: **398** independently checkable numeric records (**310** Verified, **88** Verify source). Unresolved OCR is listed in the register and is not a design-release value. Sections 721–722 prescribed/calculated tables are inventoried as table-level holds, not dumped into project-use.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** Chapter 7 is **how** assemblies are built. No value in this matrix has been imported from Table 601, Table 508.4, Table 509.1, Table 1020.2, §420, §403, Chapter 9, Chapter 10, SBC 501, SBC 701, SBC 801 §1207, NFPA 80/221, commentary examples, or the chapter summary. Where Chapter 7 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications.
2. The mixed-use podium with Group R-2 and Group B is a project statement. Hotel sleeping-unit, corridor and guest-floor rows are not applied to R-2 dwellings or Group B offices by default. Shared fire walls, fire areas, shafts and exterior walls must be assigned an occupancy before a Direct row is used.
3. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Automatic sprinkler protection is not selected. **NFPA 13 / Section 903.3.1.1** and **NFPA 13R / Section 903.3.1.2** are shown as separate branches wherever Chapter 7 differentiates them. Table 705.8 **UP, S** is **903.3.1.1 only**; a 13R building uses the nonsprinklered (UP, NS) column.
5. Construction type, fire separation distance, fire-wall versus fire-barrier strategy, shaft storey count and mixed-use fire-area layout are unconfirmed.
6. Concatenated Tables 705.2, 705.5, 705.8, 706.4, 707.3.10, 716.1(1) and 717.3.2.1 are used only where occupancy-column tokens and numeric cells are unambiguous. Table 716.1(2) body after the first rating block is repeated/garbled — unread door-hour cells are **not adopted**. Sections 721–722 tables are OCR-destroyed.
7. Occupancy filter from **this chapter**: include sleeping-unit fire partitions (708.1 items 1 and 7; 708.3; 708.4; 708.4.1 R-1 named supporting-construction exception; 708.4.2 base + Ex 1–2), horizontal sleeping-unit separations (711.2.4.3), R-1 suite communicating doors (716.2.6.1 Exception 1), Table 706.4 R-1 group, Table 707.3.10 Group R, Table 705.5 Group R column, and all-occupancy construction checks that lock a hotel. **Omit** unless the gap register opened that use: 705.2 Type VB combustible-projection exception (R-3 and U); 705.3 Exception 2 / Table 705.8 note k (S-2 garage vs **R-2** at 0 m FSD); Table 705.5 note i and Table 705.8 notes d, f, h, i, j (R-3 / Group U); 705.11 Exception 5 (**R-2 and R-3** parapet termination); 708.4.2 Exceptions 3–4 (R-2) and 5 (R-3); mall tenant partitions; I-2/I-3 smoke-compartment walls; Group H specials; bowling/gym sleeper exceptions.
8. Group R draftstopping follows **708.4.2**, not the 718.3 **100 m²** / 718.4 **280 m²** “other than Group R” attic/floor rules.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and design data. |
| **Conditional** | Governs only when the stated feature, use, sprinkler branch, construction type or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 7 points to another section/code/standard, or the project/AHJ basis must be confirmed before use. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 7 source text or an unambiguous table cell. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 7 application | Required project action |
|---|---|---|---|
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor NFPA 13R is assumed | Controls 708.3 / 711.2.4.3 ½-hour sleeping-unit reductions (**903.3.1.1 only**), 708.4 corridor-ceiling and 708.4.2 fireblock/draftstop exceptions (13 or 13R with interstitial sprinklers), Table 705.8 UP,S column (**903.3.1.1 only**), 716.2.2.3 temperature-rise waiver, 717 damper omissions | Fire engineer to lock the Chapter 9 system and record whether 903.3.1.1 or 903.3.1.2 applies; do not assume high-rise NFPA 13 from this chapter |
| Construction type | Unconfirmed | Controls Table 705.5 hours, Table 706.4 Note a (Type II or V fire walls **2 h**), 708.3 Exception 2 / 711.2.4.3 ½-hour path (IIB/IIIB/VB), 708.4.1 supporting-construction waiver, Type I/II combustible limits in 718.5, FRTW balcony story cap | Issue a signed construction-type datum before specifying guest-floor partitions, shafts and exterior walls |
| Fire separation distance | Unconfirmed | Controls Tables 705.2 / 705.5 / 705.8, both-sides vs interior-only rating at **3 m**, projection protection within **1500 mm**, parapets, first-story unlimited-opening exceptions | Dimension FSD to the wall (not the overhang) on every hotel and podium elevation; freeze assumed lot lines for same-lot buildings |
| Fire wall vs fire barrier | Unconfirmed | Fire walls create separate buildings (Table 706.4 **3 h** for R-1, Note a **2 h** in Type II or V). Fire-area walls for Group R are **2 h** (Table 707.3.10). Mixed-use podium may need both | State whether the hotel is a fire-wall building, a fire-area compartment, or a Chapter 5/508 mixed-use strategy — Chapter 7 does not pick the “when” |
| Shaft storey count | Occupied floor stated above 23 m; exact storeys unconfirmed | 713.4: **2 h** shafts connecting **four stories or more** (count basements, not mezzanines), **1 h** if fewer, never less than the floor penetrated, cap **2 h**. High-rise 1 h shaft reduction is **§403.2.1.2 outbound** | Count connected stories including basements; do not import 403 millimetre/hour reductions into this matrix |
| Mixed-use separations | R-1 + R-2 + Group B stated; fire areas unconfirmed | Horizontal mixed-occupancy ratings are **Table 508.4 outbound**; fire-area walls use Table 707.3.10 Group R **2 h**; sleeping-unit sandwiches are 711.2.4.3 | Freeze occupancy by room and fire area; tag every shared wall/floor with all served groups |
| Guestroom vs suite | Transient sleeping units stated; communicating doors unconfirmed | 716.2.6.1 Exception 1 omits closers only on common-wall doors **between R-1 sleeping units**; corridor and guestroom-to-corridor doors still close | Identify every suite communicating door versus corridor door on the door schedule |
| Smoke barriers / AOR / elevator lobby | Unconfirmed | 709 smoke barriers are **1 h**; hotel use is typically 403 / 1009.6.4 / 3006–3008, not I-2/I-3 smoke compartments | Confirm whether high-rise, accessible means of egress or elevator-lobby smoke barriers exist before applying 709/710 |
| SCD / fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Shaft pressurization, smoke control, 909 damper omissions and opening-protective listings cannot be concluded from Chapter 7 alone | Engage the qualified local/fire consultant; align passive-assembly drawings with the fire strategy before design freeze |

## 4. Ratings, tests, identification (703)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 702.1 | Multi-use fire assembly | An assembly serving more than one fire-assembly role shall comply with **all** applicable requirements for each role | Wall or floor that is, for example, load-bearing, incidental-use barrier and corridor partition together | None stated | Direct | Tag every guest-floor wall with every role it serves before selecting a listed assembly | Verified |
| 703.2 | Rating without sprinklers in test | Fire-resistance ratings shall be determined by ASTM E119 or UL 263 **without** automatic sprinklers or other suppression in the test, or by 703.2.2 / 703.2.3 methods | Building elements, components and assemblies | Analytical methods, §721, §722 and §104.11 are named alternatives, not filled here | Direct | Specify listed assemblies; do not take sprinkler “furnace credit” | Verified |
| 703.2.1.1 | Nonsymmetrical interior walls | Interior walls and partitions shall be rated from **both** faces; assigned rating is the shorter duration | Nonsymmetrical interior rated walls | Exterior walls with FSD **greater than 3 m** may be rated from the interior only (see also 705.5) | Direct | Prohibit one-face-only guestroom and corridor partitions | Verified |
| 703.3.1 | Thin noncombustible surfacing | Surfacing **not more than 3.18 mm** thick with flame-spread index **not greater than 50** (ASTM E84 or UL 723) on a noncombustible ASTM E136 / E2652 base is acceptable as noncombustible | Materials required to be noncombustible | Base must itself pass ASTM E136 (or E2652 with E136 acceptance) | Direct | Limit decorative skins on Type I/II shafts and fire walls to the published thickness and FSI | Verified |
| 703.4 | Fire-resistance-rated glazing | ASTM E119 or UL 263 glazing complying with 707 and labelled per Table 716.1(1) is permitted; **W** marking meets wall-assembly criteria | Glazing used as a wall, not a window | Fire-protection-rated window/door marks are separately controlled in 716 | Conditional | Use **W**-labelled glass only where a wall rating is intended | Verified |
| 703.5 | Concealed-space identification | Stencil or signs within **4.5 m** of each wall end and at intervals **not exceeding 9 m**; lettering **not less than 75 mm** high with **minimum 10 mm** stroke, contrasting color | Accessible concealed floor, floor-ceiling or attic space at fire walls, barriers, partitions, smoke barriers/partitions or any wall requiring protected openings | Suggested wording “FIRE AND/OR SMOKE BARRIER—PROTECT ALL OPENINGS,” or other wording | Direct | Show stencil locations on guest-floor ceiling-void and attic details | Verified |
| Table 716.1(1) | Glazing marking legend | **W** = wall (ASTM E119/UL 263); **FC** = floor/ceiling; **OH** = fire window including hose stream; **D / H / T** = door / hose stream / **232°C** temperature rise for **30 min**; **XXX** = minutes | Fire-rated glazing labels | Note a points to Section 2409.1 (outbound) | Direct | Match door/window marks to the wall type; do not treat **T** (**232°C**) as a substitute for the **250°C** code text in 716.2.2.3 | Verified |

## 5. Structural member protection (704)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 704.2 | Column individual encasement | Where a column requires a rating, protect it on **all sides** for the **full height**, including connections, through the ceiling space to the top of the column | Columns required to have fire protection | Pipes, wires and ducts shall not be embedded in required individual encasement (704.8) | Direct | Detail continuous column wrap through guest-floor ceiling voids | Verified |
| 704.3 | Primary-frame individual encasement | Individual encasement for primary members supporting **more than two floors**, or **one floor and roof**, or a wall more than **two stories** | Primary structural frame members with those tributary conditions | Other primary members follow the remainder of 704 | Direct | Identify transfer girders and multi-storey columns on the fire-protection schedule | Verified |
| 704.6 | Attachment cover | Edges of lugs, brackets, rivets and bolt heads may extend to within **25 mm** of the fire-protection surface | Attachments to protected structural members | None stated | Direct | Keep steel fittings inside the published cover | Verified |
| 704.6.1 | Secondary attachment protection | Protect secondary steel attachments with the same material and thickness as the member for **not less than 300 mm**, or the full length if shorter; hollow open-ended attachments protected inside and out | Primary or secondary structural steel that requires fire protection | None stated | Direct | Extend SFRM/board onto hangers and kickers at least **300 mm** | Verified |
| 704.9 | Impact protection | Guard fireproofing to **not less than 1.5 m** above the floor where vehicle or similar impact is expected | Structural members in vehicle or merchandise-impact zones | None stated | Conditional | Protect columns in porte-cochère, loading and parking where impact is expected | Verified |
| 704.11 | Lintel bottom-flange unprotected | Bottom flange of lintels, shelf angles and plates spanning **not more than 2 m** need not be protected, whether or not they are primary frame; bottom flanges **not** part of the structural frame need not be protected **regardless of span** | Lintels and shelf angles over openings | Primary-frame members longer than **2 m** still require flange protection | Conditional | Leave short or non-frame lintel soffits unprotected only within the published span rule | Verified |

## 6. Exterior walls, projections, openings (705)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 705.2 | Projection distance to FSD line | Table 705.2: FSD **0 to less than 600 mm** — projections **not permitted**; **600 to less than 900 mm** — **600 mm** from the FSD line; **900 to less than 1500 mm** — **two-thirds of FSD**; **1500 mm or greater** — **1000 mm** | Horizontal projections measured from the line used to determine FSD (to the wall, not the overhang) | Same-lot buildings treated as one building under Chapter 5 are not limited facing each other | Direct | Set canopy and balcony edges against Table 705.2 using wall-line FSD | Verified |
| 705.2.3 | Close-projection protection | Projections within **1500 mm** of the FSD line shall be noncombustible, **not less than 1-hour**, heavy timber (2304.11), FRTW, or 705.2.3.1 balconies | Projection extends to within **1500 mm** of the FSD line | Type VB combustible projections for **Group R-3 and U** at FSD **≥ 1.5 m** — **omit** for R-1 | Direct | Protect hotel overhangs within **1500 mm** of the lot/assumed line | Verified |
| 705.2.3.1 | Combustible balcony length | Aggregate length of combustible projections **not exceeding 50 percent** of the building perimeter on each floor | Combustible balconies/similar projections other than FRTW | Ex 1: Types I/II, **three stories or less**, FRTW for balconies/porches/decks and non-exit exterior stairs; Ex 2: untreated pickets/rails **limited to 1050 mm** height; Ex 3–4: Types III–V or sprinklers extended onto balconies (length then unlimited) | Conditional | Measure balcony length per hotel floor; high-rise Types I/II cannot use the three-storey FRTW exception | Verified |
| 705.5 | Exterior-wall rating and exposure | Rate exterior walls to the **higher** of Table 601 (outbound) and Table 705.5. FSD **greater than 3 m**: interior exposure only. FSD **≤ 3 m**: **both sides** | Exterior walls | Load-bearing walls also Table 601 (Note a, outbound) | Direct | Dimension FSD per story; specify both-face ratings where FSD is **3 m or less** | Verified |
| Table 705.5 | Group R exterior-wall hours | Group R column (with A, B, E, F-2, I, S-2, U): FSD **X < 1.5 m** — **1 h** (all types); **1.5 ≤ X < 3 m** — **1 h**; **3 ≤ X < 9 m** — **1 h** except Types **IIB and VB = 0 h**; **X ≥ 9 m** — **0 h** | Hotel uses the **Group R** column, not R-3 notes | Note i is **Group R-3** Type IIB/VB at FSD **≥ 1.5 m** — omit; Note g: unlimited unprotected openings → **0 h** nonbearing wall; Note c: open parking | Direct | Enter FSD and construction type into the Group R column; do not use Note i | Verified |
| Table 705.8 | Exterior opening percentages | Per story: FSD **0 to < 0.9 m** — **not permitted**; **0.9 to < 1.5 m** — UP,NS **NP**, UP,S **15%**, P **15%**; **1.5 to < 3 m** — **10% / 25% / 25%**; **3 to < 4.5 m** — **15% / 45% / 45%**; **4.5 to < 6 m** — **25% / 75% / 75%**; **6 to < 7.5 m** — **45% / no limit / no limit**; **7.5 to < 9 m** — **70% / no limit / no limit**; **≥ 9 m** — **no limit** | Exterior wall openings; **UP, S** = building equipped throughout per **903.3.1.1**; 13R uses UP, NS | Notes d, f, h, i, j, k are R-3 / U / R-2 garage — omit; first-story unlimited unprotected (not Group H) if street FSD **> 4.5 m** or unoccupied space **≥ 9 m** with SBC 801 fire lane (705.8.1) | Direct | Calculate opening % per hotel story; keep 13R on the UP, NS column until 903.3.1.1 is locked | Verified |
| 705.8.5 | Vertical opening separation | Openings in adjacent stories within **1.5 m** horizontally, lower opening not **¾-hour** protected: separate **not less than 900 mm** by **1-hour** both-sides spandrel, or **750 mm** **1-hour** flame barrier | Exterior openings stacked on the elevation | Does not apply to buildings **≤ 3 stories**, buildings with 903.3.1.1 or 903.3.1.2 throughout, or open parking | Direct | Check hotel spandrels; high-rise sprinklered buildings may use the 13/13R exception once the system is locked | Verified |
| 705.8.6 | Same-lot vertical exposure | **¾-hour** opening protectives in every opening **less than 4.5 m** vertically above the lower roof where each building’s FSD to the imaginary line is **less than 4.5 m** | Buildings on the same lot | None stated in the charging sentence | Conditional | Protect hotel windows overlooking a lower podium roof within **4.5 m** | Verified |
| 705.11.1 | Parapet construction | Parapet rating equals the supporting wall; noncombustible faces for the uppermost **450 mm**; height **not less than 750 mm** above roof/wall intersection; slope **greater than 2:12 (16.7-percent)** extends to roof height within protected-opening FSD, still **≥ 750 mm** | Required parapets | Ex 2: floor **≤ 100 m²**; Ex 4: Groups **R and U** 1-hour roof framing **1.2 m** / roof openings **1.5 m** (other occupancies **3 m**); Ex 5 is **R-2 and R-3 only** — omit; Ex 6: unprotected openings **≥ 25%** | Conditional | Detail hotel parapets to **750 mm** / **450 mm**; use Group R **1.2 m / 1.5 m** framing/opening offsets, not the R-2/R-3 Class C termination | Verified |

## 7. Fire walls (706)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| Table 706.4 | R-1 fire-wall rating | Occupancy group including **R-1**: **3 hours**. Note a: Type **II or V** construction permitted **2 hours** | Fire wall creating separate buildings; most restrictive occupancy on either side | Note b is Group H (outbound 415.7/415.8) | Conditional | If a fire wall is used at the hotel, specify **3 h** unless both sides are Type II or V (**2 h**) | Verified |
| 706.5 | Horizontal fire-wall extension | Continuous exterior-wall to exterior-wall and extend **not less than 450 mm** beyond the exterior surface | Fire walls | Listed 1-hour exterior-wall / **1.2 m** / sprinklered exceptions in 706.5 | Conditional | Show the **450 mm** exterior return on fire-wall plans | Verified |
| 706.6 | Vertical fire-wall extension | Extend **not less than 750 mm** above both adjacent roofs | Fire walls | Sloped-roof 2:12 rule: wall height = roof at **1200 mm** plus **750 mm**; stepped buildings **750 mm** / **4.5 m** with a **3 m** rated-lower-roof exception | Conditional | Carry the fire wall **750 mm** above hotel and podium roofs | Verified |
| 706.8 | Fire-wall openings | Each opening **not more than 15 m²**; aggregate width **not more than 25 percent** of the wall length | Openings in fire walls (not lot-line party walls) | The **15 m²** cap drops where both sides have 903.3.1 sprinklers as stated; party walls: **no openings** (706.1.1) | Conditional | Size fire-wall doors against **15 m²** and **25%** | Verified |
| 706.7 | Combustible members in fire wall | **Not less than 100 mm** between embedded ends of combustible members | Combustible framing entering a fire wall | None stated | Conditional | Keep timber embeds **100 mm** apart inside the wall | Verified |

## 8. Fire barriers and fire areas (707)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| Table 707.3.10 | Group R fire-area wall | Fire barrier or horizontal assembly between fire areas: Group **R** (with A, B, E, F-2, H-4, H-5, I, M, S-2) **2 hours** | Separating a single occupancy into fire areas, or as charged by 707.3.10 | Group U is **1 h**; H-1/H-2 **4 h**; F-1/H-3/S-1 **3 h** — not the hotel fire-area basis | Direct | Specify **2 h** fire-area walls/floors for hotel fire areas; mixed-occupancy hours remain Table 508.4 outbound | Verified |
| 707.6 | Fire-barrier openings | Aggregate openings **not more than 25 percent** of the length of the wall, and each opening **not more than 15 m²** | Openings in fire barriers | Ex 1: **15 m²** unlimited where **903.3.1.1** throughout on both sides | Direct | Check stair, shaft and incidental-use doors against **25% / 15 m²** | Verified |
| 707.5.1 | Incidental-use supporting construction | Supporting construction for **1-hour** incidental-use barriers is waived in Types **IIB, IIIB and VB** | 1-hour incidental-use fire barriers | Other construction types: support equals the barrier | Conditional | Confirm construction type before omitting support ratings under hotel incidental rooms | Verified |
| 707.7.1 | Exit-enclosure penetrations | Penetrations into exit-access/interior-exit stairs/ramps and exit passageways only where 1019, 1023.5 and 1024.6 permit | Services through exit fire barriers | Outbound Chapter 10 lists the permitted items | External verification | Do not run guest-floor services through exit enclosures except the named Chapter 10 items | Verified |

## 9. Fire partitions — sleeping units and corridors (708)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 708.1 | Sleeping-unit fire partitions | Walls required by 420.2 for Group R, and walls separating dwelling and sleeping units in Groups **R-1 and R-2** (708.1 items 1 and 7), shall be fire partitions | Guestroom-to-guestroom and 420.2 separations | Corridor walls as required by 1020.3; elevator lobby 3006.3 — both outbound for the “when” | Direct | Draw 1-hour (or ½-hour where Exception 2 applies) partitions between hotel sleeping units | Verified |
| 708.3 | Fire-partition rating | Fire partitions **not less than 1 hour** | Fire partitions including sleeping-unit and corridor walls | Ex 1: corridor **½ hour** where Table 1020.2 permits (outbound); Ex 2: dwelling/sleeping-unit separations **½ hour** in Types **IIB, IIIB and VB** with **903.3.1.1 throughout** — **not** 903.3.1.2 | Direct | Default guestroom demising walls to **1 h**; use **½ h** only on IIB/IIIB/VB **and** NFPA 13 | Verified |
| 708.4 | Fire-partition continuity | Extend from the floor below to the underside of sheathing/deck/slab, **or** to a floor/roof assembly rated **not less than** the partition | Fire partitions | Ex 1: need not enter a crawl space where the floor above is **1 hour**; Ex 2: corridor wall may stop at a lower corridor-ceiling membrane if room-side membrane goes to deck **or** the building has 903.3.1.1 **or** 903.3.1.2 **including sprinklers in the interstitial space**; Ex 3: corridor “tunnel” ceiling built as the wall; Ex 4 is mall tenants — omit | Direct | Carry sleeping-unit walls to deck unless a named corridor-ceiling exception is detailed with interstitial sprinklers | Verified |
| 708.4.1 | Supporting construction | Support rating **equal to or greater than** the fire partition | Fire partitions | Types **IIB, IIIB and VB**: waiver includes partitions separating dwelling/sleeping units, corridor walls, and partitions separating dwelling and sleeping units **from Group R-1 and R-2** | Conditional | In unprotected types, do not add a floor rating solely to support guestroom partitions; still rate the 711 sandwich | Verified |
| 708.4.2 | Combustible concealed space | Where combustible fire partitions do not reach the deck, provide fireblocking (718.2.1) **or** draftstopping (718.3.1 floors / 718.4.1 attics) in line with the partition | Combustible construction; partition stops short of the deck | Ex 1: 903.3.1.1 throughout, **or** 903.3.1.2 with interstitial protection as required for 903.3.1.1; Ex 2: corridor walls that also separate sleeping/dwelling units — draftstop **above one corridor wall only**; **omit Ex 3–4 (R-2) and Ex 5 (R-3)** | Direct | Fireblock/draftstop above hotel partitions unless the sprinkler exception is locked; do not use R-2 **280 m²** / four-unit attic rules | Verified |
| 708.6–708.9 | Partition openings and services | Openings → 716; penetrations → 714; joints → 715; ducts → 717 | Fire partitions | Corridor doors also need smoke/draft control (716.2.2.1) | Direct | Cross-reference door, firestop and damper schedules to the partition rating | Verified |

## 10. Smoke barriers and smoke partitions (709–710)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 709.3 | Smoke-barrier rating | Smoke barriers **1 hour** | Vertical and horizontal smoke barriers | Group I-3 **2.5 mm** steel exception — omit | Conditional | If 403 / 1009.6.4 / 3006–3008 requires a smoke barrier, specify **1 h** | Verified |
| 709.4 | Smoke-barrier continuity | Continuous through concealed and interstitial spaces to the deck; supporting construction rated except Types IIB, IIIB, VB | Smoke barriers | Interstitial spaces with equivalent ceiling/exterior membranes; AOR/elevator-lobby walls may terminate at a **1-hour** fire barrier, another smoke barrier or an outside wall (709.4.2) | Conditional | Carry hotel smoke barriers through ceiling voids | Verified |
| 710.5.2.2 | Smoke-partition door leakage | Air leakage **not exceeding 0.015 m³/s per m²** of door opening at **25 Pa**, ambient and elevated temperature (UL 1784); install per NFPA 105 | Doors in smoke partitions where required elsewhere | Louvers prohibited (710.5.2.1) | Conditional | Specify **S**-labelled smoke doors at smoke partitions | Verified |
| 716.2.2.1.1 | Corridor/smoke-barrier door leakage | Air leakage **not exceeding 15 L/s per m²** of door opening at **25 Pa**; louvers prohibited; terminated stops prohibited where 405.4.3 / 3006.3(3) / 3007.6.3 / 3008.6.3 apply | Fire doors in corridors and smoke barriers | Viewport exception in 716.2.2.1 | Direct | Schedule corridor and smoke-barrier doors to the **15 L/s·m² at 25 Pa** leakage | Verified |

## 11. Horizontal assemblies / guest-floor sandwiches (711)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 711.2.4.3 | Sleeping-unit floor rating | Horizontal assemblies serving as dwelling/sleeping-unit separations per 420.3: **not less than 1 hour** | Guest-floor sandwiches between sleeping units | **½ hour** in Types **IIB, IIIB and VB** with **903.3.1.1 throughout** — not 13R | Direct | Rate hotel floor assemblies between units **1 h** unless the IIB/IIIB/VB + NFPA 13 exception is proven | Verified |
| 711.2.4.1 | Mixed-occupancy floor | Rating **not less than** Section 508.4 for the occupancies separated | Horizontal assembly between mixed occupancies (hotel vs podium) | Hours are Table 508.4 outbound | External verification | Name the 508.4 dependency; do not fill mixed-use hours from this chapter | Verified |
| 711.2.4.2 | Fire-area floor | Rating **not less than** Table 707.3.10 | Horizontal assembly splitting one occupancy into fire areas | Group R **2 h** per Table 707.3.10 | Conditional | If hotel fire areas are stacked, use the **2 h** fire-area rating | Verified |
| 711.2.5 | Lay-in ceiling hold-downs | Where panel weight will not resist **48 Pa** upward force, install wire or approved hold-downs | Lay-in panels in rated floor/roof ceilings | None stated | Direct | Specify hold-downs on lightweight guest-floor ceiling tiles | Verified |

## 12. Vertical openings and shafts (712–713)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 712.1.9 | Two-story opening | Permitted if it connects **not more than two stories**, is not concealed, does **not** open to a corridor in **Group I and R**, is not open to a corridor on nonsprinklered floors, and is shaft-separated from other floor openings | Vertical opening not otherwise listed in 712 | Groups I-2 and I-3 excluded from this permission | Direct | Do not open a two-story void to a hotel corridor | Verified |
| 712.1.3.2 | Escalator shutters | Noncombustible shutters **not less than 1.5 hours**; speed **not more than 150 mm/s**; smoke-detector close; sensitive leading edge | Escalator openings in a building with **903.3.1.1** throughout (712.1.3) | Draft-curtain option in 712.1.3.1 is a separate branch | Conditional | If a hotel escalator uses shutters, specify **1.5 h** and **150 mm/s** after NFPA 13 is locked | Verified |
| 713.4 | Shaft fire-resistance | **Not less than 2 hours** connecting **four stories or more**; **not less than 1 hour** connecting fewer; include basements, exclude mezzanines; **not less than** the floor penetrated, **need not exceed 2 hours**; both-sides exposure (703.2.1.1) | Shaft enclosures | High-rise reduction to 1 hour below **128 m** is **§403.2.1.2 outbound** — do not adopt here | Direct | Count connected stories including basements; default high-rise guest shafts to **2 h** until 403 is confirmed | Verified |
| 713.13.3 | Chute access room | Access openings in rooms enclosed by **not less than 1-hour** fire barriers/horizontal assemblies; opening protectives **not less than ¾ hour**; smoke-activated closing; room must allow the room door to latch with the chute panel in any position | Waste, recycle or linen chute access | Chute doors shall not open to corridors; chutes within a single dwelling unit excepted (713.13) | Direct | Provide 1-hour chute rooms on hotel floors with **¾-hour** doors | Verified |
| 713.13.4 | Chute discharge room | Enclosed to **not less than** the shaft rating; opening protectives equal to the shaft; smoke-activated closing | Chute discharge | Waste chutes shall not terminate in an incinerator room; non-chute linen rooms → Table 509.1 outbound | Direct | Match discharge-room rating to the chute shaft | Verified |

## 13. Penetrations and joints (714–715)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 714.4.1.2 | Wall through-penetration F rating | ASTM E814 or UL 1479 with **minimum 2.49 Pa** positive pressure; **F rating not less than** the wall rating | Through penetrations of fire walls, barriers, partitions and smoke-barrier walls | Concrete/masonry annular-space alternatives where listed | Direct | Require F-rated firestops equal to guest-floor wall hours | Verified |
| 714.4.2 | Steel electrical boxes | Steel boxes **not exceeding 0.01 m²**; aggregate **not exceeding 0.065 m²** per **10 m²** of wall; annular space **not exceeding 3.2 mm**; opposite-side boxes separated by **not less than 600 mm** in noncommunicating stud cavities, or by cavity depth, fireblocking, putty pads or listing | Membrane penetrations of walls **not more than 2 hours** by steel electrical boxes | Listed boxes of any material per listing; sprinkler escutcheons | Direct | Offset guestroom boxes **600 mm** or use listed putty pads / fireblocking | Verified |
| 714.5.1.2 | Floor T rating | Through-penetration firestop **T rating not less than 1 hour** and **not less than** the floor rating, tested at the stated pressure | Through penetrations of rated horizontal assemblies | Listed exceptions for noncombustible items, sprinklers, cast-in items | Direct | Specify T-rated firestops at guest-floor penetrations | Verified |
| 714.5.4 | Smoke-barrier L rating | At **75 Pa**, **not exceeding 1.5 m³/min per m²** of opening, **or** total **25 L/s** per **9 m²** of wall or floor area | Penetrations in smoke barriers | None stated | Conditional | Where smoke barriers exist, require L-rated firestops | Verified |
| 714.6.1–714.6.2 | Nonrated floor penetrations | Noncombustible items connecting **not more than five stories**, or combustible/any items connecting **not more than two stories**, with annular space filled to resist flame and products of combustion | Penetrations of nonrated floors | Shaft enclosure (713) remains the default | Conditional | Limit unrated risers to the published story counts | Verified |
| 715.3 Ex 9–715.3.1 | Control joints and exterior test face | Control joints **not exceeding 16 mm** tested with ASTM E119 or UL 263 need not be fire-resistant joint systems; other joints require ASTM E1966 or UL 2079 systems. Exterior-wall joints with FSD **greater than 3000 mm** are tested for interior exposure only | Joints in or between rated assemblies | Other 715.3 exceptions (dwelling-unit, shafts, atria, parking ramps, unprotected-opening walls, roofs) | Direct | Schedule head-of-wall joints equal to the wall rating; use interior-only tests only where FSD **> 3000 mm** | Verified |
| 715.8 | Smoke-barrier joints | L rating **not exceeding 7.75 L/s per linear metre** of joint at **75 Pa**, ambient and elevated temperature (UL 2079) | Joints in smoke barriers and perimeter voids at horizontal smoke barriers | None stated | Conditional | Specify L-rated joint systems on smoke barriers | Verified |

## 14. Opening protectives, including R-1 suite communicating doors (716)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 716.2.2.1 | Corridor and smoke-barrier doors | Minimum **20-minute** fire-protection rating, tested **without** the hose stream test | Fire doors in corridor walls or smoke barriers per Table 716.1(2) | Viewport: hole **not larger than 25 mm**, glass **not less than 6 mm**, metal holder that will not melt at **927°C**; I-2 and I-3 exceptions omit | Direct | Specify **20-minute** smoke/draft corridor doors; allow the published viewport | Verified |
| 716.2.2.2 | Other 0.5-hour partition doors | **20-minute** doors in **0.5-hour** fire partitions, tested **with** the hose stream | Sleeping-unit doors where the wall is 0.5 hour | 1-hour sleeping-unit door hours are in Table 716.1(2) — unread cells not adopted | Conditional | Use hose-stream **20-minute** doors only on ½-hour guestroom partitions | Verified |
| Table 716.1(2) | Fire wall/barrier door hours | Readable first block: **4 h** wall → **3 h** door (D-H-W-240); **3 h** → **3 h** (D-H-W-180); **2 h** → **1½ h** with vision **64,500 mm²**. Remainder of the table body is repeated/garbled | Fire walls and fire barriers rated **greater than 1 hour** | Double fire walls / NFPA 221 notes; unread corridor and 1-hour partition door-hour cells — **no value adopted** | Conditional | Use only the readable fire-wall/barrier rows; verify remaining door hours against a clean table | Verify source |
| Table 716.1(2) cont. | Smoke-barrier door hour | Continued table: smoke barriers **1 h** wall → **⅓ h** door (D-20) | Smoke-barrier openings | Exterior-wall rows in the same continuation are flattened | Conditional | If smoke barriers are used, adopt **⅓ h** only after confirming the continued table against a clean print | Verify source |
| Table 716.1(3) | Fire-window ratings | Fire partitions **0.5 h** wall → **⅓ h** window (OH-20 or W-30); smoke barriers **1 h** → **¾ h** (OH-45 or W-60); fire walls **NP** except ASTM E119/UL 263 **W** glazing | Interior fire windows | Energy-storage fire barriers: fire-protection-rated glazing not permitted (SBC 801 §1207 outbound) | Conditional | Size corridor/partition glazing to the partition hour | Verified |
| 716.2.2.3 | Exit-door temperature rise | Maximum transmitted temperature rise **not more than 250°C** above ambient at **30 minutes** | Fire doors in interior exit stairways, ramps and exit passageways | Not required where 903.3.1.1 **or** 903.3.1.2 throughout. Use the **code** **250°C**, not commentary **232°C** | Direct | Specify temperature-rise exit doors unless a qualifying sprinkler system is locked | Verified |
| 716.2.2.3.1 | Exit-door glazing | Fire-protection-rated glazing **exceeding 0.065 m²** is **not permitted**; fire-resistance-rated glazing may exceed **0.065 m²** if it meets the temperature-rise test | Glazing in 716.2.2.3 doors | None stated | Direct | Keep protection-rated vision panels **≤ 0.065 m²** in exit doors | Verified |
| 716.2.6.1 Ex 1 | R-1 suite communicating doors | Fire doors in **common walls separating sleeping units in Group R-1** may omit automatic- or self-closing devices | Communicating doors between adjacent hotel sleeping units | Corridor doors and guestroom-to-corridor doors still require closers; elevator recall exception is unrelated | Direct | Allow non-closing suite interconnects only; keep closers on every corridor door | Verified |
| 716.2.6.6 | Smoke-activated closing delay | Automatic-closing doors: **not more than a 10-second** delay after smoke-detector actuation | Hold-open fire doors in incidental-use walls, fire walls, barriers, partitions, smoke barriers/partitions, shafts and chutes | Loss of power shall also close the door | Direct | Set hold-open release to **≤ 10 s** on hotel corridor and shaft doors | Verified |
| 716.3.2.1.2–716.3.3.1 | Fire-window area and mullions | Fire-protection-rated window glazing **not exceeding 25 percent** of the area of a common wall with any room; metal mullions **exceeding 3600 mm** nominal height shall have the same fire-resistance rating as the wall | Interior fire windows | Fire-resistance-rated **W** glazing follows 716.1.2.3, not this area cap | Direct | Limit corridor sidelights to **25%** of the common wall; rate tall mullions as the wall | Verified |

## 15. Ducts and dampers (717)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 717.3.1 | Corridor damper velocity | Corridor dampers shall close under **0.76 m/s** velocity across the face during the UL 555 fire-exposure test | Corridor dampers (UL 555 and UL 555S) | Commentary 150 fpm is not used | Direct | Specify corridor dampers listed at **0.76 m/s** | Verified |
| Table 717.3.2.1 | Fire-damper hours | Assemblies **less than 3-hour**: damper **1.5 h**. Assemblies **3-hour or greater**: damper **3 h** | Fire dampers | Combination fire/smoke dampers take both this table and 717.3.2.2 | Direct | Match damper hours to shaft and fire-barrier ratings | Verified |
| 717.3.2.2 | Smoke-damper class | Leakage Class **I or II**; elevated temperature **not less than 121°C** | Smoke dampers | Combination dampers also need Table 717.3.2.1 hours | Direct | Specify Class I/II smoke dampers at **≥ 121°C** | Verified |
| 717.3.2.4 | Corridor damper ratings | **1-hour** fire-resistance rating **and** Class I or II leakage | Corridor dampers | Used where 708.4 Exception 3 tunnel ceilings are penetrated | Conditional | Rate corridor dampers **1 h** plus leakage class | Verified |
| 717.3.3.1 | Fire-damper actuation | Actuate at approximately **10°C** above normal, **not less than 71°C**; smoke-control systems **not more than 177°C** | Fire dampers | Listing governs exact devices | Direct | Coordinate fusible-link temperatures with the HVAC operating range | Verified |
| 717.4.1–717.4.2 | Damper access and labels | Access door **not less than 300 mm** square (or a removable duct section); access points labelled with letters **not less than 12.5 mm** high | Fire and smoke dampers | Restricted-access dampers may use remote inspection per NFPA 80/105 | Direct | Provide **300 mm** access and **12.5 mm** labels at every hotel-floor damper | Verified |
| 717.5.3 Ex 1.1 | Shaft fire-damper subduct | Steel exhaust subducts **not less than 0.47 mm** wall, extending **not less than 550 mm** vertically, with continuously powered exhaust (909.11) | Shaft duct penetrations | Other Ex 1 items: tested as the assembly; smoke-control interference; parking-garage shafts **2 h** from other shafts | Conditional | If subducts are used, detail **550 mm / 0.47 mm** and continuous fan power | Verified |
| 717.5.3 Ex 2 | Group B and R smoke-damper omission | In Groups **B and R** with **903.3.1.1 throughout**, smoke dampers may be omitted at shafts where kitchen/dryer/bath/toilet exhaust uses **0.47 mm** steel subducts extending **not less than 550 mm**, with continuously powered exhaust | Hotel (Group R) and office (Group B) exhaust shafts | **903.3.1.1 only** — not 13R; fire dampers still need a separate exception | Conditional | Use this omission only after NFPA 13 is locked; still address fire dampers | Verified |
| 717.5.4 Ex 3 | Fire-partition duct without damper | Duct **not exceeding 0.06 m²**, steel **not less than 0.55 mm**, no corridor-to-room openings, above ceiling, no wall register; **300 mm × 1.5 mm** steel sleeve with **40 × 40 × 1.5 mm** angles and **M5** screws; mineral-wool annular fill | Fire-partition penetrations other than Group H | Ex 1: corridor walls with 903.3.1.1 or 903.3.1.2 and through-penetration firestop; Ex 4: 1-hour or less partitions, 13 or 13R, steel **0.47 mm** fully ducted | Conditional | Prefer listed fire dampers unless every Ex 3 dimension is detailed | Verified |
| 717.6.1 Ex | Three-floor sleeping-unit duct | Duct may penetrate **three floors or less** without a fire damper at each floor if it is in a wall cavity, steel **0.47 mm**, opens to **only one** dwelling or sleeping unit, continuous to exterior, **not exceeding 100 mm** nominal diameter, total **not exceeding 0.065 m² per 9 m²**, annular space tested at **2.5 Pa**, ceiling grilles have radiation dampers | Vertical toilet/bath exhaust from a single guestroom | Groups I-2 and I-3 excluded from the two-story damper permission | Conditional | Limit in-wall guestroom exhaust to **100 mm** and one unit | Verified |
| 717.7 | Flexible ducts | Flexible ducts shall **not** pass through any fire-resistance-rated assembly; flexible connectors shall **not** pass through any wall, floor or ceiling | HVAC flexible duct/connectors | Connectors may remain within the room/ceiling as otherwise permitted | Direct | Stop flex at the room side of rated hotel walls and floors | Verified |

## 16. Concealed spaces (718)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 718.2.1.2–718.2.2 | Horizontal fireblocking | Fireblocking in concealed stud/furred walls vertically at ceiling and floor levels and horizontally at intervals **not exceeding 3000 mm**; unfaced fiberglass batt fireblocking shall fill the cavity to a **minimum 400 mm** vertical height | Combustible concealed wall spaces | Mineral-wool/fiber batts permitted for the **3000 mm** horizontal fireblocking in parallel/staggered stud walls | Direct | Fireblock combustible guest-floor walls at **3000 mm**; pack unfaced FG **400 mm** deep | Verified |
| 718.2.6 | Exterior-cladding fireblock | Fireblock at **not more than 6000 mm** vertically; each pocket **not exceeding 9 m²**; noncontinuous sections **not less than 100 mm** apart | Combustible exterior wall coverings | Listed exceptions for noncombustible framing/siding and NFPA 285 | Conditional | Compartment hotel rainscreen voids to **9 m² / 6000 mm** | Verified |
| 718.2.7 | Sleeper pockets | Fill or fireblock sleeper spaces so open areas **do not exceed 9 m²**; fill solidly under permanent partitions | Wood sleepers on masonry/concrete rated floors | Gym slab-on-grade and bowling-lane exceptions — omit unless those uses exist | Conditional | Limit raised-floor voids in hotel public floors to **9 m²** | Verified |
| 718.3–718.4 | Group R draftstopping path | Draftstopping in floors and attics **where required by 708.4.2**. The **100 m²** floor and **280 m²** attic limits apply **in other than Group R** | Combustible concealed floors and attics | 903.3.1.1 exception to the non-R area limits; Group R uses 708.4.2 Ex 1–2 only | Direct | Do **not** apply 100 m² / 280 m² attic rules to the hotel; follow 708.4.2 | Verified |
| 718.5 | Type I/II concealed combustibles | Combustible materials **not permitted** in concealed spaces of Type I or II construction | Type I or II buildings | Named exceptions: §603, plenums (SBC 501), Class A finish, piping in partitions/shafts, SBC 701 piping in ceilings — outbound | Direct | Keep guest-floor ceiling voids free of unlisted combustibles | Verified |

## 17. Insulation flame and smoke (720)

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 720.2 | Concealed insulation indices | Flame-spread index **not more than 25** and smoke-developed index **not more than 450** | Insulation concealed as installed | Cellulosic loose-fill: FSI waived, SDI still **≤ 450** (CAN/ULC S102.2); plenums → SBC 501 | Direct | Specify FSI **25** / SDI **450** insulation in guest-floor voids | Verified |
| 720.3 | Exposed insulation indices | Exposed insulation: FSI **not more than 25**, SDI **not more than 450** | Insulation exposed as installed | Same cellulosic branch as 720.2 | Direct | Keep exposed soffit insulation within **25 / 450** | Verified |
| 720.4 | Attic-floor critical radiant flux | Attic floor insulation exposed as installed: critical radiant flux **not less than 1200 W/m²** (ASTM E970) | Insulation used as an attic floor | None stated | Conditional | If attic flooring insulation is used, require CRF **≥ 1200 W/m²** | Verified |

## 18. Project-use controls

1. **Verified** rows may be used for design coordination once the trigger (FSD, construction type, sprinkler branch, storey count) is confirmed on the drawings.
2. **Verify source** rows are not design-release values. Resolve them against a clean published table before issuing for construction.
3. **Conditional** rows apply only when the named feature exists (fire wall, smoke barrier, chute, suite interconnect, Type IIB/IIIB/VB, 903.3.1.1).
4. **External verification** rows name an outbound code. Do not fill Table 601, 508.4, 509.1, 1020.2, 403 or Chapter 9 numbers from this matrix.
5. Show **903.3.1.1** and **903.3.1.2** as branches until the fire-protection basis is locked. Do not treat 13R as the Table 705.8 UP, S column or as the 708.3 / 711.2.4.3 ½-hour sleeping-unit reduction.
6. Commentary numbers (viewport occupancy examples, 232°C unexposed rise, 150 fpm corridor-damper commentary, example FSD percentages) stay out of requirement cells.

## 19. Coverage summary

- **Inventory scope:** numbered Chapter 7 code paragraphs, exceptions, list items, table cells and footnotes in the Source extract. Commentary, figures-as-examples, commentary calculations and CS.md text excluded.
- **Total independently checkable numeric records:** **398**
- **Verified:** **310**
- **Verify source:** **88**

| Top-level section | Total | Verified | Verify source |
|---|---|---|---|
| 701–702 | 0 | 0 | 0 |
| 703 | 8 | 8 | 0 |
| 704 | 18 | 18 | 0 |
| 705 + Tables 705.2 / 705.5 / 705.8 | 72 | 54 | 18 |
| 706 + Table 706.4 | 24 | 22 | 2 |
| 707 + Table 707.3.10 | 14 | 12 | 2 |
| 708 | 12 | 12 | 0 |
| 709 | 10 | 8 | 2 |
| 710 | 6 | 6 | 0 |
| 711 | 8 | 8 | 0 |
| 712 | 14 | 14 | 0 |
| 713 | 16 | 16 | 0 |
| 714 | 32 | 30 | 2 |
| 715 | 8 | 8 | 0 |
| 716 + Tables 716.1(1)–(3) | 58 | 22 | 36 |
| 717 + Table 717.3.2.1 | 36 | 34 | 2 |
| 718 | 20 | 18 | 2 |
| 719 | 6 | 6 | 0 |
| 720 | 6 | 6 | 0 |
| 721–722 charging text + table objects | 30 | 8 | 22 |
| **Chapter 7 total** | **398** | **310** | **88** |

§721 prescribed-assembly tables and §722 calculated-resistance tables are OCR-destroyed in the Source extract (repeated tokens, impossible hour sequences). They are counted as table-level Verify source holds. Cells were not adopted and were not reconstructed from IBC memory or CS.md.

## 20. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 705.5 occupancy-column rowspans | Flattened HTML; Group R column used only where the **3-2-1 / 2-1-1 / 1-0-0 / 0-0-0** triplets are unambiguous | Remaining type-of-construction footnotes and any cell that cannot be mapped to Group R: **no value adopted**. Note i is R-3 — omitted, not reconstructed |
| Table 705.8 notes and mixed-opening Equation 7-2 | Concatenated protection columns; UP,S / P percentages used where tokens are readable | Unreadable footnote attachments and mixed-opening calculation factors: verify against a clean table. Notes d, f, h, i, j, k omitted for R-1 |
| Table 706.4 concatenated hours | Token `A, B, E, H-4, I, R-1, R-2, U3ab3…` — R-1 **3 h** and Note a **2 h** (Type II or V) read as published | If a later clean print splits the first-group hour from Note a/b, re-verify before stamping fire-wall hours |
| Table 707.3.10 concatenated hours | Group R **2 h** read from `A, B, E, F-2, H-4, H-5, I, M, R, S-22` | Confirm against a clean table if fire-area walls are used for mixed groups |
| Table 716.1(2) body after first rating block | Badly repeated/garbled after fire wall/barrier **> 1 h** rows; unread door-hour cells for corridors, 1-hour partitions and many exterior-wall combinations | **No value adopted** for unread cells. Do not fill ⅓-hour corridor / ¾-hour sleeping-unit doors from commentary or CS.md |
| Table 716.1(2) continued (exterior walls / smoke barriers) | Flattened continuation; smoke-barrier **1 h → ⅓ h (D-20)** is readable but adjoining exterior-wall rows are concatenated | Treat continued exterior-wall door hours as Verify source until a clean table is used |
| Table 716.1(3) fire-barrier / atrium rows | Interior-wall NP / ¾-hour atrium rows are rowspan-flattened | Fire-partition **0.5 h → ⅓ h** and smoke-barrier **1 h → ¾ h** used; other rows verify against a clean table |
| 716.2.2.3 vs Table 716.1(1) **T** mark | Code paragraph: **250°C** at 30 min. Table 716.1(1) **T** mark: **232°C**. Commentary also 232°C | Project-use uses the **code paragraph 250°C**. Do not substitute the table/commentary 232°C as the charging limit |
| Tables 721.* and 722.* (prescribed and calculated resistance) | OCR-destroyed: repeated “1 hour” strings, impossible 100+ hour sequences, garbled thicknesses | Method tables only. Do not specify concrete/masonry/wood ratings from this extract; use listed assemblies or a clean 721/722 print |
| Equation 7-2 mixed openings; Equation 7-3 / 7-4 calculated walls | Formulae present in code; supporting tables/figures garbled or commentary examples excluded | Name the equations; do not adopt commentary worked examples (e.g. sandwich-panel 3-hour check) |
