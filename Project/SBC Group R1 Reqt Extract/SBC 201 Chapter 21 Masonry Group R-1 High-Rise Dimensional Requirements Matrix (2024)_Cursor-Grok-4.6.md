# SBC 201 Chapter 21 Masonry — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 21 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–12 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 21, source file `Reference\SBC 201 2024\source_reference\Source\Chapter_21 — MASONRY.txt`. Twin OCR `source_reference\Chapter_21 — MASONRY.txt` was compared (same code text; page stamps ~1630 vs ~1592).
- **Extraction audit:** Internal inventory: **302** independently checkable numeric records (**234** Verified, **68** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped masonry specification, structural calculation, compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from SBC 305 (including Chapter 7, Chapter 13 glass unit, Appendix A, or Articles 2.1–2.4), SBC 301, SBC 303, SBC 304 Section 18.2.7.1, Chapter 7 / Table 705.5, Chapter 14, Chapter 16, Chapter 17, Section 2304.13, Section 404.6, Section 716, SBC 1201, TMS 604, TMS 504, commentary examples, figures, or the chapter summary. Where Chapter 21 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 21 does not name Group R-1.
2. Named “dwelling” appears only at **2111.14.3** (fireplace exterior air) and **2113.5** (two-story dwelling chimney corbel). The two-story dwelling corbel branch is omitted. Fireplace exterior-air geometry is Conditional if a masonry fireplace is used.
3. Empirical adobe (**2109**, Table 2109.2.3.1) is one-story Type V construction. It is omitted from project-use tables.
4. Medium- and high-heat masonry chimneys (**2113.11.2–2113.11.3**) are omitted unless a later gap opens that appliance class.
5. The mixed-use podium with Group R-2 and Group B is a project statement. Masonry materials, construction and SBC 305 design apply to the building, not per occupancy label.
6. Whether the hotel uses structural masonry, masonry veneer, glass block, ceramic tile thick-bed mortar, dry-stack, or a masonry fireplace/heater/chimney is unconfirmed.
7. Automatic sprinkler protection is not selected. Chapter 21 does not branch on NFPA 13 vs 13R.
8. The exact AHJ/permit pathway, seismic design category, risk category, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed masonry use and geometry. |
| **Conditional** | Governs only when the stated feature, load path, seismic category, mortar system or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 21 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 21 source text. |
| **Verify source** | OCR, flattened table, page-split, or fused commentary is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 21 application | Required project action |
|---|---|---|---|
| Masonry role | Unconfirmed structural CMU / partition / veneer / none | 2101.2 sends design to SBC 305; 2101.2.1 sends veneer to Chapter 14; 2107–2108 apply only to engineered masonry | Lock structural masonry vs veneer vs no masonry on the structural/envelope notes |
| Seismic design category | Unconfirmed | 2106.1 uses SBC 305 Chapter 7 by SDC; fireplace/chimney seismic bars apply in SDC **C or D** | Freeze SDC before detailing masonry walls, fireplaces or chimneys |
| Risk category | Unlocked | 2114.2 prohibits dry-stack in Risk Category IV | Do not specify dry-stack if the building is Category IV |
| Ceramic tile setting | Hotel wet rooms expected; mortar system unconfirmed | 2103.2.3 and Table 2103.2.3 govern Portland-cement thick-bed; 2103.2.3.6 locks organic-adhesive kPa | Name thick-bed vs thin-set vs organic adhesive on the finishes spec |
| Glass unit masonry | Not selected | 2110.1.1 bans glass block in fire walls, fire barriers, fire partitions and smoke barriers except two listed opening-protective / atrium paths | Reopen Section 8 only if glass block is programmed |
| Masonry fireplace / heater / chimney | Not selected | Entire 2111–2113 residential geometry applies only if those features exist | Reopen Sections 9–11 only if a lobby, suite or amenity hearth is added |
| Medium / high-heat chimneys | Not selected | 2113.11.2–2113.11.3 wall, liner and termination millimetres are industrial-appliance rules | Do not use those rows for a hotel fireplace; reopen only for a confirmed medium- or high-heat appliance |
| Dry-stack masonry | Not selected | 2114 and Table 2114.4 apply only if dry-stack is specified | Keep off the hotel tower unless landscape/partition dry-stack is later proposed |
| Adobe | Not used | 2109 is empirical one-story Type V adobe | Do not apply adobe wall thicknesses, bolt shears or plaster millimetres to the high-rise hotel |
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | Chapter 21 has no sprinkler-named branch | Do not treat a Chapter 9 selection as changing 2101–2114 |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Masonry fire ratings and SI cannot be concluded from Chapter 21 | Align SBC 305 design, Chapter 7 ratings, Chapter 14 veneer, Chapter 17 SI, SBPS and SCD comments before freeze |

## 4. Scope, companions, quality assurance and seismic

Companion millimetres, covers, mix limits, seismic detailing and inspection frequencies are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2101.1 | Chapter masonry scope | This chapter governs the materials, design, construction and quality of masonry | Masonry used in the hotel | None stated | Direct | List Chapter 21 and SBC 305 on the structural code sheet wherever masonry is specified | Verified |
| 2101.2 | Masonry design basis | Masonry shall comply with SBC 305 as well as applicable requirements of this chapter | Masonry structures and components | None stated | External verification | Send member design, f′m, reinforcement and empirical limits to SBC 305; keep 2101–2104 construction rules on the drawings | Verified |
| 2101.2.1 | Masonry veneer pointer | Masonry veneer shall comply with Chapter 14 | Anchored or adhered masonry veneer | None stated | External verification | If brick or stone is a veneer, extract Chapter 14; do not size ties or cavities from this chapter | Verified |
| 2101.3 | Masonry special inspection | Special inspection of masonry shall be as defined in Chapter 17, or an itemized testing and inspection program that meets or exceeds Chapter 17 | Masonry construction | None stated | External verification | Put masonry on the Chapter 17 SI schedule; do not import Chapter 17 frequencies here | Verified |
| 2105.1 | Masonry quality assurance | A quality assurance program shall be used so constructed masonry complies with the approved construction documents; the program shall comply with Chapter 17 and SBC 305 | Masonry construction | None stated | External verification | Write the QA/prism or unit-strength path to Chapter 17 and SBC 305 on the spec | Verified |
| 2106.1 | Masonry seismic design | Masonry structures and components shall comply with SBC 305 Chapter 7 depending on the structure's seismic design category | Masonry assigned an SDC | None stated | External verification | After SDC is frozen, take seismic masonry detailing from SBC 305 Chapter 7; do not invent confinement or wall-type millimetres here | Verified |

## 5. Materials, mortar, grout and reinforcement

Commentary ASTM grade strengths, C270 mortar-type descriptions and thin-bed millimetre examples are excluded.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2103.1 | Masonry unit standards | Concrete, clay or shale, stone, glass-unit and AAC masonry units shall comply with Article 2.3 of SBC 305. Architectural cast stone: ASTM C1364 and TMS 504. Adhered manufactured stone veneer units: ASTM C1670 | Masonry units on the hotel | Structural clay tile used only as nonstructural fireproofing or wall furring need not meet compressive-strength specifications; fire-resistance rating per ASTM E119 or UL 263 and Table 705.5 | Direct | Spec units to the named SBC 305 article and ASTM/TMS standards; do not import Table 705.5 hours here | Verified |
| 2103.1.1 | Second-hand masonry units | Second-hand units shall not be reused unless they conform to new-unit requirements, are whole and sound, and old mortar is cleaned off before reuse | Salvaged brick or block | None stated | Conditional | Reject salvaged units unless they are tested/cleaned to new-unit criteria | Verified |
| 2103.2.1 | Masonry mortar | Mortar for masonry construction shall conform to Articles 2.1 and 2.6 A of SBC 305 | Masonry mortar | None stated | External verification | Name SBC 305 mortar articles on the spec; do not invent Type M/S/N proportions from commentary | Verified |
| 2103.2.2 | Surface-bonding mortar | Surface-bonding mortar shall comply with ASTM C887. Surface bonding of concrete masonry units shall comply with ASTM C946 | Surface-bonded CMU | None stated | Conditional | If surface-bonded walls are used, spec ASTM C887 mortar and ASTM C946 construction | Verified |
| 2103.2.3 | Ceramic tile Portland mortar | Portland cement mortars for ceramic wall and floor tile shall comply with ANSI A108.1A and ANSI A108.1B and the compositions in Table 2103.2.3 | Thick-bed ceramic tile | Table 2103.2.3 is concatenated OCR; no proportion is adopted | Conditional | Confirm published scratch-coat / wall / floor / ceiling proportions before issuing the tile spec | Verify source |
| 2103.2.3.1–2103.2.3.5 | Thin-set and chemical tile mortars | Dry-set Portland cement mortar: ANSI A118.1, installed ANSI A108.5. Latex-modified: ANSI A118.4 / A108.5. Epoxy: ANSI A118.3 / A108.6. Furan: ANSI A118.5 / A108.8. Modified epoxy-emulsion: ANSI A118.8 / A108.9 | Hotel tile using those setting systems | None stated | Conditional | Match the ANSI pair to the selected setting bed; do not take commentary bed thicknesses as code | Verified |
| 2103.2.3.6 | Organic tile adhesive strength | Water-resistant organic adhesives shall comply with ANSI A136.1. Shear bond strength after water immersion **not less than 275 kPa** (Type I) and **not less than 140 kPa** (Type II). Install per ANSI A108.4 | Organic adhesive tile setting | None stated | Conditional | If mastics are used in dry interior hotel tile, require Type I **≥ 275 kPa** or Type II **≥ 140 kPa** after water immersion | Verified |
| 2103.2.3.7 | Portland cement tile grout | Portland cement grouts for ceramic tile shall comply with ANSI A118.6 and be installed per ANSI A108.10 | Cementitious tile grout | None stated | Conditional | Spec ANSI A118.6 grout for cementitious hotel tile joints | Verified |
| 2103.2.4 | Adhered veneer mortar | Mortar for adhered masonry veneer shall conform to ASTM C270 Type N or S, or ANSI A118.4 latex-modified Portland cement mortar | Adhered masonry veneer | Veneer detailing is Chapter 14 | Conditional | If adhered stone/brick is used, name Type N/S or ANSI A118.4 on the veneer spec | Verified |
| 2103.3 | Masonry grout | Grout shall comply with Article 2.2 of SBC 305 | Grouted masonry | None stated | External verification | Send grout type and pour height to SBC 305 Article 2.2; do not invent pea-gravel millimetres from commentary | Verified |
| 2103.4 | Unidentified reinforcement tests | Metal reinforcement and accessories shall conform to Article 2.4 of SBC 305. Where unidentified reinforcement is approved, **not less than three** tension and **three** bending tests shall be made on representative specimens from each shipment and grade | Unidentified reinforcing steel | None stated | Conditional | Do not accept unmarked hotel masonry rebar without **three** tension and **three** bending tests per shipment and grade | Verified |

## 6. Construction

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2104.1 | Masonry construction standards | Masonry construction shall comply with 2104.1.1 and 2104.1.2 and with SBC 305 or TMS 604 | Masonry or architectural cast stone construction | TMS 604 applies to architectural cast stone | External verification | Adopt SBC 305 (or TMS 604 for cast stone) placement tolerances; do not invent joint or plumb millimetres here | Verified |
| 2104.1.1 | Masonry on wood support | Masonry shall not be supported on wood girders or other wood construction except as permitted in Section 2304.13 | Masonry bearing on wood | 2304.13 limits are outbound | External verification | Keep hotel masonry off wood structure unless 2304.13 is extracted and satisfied | Verified |
| 2104.1.2 | Projecting cornice balance | Unless structural support and anchorage resist the overturning moment, the center of gravity of projecting masonry or molded cornices shall lie within the middle **one-third** of the supporting wall. Terra cotta and metal cornices shall have a structural frame of approved noncombustible material, anchored in an approved manner | Projecting masonry, molded, terra cotta or metal cornices | Structural support and anchorage may replace the kern rule | Conditional | Keep unanchored cornice CG in the middle **third** of the wall; frame terra cotta/metal cornices | Verified |

## 7. Engineered design modifications

Apply when masonry is designed by allowable-stress or strength design. Do not import unstated SBC 305 development millimetres.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2107.1 | Allowable-stress masonry | ASD masonry shall comply with 2106 and SBC 305 Chapters 1 through 8 except as modified by 2107.2–2107.3 | Allowable-stress designed masonry | None stated | Conditional | If ASD masonry is used, design to SBC 305 Ch. 1–8 as modified here | Verified |
| 2107.2.1 | ASD lap-splice length | Minimum lap **ld = 0.29 db fs** (Eq. 21-1), **not less than 300 mm**, and **not less than 40** bar diameters. Where design tensile stress **> 80 percent** of Fs, increase the lap **not less than 50 percent** of the minimum required length, but need not exceed **72 db**. Epoxy-coated bars: increase lap **50 percent** | ASD masonry bar laps (alternative to SBC 305 6.1.6.1.1) | Equivalent stress-transfer methods may provide the same **50 percent** increase | Conditional | Detail ASD laps to the greater of Eq. 21-1, **300 mm** and **40 db**; add the **50 percent** / **72 db** and epoxy rules where they apply | Verified |
| 2107.3 | Large-bar mechanical splices | Lap, welded (AWS D1.4, ASTM A706) or mechanical splices are permitted. Reinforcement larger than **Dia 32 mm** shall be spliced using mechanical connections in accordance with SBC 305 8.1.6.7.3 | ASD masonry reinforcement splices | None stated | Conditional | Do not lap bars larger than **Dia 32 mm**; use mechanical splices and A706 if welding | Verified |
| 2108.1 | Strength-design masonry | Strength-design masonry shall comply with 2106 and SBC 305 Chapters 1 through 7 and Chapter 9, except as modified by 2108.2–2108.3 | Strength-designed masonry | AAC masonry: SBC 305 Chapters 1 through 7 and Chapter 11 | Conditional | If strength design is used, apply the 2108 modifications on top of the named SBC 305 chapters | Verified |
| 2108.2 | Strength development length cap | Required development length per SBC 305 Equation (6-1) shall be **not less than 300 mm** and need not be greater than **72 db** | Strength-design masonry development | None stated | Conditional | Cap calculated development at **72 db** and not below **300 mm** | Verified |
| 2108.3 | Strength welded and mechanical splices | Welded splices shall develop **not less than 125 percent** of fy, use ASTM A706, and shall not be used in plastic hinge zones of intermediate or special reinforced walls. Mechanical splices: Type 1 or 2 per SBC 304 Section 18.2.7.1; Type 1 not in plastic hinge zones or beam-column joints of intermediate or special reinforced masonry shear walls; Type 2 permitted anywhere in a member | Strength-design masonry splices | Type 2 mechanical splices unrestricted by location within a member | Conditional | Use A706 welds at **≥ 125 percent** of fy outside plastic hinges; classify mechanical splices to SBC 304 Type 1/2 | Verified |

## 8. Glass unit masonry

Apply only if glass block is specified.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2110.1 | Glass-block design path | Glass unit masonry shall comply with SBC 305 Chapter 13 and this section | Glass unit masonry panels | None stated | External verification | If glass block is used, extract SBC 305 Chapter 13 panel sizes; do not invent them here | Verified |
| 2110.1.1 | Glass-block fire and load limits | Solid or hollow approved glass block shall not be used in fire walls, party walls, fire barriers, fire partitions or smoke barriers, or for load-bearing construction. Erect with mortar and reinforcement in metal channel-type frames, structural frames, masonry or concrete recesses, embedded panel anchors, or other approved joint materials. Wood strip framing shall not be used in walls required to have a fire-resistance rating | Glass block in the hotel | (1) Assemblies with fire-protection rating **not less than 3/4 hour** may be opening protectives per Section 716 in fire barriers, fire partitions and smoke barriers rated **1 hour or less** that do not enclose exit stairs/ramps or exit passageways. (2) Assemblies permitted by Section 404.6 Exception 2 | Conditional | Keep glass block out of hotel fire walls and exit enclosures; use the **3/4-hour** / **1-hour** opening-protective path or the atrium 404.6 path only if those conditions exist | Verified |

## 9. Masonry fireplaces

Apply only if a masonry fireplace is specified. Commentary firebrick joint examples (**1.5–5.0 mm**) are excluded.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2111.1–2111.2 | Fireplace drawings | Masonry fireplaces of concrete or masonry shall comply with this section. Construction documents shall describe location, size, construction, material thickness and characteristics, and clearances from walls, partitions and ceilings | Masonry fireplace | None stated | Conditional | Put firebox, hearth, chimney and clearance dimensions on the architectural/structural fireplace sheets | Verified |
| 2111.3 | Fireplace footing | Footings of concrete or solid masonry **not less than 300 mm** thick, extending **not less than 150 mm** beyond the face of the fireplace or foundation wall on all sides, founded on undisturbed earth or engineered fill. Where not subject to freezing, **not less than 300 mm** below finished grade | Masonry fireplace and its chimney | None stated | Conditional | Draw a **≥ 300 mm** footing with **≥ 150 mm** projection and **≥ 300 mm** cover to grade (non-freezing) | Verified |
| 2111.3.1 | Ash-dump cleanout | Where provided, cleanouts in foundation walls below fireboxes shall have ferrous metal or masonry doors and frames that remain tightly closed except when in use, accessible, and located so ash removal does not hazard combustibles | Optional ash dump | None stated | Conditional | If an ash dump is used, spec a tight noncombustible door clear of combustibles | Verified |
| 2111.4–2111.4.2 | Fireplace seismic reinforcement | SDC **A or B**: seismic reinforcement not required. SDC **C or D**: chimneys up to **1000 mm** wide get **four Dia 12** continuous vertical bars grouted per SBC 305; each additional **1000 mm** (or fraction) adds **two Dia 12** bars. Enclose vertical bars with **6 mm** ties (or equivalent) at **≤ 450 mm** in concrete, or in bed joints at least every **450 mm** of height; **two** ties at each bend | Masonry fireplace in SDC C or D | 2111.4.1 prints grout to “Article **202**” of SBC 305; 2113.3.1 prints Article **2.2** | Conditional | In SDC C–D, schedule the **Dia 12** cage and **450 mm** ties; confirm the published grout article before noting 202 vs 2.2 | Verify source |
| 2111.5 | Fireplace seismic anchorage | At each floor, ceiling or roof line **more than 1800 mm** above grade: **two 5 mm by 25 mm** straps embedded **not less than 300 mm** into the chimney, hooked around the outer bars and extending **150 mm** beyond the bend; each strap fastened to **not fewer than four** floor joists with **two 12.5 mm** bolts | Exterior masonry fireplace/chimney above **1800 mm** | Not required in SDC **A or B**, or where the masonry fireplace is constructed completely within the exterior walls | Conditional | Strap exterior chimneys at each diaphragm above **1800 mm**; skip only for interior-to-the-walls fireplaces or SDC A/B | Verified |
| 2111.6 | Firebox wall thickness | Solid masonry, grouted hollow units, stone or concrete. With firebrick lining **not less than 50 mm**: back and sidewalls **200 mm** solid masonry including lining; firebrick joints **not greater than 6 mm**. Without lining: **250 mm** solid masonry. Firebrick ASTM C27 or C1261; medium-duty refractory mortar ASTM C199 | Masonry firebox | None stated | Conditional | Build **200 mm** with **≥ 50 mm** lining and **≤ 6 mm** joints, or **250 mm** unlined | Verified |
| 2111.6.1 | Steel fireplace unit | Steel firebox lining **not less than 6 mm** with an air-circulating chamber ducted to the interior. Encased to **not less than 200 mm** total back and sides, of which **not less than 100 mm** is solid masonry or concrete | Steel fireplace unit in masonry | Listing may substitute for this section | Conditional | If a steel insert is used, keep **≥ 6 mm** steel and **≥ 200 mm** / **≥ 100 mm** masonry encasement unless the listing governs | Verified |
| 2111.7 | Firebox depth and throat | Minimum firebox depth **500 mm**. Throat **not less than 200 mm** above the opening and **not less than 100 mm** in depth. Passageway above the firebox (throat, damper, smoke chamber) **not less than** the flue area | Conventional masonry firebox | Rumford: depth **not less than 300 mm** and at least **one-third** of the opening width; throat **not less than 300 mm** above the lintel and at least **1/20** the opening area. The **1/20** token is printed with a comma | Conditional | Set conventional fireboxes to **500 / 200 / 100 mm**; confirm Rumford **1/20** punctuation before using that branch | Verify source |
| 2111.8–2111.8.1 | Fireplace lintel and damper | Noncombustible lintel with **not less than 100 mm** bearing at each end. Throat or damper **not less than 200 mm** above the top of the opening. Ferrous metal damper at that height, operable from the room | Masonry fireplace opening | None stated | Conditional | Show **≥ 100 mm** lintel bearing and a ferrous damper **≥ 200 mm** above the opening | Verified |
| 2111.9 | Smoke-chamber walls | Front, back and sidewalls **200 mm** solid masonry, parged with ASTM C199 mortar. With firebrick **not less than 50 mm** or vitrified clay **not less than 16 mm**: total **150 mm** including lining (ASTM C1261 / C315 as applicable) | Smoke chamber | None stated | Conditional | Build **200 mm** unlined or **150 mm** with the stated lining | Verified |
| 2111.9.1 | Smoke-chamber slope | Inside height from throat to flue **not greater than** the inside width of the fireplace opening. Prefabricated or rolled/sloped surfaces **not more than 45 degrees** from vertical. Corbeled masonry **not more than 30 degrees** from vertical | Smoke chamber | None stated | Conditional | Limit chamber height to the opening width and slope to **45°** (or **30°** if corbeled) | Verified |
| 2111.10–2111.10.2 | Hearth thickness | Hearths and extensions of concrete or masonry on noncombustible supports, reinforced for self-weight and imposed loads; no combustible material against the underside. Hearth **not less than 100 mm**. Extension **not less than 50 mm** | Masonry fireplace hearth | If the firebox opening bottom is **not less than 200 mm** above the extension, an extension of **not less than 10 mm** brick, concrete, stone, tile or other approved noncombustible is permitted | Conditional | Set hearth **≥ 100 mm** and extension **≥ 50 mm**, or **≥ 10 mm** only when the opening is raised **≥ 200 mm** | Verified |
| 2111.11 | Hearth extension plan size | Extension **not less than 400 mm** in front and **not less than 200 mm** beyond each side. Opening **0.6 m²** or larger: **not less than 500 mm** in front and **not less than 300 mm** beyond each side | Masonry fireplace opening | None stated | Conditional | Size the hearth to **400 / 200 mm**, or **500 / 300 mm** at **≥ 0.6 m²** | Verified |
| 2111.12 | Fireplace combustible clearance | Interior or in-wall fireplaces: **not less than 50 mm** to combustibles at front faces and sides, **not less than 100 mm** at back faces. Airspace not filled except 2111.13 fireblocking | Masonry fireplace next to combustibles | (1) UL 127 listed for contact. (2) Built as part of masonry/concrete walls: combustibles **not less than 300 mm** from the inside of the nearest firebox lining. (3) Exposed trim/sheathing may abut sidewalls/hearth if **not less than 300 mm** from that lining (Figure 2111.12). (4) Mantel/trim not within **150 mm** of the opening; above and within **300 mm**, project **not more than 3 mm** per **25 mm** from the opening; side projections **more than 40 mm** need extra clearance equal to the projection | Conditional | Keep **50 / 100 mm** airspace, or apply the **300 / 150 / 3-per-25 / 40 mm** mantel branches | Verified |
| 2111.13 | Fireplace fireblocking | Spaces between fireplaces and floors/ceilings shall be fireblocked with noncombustible material securely fastened. At wood joists, beams or headers, fireblocking to a depth of **25 mm** on metal or metal lath | Fireplace passing through floor or ceiling | None stated | Conditional | Fireblock with **25 mm** noncombustible at each wood floor/ceiling crossing | Verified |
| 2111.14–2111.14.6 | Fireplace exterior air | Factory-built or masonry fireplaces shall have an exterior air supply unless the room is mechanically ventilated to neutral or positive pressure. Intake from the exterior, not from a garage, attic, basement or crawl space, not higher than the firebox, with a corrosion-resistant **6 mm** mesh. Unlisted ducts: **25 mm** clearance to combustibles within **1500 mm** of the outlet. Passageway **not less than 3870 mm²** and **not more than 0.035 m²** except listed/tested systems. Outlet in the back or sides of the firebox or within **600 mm** of the opening, closable, and designed so burning material cannot drop into concealed combustibles | Masonry or factory-built fireplace in this section | Listed ducts and emission-tested fireplaces follow the manufacturer for passageway size | Conditional | Provide screened exterior air, **3870 mm²–0.035 m²** (unless listed), **6 mm** mesh, and a closable outlet within **600 mm** | Verified |

## 10. Masonry heaters

Apply only if a masonry heater is specified.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2112.2 | Masonry heater installation | Install per this section and either ASTM E1602, or listed/labeled UL 1482 or EN 15250 installed per the manufacturer | Masonry heater | None stated | Conditional | Pick ASTM E1602 or a UL 1482 / EN 15250 listed heater before detailing | Verified |
| 2112.3 | Heater firebox floor | Firebox floor **minimum thickness of 100 mm** of noncombustible material, supported on a noncombustible footing and foundation per 2113.3 | Masonry heater | 2113.3 chimney-footing millimetres apply if a masonry chimney serves the heater | Conditional | Set the heater floor to **≥ 100 mm** noncombustible on a 2113.3 foundation | Verified |
| 2112.4 | Heater seismic reinforcing | In SDC **D, E or F**, anchor the heater to the masonry foundation. Seismic reinforcing is not required in the heater body where height is **equal to or less than 3.5 times** body width and the chimney is not supported by the heater body. A chimney sharing a common wall with the heater facing shall be reinforced per 2113 | Masonry heater in SDC D–F | None stated | Conditional | If SDC is D–F, keep the heater squat (**≤ 3.5**) or reinforce; reinforce a shared chimney per 2113 | Verified |
| 2112.5 | Heater combustible clearance | Combustibles **not within 900 mm**, or the NFPA 211 Section 12.6 reduced distance, with the space fully vented around all heater surfaces | Masonry heater | (1) Walls **not less than 200 mm** solid masonry and heat-exchange channels **not less than 125 mm** solid masonry: combustibles **not within 100 mm**; **not less than 200 mm** from the gas-tight capping slab to a combustible ceiling. (2) UL 1482 or EN 15250 listed heaters per manufacturer | Conditional | Hold **900 mm** unless the **200 / 125 / 100 / 200 mm** solid-masonry reduction or a listing applies | Verified |

## 11. Masonry chimneys (residential-type)

Apply only if a masonry chimney serves a fireplace or residential-type appliance. The **2113.5** two-story dwelling corbel-to-full-wall-thickness branch is omitted. Medium- and high-heat chimney construction is omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2113.1–2113.2 | Chimney footing | Masonry chimneys of solid masonry, grouted hollow units, stone or concrete. Footings **not less than 300 mm** thick, **not less than 150 mm** beyond the foundation or support wall on all sides, on undisturbed earth or engineered fill; where not freezing, **not less than 300 mm** below finished grade | Masonry chimney | None stated | Conditional | Match the fireplace footing: **≥ 300 mm** thick, **≥ 150 mm** projection, **≥ 300 mm** to grade | Verified |
| 2113.3–2113.3.2 | Chimney seismic reinforcement | SDC **A or B**: not required. SDC **C or D**: chimneys up to **1000 mm** wide get **four Dia 12** vertical bars grouted per SBC 305 Article 2.2, with grout kept from bonding to the flue liner; each additional **1000 mm** adds **two Dia 12**. **6 mm** ties at **≤ 450 mm** in concrete or every **450 mm** of masonry height; **two** ties at each bend | Masonry chimney in SDC C or D | None stated | Conditional | In SDC C–D, cage the chimney with **Dia 12** and **450 mm** ties and isolate the liner from grout | Verified |
| 2113.4 | Chimney seismic anchorage | Same strap geometry as 2111.5: **1800 mm** trigger; **two 5 mm by 25 mm** straps; **300 mm** embed; **150 mm** beyond bend; **four** joists; **two 12.5 mm** bolts | Exterior masonry chimney above **1800 mm** | Not required in SDC **A or B**, or where the masonry fireplace is constructed completely within the exterior walls | Conditional | Anchor exterior chimneys at each diaphragm; interior-to-the-walls fireplaces skip the straps | Verified |
| 2113.5 | Chimney corbel limits | Do not corbel more than **half** the chimney wall thickness from a wall or foundation, nor from a wall/foundation **less than 300 mm** thick unless the chimney projects equally on each side. Single-course projection **not more than one-half** the unit height or **one-third** the unit bed depth, whichever is less | Masonry chimney corbel | The two-story dwelling exterior-wall corbel-to-full-thickness branch does not apply to this high-rise hotel | Conditional | Keep hotel chimney corbels within **½** wall thickness, **300 mm** support, and the per-course **½ / ⅓** limits | Verified |
| 2113.6–2113.8 | Chimney shape, offset and loads | Do not change chimney wall or flue size/shape within **150 mm** above or below floor, ceiling or roof components. Offset of a one-wythe fireplace-flue chimney: centerline above the offset shall not extend beyond the center of the chimney wall below, unless the offset is supported by masonry in an approved manner; each corbeled course still obeys 2113.5. Chimneys shall not support loads other than their own weight unless designed for the additional load | Masonry chimney at floor/roof crossings and offsets | Approved masonry support may waive the offset centerline limit | Conditional | Hold shape for **150 mm** through combustibles; check offset centerline; do not hang hotel floors from the chimney unless designed | Verified |
| 2113.9 | Chimney termination | Extend **not less than 600 mm** higher than any portion of the building within **3000 mm**, and **not less than 900 mm** above the highest point where the chimney passes through the roof | Residential-type masonry chimney | Medium- and high-heat terminations are omitted from this table | Conditional | Terminate **≥ 900 mm** above the roof and **≥ 600 mm** above anything within **3000 mm** | Verified |
| 2113.9.1–2113.9.3 | Chimney cap, spark arrestor and rain cap | Concrete, metal or stone cap sloped to shed water, with drip edge and caulked bond break per ASTM C1283. If a spark arrestor is installed: net free area **not less than four times** the flue outlet; screen equivalent to **19-gage** galvanized or **24-gage** stainless; openings that block **12.5 mm** spheres but pass **10 mm** spheres; accessible/removable for cleaning. Rain-cap net free area **not less than four times** the flue outlet | Masonry chimney termination | Spark arrestors and rain caps are not mandated; the numeric rules apply when they are installed | Conditional | Cap every masonry chimney; if a spark arrestor or rain cap is used, provide **4×** free area and the **12.5 / 10 mm** mesh | Verified |
| 2113.10 | Residential chimney wall | Concrete, solid masonry units or hollow units grouted solid with **not less than 100 mm** nominal thickness | Chimney serving a masonry fireplace or residential-type appliance | Later sentences in the extract read as commentary fused into the code paragraph. Veneer chimneys: flashing and weeps per Chapter 14 | Conditional | Draw residential chimney walls at **≥ 100 mm** nominal; confirm whether the thermal-mass sentences are code or commentary | Verify source |
| 2113.11.1 | Residential flue lining | Masonry chimneys shall be lined. Residential-type linings: ASTM C315 clay; listed UL 1777; factory-built chimneys listed for installation within masonry chimneys; or other approved materials resisting corrosion, erosion, softening or cracking from flue gases and condensate at temperatures up to **982°C**. Gas appliances: SBC 1201 | Residential-type appliance or fireplace chimney | Specific pellet, oil L-vent and relined-flue marking rules in 2113.11.1.3–2113.11.1.5 | Conditional | Line the flue; send gas appliances to SBC 1201; do not import 1201 sizes here | Verified |
| 2113.12 | Clay flue-liner installation | Install clay liners per ASTM C1283 from **not less than 203 mm** below the lowest inlet, or from the top of the smoke chamber for fireplaces, to a point above the enclosing walls. Carry up vertically with slope **not greater than 30 degrees** from vertical. Medium-duty non-water-soluble refractory mortar ASTM C199; airspace or insulation not exceeding the liner thickness | Clay flue liners | None stated | Conditional | Start clay liners **203 mm** below the inlet (or at the smoke-chamber top) and slope **≤ 30°** | Verified |
| 2113.14 | Multiple flues | Wythes between adjacent flue linings **not less than 100 mm** thick and bonded into the chimney walls | Two or more flues in one chimney | Where venting only one appliance, two flues may adjoin with only flue-lining separation if joints are staggered **not less than 100 mm** | Conditional | Separate hotel flues with **≥ 100 mm** wythes, or stagger joints **≥ 100 mm** for the one-appliance pair | Verified |
| 2113.15 | Appliance flue area | Chimney flues **not smaller** than the appliance connector. Multiple appliances: **not less than** the largest connector plus **50 percent** of additional connector areas | Chimney serving appliances | (1) Oil-fired appliances sized per NFPA 31. (2) Gas-fired appliances sized per SBC 1201 | Conditional | Match flue area to the connector, or largest plus **50 percent**; use NFPA 31 / SBC 1201 only for those fuels | Verified |
| 2113.16.1 | Fireplace flue area ratios | Round flues: net area **not less than 1/12** of the fireplace opening. Square, or rectangular with aspect ratio **less than 2 to 1**: **not less than 1/10**. Rectangular with aspect ratio **2 to 1** or more: **not less than 1/8** | Chimney serving a masonry fireplace (ratio method) | 2113.16.2 figure/table method is an alternative | Conditional | Size the fireplace flue to the **1/12**, **1/10** or **1/8** ratio for the flue shape | Verified |
| 2113.16.2 | Fireplace flue figure and tables | Alternative: minimum net area per Figure 2113.16, using Table 2113.16(1) or 2113.16(2), manufacturer data, or field measurement. Chimney height measured from firebox floor to top of flue | Chimney serving a masonry fireplace (figure method) | Both tables are concatenated OCR; no table area or diameter is adopted. Figure 2113.16 is a figure, not a value source | Conditional | Do not pick a flue from the flattened tables; confirm published Table 2113.16(1)/(2) cells or measure the liner | Verify source |
| 2113.18 | Chimney cleanout | Cleanout within **150 mm** of the base of each flue; upper edge **not less than 150 mm** below the lowest inlet; opening height **not less than 150 mm**; noncombustible cover | Masonry chimney flue | Not required where the flue serves a masonry fireplace and cleaning is possible through the fireplace opening | Conditional | Provide a **≥ 150 mm** cleanout **150 mm** below the inlet unless the fireplace opening is the cleanout | Verified |
| 2113.19 | Chimney combustible clearance | Interior or in-wall: **50 mm** airspace. Entirely outside, including through soffit or cornice: **25 mm**. Airspace not filled except 2113.20 fireblocking | Masonry chimney next to combustibles | (1) UL 1777 lining listed for contact. (2) Built as part of masonry/concrete walls: combustibles **not less than 300 mm** from the inside of the nearest flue lining. (3) Exposed trim/sheathing may abut sidewalls if **not less than 300 mm** from that lining and overlap of chimney corners **not more than 25 mm** | Conditional | Keep **50 mm** (interior) or **25 mm** (fully exterior), or the **300 / 25 mm** abutment branches | Verified |
| 2113.20 | Chimney fireblocking | Fireblock spaces between chimneys and floors/ceilings with noncombustible material securely fastened; at wood joists, beams or headers, self-supporting or on metal/metal lath | Chimney passing through floor or ceiling | None stated | Conditional | Fireblock every wood floor/ceiling crossing at the chimney | Verified |

## 12. Dry-stack masonry

Apply only if dry-stack masonry is specified.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2114.1 | Dry-stack design path | Design of dry-stack masonry structures shall comply with Chapters 1 through 8 of **SBC 301** except as modified by 2114.2–2114.5 | Dry-stack masonry | Commentary to this clause names SBC 305, not SBC 301. The printed pointer is not corrected | Conditional | Confirm whether the published companion is SBC 301 or SBC 305 before designing dry-stack; do not switch books from commentary | Verify source |
| 2114.2–2114.5 | Dry-stack limits, materials and construction | Dry-stack masonry is prohibited in Risk Category IV. Use ASTM C90 concrete masonry units. Strength shall not exceed Table 2114.4 allowable stresses; stresses not in the table comply with SBC 305 Chapter 8. Construction per ASTM C946 | Dry-stack masonry in Risk Category I–III | Risk Category IV not permitted | Conditional | If dry-stack is proposed, keep it off Category IV, spec C90 / C946, and use Table 2114.4 | Verified |
| Table 2114.4 | Dry-stack allowable stresses | Gross-area allowable stresses: compression **0.31 MPa**; flexural tension horizontal span **0.21 MPa**, vertical span **0.12 MPa**; shear **0.07 MPa** | Dry-stack masonry designed to 2114.4 | Concatenated table; cells remain sequentially readable | Conditional | Cap dry-stack design at **0.31 / 0.21 / 0.12 / 0.07 MPa** on the gross area | Verified |

## 13. Project-use controls

1. Use **Verified** rows as design-coordination checks. They are still advisory and are not a stamped masonry specification or SCD NOC.
2. Do not issue **Verify source** rows (Table 2103.2.3 proportions; 2111.4.1 “Article 202”; Rumford **1/20** punctuation; 2113.10 fused sentences; Tables 2113.16(1)/(2); 2114.1 SBC 301 vs 305) as design-release values. Confirm the published text, then replace the held cell.
3. Do not apply 2109 adobe empirical design, Table 2109.2.3.1 bolt shears, or the **2113.5** two-story dwelling corbel branch to this high-rise hotel.
4. Do not apply 2113.11.2–2113.11.3 medium- or high-heat chimney millimetres to a hotel fireplace or residential-type appliance.
5. Keep masonry veneer on Chapter 14, fire-resistance on Chapter 7 / Table 705.5, inspections on Chapter 17, and structural design on SBC 305. Do not import those outbound millimetres, hours or frequencies.
6. Do not use commentary quantities (including ASTM grade MPa in 2103.1 commentary, C270 mortar-type narrative, **4°C** cold-weather commentary, **100 mm** wood-support commentary from 2304.13, or Figure 2113.16 example areas) as requirements.
7. Group R-1 is not named in Chapter 21. Do not invent an occupancy waiver or a high-rise masonry thickness table.

## 14. Coverage summary

- Inventory scope: numbered code paragraphs, exceptions, list items, tables and footnotes in the attached Chapter 21 extract (commentary, figures-as-examples, CS.md and outbound volumes excluded).
- Total independently checkable numeric records: **302**
- Verified: **234**
- Verify source: **68**

| Top-level section | Records | Verify source |
|---|---:|---:|
| 2101 | 0 | 0 |
| 2102 | 0 | 0 |
| 2103 | 19 | 15 |
| 2104 | 1 | 0 |
| 2105 | 0 | 0 |
| 2106 | 0 | 0 |
| 2107 | 8 | 0 |
| 2108 | 3 | 0 |
| 2109 | 69 | 2 |
| 2110 | 2 | 0 |
| 2111 | 70 | 1 |
| 2112 | 6 | 0 |
| 2113 | 120 | 50 |
| 2114 | 4 | 0 |
| **Total** | **302** | **68** |

Coverage cross-check against `SBC 201 Chapter 21 Masonry (2024)_CS.md` was topics-only: SBC 305 companion; veneer/fire/foundations live in other chapters; empirical adobe limited by SBC 305 Appendix A. No CS.md value was copied into a matrix cell. The CS.md adobe / veneer / fire takeaways are occupancy- and companion-filtered: adobe is omitted from project-use tables for this R-1 high-rise run.

## 15. Unresolved-source register

Hold points that appear in project-use as **Verify source**, plus flattened-table cells counted in the inventory. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 2103.2.3 | Concatenated LOCATION/MORTAR/COMPOSITION HTML. Scratch-coat, wall, floor and ceiling proportion tokens are not in discrete cells (**15** inventory records) | Confirm published Portland-cement tile mortar proportions. Do not mix from the fused string |
| 2111.4.1 | Grout pointer prints “Article **202**” of SBC 305; 2113.3.1 prints Article **2.2** | Confirm the published grout article. Do not treat **202** as a dimension. Vertical-bar millimetres remain Verified |
| 2111.7 Exception | Rumford throat area is printed “at least **1/20**, the cross-sectional area” | Confirm whether the published token is **1/20** of the opening. Conventional **500 / 200 / 100 mm** firebox rules are Verified |
| 2113.10 | After the **100 mm** nominal-thickness sentence, thermal-mass commentary appears fused into the code paragraph | Adopt **100 mm** only after confirming the published residential-chimney wall sentence boundary |
| Table 2113.16(1) | Concatenated diameter/area pairs (**16** cells). Footnote a (ASTM C315) is readable but does not repair the cells | Do not size a fireplace flue from the fused round-flue table |
| Table 2113.16(2) | Concatenated outside dimensions and areas (**34** cells) | Do not size a fireplace flue from the fused rectangular-flue table. Use 2113.16.1 ratios until the published table is confirmed |
| 2114.1 | Code text requires dry-stack design to SBC **301** Chapters 1–8; commentary names SBC **305** | Keep the printed SBC 301 pointer until the published companion is confirmed. Do not switch books from commentary |
| Table 2109.2.3.1 (inventory only) | **12.5 mm** bolt row prints dashes for embedment and shear (**2** records). Remaining bolt rows are readable | Adobe table is omitted from project-use. Do not use dashed **12.5 mm** cells even if adobe is later reopened |
