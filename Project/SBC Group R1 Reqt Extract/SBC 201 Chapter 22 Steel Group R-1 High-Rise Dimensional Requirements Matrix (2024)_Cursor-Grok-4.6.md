# SBC 201 Chapter 22 Steel — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 22 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–10 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 22, source file `Reference\SBC 201 2024\source_reference\Chapter_22 — STEEL.txt`. Twin OCR `source_reference\Source\Chapter_22 — STEEL.txt` was compared for page-split continuations (same code text; page stamps `1639` vs `1677`).
- **Extraction audit:** Internal inventory: **5** independently checkable numeric records (**5** Verified, **0** Verify source). One OCR table-number hold on 2205.2.2 Item 1 is listed in the register and is not a design-release cite.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from SBC 306, SBC 308, SBC 309, SBC 304, SBC 301 (including Tables 12.2-1 and 15.4-1), AISC 341, AISC 358, AISI S202, AISI S230, AISI S240, AISI S400, SJI 100, SJI 200, ASCE 8, ASCE 19, RMI ANSI/MH 16.1, RMI ANSI/MH 16.3, ANSI/SDI-NC1.0, ANSI/SDI-RD1.0, SDI-C, Chapter 17, commentary (including the 10.5 m CFS-SBMF height, R = 3, 2.4 m rack restatement, and bibliography years), or the chapter summary. Where Chapter 22 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 22 does not name Group R-1, R-2 or R-3.
2. The mixed-use podium with Group R-2 and Group B is a project statement. Steel identification, protection, connections and design standards apply to the construction system used, not per occupancy label.
3. The exact AHJ/permit pathway, project stage, seismic design category, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Whether the hotel’s primary frame is structural steel, composite steel-concrete, or concrete with incidental steel is unconfirmed. 2205.1 charges structural steel elements; 2206.1 charges composite systems; 2210–2211 charge cold-formed members and light-frame.
5. Automatic sprinkler protection is not selected. Chapter 22 has no sprinkler branch.
6. **2211.1.2** (AISI S230 for detached one- and two-family dwellings and townhouses **≤ three** stories), **2208.1** (steel cables / ASCE 19) and **2209.2** (cantilevered storage racks / RMI ANSI/MH 16.3) are omitted from project-use tables as not typical for this high-rise hotel basis.
7. Commentary millimetres and coefficients are not adopted as requirement cells.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed steel use and geometry. |
| **Conditional** | Governs only when the stated feature, seismic category, or construction method exists. |
| **Not typical** | Unrelated occupancy-only or unrelated-system rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 22 points to another section, code or standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 22 source text. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 22 application | Required project action |
|---|---|---|---|
| Structural system | Unconfirmed structural steel / composite / concrete with incidental steel | 2205, 2206, 2210 and 2211 each apply only to the member family used | Lock the hotel frame, floor deck and partition system on the structural notes before applying those sections |
| Seismic design category | Unconfirmed | 2205.2.1.1 / 2205.2.1.2, 2205.2.2, 2210.2 and 2211.1.1.1 / 2211.1.1.2 branch on SDC and on whether an R from SBC 301 Table 12.2-1 is used | Freeze SDC and the Table 12.2-1 system with the structural engineer; do not import R values from SBC 301 here |
| Floor / roof spanning | Unconfirmed joists vs composite deck vs CFS trusses | 2207 (SJI), 2210.1.1 (SDI decks) and 2211.1.3 (CFS trusses) are mutually exclusive construction paths | State OWSJ, composite slab on deck, or CFS trusses on the typical floor/roof type |
| CFS interior framing | Unconfirmed nonstructural studs / light-frame walls | 2211.2 and 2211.1 apply only if CFS light-frame or nonstructural members are used | Flag guestroom and corridor stud walls on the partition spec if they are CFS |
| Back-of-house storage racks | Not selected; possible in BOH stores | 2209.1 and 2209.3 apply only if steel storage racks are installed; **2400 mm** certificate is SDC D–F | Confirm whether BOH uses steel pallet racks; if yes, apply Section 8 |
| Steel cables / cantilevered racks / AISI S230 dwellings | Not selected | 2208.1, 2209.2 and 2211.1.2 are omitted as not typical | Reopen those clauses only if tensile cables, cantilevered racks, or a ≤3-storey dwelling/townhouse annex is added |
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | Chapter 22 has no sprinkler-named branch | Do not treat a Chapter 9 selection as changing 2201.1–2211.2 |
| Mixed use / high-rise | R-1 hotel with R-2 and Group B podium; occupied floor stated **> 23 m** | Chapter 22 does not name occupancy groups or a high-rise height table | Apply the construction-system clauses to hotel steel; do not invent an occupancy waiver |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Steel fire protection ratings live in Chapter 7, not here; seismic detailing cannot be concluded from Chapter 22 alone | Align SBC 306/308/309 design, Chapter 7 ratings, Chapter 17 SI, SBPS and SCD comments before fabrication |

