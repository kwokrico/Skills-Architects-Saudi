# SBC 201 Chapter 15 Roof Assembly — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 15 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–14 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 15, source file `Reference\SBC 201 2024\source_reference\Chapter_15 — ROOF ASSEMBLY.txt`. Twin OCR `source_reference\Source\Chapter_15 — ROOF ASSEMBLY.txt` was compared for page-split continuations (same fused tables; page stamps ~1425 vs ~1495).
- **Extraction audit:** Internal inventory: **525** independently checkable numeric records (**220** Verified, **305** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Section 1611, SBC 701 Chapter 11, Section 705.11, Table 705.5, Table 601, Section 1202.2, Section 2405.5, Section 2610, Section 3102, Chapter 16 / 22 / 24 / 26, SBC 301, SBC 801, Appendix D, commentary examples, or the chapter summary. Where Chapter 15 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 15 does not name Group R-1.
2. Named occupancy groups in this chapter are **R-3** and **U** only. The 1502.4 gutter exception (R-3, private garages, Type V) does **not** list R-1. Table 1505.1 nonclassified coverings (R-3 and U, FSD **≥ 1.8 m**), the cedar/redwood note (**≤ 2** stories, **≤ 560 m²**, FSD **≥ 3.0 m**), and Table 1507.4.3(1) Note a (Group **U** G-60 coating) are omitted from project-use tables.
3. The mixed-use podium with Group R-2 and Group B is a project statement. Roof class, drainage and rooftop-structure limits apply to the building, not per occupancy label.
4. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
5. Construction type is unconfirmed. Types I and II are the expected high-rise hotel path; Type III is Conditional; Type V is not a lead Direct check for an occupied floor above 23 m. **1511.6.3** Type V mechanical-screen extras are omitted.
6. Automatic sprinkler protection is not selected. Chapter 15 does not choose NFPA 13 vs 13R.
7. Roof-covering system (membrane vs metal vs steep-slope), aggregate surfacing, vegetative roof, PV and occupied-roof program are unconfirmed.
8. Appended tables 1504.2, 1504.9, 1505.1, 1507.1.1(1)–(3), 1507.3.7, 1507.4.3(1), 1507.8.7 and 1507.9.8 are concatenated OCR. **No fused cell is adopted.** Footnotes that remain readable are used only where the note text is unambiguous.
9. **1511.2.4 Exception 3** is a repeated page-split dump. **1511.3 / 1511.3.1 / 1511.3.2** headings are missing. Those holds are **Verify source**.
10. Ice-barrier clauses and 1507.8.1.1 / 1507.9.1.1 solid-sheathing lines are printed **Not applicable in the Kingdom**.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry, construction type and roof system. |
| **Conditional** | Governs only when the stated covering, rooftop structure, FSD, construction type or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 15 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 15 source text or an unambiguous table footnote. |
| **Verify source** | OCR, flattened table, page-split, missing section number, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 15 application | Required project action |
|---|---|---|---|
| Construction type | Unconfirmed | Table 1505.1 class, penthouse height (Type I unlimited vs **5500 mm**), ME-screen combustible options and 1511.2.4 rating reliefs key off type | Freeze IA/IB/IIA/IIB (or other) on the code sheet before roof-class and penthouse details |
| Roof covering system | Unconfirmed (low-slope membrane expected on the tower) | 1507 slope, underlayment, edge-metal and fire-class paths change with the selected covering | Lock BUR / modified bitumen / single-ply / metal / other on the roof specification before detailing |
| Fire-separation distance | Unconfirmed | 1511.2.4 penthouse rating and 1511.6 ME-screen rating use **1.5 m** and **6 m** FSD branches | Plot FSD at the roof edge; do not assume a no-rating penthouse wall |
| Aggregate surfacing | Not selected | Table 1504.9 parapet heights are fused OCR; footnotes still set **50 mm** gravel-stop and Exposure D **+ 200 mm / ≥ 300 mm** | If gravel/ballast is proposed, verify the published table before setting parapet height |
| Vegetative / landscaped roof | Not selected | 1505.10 / 1507.15 send fire design to ANSI/SPRI VF-1 and loads to 1607.14.2.2 / SBC 801 | Reopen this extract only if a roof garden is programmed |
| Rooftop PV / BIPV | Not selected | 1505.8–1505.9 and 1507.16–1507.17 add fire class and steep-slope millimetres | If PV is added, lock UL 2703 / UL 7103 listing against Table 1505.1 |
| Cooling towers / tanks | Hotel plant expected; sizes unconfirmed | 1511.4 noncombustible trigger is **23 m²** or **4.6 m** on a roof **> 15 m**; 1511.3 body text is missing | Size tower base area and tank locations; verify published 1511.3 before placing tanks over shafts |
| Occupied roof / amenity | Unconfirmed | Drainage, cricket, parapet coping and 1511 area limits still apply; occupant-load sprinklers are outbound to Chapter 9 | Confirm whether the roof is occupied; extract Chapter 9 separately for occupied-roof sprinklers |
| Drain sizing | Outbound | 1502.1 / 1502.2 send sizing to **1611** and SBC **701** Chapter 11 | Plumbing/structural to size primary and secondary drains; this matrix only locks the **100 mm** scupper minimum |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Roof class, penthouse construction and rooftop plant cannot be concluded from Chapter 15 alone | Align roof specification, SBPS and SCD comments before design freeze |

## 4. Drainage and overflow

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1502.1 | Roof drainage design path | Design and install roof drainage to this section, **Section 1611** and **SBC 701 Chapter 11** | Hotel roofs and overflow systems | Drain millimetres and rainfall intensity are outbound | External verification | Assign primary/secondary sizing to plumbing and structure; do not invent 1611 or 701 values here | Verified |
| 1502.2 | Secondary overflow drainage | Where roof drains are required, provide secondary (emergency overflow) drains or scuppers where perimeter construction can entrap water if the primary drains backup | Roofs with parapets or other upstands that can pond | Secondary drainage is not required where the roof cannot pond (running text intent is commentary; the code trigger is entrapment) | Direct | Show a second drain path at every ponding roof; size it as if the primary system is dead | Verified |
| 1502.3 | Scupper opening size | Scuppers used for secondary drainage shall be sized so ponding does not exceed the **1611.1** design depth; opening dimension **not less than 100 mm**; ignore primary flow when locating and sizing | Secondary drainage by scupper | 1611.1 ponding depth is outbound | Direct | Draw scuppers **≥ 100 mm** in both directions of the opening and locate them independently of the primary drains | Verified |
| 1502.4 | Exterior gutter material | Exterior gutters and leaders shall be noncombustible or minimum **Schedule 40** plastic pipe | Gutters/leaders on the outside of the building | Exception: Group **R-3**, private garages and Type **V** — that exception does not name R-1 | Direct | Specify noncombustible or **Schedule 40** leaders on the hotel; do not take the R-3/Type V waiver | Verified |

## 5. Weather protection, flashing and parapets

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1503.1 | Roof covering required | Roof decks shall be covered with approved roof coverings secured and installed per this chapter and the manufacturer’s approved instructions | Every roof deck | None stated | Direct | Name the listed covering on the roof specification; do not leave a bare hotel deck | Verified |
| 1503.2–1503.2.1 | Metal flashing thickness | Install flashing to keep water out at copings, permeable materials, parapet intersections and penetrations; metal flashing shall be corrosion-resistant and **not less than 0.48 mm** (No. 26 galvanized) | Wall/roof intersections, gutters, slope/direction changes and roof openings | None stated | Direct | Set flashing gauge to **≥ 0.48 mm** corrosion-resistant metal at every roof interruption | Verified |
| 1503.3 | Parapet positive drainage | Cope or cover parapets per 1503.3.1–1503.3.2; the top surface shall provide positive drainage | Any parapet | None stated | Direct | Slope the coping to the roof; do not pond on the parapet cap | Verified |
| 1503.3.1 | Rated-parapet coping width | Parapets required by **Section 705.11** shall be coped/covered with weatherproof materials of width **not less than** the parapet thickness, without decreasing the wall fire-resistance rating | Fire-resistance-rated parapet | 705.11 height/rating values are outbound | External verification | Make the coping at least as wide as the wall; confirm the 705.11 rating in Chapter 7 | Verified |
| 1503.3.2 | Exception-parapet coping | Parapets meeting a **705.11** exception still require a weatherproof covering of width **not less than** the parapet thickness | Parapet that uses a 705.11 exception | 705.11 exception list is outbound | Conditional | If the AHJ accepts a 705.11 exception, still cap the full wall thickness | Verified |
| 1503.4 | Attic ventilation pointer | Intake and exhaust vents shall comply with **Section 1202.2** and the vent manufacturer’s instructions | Attic or rafter space that is ventilated | 1202.2 free-area millimetres are outbound | External verification | If a ventilated attic exists, extract 1202.2; most concrete hotel roofs will not use this path | Verified |
| 1503.5 | Cricket / saddle width | Install a cricket or saddle on the ridge side of any chimney or penetration **greater than 760 mm** wide measured perpendicular to the slope; covering shall be sheet metal or the roof covering | Penetration or chimney **> 760 mm** wide | Exception: unit skylights per **2405.5** with manufacturer flashing | Conditional | Add crickets behind wide plant curbs and chimneys; omit only for listed unit skylights | Verified |

## 6. Wind, edge and aggregate performance

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1504.1 | Roof wind-load path | Roof decks and coverings shall be designed for wind loads per **Chapter 16** and 1504.2–1504.5 | All hotel roofs | Chapter 16 speeds/pressures are outbound | External verification | Structural to lock V / exposure; this chapter only adds covering tests | Verified |
| 1504.3.1.3 | Clay/concrete tile lift coefficient | Lift coefficient shall be **0.2**, or determined by SBCCI SSTD 11 or ASTM C1570 | Clay or concrete tile covering | Tile on a high-rise hotel is not assumed | Conditional | If tile is used, put **0.2** (or a tested coefficient) on the tile calculation | Verified |
| 1504.4–1504.4.2 | Non-ballasted covering wind tests | Mechanically attached or adhered 1507 coverings shall resist Chapter 16 C&C pressures (ASD permitted); BUR, modified bitumen, single-ply and metal on a solid deck: FM 4474, UL 580 or UL 1897; structural standing-seam: ASTM E1592 or FM 4474; through-fastened: FM 4474, UL 580 or ASTM E1592 | Typical hotel low-slope or structural metal roof | Ex. 1 cold-formed steel per **2210.1**; Ex. 2 aluminium per **2002.1** | Direct | Require a listed wind-uplift assembly on the roof specification; do not substitute an untested membrane | Verified |
| 1504.5 | Ballasted low-slope design | Ballasted single-ply with slope **< 2:12** shall be designed to ANSI/SPRI RP-4 | Ballasted membrane **< 2:12** | None stated | Conditional | If ballast is used, design to RP-4; do not assume a loose-laid gravel roof is unregulated | Verified |
| 1504.6 | Low-slope metal edge test | Metal edge systems (except gutters and counterflashing) on BUR, modified bitumen and single-ply with slope **< 2:12** shall be designed to Chapter 16 and tested to ANSI/SPRI ES-1 RE-1, RE-2 and RE-3; V from Figures 1609.3(1)–(4) | Low-slope membrane roofs | Gutters and counterflashing are excluded from this clause | Direct | Specify ES-1 tested fascia/coping; take V from Chapter 16 figures, not from a product catalogue | Verified |
| 1504.6.1 | Membrane-securing gutter test | Gutters that secure the membrane edge on low-slope (**< 2:12**) BUR, modified bitumen or single-ply shall resist Section 1609 loads and be tested to SPRI GT-1 G-1 and G-2 | Gutter used as the membrane edge restraint | Ordinary hung gutters that do not secure the membrane are 1502.4, not this test | Conditional | If the gutter clamps the membrane, add GT-1 tests to the edge-metal submittal | Verified |
| 1504.7 | Low-slope weathering hours | Low-slope (**< 2:12**) 1507 coverings shall show physical integrity after **2,000 hours** accelerated weathering (ASTM G152, G154 or G155) | Low-slope hotel covering | Flexural membranes must not lose significant tensile/breaking strength | Direct | Require the **2,000-hour** weathering report on the membrane submittal | Verified |
| 1504.8 | Low-slope impact resistance | Low-slope (**< 2:12**) 1507 coverings shall resist impact per ASTM D3746, ASTM D4272, or FM 4470 foot-traffic | Low-slope hotel covering | None stated | Direct | Put the impact-test listing on the roof-covering data sheet | Verified |
| Table 1504.2 | Steep-slope shingle wind class | ASTM D7158 / D3161 classification cells are **not adopted** | Asphalt, metal or PV shingles using Table 1504.2 | Footnote a: standard D7158 calcs assume Exposure B or C and height **≤ 18 m**; additional calculations are required outside those assumptions | External verification | Do not pick Class D/G/H from the fused grid. The stated hotel is **> 18 m**; require the extra D7158 calculation | Verify source |
| Table 1504.9 | Aggregate-roof parapet height | Parapet millimetre cells are **not adopted** | Aggregate-surfaced roofs | Note c: where the table cell is **50 mm**, a gravel stop **≥ 50 mm** from the roof and **≥** aggregate height is permitted. Note d: Exposure D = Exposure C height **+ 200 mm**, and **not less than 300 mm**. Note a interpolation is permitted | Conditional | If gravel is used, verify the published table; until then apply only the readable **50 mm** / Exposure D **+ 200 mm / ≥ 300 mm** footnotes | Verify source |

## 7. Fire classification

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1505.1 | Roof-covering fire class | Class A, B and C assemblies required to be listed shall be tested to ASTM E108 or UL 790; FRTW roof coverings also to ASTM D2898; minimum class shall comply with **Table 1505.1** by construction type | Hotel roof assembly | Exception: skylights and sloped glazing that comply with Chapter 24 or Section 2610 | Direct | Put a listed Class A/B/C assembly on the specification once construction type is frozen | Verified |
| Table 1505.1 | Minimum class by construction type | Class-letter cells are **not adopted** (`BBBC°BC°BBC°` fusion with degree symbols) | Types IA through VB | Unlettered note: otherwise as required for Urban Wildland Interface or Appendix D fire district. Nonclassified R-3/U and ≤2-storey cedar/redwood notes do **not** name R-1 and are omitted | External verification | Hold the roof-class letter until the published table is verified; do not reconstruct Class C on IIB/IIIB/VB from commentary | Verify source |
| 1505.2 | Class A permitted on all types | Class A assemblies are effective against severe fire-test exposure, shall be listed/identified Class A, and are permitted on **all** construction types | Any construction type | Ex. 1 brick/masonry/exposed concrete deck; Ex. 2 ferrous/copper/metal/clay/concrete/slate on noncombustible decks (or metal sheets on noncombustible framing without a deck); Ex. 3 copper sheets **≥ 4.9 kg/m²** over combustible decks; Ex. 4 slate over ASTM D226 Type II over combustible decks — those four paths need not be listed | Direct | Prefer a listed Class A membrane on the hotel; if using copper over a combustible deck, keep **≥ 4.9 kg/m²** | Verified |
| 1505.3–1505.4 | Class B and Class C listing | Class B (moderate) and Class C (light) assemblies shall be listed and identified by an approved agency | Where Table 1505.1 requires B or C | Table 1505.1 cells unread; do not take Class C from commentary | External verification | Do not specify Class C on the high-rise hotel until the published table confirms it for the locked type | Verified |
| 1505.7 | Special-purpose wood underlayment | Special-purpose wood shingle/shake roofs need **16 mm** Type X water-resistant gypsum under **≥ 12.5 mm** wood-panel solid sheathing or **25 mm** nominal spaced sheathing, plus 1507.8 / 1507.9 grading | Only buildings permitted by Table 1505.1 Note c | Note c is the ≤**2**-storey / **560 m²** / **3.0 m** FSD cedar path — not this hotel | Conditional | Do not use 1505.7 as a high-rise hotel covering; reopen only for a confirmed Note c annex | Verified |

## 8. Low-slope coverings

Hotel tower roofs are treated as low-slope membranes unless a different covering is locked. Steep-slope systems are Section 9.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1507.10.1 | Built-up roof slope | Design slope **not less than** one-fourth unit vertical in 12 (**2-percent**); coal-tar BUR **not less than** one-eighth in 12 (**1-percent**) | Built-up roof | Coal-tar branch only | Direct | Set the hotel membrane slope to **≥ 2-percent** unless a documented coal-tar BUR uses **1-percent** | Verified |
| 1507.11.1 | Modified-bitumen slope | Design slope **not less than** one-fourth in 12 (**2-percent**) | Modified-bitumen roof | None stated | Direct | Keep modified-bitumen fields at **≥ 2-percent** | Verified |
| 1507.12.1 | Single-ply slope | Design slope **not less than** 1/4 in 12 (**2-percent**) | Single-ply membrane | None stated | Direct | Keep TPO/PVC/EPDM fields at **≥ 2-percent** | Verified |
| 1507.12.3 | Ballasted single-ply install | Ballasted roofs with slope **< 2:12** shall comply with this section and 1504.5; stone ballast ASTM D448 or D7655 | Ballasted membrane **< 2:12** | None stated | Conditional | If ballast is used, specify ASTM D448/D7655 stone and RP-4 design together | Verified |
| 1507.13.1 | SPF roof slope | Design slope **not less than** one-fourth in 12 (**2-percent**) | Sprayed polyurethane foam roof | None stated | Conditional | Use SPF only with **≥ 2-percent** slope | Verified |
| 1507.13.3 | SPF coating window | Apply a Table 1507.13.3 liquid protective coating **not less than 2 hours** and **not more than 72 hours** after the foam | SPF roof | Foam plastics also to Chapter 26 (outbound) | Conditional | Put the **2–72 hour** coating window in the SPF method statement | Verified |
| 1507.14.1 | Liquid-applied slope | Design slope **not less than** one-fourth in 12 (**2-percent**) | Liquid-applied roofing | None stated | Conditional | Keep liquid-applied roofs at **≥ 2-percent** | Verified |
| 1507.10.2 / 1507.12.2 | Membrane material standards | BUR materials shall comply with Table 1507.10.2 or UL 55A; single-ply with Table 1507.12.2; modified bitumen with the ASTM list in 1507.11.2 | Selected membrane | Tables 1507.10.2 and 1507.12.2 are ASTM lists (no millimetres) | Direct | Cite the matching ASTM/UL standard on the product data sheet | Verified |

## 9. Steep-slope systems (if used)

Use these rows only where an amenity canopy, porte-cochère or annex uses a steep-slope covering. Do not apply wood-shake exposure grids to the concrete hotel tower.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1507.1.2 | Ice barrier not used | Ice barriers are **not applicable in the Kingdom** | Steep-slope underlayment path | Same N/A statement at 1507.2.7, 1507.5.4, 1507.6.4, 1507.7.4, 1507.8.4, 1507.9.4, 1507.16.4, 1507.17.4.2 | Direct | Do not draw ice-barrier underlayment on KSA hotel roofs | Verified |
| 1507.1.1 Ex. 1–2 | Alternate underlayment geometry | Ex. 1: **100 mm** self-adhering ASTM D1970 strips over deck joints, plus approved underlayment where V **< 54 m/s**. Ex. 2: two layers ASTM D226 Type II or D4869 Type IV — **475 mm** starter, **900 mm** sheets lapped **475 mm**, fasteners **300 mm** grid / **150 mm** at laps, end laps **100 mm** offset **1800 mm**, caps **≥ 25 mm**; ring-shank **≥ 2.10 mm**, smooth **≥ 2.31 mm**, penetration **≥ 19 mm** | Steep-slope coverings that use 1507.1.1 | Ex. 3: structural metal panels that need no underlayment. Cap thickness token **0.25** in Ex. 2 has no unit | Conditional | If using the two-layer alternative, lock the **475 / 900 / 300 / 150 / 1800 mm** pattern; do not adopt the unitless **0.25** | Verified |
| 1507.2.2 / 1507.2.5–1507.2.6 | Asphalt shingle slope and fasteners | Use only on slopes **≥ 2:12** (**17-percent**); double underlayment from **2:12** up to **4:12** (**33-percent**). Nails: **2.7 mm** shank, **9.5 mm** head, **19 mm** into sheathing (through if sheathing **< 19 mm**). Not less than **four** fasteners per strip or **two** per individual shingle; manufacturer method where slope **> 21:12** | Asphalt shingles | None stated | Conditional | Keep asphalt off low-slope hotel fields; if used on a canopy, lock **2:12** and the fastener counts | Verified |
| 1507.2.8.1–1507.2.8.3 | Asphalt flashing and drip edge | Base flashing: metal **≥ 0.50 mm** or mineral roll **≥ 3.75 kg/m²**; cap **≥ 0.50 mm**. Open metal valley **≥ 600 mm**; two-ply open valley **450 mm** + **900 mm**; closed valley **≥ 900 mm**. Drip edge: laps **≥ 50 mm**, vertical leg **≥ 38 mm**, **≥ 6.5 mm** below sheathing, **≥ 50 mm** onto the roof, fasteners **≤ 300 mm** o.c. | Asphalt shingle roofs | Table 1507.2.8.2 metal thicknesses are readable and may be used for open valleys | Conditional | Detail drip edge and valley widths on the canopy drawings | Verified |
| 1507.3.2 / 1507.3.6 / 1507.3.9 | Clay/concrete tile slope and flashing | Slope **≥ 2½:12** (**21-percent**); double underlayment to **4:12** (**33-percent**). Fasteners: 11-gage, **8.0 mm** head, **19 mm** into deck; wire **≥ 2.1 mm**; perimeter **three** courses and **≥ 900 mm**. Metal flashing **≥ 0.48 mm**; valley **≥ 275 mm** each way with **≥ 25 mm** rib, end laps **≥ 100 mm**; at **≥ 3:12** add **900 mm** valley underlayment | Clay or concrete tile | Table 1507.3.7 fastener grid is fused — not adopted. Note b not applicable to KSA. Notes c–e (**24:12** nose fastening; **25 × 50 mm** battens, **3.2 mm** riser or **1200 mm** battens with **12.5 mm** gaps, required **> 7:12**) remain readable | Conditional | If tile is used, lock **2½:12** and valley flashing; do not pick fastener counts from the fused table | Verified |
| 1507.4.2 | Metal panel minimum slopes | Lapped non-soldered without lap sealant: **≥ 3:12** (**25-percent**). With lap sealant: **≥ ½:12** (**4-percent**). Standing seam: **≥ ¼:12** (**2-percent**) | Metal roof panels | None stated | Conditional | Match panel type to the slope branch on the canopy or plant screen roof | Verified |
| 1507.5.2 / 1507.5.7 | Metal shingle slope and valley | Slope **≥ 3:12** (**25-percent**). Valley **≥ 200 mm** each way, rib **≥ 19 mm**, end laps **≥ 100 mm**; cement underlayment or self-adhered sheet where slope **< 7:12** (**58-percent**) | Metal roof shingles | None stated | Conditional | Keep metal shingles off roofs flatter than **3:12** | Verified |
| 1507.6.2 | Mineral-surfaced roll slope | Do not apply below **1:12** (**8-percent**) | Mineral-surfaced roll roofing | None stated | Conditional | Do not use roll roofing as a dead-flat hotel membrane | Verified |
| 1507.7.2 / 1507.7.6–1507.7.7 | Slate slope, headlap and valley | Slope **≥ 4:12**. Headlap: **100 mm** where **4:12 < slope < 8:12**; **75 mm** where **8:12 < slope < 20:12**; **50 mm** where slope **> 20:12**; **two** fasteners per slate. Valley **≥ 375 mm** wide, metal **≥ 0.455 mm** G90; chimney cap felt **100 mm** / **25 mm** / **50 mm** laps | Slate shingles | Table 1507.7.6 cells are readable | Conditional | If slate is used, apply the headlap row that matches the locked slope | Verified |
| 1507.8.2 / 1507.8.6–1507.8.8 | Wood shingle slope and layout | Slope **≥ 3:12** (**25-percent**). Fasteners penetrate **19 mm** (through if sheathing **< 12.5 mm**); **two** per shingle. Side lap **≥ 40 mm**; spacing **6–9 mm**. Metal flashing **≥ 0.48 mm**; valley **≥ 275 mm** each way, **25 mm** rib, **100 mm** laps; **900 mm** valley underlayment at **≥ 3:12** | Wood shingles | Table 1507.8.7 weather-exposure millimetres are fused — not adopted. 1507.8.1.1 solid sheathing is N/A in the Kingdom | Conditional | Do not use wood shingles on the high-rise tower; if an annex uses them, verify Table 1507.8.7 before setting exposure | Verified |
| 1507.9.1–1507.9.8 | Wood shake slope and spacing | Slope **≥ 4:12** (**33-percent**). Spaced sheathing **≥ 25 × 100 mm**; at **250 mm** centres add infill boards. Fasteners as 1507.8.6 analogue. Side lap **≥ 40 mm**; spacing **9–16 mm** (naturally durable) or **6–9 mm** (preservative taper sawn) | Wood shakes | Table 1507.9.8 exposures fused. Note a: **600 × 9.5 mm** handsplit max exposure **190 mm**. 1507.9.1.1 N/A in the Kingdom | Conditional | Same as shingles: not a tower covering; verify the published exposure table if shakes are later proposed | Verified |

## 10. Insulation, coatings and radiant barriers

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1508.1 | Above-deck insulation fire tests | Above-deck thermal insulation is permitted where covered with an approved roof covering and the assembly passes **NFPA 276** or **UL 1256** | Above-deck insulation on the hotel roof | Ex. 1: foam plastic to Chapter 26. Ex. 2: concrete or composite metal-and-concrete deck with approved covering (non-foam) | Direct | On a concrete hotel deck take Exception 2; still cover insulation with the listed membrane. Send foam to Chapter 26 | Verified |
| 1508.2 | Insulation board standards | Above-deck insulation board shall comply with Table 1508.2 | Rigid board insulation | Table 1508.2 is an ASTM list | Direct | Match the board type to the ASTM row on the specification | Verified |
| 1509.1–1509.2 | Roof coating standards | A coating on a roof covering shall comply with 1505 and Table 1509.2 | Field-applied roof coating | Table 1509.2 is an ASTM list | Conditional | If recoating, pick a Table 1509.2 material and keep the 1505 fire class | Verified |
| 1510.2–1510.4 | Above-deck radiant barrier | Permitted where covered with an approved covering and the system meets FM 4550 or UL 1256; low-emittance face toward the continuous airspace; material ASTM C1313/C1313M | Radiant barrier above the deck | None stated | Conditional | Hotel concrete decks typically omit this; if used, orient the foil to the airspace and test the system | Verified |

## 11. Rooftop structures — penthouses, tanks, towers and screens

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1511.1.1 | Enclosed rooftop area cap | Aggregate area of penthouses and other enclosed rooftop structures **not more than one-third** of the supporting roof deck; those complying structures are omitted from 503.1 area/storey count and from 901.7 fire area | Penthouses and enclosed rooftop rooms | Exceeding one-third makes the enclosure an additional storey (commentary restates the threshold; the code cap is one-third) | Direct | Keep hotel plant rooms and lift overruns ≤ **one-third** of the roof they sit on | Verified |
| 1511.2 | Penthouse vs additional storey | A penthouse complying with 1511.2.1–1511.2.4 is part of the storey below; any other penthouse is an additional storey | Roof-level enclosed plant / overrun | None stated | Direct | If the enclosure fails height, use or construction limits, count it as a storey in Chapter 5 | Verified |
| 1511.2.1 | Penthouse height above deck | Other than Type I: **not more than 5500 mm** above the roof deck to average penthouse roof. Type I: height not limited | Hotel penthouse | Exception: enclosing tanks or elevators that travel to the roof — **8500 mm** maximum (applies to the non-Type I limit) | Direct | On Type I, height is free. On Type II, keep plant rooms ≤ **5500 mm** unless the tank/lift exception allows **8500 mm** | Verified |
| 1511.2.2 | Penthouse permitted uses | Penthouses shall shelter only mechanical/electrical equipment, tanks, elevators and related machinery, or roof shaft openings, including ancillary access to lifts and stairs | Penthouse | None stated | Direct | Do not program hotel rooms, F&B or offices in a 1511.2 penthouse | Verified |
| 1511.2.3 | Penthouse weather protection | Louvers, blades or flashing shall protect equipment and the building interior | Penthouse openings | None stated | Direct | Detail louvered plant-room walls against driving rain | Verified |
| 1511.2.4 | Penthouse construction type | Build penthouse elements as required for the building’s construction type | Penthouse on the hotel | Ex. 1 (Type I): FSD **> 1.5 m** and **< 6 m** → walls/roofs **≥ 1 hour**; FSD **≥ 6 m** → no rating required. Ex. 2 Type I **two stories or less** is not this tower; the Type **II** FRTW branch in Ex. 2 remains available. Ex. 3 (Type III/IV/V) text is destroyed | Conditional | On Type I, use Ex. 1 FSD branches. Do not reconstruct Ex. 3. Type II may use Ex. 2 FRTW if FSD is confirmed | Verify source |
| 1511.3–1511.3.2 | Roof tank body clauses | **1511.3**, **1511.3.1** and **1511.3.2** headings are missing from both extracts | Roof tanks | Page 1448–1449 dump ends in commentary about tanks over stairs/elevators | External verification | Do not place tanks from this extract; verify published 1511.3 before locating tanks over shafts | Verify source |
| 1511.3.3 | Unenclosed tank cover | Unenclosed roof tanks shall have covers sloping toward the tank perimeter | Unenclosed roof tank | None stated | Conditional | Slope tank covers to the perimeter so they do not pond | Verified |
| 1511.4 | Cooling-tower combustibility | On a roof **> 15 m** above grade plane, a tower with base area **> 23 m²** or height **> 4.6 m** above the roof shall be noncombustible; base area **not more than one-third** of the supporting roof | Rooftop cooling tower | Exception: drip boards and enclosing construction may be wood **≥ 25 mm** nominal if covered on the exterior with noncombustible material | Direct | The stated hotel roof is **> 15 m**; keep towers noncombustible unless the **25 mm** wood drip-board exception is used | Verified |
| 1511.5 | Tall tower / minaret support | Towers, spires, domes and cupolas **> 26 m** above grade plane to their highest point, and either **> 18.6 m²** in horizontal area or used for other than a minaret or architectural embellishment, shall be Type I or II construction and so supported | Architectural roof feature | None stated | Conditional | If a minaret/spire exceeds **26 m** and **18.6 m²** (or is occupied), support it on Type I/II | Verified |
| 1511.5.1 | Noncombustible tower separation | Towers/spires/domes/cupolas **> 18 m** above roof contact, or **> 18.6 m²** at any horizontal section, or used other than as a minaret/embellishment, or on a building **> 1.5 m** in height, shall be noncombustible, supported by noncombustible materials, and separated by construction **≥ 1.5 hours** with openings per Section 711. On a building **> 15 m** high, support shall be noncombustible | Same rooftop features | 711 opening protectives are outbound | Conditional | The hotel is **> 15 m**; keep such features noncombustible and **1.5-hour** separated from the roof | Verified |
| 1511.5.2 | Enclosed tower walls and roof class | Enclosed towers/spires: exterior walls as required for the building; spire roof covering **not less than** the class required for the building | Enclosed tower or spire | Table 1505.1 class unread | Conditional | Match spire covering class to the verified Table 1505.1 letter | Verified |
| 1511.6 | Mechanical-screen materials | Screens shall use exterior-wall materials of the building’s construction type; fire-resistance rating is not required where FSD **> 1.5 m** | Rooftop mechanical screens | None stated | Direct | Build screens of the wall material; drop the rating once FSD **> 1.5 m** | Verified |
| 1511.6.1 | Mechanical-screen height | **Not more than 5.5 m** above the roof deck to the highest point | Mechanical equipment screens | Exception: Type **IA** — height not limited | Direct | Keep screens ≤ **5.5 m** unless the building is Type IA | Verified |
| 1511.6.2 | Combustible screens on Types I–IV | Combustible screens permitted on Type I, II, III or IV if **any one** of: (1) FSD **≥ 6 m** and height **≤ 1200 mm**; (2) FSD **≥ 6 m** and FRTW per 2303.2 exterior; (3) panels flame spread **≤ 25** (ASTM E84 or UL 723, both faces) and NFPA 285, installed as tested | Combustible screen on a noncombustible building | 2303.2 and NFPA 285 values are outbound | Conditional | Prefer noncombustible screens. If combustible, lock FSD **≥ 6 m** and either **≤ 1200 mm** or FRTW / NFPA 285 | Verified |

## 12. Other rooftop elements and supporting-roof fire resistance

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1511.7.1 | Aerial support materials | Aerial supports shall be noncombustible | Antenna / aerial supports | Exception: height **≤ 3650 mm** from roof to highest point may be combustible | Conditional | Keep aerial masts noncombustible unless they are **≤ 3650 mm** | Verified |
| 1511.7.2 | Bulkhead as penthouse | Bulkheads sheltering mechanical/electrical equipment or roof shafts shall comply with 1511.2 as penthouses; any other bulkhead is an additional storey | Roof bulkhead | None stated | Direct | Treat lift/stair bulkheads as penthouses; do not hide extra storeys behind the name | Verified |
| 1511.7.3 | Dormer construction | Dormers shall match the roof construction type or the exterior walls | Dormer | None stated | Conditional | If a dormer appears on an amenity roof, match the roof or wall type | Verified |
| 1511.7.4 | Roof fence as screen | Fences and similar structures shall comply with 1511.6 as mechanical equipment screens | Roof fence / screen wall | Height and FSD limits of 1511.6 apply | Conditional | Design roof fences to the **5.5 m** / FSD screen rules | Verified |
| 1511.7.5 | Flagpoles unlimited | Flagpoles and similar structures need not be noncombustible and are not limited in height or number | Flagpoles | None stated | Conditional | Flagpoles are unrestricted by 1511; still check Chapter 16 for wind | Verified |
| 1511.8 | Roof FR under rooftop structures | Structural frame and roof construction supporting rooftop-structure loads shall comply with **Table 601**. Table 601 Note a fire-resistance reduction **shall not apply** to roofs containing rooftop structures | Any 1511 rooftop structure on the hotel | Table 601 hours are outbound / unread in Chapter 6 OCR | External verification | Do not take a roof-only rating reduction on a roof that carries penthouses, tanks, towers or screens; verify Table 601 in Chapter 6 | Verified |

## 13. Photovoltaic and vegetative roofs

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1505.8 | BIPV covering fire class | BIPV products installed as the roof covering shall be tested, listed and labeled for fire classification per 1505.1 | BIPV as the covering | None stated | Conditional | If BIPV is the membrane, list it to E108/UL 790 at the Table 1505.1 class | Verified |
| 1505.9 | Rooftop PV panel fire class | Rooftop PV panel systems shall be listed to **UL 2703**; fire classification shall comply with Table 1505.1 | Rack-mounted PV | Table 1505.1 cells unread | Conditional | Match the UL 2703 class to the verified Table 1505.1 letter | Verified |
| 1505.10 / 1507.15 | Landscaped roof fire and loads | Landscaped roofs shall comply with 1505.1, 1507.15 and ANSI/SPRI VF-1; also **1607.14.2.2** and **SBC 801**. Supporting frame/roof shall meet Table 601 | Vegetative or landscaped roof | Load and 801 values outbound | Conditional | If a roof garden is programmed, run VF-1 fire breaks and extract 1607 / SBC 801 separately | Verified |
| 1507.16.2 / 1507.16.5 | PV shingle slope and nails | Slope **≥ 2:12**. Nails: 12-gage (**2.67 mm**) shank, **≥ 9 mm** head, **≥ 19 mm** into sheathing (through if sheathing **< 19 mm**) | Photovoltaic shingles | Wind class from fused Table 1504.2 — not adopted | Conditional | Keep PV shingles on **≥ 2:12**; do not take Table 1504.2 class from this extract | Verified |
| 1507.17.2 / 1507.17.4 | BIPV panel slope and underlayment | Use only on slopes **≥ 2:12**. Underlayment shingle-fashion, **50 mm** laps | BIPV roof panels | 1507.17.4.1 high-wind attachment: V<sub>ad</sub> **> 49 m/s** → fasteners **≤ 900 mm** o.c. in the overlap; V<sub>ad</sub> **≥ 54 m/s** → ASTM D226 Type III / D4869 Type IV / D6757, **300 mm** grid / **150 mm** side laps, laps **≥ 100 mm**, caps **≥ 25 mm**, metal cap **≥ 0.25 mm**, plastic cap edge **≥ 0.89 mm**, ring shank **≥ 2.11 mm**, smooth **≥ 2.31 mm**, staple **≥ 0.81 mm**, penetration **≥ 19 mm**. Exception: adhered ASTM D1970 | Conditional | If BIPV panels are used, lock **2:12** and the high-wind fastener grid against the structural V<sub>ad</sub> | Verified |

## 14. Reroofing

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 1512.1 | Recover/replace to Chapter 15 | Materials and methods for recovering or replacing an existing covering shall comply with this chapter | Existing hotel roof work | None stated | Conditional | New work on an existing covering still uses Chapter 15 | Verified |
| 1512.2 | Roof replacement to deck | Roof replacement shall remove all existing layers down to the roof deck | Replacement (not recover) | Exception printed **Not applicable in the Kingdom** | Conditional | Tear off to deck on a replacement; do not use a KSA-voided exception | Verified |
| 1512.2.1 | Recover permitted cases | Recover is permitted where: manufacturer instructions allow it; a complete separate system (e.g. standing-seam) carries loads to structure without relying on the old covering; metal/tile over existing wood shakes per 1512.3; or a new protective coating over listed existing coatings/systems | Recover over an existing covering | 1512.2.1.1 forbids recover where the existing roof is water-soaked/deteriorated; is slate, clay, cement or asbestos-cement tile; or already has **two or more** applications of any covering | Conditional | Do not recover a twice-covered hotel roof; tear off to deck | Verified |
| 1512.3 | Shake recover fire overlay | Where recover over wood shingles/shakes creates a combustible concealed space, cover the entire existing surface with gypsum, mineral fiber, glass fiber or other approved material, securely fastened | Recover over wood shingles/shakes | None stated | Conditional | Not a typical hotel-tower case; if it occurs, overlay the old wood before the new covering | Verified |
| 1512.4 | Reuse of existing materials | Existing slate, clay or cement tile may be reinstalled except if damaged/cracked/broken. Do not reinstall rusted/damaged flashings, drain outlets, collars or counterflashings; damaged ballast; or existing aggregate from BUR | Reinstallation during reroofing | None stated | Conditional | Replace weathered flashings and gravel; do not reuse broken tile | Verified |

## 15. Project-use controls

1. Use **Verified** rows as drawing/specification checks. They remain advisory until the AHJ, construction type and roof system are locked.
2. Do **not** use **Verify source** rows as design-release values. Confirm the published table or missing clause first.
3. **External verification** rows name an outbound section or standard. Extract that source separately; do not fill millimetres from memory.
4. Construction type, FSD and covering system change which 1505 / 1511 branch applies. Update this matrix when those decisions freeze.
5. Do not apply omitted R-3/U nonclassified coverings, the two-storey cedar/redwood note, Group U G-60 coating, or Type V 1511.6.3 screen extras to the hotel tower.
6. Do not import Section 1611 rainfall, SBC 701 drain sizing, 705.11 parapet fire height, Table 601 hours, or Chapter 16 wind pressures into this schedule.

## 16. Coverage summary

- Inventory scope: numbered code paragraphs, exceptions, tables and table footnotes. Commentary, figures-as-examples, bibliography and CS.md values are excluded.
- Total independently checkable numeric records: **525**
- Verified: **220**
- Verify source: **305**

| Top-level section | Records | Verify source |
|---|---:|---:|
| 1501 | 0 | 0 |
| 1502 | 2 | 0 |
| 1503 | 2 | 0 |
| 1504 running text and readable footnotes | 12 | 0 |
| Table 1504.2 wind-class cells | 16 | 16 |
| Table 1504.9 parapet-height cells | 168 | 168 |
| 1505 running text | 4 | 0 |
| Table 1505.1 class cells | 9 | 9 |
| Table 1505.1 occupancy/annex notes | 4 | 0 |
| 1506 | 0 | 0 |
| 1507 running text | 141 | 1 |
| Table 1507.1.1(2)–(3), 1507.3.7, 1507.4.3(1), 1507.8.7, 1507.9.8, Table 1507.8 spacing tokens | 110 | 110 |
| Tables 1507.2.8.2, 1507.4.3(2), 1507.8.5 | 22 | 0 |
| 1508–1510 | 0 | 0 |
| 1511 | 34 | 1 |
| 1512 | 1 | 0 |
| **Total** | **525** | **305** |

Coverage cross-check against `SBC 201 Chapter 15 Roof Assembly (2024)_CS.md` was topics-only: roof class, parapets, drainage/scuppers, aggregate-table OCR. No CS.md reconstructed Class C assignment or Table 1504.9 millimetre was copied into a matrix cell.

## 17. Unresolved-source register

Hold points for the **305** Verify source inventory records. Counts are record counts, not distinct numeric values. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 1504.2 classification grid | 16 concatenated V / V<sub>asd</sub> cells (`STREWS` typo; classes fused as `HA, D or F`) | Do not adopt D/G/H/A/F letters. Footnote a (**18 m**) is readable and applies to this hotel |
| Table 1504.9 height/wind grid | 168 cells from extract HTML (`rowspan` 6 × `colspan` 14 × two aggregate types). Body millimetres concatenated | **No parapet height adopted.** Use only readable notes c–d until the published table is verified |
| Table 1505.1 class letters | 9 fused cells `BBBC°BC°BBC°` with degree symbols in place of class letters | **No Class A/B/C letter adopted** by construction type. Do not repair from commentary |
| Tables 1507.1.1(2)–(3) | Fused headers (`V >` and `V ≥` both columns); mid-cell OCR (`not forever than`; slope-token mix) | Use running-text 1507.1.1 Exceptions 1–2 millimetres; do not take table-cell laps |
| 1507.1.1 Exception 2 cap thickness | Token **0.25** has no unit | Do not treat as **0.25 mm**; 1507.17.4.1 is a different clause |
| Table 1507.3.7 fastener grid | Concatenated wind/height/slope instructions | Do not pick nail counts from the grid. Notes c–e remain usable |
| Table 1507.4.3(1) thicknesses | Concatenated; copper weights **0.0416 / 0.0312 kg/m²** conflict with Table 1507.2.8.2 **4.88 / 3.66 kg/m²** | Do not adopt copper weights from 1507.4.3(1). Note a (Group **U** G-60) is omitted |
| Table 1507.8 vs 1507.8.7 running text | Table spacing **6.4–9.5 mm** / **9.5–16 mm** vs 1507.8.7 **6–9 mm**; Table 1507.8.7 exposures fused | Prefer running-text 1507.8.7 / 1507.9.8 for project-use; verify published exposures |
| Table 1507.9.8 exposures | Concatenated length/grade/exposure cells | Not adopted. Note a (**190 mm** on **600 × 9.5 mm** handsplit) is readable |
| 1511.2.4 Exception 3 | Type III/IV/V penthouse exception is a repeated page-split sentence | Do not reconstruct FRTW/combustible penthouse walls for Type III–V |
| 1511.3 / 1511.3.1 / 1511.3.2 | Headings missing; extract jumps from the Ex. 3 dump to tank commentary then **1511.3.3** | Do not promote commentary about tanks over stairs/elevators to a requirement. Verify published 1511.3 before placing roof tanks |
