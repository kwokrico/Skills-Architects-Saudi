# SBC 201 Chapter 19 Concrete — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 19 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–7 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 19, source file `Reference\SBC 201 2024\source_reference\Chapter_19 — CONCRETE.txt`. Twin OCR `source_reference\Source\Chapter_19 — CONCRETE.txt` was compared (same code text; page stamps 1580 vs 1618).
- **Extraction audit:** Internal inventory: **36** independently checkable numeric records (**34** Verified, **2** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from SBC 304 / SBC 304-24, SBC 301 (including Section 12.8.6), Chapter 17, Section 2206, Chapter 7 / Table 721.1(2), ACI 117, ACI 506R, PCI MNL 128, ASTM E2634, ASTM C42, ASTM C171, ASTM C309, commentary examples, or the chapter summary. Where Chapter 19 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 19 does not name Group R-1.
2. Named occupancy in this chapter is **Group R-3** only (1901.7.1 Exception 1, 1901.7.2 Exception, 1906.1). Those waivers do not apply to the hotel.
3. The mixed-use podium with Group R-2 and Group B is a project statement. Concrete design, documents and inspections apply to the building, not per occupancy label.
4. The exact AHJ/permit pathway, project stage, seismic design category, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
5. Automatic sprinkler protection is not selected. Chapter 19 does not branch on NFPA 13 vs 13R.
6. Structural concrete design, durability, anchors and special-moment-frame rules live in **SBC 304** (and Chapter 17 for inspections). This extract does not fill those millimetres, covers, or frequencies.
7. **1901.7.1** code text says CIP tolerances shall be “in accordance with this section” and does not name the referenced standard. Commentary names ACI 117; that name is **not** adopted as a code value. **No ACI 117 millimetres are used.**
8. **1906.1** plain-footing relief (Group R-3, or any occupancy less than **two** stories of light-frame construction: **150 mm** thickness / **100 mm** projection) is omitted from project-use tables. It is not a high-rise hotel footing rule.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and structural system. |
| **Conditional** | Governs only when the stated feature, load path, seismic category or construction method exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 19 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 19 source text. |
| **Verify source** | OCR, flattened table, page-split, missing standard name, or incomplete sentence is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 19 application | Required project action |
|---|---|---|---|
| Structural system | Unconfirmed CIP / precast / composite / shotcrete mix | 1901.7.1, 1901.7.2, 1901.4 and 1908 each apply only to the method used | Lock CIP vs precast vs composite steel-concrete vs shotcrete on the structural notes |
| Slab on grade load path | Unconfirmed whether the podium/basement slab transmits vertical or lateral load to soil | 1901.2: non-structural ground slabs take only 1904 and 1907; slabs that collect structure loads take the full chapter and SBC 304 | Structural engineer to state whether the ground slab is a diaphragm or collector before calling it a “floating” slab |
| Seismic design category | Unconfirmed | 1901.5 Item 11 requires a slab-as-diaphragm statement only for SDC **D, E or F**; 1902.1.1 sends displacement to SBC 301 | Freeze SDC; if D–F, print the diaphragm yes/no on the foundation notes |
| CIP tolerance standard | 1901.7.1 does not name the standard in the code paragraph | Default CIP tolerances cannot be issued from this extract | Confirm the published CIP standard; do not fill ACI 117 millimetres from memory or commentary |
| Light-frame / R-3 footing relief | High-rise hotel; not Group R-3; not < **2** stories light-frame | 1906.1 **150 mm** / **100 mm** relief does not apply to the tower | Do not thin hotel footings to **150 mm** under 1906.1; reopen only for a confirmed ≤1-storey light-frame annex |
| Shotcrete | Not selected | Entire 1908 series is Conditional | If shotcrete is later specified (repair, irregular walls), apply Section 7; keep spiral-tied columns CIP |
| ICF / GFRC | Not selected | 1903.4 ASTM E2634 and 1903.3 PCI MNL 128 apply only if those products are used | Reopen those rows only if ICF walls or GFRC cladding are added |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Concrete cover, fire ratings and SI cannot be concluded from Chapter 19 (ratings are not in this chapter) | Align SBC 304 design, Chapter 7 ratings, Chapter 17 SI, SBPS and SCD comments before freeze |

## 4. Scope, companions and construction documents

Companion millimetres, covers, mix limits and inspection frequencies are **not** imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1901.1 | Chapter concrete scope | This chapter governs materials, quality control, design and construction of concrete used in structures | Concrete in the hotel | None stated | Direct | List Chapter 19 and SBC 304 on the structural code sheet | Verified |
| 1901.2 | Structural concrete design basis | Structural concrete shall be designed and constructed in accordance with this chapter and SBC 304 as amended in Section 1905 | Structural concrete members | Slabs on grade are not governed by this chapter except Sections 1904 and 1907 unless they transmit vertical loads or lateral forces from other parts of the structure to the soil | Direct | Send member design, mix and reinforcement to SBC 304; keep 1904 and 1907 on ground slabs even when they are non-structural | Verified |
| 1901.2 | Load-bearing ground slab | A slab on grade that transmits vertical loads or lateral forces from other parts of the structure to the soil shall comply with this chapter and SBC 304 | Ground slab used as a collector, diaphragm, or to take column/wall shear | Non-load-bearing slabs remain under 1904 and 1907 only | Conditional | If the podium or basement slab takes wind or seismic shear, specify it as structural concrete, not a floating slab | Verified |
| 1901.3 | Anchoring to concrete | Anchoring to concrete shall be in accordance with SBC 304 as amended in Section 1905, for cast-in (headed bolts, headed studs, hooked J- or L-bolts), post-installed expansion (torque- and displacement-controlled), undercut, screw and adhesive anchors | Concrete anchors of the listed types | None stated | External verification | Schedule facade, MEP and railing anchors to SBC 304; do not invent embedment or spacing here | Verified |
| 1901.4 | Composite steel-concrete | Systems of structural steel acting compositely with reinforced concrete shall be designed in accordance with Section 2206 | Composite steel-concrete members | None stated | External verification | If the hotel uses composite beams or decks, extract Section 2206 separately | Verified |
| 1901.5 | Concrete document list | Construction documents shall include: specified compressive strength at stated ages or stages; reinforcement strength or grade; size and location of structural elements, reinforcement and anchors; provision for creep, shrinkage and temperature dimensional change; magnitude and location of prestressing forces; anchorage length and lap-splice location and length; type and location of mechanical and welded splices; details and location of contraction or isolation joints in plain concrete; minimum compressive strength at posttensioning; stressing sequence for posttensioning tendons; and other information required by SBC 301 and Chapter 26 of SBC 304 | Structural concrete construction documents | None stated | Direct | Put the 1901.5 checklist on the structural drawing index before permit | Verified |
| 1901.5 Item 11 | SDC D–F slab diaphragm note | For structures assigned to Seismic Design Category D, E or F, construction documents shall include a statement if the slab on grade is designed as a structural diaphragm | Hotel assigned SDC D, E or F | None stated | Conditional | When SDC is D–F, print yes/no for the ground-slab diaphragm on the foundation notes | Verified |
| 1901.6 | Concrete special inspections | Special inspections and tests of concrete elements and concreting operations shall be as required by Chapter 17 | Concrete elements and placement | None stated | External verification | Coordinate the Chapter 17 concrete SI schedule; do not import Chapter 17 frequencies here | Verified |
| 1902.1.1 | Design displacement | Design displacement at each level shall be the total lateral deflection at that level calculated for the design earthquake using the procedures in Section 12.8.6 of SBC 301 | Seismic lateral deflection of concrete systems | None stated | External verification | Take storey displacement from the SBC 301 analysis; do not import 12.8.6 limits here | Verified |
| 1902.1.2 | Special structural wall | Special structural walls of cast-in-place or precast concrete shall comply with SBC 304 Sections 18.2.4 through 18.2.8, 18.10 and 18.11 as applicable, in addition to ordinary wall requirements; where SBC 301 refers to a “special reinforced concrete shear wall,” it means a “special structural wall” | Special concrete structural walls | None stated | External verification | If special walls are used, design to the named SBC 304 sections; import no millimetres here | Verified |
| 1903.1 | Concrete materials and tests | Materials used to produce concrete, concrete itself and testing thereof shall comply with the applicable standards listed in SBC 304 | Concrete materials and tests | None stated | External verification | Spec cement, aggregate, water, admixtures and reinforcement to SBC 304 listed standards | Verified |
| 1903.2 | Materials special inspections | Where required, special inspections and tests shall be in accordance with Chapter 17 | Concrete materials testing | None stated | External verification | Align material testing with the Chapter 17 statement of special inspections | Verified |
| 1903.3 | GFRC materials | Glass fiber-reinforced concrete and the materials used in such concrete shall be in accordance with PCI MNL 128 | GFRC panels | None stated | Conditional | If GFRC cladding is used, specify PCI MNL 128; do not take fire ratings from this chapter | Verified |
| 1903.4 | Flat-wall ICF forms | Insulating concrete form material used for forming flat concrete walls shall conform to ASTM E2634 | Flat-wall ICF systems | None stated | Conditional | If ICF walls are proposed, require ASTM E2634 form material on the spec | Verified |
| 1904.1 | Structural concrete durability | Structural concrete shall conform to the durability requirements of SBC 304 | Structural concrete | None stated | External verification | Assign SBC 304 exposure classes on the mix schedule; do not invent w/c or cover here | Verified |
| 1904.2 | Nonstructural concrete durability | The registered design professional shall assign appropriate durability requirements for nonstructural concrete | Nonstructural concrete | None stated | Direct | Note exposure and durability for toppings, fills and similar nonstructural hotel concrete on the spec | Verified |
| 1905.1 | SBC 304-24 modifications | The extract states that appropriate modifications have been reflected in SBC 304-24. No amendment list is printed | Structural concrete design | Incomplete 1905 text; no modifications tabulated | External verification | Use SBC 304-24 as the concrete design standard; do not reconstruct 1905 amendments from memory | Verify source |

## 5. Structural tolerances

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1901.7 | Default structural tolerances | Where not indicated in construction documents, structural tolerances for concrete structural elements shall be in accordance with this section | CIP or precast structural concrete when drawings omit tolerances | None stated | Direct | Either print explicit tolerances on the drawings or adopt the 1901.7 default | Verified |
| 1901.7.1 | Cast-in-place tolerance standard | CIP structural-element tolerances shall be in accordance with this section. The code paragraph in this extract does not name the referenced standard | CIP structural concrete | The extract’s detached one- and two-family waiver does not apply to this occupancy. Shotcrete (printed “Shortcrete”) is not required to comply with this CIP section | Direct | Confirm the published CIP tolerance standard before issuing the spec; do not fill millimetres from commentary or memory | Verify source |
| 1901.7.2 | Precast tolerance standard | Precast concrete structural-element tolerances shall be in accordance with ACI ITG-7 | Precast structural elements | The extract’s detached one- and two-family waiver does not apply to this occupancy | Conditional | If the hotel uses precast (rooms, stairs, facade), state ACI ITG-7 on the precast spec | Verified |

## 6. Slab on grade

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1907.1 | Ground-supported slab thickness | Concrete floor slabs supported directly on the ground shall be **not less than 90 mm** thick | Hotel floor slabs on ground (enclosed occupiable floors, basement, BOH) | None stated for thickness | Direct | Set the ground-floor and basement slab schedule to **≥ 90 mm**; do not treat a thinner topping as the code slab | Verified |
| 1907.1 | Ground-slab vapor retarder | A **150 microns (0.15 mm)** polyethylene vapor retarder with joints lapped **not less than 150 mm** shall be placed between the base course or subgrade and the concrete floor slab, or other approved equivalent methods or materials | Concrete floor slabs on ground | Vapor retarder is not required for driveways, walks, patios and other flatwork that will not be enclosed later; or where approved based on local site conditions | Direct | Show the retarder and **150 mm** laps under enclosed hotel slabs; do not omit it under guest-area or BOH finishes | Verified |

## 7. Shotcrete

Apply only if shotcrete is specified. Commentary panel sizes, ACI 506R wire-fabric spacing, spiral-pitch millimetres and steam-temperature examples are excluded.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1908.1 | Shotcrete chapter overlay | Shotcrete is mortar or concrete pneumatically projected at high velocity onto a surface; except as specified in this section, shotcrete shall conform to this chapter for plain or reinforced concrete | Shotcrete used on the hotel | Section 1908 modifications govern over the general chapter rules | Conditional | If shotcrete is specified, apply this section in addition to the rest of Chapter 19 | Verified |
| 1908.3 | Shotcrete coarse aggregate | Coarse aggregate, if used, shall **not exceed 19 mm** | Shotcrete mix with coarse aggregate | None stated | Conditional | Cap shotcrete coarse aggregate at **19 mm** on the mix submittal | Verified |
| 1908.4.1–1908.4.2 | Shotcrete bar size and spacing | Maximum reinforcement **Dia 16** unless preconstruction tests show adequate encasement of larger bars. **Dia 16** or smaller: minimum **65 mm** clearance between parallel bars. Larger bars: minimum clearance **six diameters**. Two curtains: nearer-to-nozzle curtain minimum **12 bar diameters**; remaining curtain **six bar diameters** | Shotcrete with bar reinforcement | Building official may reduce required clearances where preconstruction tests show adequate encasement | Conditional | Draw shotcrete walls at **Dia 16** (or tested larger) with the stated clearances; congested cages need a preconstruction panel | Verified |
| 1908.4.3 | Shotcrete noncontact lap | Lap splices of reinforcing bars shall use the noncontact lap splice method with a minimum clearance of **50 mm** between bars | Shotcrete bar laps | Contact laps permitted when approved from satisfactory preconstruction tests and a plane through the spliced-bar centers is perpendicular to the shotcrete surface | Conditional | Detail **50 mm** separated laps; do not bundle contact laps without an approved test | Verified |
| 1908.4.4 | Spirally tied columns | Shotcrete shall not be applied to spirally tied columns | Columns with spiral ties | None stated | Conditional | Keep spiral-tied hotel columns as cast-in-place; do not shotcrete them | Verified |
| 1908.5 | Shotcrete preconstruction panel | Where 1908.4 requires preconstruction tests, a test panel shall be shot, cured, cored or sawn, examined and tested before the project; thickness and reinforcing shall reproduce the thickest and most congested design area; shot at the same angle with the same nozzle, mix and equipment; reports submitted as specified in Section 1704.5 | Preconstruction tests required by 1908.4 | Substitute equipment only if approved by the building official | Conditional | When bars larger than **Dia 16** or reduced clearance is proposed, shoot the congested mockup before production | Verified |
| 1908.6 | Rebound removal | Rebound or accumulated loose aggregate shall be removed from surfaces before the initial or any succeeding layer; rebound shall not be used as aggregate | Shotcrete placement | None stated | Conditional | Inspect each layer for rebound before the next pass; do not recycle rebound into the mix | Verified |
| 1908.7 | Shotcrete construction joints | Unfinished work shall not stand for more than **30 minutes** unless edges are sloped to a thin edge. Square joints are permitted for elements under compression and for construction joints shown on the approved construction documents. Sloping and square edges shall be cleaned and wetted before adjacent material is placed | Shotcrete stoppages and joints | Square joints permitted as stated for compression members and documented construction joints | Conditional | Limit cold joints to **30 minutes** or taper the edge; clean and wet before continuing | Verified |
| 1908.8 | Defective shotcrete | In-place shotcrete that exhibits sags, sloughs, segregation, honeycombing, sand pockets or other obvious defects shall be removed and replaced; shotcrete above sags and sloughs shall be removed and replaced while still plastic | Defective shotcrete | None stated | Conditional | Reject and replace defective shotcrete; cut out plastic sags before they harden | Verified |
| 1908.9–1908.9.2 | Shotcrete curing | During the specified curing periods, shotcrete shall be maintained above **4°C** and in a moist condition. Initial curing: continuously moist for **24 hours** after shotcreting is complete, or sealed with an approved curing compound. Final curing: continue for **seven days** after shotcreting, or **three days** if high-early-strength cement is used, or until the specified strength is obtained; final curing is the initial process or an approved moisture-retaining cover | Shotcrete after placement | High-early-strength cement allows final curing of **three days** or until specified strength | Conditional | Write the **24-hour** / **7-day** (or **3-day**) moist-cure and **> 4°C** hold into the shotcrete specification | Verified |
| 1908.10 | Large-aggregate test specimens | Strength tests by an approved agency on representative specimens water-soaked at least **24 hours**. When maximum-size aggregate is **larger than 9.5 mm**, specimens shall consist of not less than **three 75 mm** cores or **75 mm** cubes | Shotcrete with max aggregate **> 9.5 mm** | None stated | Conditional | Take **three 75 mm** cores or cubes and soak **24 hours** before test | Verified |
| 1908.10 | Small-aggregate test specimens | When maximum-size aggregate is **9.5 mm or smaller**, specimens shall consist of not less than diameter **50 mm** cores or **50 mm** cubes (water-soaked at least **24 hours**) | Shotcrete with max aggregate **≤ 9.5 mm** | Extract omits an explicit count before “diameter **50 mm** cores” | Conditional | Confirm the published specimen count before accepting **50 mm** cores or cubes; do not assume a number | Verify source |
| 1908.10.1 | Shotcrete sampling frequency | Specimens shall be taken from in-place work or test panels at least once each shift, but not less than one for each **40 m³** of shotcrete | Production shotcrete | None stated | Conditional | Sample every shift and every **40 m³**, whichever is more frequent | Verified |
| 1908.10.2 | Shotcrete test-panel size | When maximum-size aggregate is **larger than 9.5 mm**, test panels shall have minimum dimensions of **450 mm by 450 mm**. When maximum-size aggregate is **9.5 mm or smaller**, test panels shall have minimum dimensions of **300 mm by 300 mm**. Panels shot in the same position as the work, during the work, by the nozzlemen doing the work, and cured as the work | Test panels used for strength tests | None stated | Conditional | Build **450 mm** or **300 mm** square panels to match the mix aggregate | Verified |
| 1908.10.3 | Shotcrete strength acceptance | Average compressive strength of **three** cores from in-place work or a single test panel shall equal or exceed **0.85f′c** with no single core less than **0.75f′c**. Average of **three** cubes shall equal or exceed **f′c** with no individual cube less than **0.88f′c**. Locations represented by erratic core or cube strengths shall be retested | Core or cube strength tests | None stated | Conditional | Accept shotcrete only against the core or cube ratios; retest erratic locations | Verified |

## 8. Project-use controls

1. Use **Verified** rows as design-coordination checks. They are still advisory and are not a stamped concrete specification or SCD NOC.
2. Do not issue **Verify source** rows (unnamed CIP tolerance standard; incomplete 1905 amendment list; **50 mm** shotcrete specimen count) as design-release values. Confirm the published text, then replace the held cell.
3. Do not apply the 1901.7.1 / 1901.7.2 detached-dwelling waivers, or the 1906.1 **150 mm** / **100 mm** light-frame footing relief, to the high-rise hotel.
4. Keep non-structural ground slabs on 1904 + 1907 only, until the structural engineer confirms the slab does not transmit structure loads. If it does, the full chapter and SBC 304 apply.
5. Do not import SBC 304 cover, mix, development length, or Chapter 7 fire-resistance hours into this schedule.
6. Do not use commentary quantities (including **17250–138000 kPa**, **750 mm** preconstruction panels, ACI 506R **50 mm** wire-fabric spacing, **66°C** steam, or **5°C** final-cure commentary) as requirements.

## 9. Coverage summary

- Inventory scope: numbered code paragraphs, exceptions and list items. Commentary, figures, ACI 506R recommendations and the chapter summary are excluded.
- Total independently checkable numeric records: **36**
- Verified: **34**
- Verify source: **2**

| Top-level section | Records | Verify source |
|---|---:|---:|
| 1901 | 0 | 0 |
| 1902 | 0 | 0 |
| 1903 | 0 | 0 |
| 1904 | 0 | 0 |
| 1905 | 0 | 0 |
| 1906 | 3 | 0 |
| 1907 | 3 | 0 |
| 1908 | 30 | 2 |
| **Total** | **36** | **2** |

Coverage cross-check against `SBC 201 Chapter 19 Concrete (2024)_CS.md` was topics-only: SBC 304 companion; 1906/1907 ground-floor locks; fire ratings not in this chapter. No CS.md value was copied into a matrix cell. The CS.md 1906 **150 mm** / **100 mm** lock is occupancy-filtered out of project-use tables for this R-1 high-rise run.

## 10. Unresolved-source register

Hold points that appear in project-use as **Verify source**, plus the two numeric inventory records behind the 1908.10 small-aggregate row. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 1901.7.1 | Code paragraph requires CIP tolerances “in accordance with this section” but does not name the standard. Commentary names ACI 117; that name is not code text in this extract. Exception 2 prints **Shortcrete** | Confirm the published CIP standard. Do not adopt ACI 117 millimetres from commentary or memory. Treat Exception 2 as shotcrete, which has its own Section 1908 |
| 1905.1 | Extract states modifications are reflected in SBC 304-24; no amendment list is printed | Use SBC 304-24; do not reconstruct 1905 modifications |
| 1908.10 small-aggregate specimens | “not less than diameter **50 mm** cores or **50 mm** cubes” omits an explicit specimen count (the **> 9.5 mm** branch states **three**). Two inventory records (50 mm cores; 50 mm cubes) | Confirm published count before accepting **50 mm** cores or cubes. The **three 75 mm** branch is Verified and is not held |