## 4. Scope, identification, protection and connections

Companion millimetres, coating thicknesses, weld sizes and bolt diameters are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2201.1 | Chapter steel scope | This chapter governs the quality, design, fabrication and erection of steel construction | Steel construction in the hotel | None stated | Direct | List Chapter 22 on the structural code sheet for steel quality, design, fabrication and erection | Verified |
| 2202.1 | Steel member identification | Structural steel identification per **SBC 306**; cold-formed members per **SBC 308**; cold-formed light-frame also **SBC 309** as applicable; other structural load-carrying steel identified to the ordered ASTM grade, or tested where the grade is not readily identifiable | Steel furnished for structural load-carrying purposes | Unmarked steel shall be tested to verify conformity | External verification | Put identification standards on the steel spec and test any unmarked structural steel before erection; do not import SBC 306/308/309 mark rules here | Verified |
| 2203.1 | Steel corrosion protection | Painting of structural steel elements per **SBC 306**; painting of open-web steel joists and joist girders per **SJI 100** and **SJI 200**; cold-formed members protected against corrosion per **SBC 308**; cold-formed light-frame per **SBC 309** as applicable | Steel specified to be painted or requiring corrosion protection | None stated | External verification | Assign painting and corrosion protection by member family on the coating spec; do not import coating thicknesses from the named standards here | Verified |
| 2204.1 | Welding design and inspection | Welding design, workmanship, technique and personnel qualification shall follow the specifications listed in Sections 2205, 2206, 2207, 2208, 2210 and 2211; special inspection of welding per Section **1705.2** | Welded steel connections | None stated | External verification | Note welding procedures and 1705.2 special inspection on the structural notes; do not import weld sizes here | Verified |
| 2204.2 | Bolting design and inspection | Bolt design, installation and inspection shall follow Sections 2205, 2206, 2207, 2210 and 2211; special inspection of high-strength bolts per Section **1705.2** | Bolted steel connections | None stated | External verification | Schedule high-strength bolt installation and 1705.2 inspection on the connection notes; do not import bolt diameters here | Verified |
| 2204.3 | Anchor-rod thread engagement | Anchor rods shall be set in accordance with the approved construction documents; threaded-end protrusion through the connected material shall fully engage the nut threads and shall not be greater than the length of the threads on the bolts | Anchor rods connecting steel to foundations or supported material | None stated | Direct | Check anchor-rod projection on foundation details so nuts are fully engaged without exceeding thread length | Verified |

## 5. Structural steel and seismic

SBC 306 Chapter 12, AISC 341, AISC 358 and SBC 301 table cells are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2205.1 | Structural steel design standard | Design, fabrication and erection of structural steel elements in buildings, structures and portions thereof shall be in accordance with **SBC 306** | Structural steel elements | None stated | Conditional | Name SBC 306 on the structural specification where the hotel uses structural steel; import no member sizes from SBC 306 here | Verified |
| 2205.2.1.1 | SDC B or C steel SFRS | Structures assigned to Seismic Design Category B or C shall be of any construction permitted in Section 2205; where a response modification coefficient, R, from SBC 301 Table 12.2-1 is used, the structures shall be designed and detailed in accordance with **SBC 306 Chapter 12** | Structural steel seismic force-resisting system in SDC B or C | Exception: the R designated for “Steel systems not specifically detailed for seismic resistance, excluding cantilever column systems” in SBC 301 Table 12.2-1 may use SBC 306 without AISC 341 | Conditional | Freeze SDC and the Table 12.2-1 system; if B or C and an R factor is used, detail to SBC 306 Chapter 12 unless the named exception system is selected | Verified |
| 2205.2.1.2 | SDC D through F steel SFRS | Structures assigned to Seismic Design Category D, E or F shall be designed and detailed in accordance with **SBC 306 Chapter 12**, except as permitted in SBC 301 Table **15.4-1** | Structural steel seismic force-resisting system in SDC D, E or F | Except as permitted in SBC 301 Table 15.4-1 | Conditional | If SDC is D–F, detail the steel SFRS to SBC 306 Chapter 12; confirm any Table 15.4-1 relief in SBC 301 without importing that table here | Verified |
| 2205.2.1.1–2205.2.1.2 | SMF/IMF connection prequalification | Beam-to-column moment connections in special moment frames and intermediate moment frames shall be prequalified in accordance with **AISC 341** Section K1, qualified by testing in accordance with **AISC 341** Section K2, or prequalified in accordance with **AISC 358** | SMF or IMF beam-to-column moment connections | None stated | Conditional | If SMF or IMF is used, require K1, K2 or AISC 358 prequalification on the moment-connection schedule; do not import connection millimetres here | Verified |
| 2205.2.2 | Collectors in SDC D through F | Structural steel struts, collectors, chords and foundation elements other than those covered in 2205.2.1 shall be in accordance with **SBC 306 Chapter 12** where the structure is assigned to Seismic Design Category D, E or F | Steel collectors, struts, chords or foundation elements in SDC D–F | Except as permitted in SBC 301 Table 15.41 | External verification | Confirm the SBC 301 table number in the official publication before applying D–F collector detailing; do not assume Table 15.4-1 from 2205.2.1.2 | Verify source |
| 2205.2.2 | Collectors with R greater than 3 | Those same steel elements shall be in accordance with **SBC 306 Chapter 12** where a response modification coefficient **R greater than 3** from SBC 301 Table 12.2-1 is used for a structure assigned to Seismic Design Category B or C | Steel collectors, struts, chords or foundation elements in SDC B or C with **R greater than 3** | None stated | Conditional | If SDC is B or C and R is **greater than 3**, detail collectors and chords to SBC 306 Chapter 12 | Verified |

## 6. Composite steel and concrete

SBC 306, SBC 304 and SBC 304 Chapter 14 values are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2206.1 | Composite steel-concrete design | Systems of structural steel elements acting compositely with reinforced concrete shall be designed in accordance with **SBC 306** and **SBC 304**, excluding SBC 304 Chapter 14 | Composite steel-concrete members | SBC 304 Chapter 14 excluded | Conditional | If composite beams, columns or similar systems are used, spec SBC 306 and SBC 304 excluding Chapter 14; import no composite millimetres here | Verified |
| 2206.2.1 | Composite seismic detailing | Where a response modification coefficient, R, from SBC 301 Table 12.2-1 is used for systems of structural steel acting compositely with reinforced concrete, the structures shall be designed and detailed in accordance with **SBC 306 Chapter 12** | Composite SFRS using an R from Table 12.2-1 | None stated | Conditional | If a composite seismic system is selected, detail to SBC 306 Chapter 12; do not adopt commentary SDC A relief as a code value | Verified |

## 7. Open-web steel joists

SJI span tables, bridging sizes and 1704.5 procedures are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2207.1 | Open-web joist standard | Design, manufacture and use of open-web steel joists and joist girders shall be in accordance with **SJI 100** or **SJI 200**, as applicable | Open-web steel joists or joist girders | None stated | Conditional | If OWSJ are used, name SJI 100 or SJI 200 on the joist schedule; do not import SJI span tables here | Verified |
| 2207.1.1 | Joist seismic path | Where required, seismic design of buildings shall be in accordance with the additional provisions of Section **2205.2** or **2211.1.1** | Buildings using steel joists where seismic design is required | None stated | External verification | State on the joist criteria whether members are gravity-only or seismic-participating; apply 2205.2 or 2211.1.1 without importing those values here | Verified |
| 2207.2–2207.5 | Joist documents and certificate | Construction documents shall show joist and joist-girder designations, layout, end supports, anchorage, nonstandard bridging, uplift and lateral bearing connections, and listed special loads and profiles; the manufacturer designs to those criteria, provides placement plans (loads, profiles, connections, bridging, headers) and submits a certificate of compliance to the owner or authorized agent for submittal per Section **1704.5** | Open-web steel joists or joist girders specified | Placement plans do not require the manufacturer registered-design-professional seal | Conditional | Put the 2207.2 special-load and layout checklist on the structural documents and collect the 2207.5 certificate before closeout | Verified |

## 8. Steel storage racks

Applies only if the gap register’s back-of-house rack line is confirmed. RMI and SBC 301 §15.5.3 values are **not** imported. Cantilevered racks (2209.2) remain omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2209.1 | Steel storage rack standard | Design, testing and utilization of steel storage racks made of cold-formed or hot-rolled steel structural members shall be in accordance with **RMI ANSI/MH 16.1**; where required by SBC 301, seismic design shall be in accordance with Section **15.5.3** of SBC 301 | Steel storage racks in BOH or other hotel stores | None stated | Conditional | If steel pallet/selective racks are specified, name RMI ANSI/MH 16.1 and send seismic rack design to SBC 301 §15.5.3; import no rack millimetres from those standards here | Verified |
| 2209.3 | Tall-rack compliance certificate | For rack storage structures that are **2400 mm** in height or greater to the top load level and assigned to Seismic Design Category D, E or F, a certificate of compliance shall be submitted to the owner or the owner's authorized agent at completion of installation | Rack structures **2400 mm** or greater to the top load level in SDC D, E or F | None stated | Conditional | If racks reach **2400 mm** to the top load level and SDC is D–F, collect the installation certificate before occupancy | Verified |

## 9. Cold-formed steel and decks

SBC 308, ASCE 8, AISI S400 and SDI gauges are **not** imported. Commentary **10.5 m** CFS-SBMF height is not adopted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2210.1 | Cold-formed member design | Cold-formed carbon and low-alloy steel structural members shall be designed in accordance with **SBC 308**; cold-formed stainless-steel structural members in accordance with **ASCE 8**; cold-formed steel light-frame construction shall also comply with Section 2211 | Cold-formed structural members | Light-frame also 2211 | Conditional | Spec SBC 308 or ASCE 8 by material; if light-frame, also apply 2211 | Verified |
| 2210.1.1.1–2210.1.1.3 | Steel deck permitted standards | Noncomposite steel floor decks may be designed and constructed in accordance with **ANSI/SDI-NC1.0**; steel roof decks in accordance with **ANSI/SDI-RD1.0**; composite slabs of concrete and steel deck in accordance with **SDI-C** | Cold-formed steel floor or roof deck | Permitted path by deck type (noncomposite floor / roof / composite slab) | Conditional | Match the SDI standard to the deck type on the deck specification; do not import SDI gauges here | Verified |
| 2210.2 | Cold-formed seismic detailing | Where a response modification coefficient, R, from SBC 301 Table 12.2-1 is used for cold-formed steel structures, the structures shall be designed and detailed in accordance with **SBC 308**, **ASCE 8**, or, for cold-formed steel special-bolted moment frames, **AISI S400** | Cold-formed SFRS using an R from Table 12.2-1 | Cold-formed steel special-bolted moment frames use AISI S400 | Conditional | If CFS resists seismic with an R factor, name SBC 308, ASCE 8 or AISI S400 on the lateral-system notes; do not import the commentary 10.5 m height | Verified |

## 10. Cold-formed light-frame and trusses

SBC 309, AISI S400, AISI S202 and 1705.2 frequencies are **not** imported. **2211.1.2** (AISI S230 dwellings/townhouses **≤ three** stories) is omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2211.1 | CFS light-frame systems | Design and installation of floor and roof systems, structural walls, shear walls, strap-braced walls and diaphragms that resist in-plane lateral loads, and trusses, including members and connections, shall be in accordance with **SBC 309** and Sections 2211.1.1 through 2211.1.3 as applicable | Cold-formed steel light-frame construction of those systems | None stated | Conditional | If CFS light-frame is used for floors, roofs, walls, shear/strap walls or trusses, spec SBC 309; do not import AISI framing millimetres here | Verified |
| 2211.1.1.1 | CFS SFRS in SDC B or C | Where a response modification coefficient, R, from SBC 301 Table 12.2-1 is used for cold-formed steel light-frame construction assigned to Seismic Design Category B or C, the seismic force-resisting system shall be designed and detailed in accordance with **AISI S400** | CFS light-frame SFRS in SDC B or C using an R factor | Exception: the R designated for “Steel systems not specifically detailed for seismic resistance, excluding cantilever column systems” in SBC 301 Table 12.2-1 may use SBC 309 without AISI S400 | Conditional | If SDC is B or C and an R factor is used, detail to AISI S400 unless the named exception system is selected | Verified |
| 2211.1.1.2 | CFS SFRS in SDC D through F | In cold-formed steel light-frame construction assigned to Seismic Design Category D, E or F, the seismic force-resisting system shall be designed and detailed in accordance with **AISI S400** | CFS light-frame SFRS in SDC D, E or F | None stated | Conditional | If SDC is D–F and CFS light-frame resists seismic, require AISI S400 detailing | Verified |
| 2211.1.3.1 | CFS truss design drawings | Truss design drawings shall conform to Section I1 of **AISI S202**, shall be provided with the shipment of trusses delivered to the job site, and shall include permanent individual truss member restraint/bracing in accordance with Section I1.6 of AISI S202 where those methods are utilized | Cold-formed steel trusses | None stated | Conditional | Require AISI S202 I1 drawings to arrive with the truss delivery; do not import bracing sizes from S202 here | Verified |
| 2211.1.3.2 | Long-span CFS truss bracing | The owner or the owner's authorized agent shall contract with a registered design professional for the design of temporary installation restraint/bracing and permanent individual truss member restraint/bracing for trusses with clear spans **18 m** or greater | CFS trusses with clear span **18 m** or greater | None stated | Conditional | If any CFS truss clear span reaches **18 m**, retain an RDP for temporary and permanent bracing before erection | Verified |
| 2211.1.3.2 | Long-span CFS truss inspection | Special inspection of trusses over **18 m** in length shall be in accordance with Section **1705.2** | CFS trusses over **18 m** in length | None stated | External verification | Add 1705.2 special inspection for trusses longer than **18 m**; do not import 1705.2 frequencies here | Verified |
| 2211.1.3.3 | CFS truss quality assurance | Trusses not part of a manufacturing process that provides quality control under third-party supervision in accordance with **AISI S240** Chapter D shall be fabricated in compliance with Sections **1704.2.5** and **1705.2**, as applicable | CFS trusses outside a third-party AISI S240 Chapter D process | Manufacturing process with third-party QC per AISI S240 Chapter D | Conditional | If site-built or non-certified trusses are used, require 1704.2.5 and 1705.2 fabrication inspection | Verified |
| 2211.2 | CFS nonstructural members | Design and installation of nonstructural members and connections shall be in accordance with **SBC 308** and **309** | Nonstructural CFS members and connections in light-frame construction | None stated | Conditional | Spec interior CFS partitions to SBC 308 and 309; import no stud gauges here | Verified |

## 11. Project-use controls

- **Verified** rows may be used as design-coordination checks against this chapter. They are still advisory and do not replace CCD or structural-engineer review.
- **Verify source** applies to the 2205.2.2 SDC D–F collector exception pointer (`Table 15.41`). Do not use that table number as a design-release cite until the official SBC 301 table is confirmed.
- **External verification** rows name an outbound chapter or standard. Extract that source before adopting a millimetre, stress, R value, or inspection frequency.
- **Conditional** rows apply only where the named steel family, SDC, deck type, joist, truss, rack or CFS feature exists. Do not treat a concrete-framed hotel as governed by 2205.1 until structural steel elements are confirmed.
- Group R-1 is not named in Chapter 22. Do not invent an occupancy waiver or a high-rise steel table.
- Do not use commentary **10.5 m**, commentary **R = 3**, or commentary **2.4 m** as requirement cells.
- **2211.1.2**, **2208.1** and **2209.2** remain outside this deliverable unless the gap register is reopened for those features.

## 12. Coverage summary

- Inventory scope: numbered code, exceptions, tables and footnotes in the attached Chapter 22 extract (commentary, figures-as-examples, CS.md and outbound volumes excluded).
- Total independently checkable numeric records: **5**
- Verified: **5** · Verify source: **0**

| Top-level section | Numeric records |
|---|---|
| 2205 | 1 (`R greater than 3`) |
| 2209 | 1 (`2400 mm`) |
| 2211 | 3 (`three` stories; **18 m** clear span; **18 m** length) |

**2211.1.2** (`three` stories) is inventoried and omitted from project-use as not typical. Figure 2211.2 (Header types) publishes no independently checkable number.

Mandatory code paragraphs inventoried for project-use grouping: 2201.1 through 2211.2 as applicable. No code tables are printed in this chapter.

## 13. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 2205.2.2 Item 1 | Extract prints `SBC 301, Table 15.41`; 2205.2.1.2 prints `Table 15.4-1`. Flattened table number is unresolved | Do not repair to 15.4-1 from memory. Confirm the official SBC 301 table before applying the D–F collector exception. Project-use row is Verify source |

Twin extracts print the same mandatory code; page stamps differ (`1639` vs `1677`) and are bibliographic only. The 2211.1.1.1 exception page-split (`SBC 309` / `AISI S400`) is readable in both files and is Verified.
