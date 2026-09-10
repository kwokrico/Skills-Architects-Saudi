# SBC 201 Chapter 1 Scope and Applicability — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 1 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–8 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 1, source file `Reference\SBC 201 2024\source_reference\Chapter_01 — SCOPE AND APPLICABILITY OF THE GENERAL SAUDI BUILDING CODE.txt`. Twin OCR `source_reference\Source\Chapter_01 — SCOPE AND APPLICABILITY OF THE GENERAL SAUDI BUILDING CODE.txt` was compared for page-split continuations (same code text; page stamps `0001` vs `0040`).
- **Extraction audit:** Internal inventory: **35** independently checkable numeric records (**33** Verified, **2** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Chapter 3, Chapter 9, Chapter 10, Chapter 16 / Table 1607.1, Section 3103, Appendix A or B, SBC 401, SBC 501, SBC 601/602, SBC 701/702, SBC 801, SBC 901, SBC 1001, SBC 1101/1102, SBC 1201, SBC 301–313 cell text beyond the 101.4.1 list, NFPA 70, commentary examples, or the chapter summary. Where Chapter 1 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 1 does not name Group R-1.
2. The occupancy lock in this chapter is **107.2.3**: occupant-load designation is required except in Groups **R-2, R-3 and I-1**. Group R-1 is not excepted.
3. The mixed-use podium with Group R-2 and Group B is a project statement. Permit, document and inspection duties in this chapter apply to the building, not per occupancy label.
4. The exact AHJ / Code Compliance Department, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
5. Automatic sprinkler protection is not selected. Chapter 1 requires the certificate of occupancy to state whether a sprinkler system is provided and whether it is required (111.2 Items 11); it does not choose NFPA 13 vs 13R.
6. Construction type, live-load schedule (Table 1607.1), temporary-structure geometry (Section 3103) and companion-code millimetres are outbound.
7. **101.4.5** heading is missing from the extract (101.4.4 Energy jumps to 101.4.6 Fire). Plumbing text for **SBC 701 / SBC 702** is present. Table 1-A is concatenated HTML. **109.6** refund percents are parenthetical recommendations. Those holds are **Verify source**.
8. The 101.2 Exception (≤**3** stories detached dwellings/townhouses and accessory structures → SBC 1101/1102), 105.2 Item 9 (Group **R-3** pools), Item 11 (1- and 2-family playground equipment) and Item 12 (Group **R-3** and U awnings) do not name Group R-1 and are omitted from project-use tables.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and permit pathway. |
| **Conditional** | Governs only when the stated feature, load, temporary use, exemption or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 1 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 1 source text. |
| **Verify source** | OCR, flattened table, page-split, missing section number, or parenthetical placeholder is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 1 application | Required project action |
|---|---|---|---|
| AHJ / CCD | Unconfirmed municipality and Code Compliance Department | 103.1 vests enforcement in MoM&H CCD; 103.4 allows delegation; permit forms, fees and inspection sequencing are local | Confirm the issuing CCD and any giga-project delegatee before the first permit package |
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | 111.2 Item 11 requires the CO to state whether a sprinkler system is provided and whether it is required; Chapter 1 does not size the system | Fire engineer to lock Chapter 9; print the required/provided statement on the CO application |
| Mixed use | R-1 hotel with R-2 and Group B sharing podium stated | 105.1 requires a permit for change of occupancy; 107.2.3 occupant-load notes apply to R-1 spaces even when R-2 is excepted | Show occupancy and occupant load by room/floor on hotel drawings; do not copy the R-2/R-3/I-1 waiver onto guest floors |
| High-rise / storeys | Occupied floor stated **> 23 m**; storey count not locked | Chapter 1 has no high-rise height table; 101.2 keeps this hotel on SBC 201 | Do not use the ≤**3**-storey dwelling exception as a hotel path |
| Live-load posting | Floor live loads not locked | 106.1 posting applies in commercial or industrial buildings where design live load exceeds **2.50 kN/m²**; Table 1607.1 values are outbound | Structural schedule to flag hotel floors above **2.50 kN/m²**; post durable signs before CO |
| Temporary uses | Not selected | 108.1 caps temporary permits at **180 days** and 108.2 sends geometry to Section 3103 | If a sales gallery, ramadan tent or similar is proposed, lock duration and extract Section 3103 separately |
| Appendices | Not confirmed as adopted | 101.2.1: appendices do not apply unless specifically adopted; 103.5.2 points qualifications to Appendix A | Do not design to Appendix A/B unless the adopting law includes them |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Permit, inspection and CO cannot be concluded from Chapter 1 alone | Align SBPS, CCD and SCD comments before occupancy |

## 4. Scope, editions and conflict rules

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 101.1 | Code designation | These regulations are the General Saudi Building Code, **SBC 201** (“this code”) | All work under this code | None stated | Direct | Title the code sheet and drawing notes as SBC 201 | Verified |
| 101.1.2 | Official text and units | Official version is the English language edition using SI units, published by SBCNC | Citation and published values | 101.1.3 also lists an Arabic summary edition | Direct | Take SI values from the English text; do not convert from imperial memory | Verified |
| 101.1.3 | Code editions | The code is developed in **three** editions: SBC 201-CC, SBC 201-CR and SBC 201-AR; CC is the most comprehensive formal edition | Document control | None stated | Direct | Cite English CC/CR on the code sheet; do not treat AR as the charging edition | Verified |
| 101.2 | Hotel remains on SBC 201 | This code applies to construction, alteration, relocation, enlargement, replacement, repair, equipment, use and occupancy, location, maintenance, removal and demolition of every building or structure and attached appurtenances | New hotel and its appurtenances | Exception sends detached one- and two-family dwellings and townhouses not more than **three** stories above grade plane with a separate means of egress, and their accessory structures not more than **three** stories, to SBC 1101/1102 — that exception does not name Group R-1 | Direct | Keep guestroom floors on SBC 201; do not migrate the hotel to SBC 1101/1102 | Verified |
| 101.2.1 | Appendix adoption | Provisions in the appendices shall not apply unless specifically adopted | Any appendix topic | None stated | Direct | Design only to an appendix the AHJ has adopted | Verified |
| 102.1 | Conflict hierarchy | A specific requirement governs a general one; where different sections specify different materials, methods or other requirements, the most restrictive shall govern | Conflicting clauses in this code | None stated | Direct | When two SBC 201 options both apply to the hotel, keep the more restrictive unless a specific clause controls | Verified |
| 102.4–102.4.2 | Referenced standards vs this code | Referenced codes and standards are part of this code to the prescribed extent of each reference; this code applies where it conflicts with them; where a referenced standard covers matter in this code or the 101.4 codes, this code or the 101.4 codes take precedence | NFPA, ASHRAE or other standards named from this code | None stated | Direct | If a referenced standard fights SBC 201 or a 101.4 companion, keep the Saudi code | Verified |
| 102.6–102.6.2 | Existing occupancy continuation | Legal occupancy of an existing structure may continue except as this code, SBC 901 or SBC 801 require; a never-occupied portion complies as new SBC 201 or SBC 1101/1102 or with a current permit | Existing hotel, shell, or change of occupancy | 102.6.2 also allows building-official safety orders | Conditional | Use only if the hotel is existing or a never-occupied shell; new high-rise construction is 101.2 new work | Verified |

## 5. Companion suite map

Companion millimetres, ratings and occupant factors are **not** imported. These rows name the volume Chapter 1 assigns.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 101.4.1 | Structural companion codes | Chapters **16** through **23** address structural requirements and reference SBC **301** through **313** as detailed in Table 1-A; 101.4.1 names SBC 301 (loads), 302 (construction), 303 (soils/foundations), 304 (concrete) and 305 (masonry) | Hotel structure | Table 1-A in this extract is concatenated HTML; remaining 306–313 titles are not adopted from the table cells | External verification | Lock structural volumes from 101.4.1 body text; do not reconstruct Table 1-A titles from the fused HTML | Verified |
| Table 1-A | Structural code title table | Table 1-A title cells are **not adopted** from this extract | Structural suite map | Concatenated `CodeTitleSBC 301…313` string; no cell boundaries | External verification | Confirm published Table 1-A before citing a title that is not in the 101.4.1 paragraph | Verify source |
| 101.4.2 | Electrical companion | SBC **401** applies to electrical wiring from the point of delivery, appliances and related accessories | Hotel electrical systems | None stated | External verification | Assign electrical design to SBC 401; do not import 401 millimetres here | Verified |
| 101.4.3 | Mechanical companion | SBC **501** applies to installation, alteration, repair and replacement of mechanical systems, including ventilating, heating, cooling, air-conditioning, refrigeration, incinerators and other energy-related systems | Hotel HVAC and mechanical plant | None stated | External verification | Assign mechanical design to SBC 501; do not import 501 values here | Verified |
| 101.4.4 | Energy companion | SBC **601** and SBC **602** apply to all matters governing design and construction of buildings for energy efficiency | Hotel envelope and energy systems | None stated | External verification | Assign energy compliance to SBC 601/602; do not import U-values here | Verified |
| 101.4.5 (heading missing) | Plumbing companion | Extract text assigns SBC **701** (plumbing) and SBC **702** (private sewage) after 101.4.4; the **101.4.5** heading is not present | Hotel plumbing | OCR jump 101.4.4 → 101.4.6; stray `* SBC 701` marker | External verification | Treat 701/702 as the plumbing companions only after the published heading is confirmed | Verify source |
| 101.4.6 | Fire-prevention companion | SBC **801** applies to fire and explosion hazards from structures, processes, premises, occupancy and fire-protection work | Hotel occupancy, process and suppression/alarm work | None stated | External verification | Keep maintenance/process fire rules on SBC 801; do not import 801 quantities here | Verified |
| 101.4.7 | Existing-building companion | SBC **901** applies to repair, alteration, change of occupancy, addition and relocation of existing buildings | Existing hotel work | Maintenance remains SBC 801 | Conditional | Use only if the hotel is existing work; new construction stays on SBC 201 | Verified |
| 101.4.8 | Green-building companion | SBC **1001** applies to green building requirements | Green-building scope if adopted for the project | None stated | External verification | Name SBC 1001 on the code sheet if green-building compliance is in the brief; do not import 1001 credits here | Verified |
| 101.4.9 | Residential companion | SBC **1101/1102** apply to residential buildings as scoped by this code | Buildings that 101.2 sends to the residential codes | Hotel Group R-1 is not in the 101.2 Exception | External verification | Do not use 1101/1102 as the hotel charging code | Verified |
| 101.4.10 | Fuel-gas companion | SBC **1201** applies to gas piping from the point of delivery, gas appliances and related accessories | Hotel fuel-gas systems | None stated | External verification | Assign gas piping and appliances to SBC 1201; do not import 1201 values here | Verified |

## 6. Permits and site exemption thresholds

Exemption from a permit is not authorization to violate the code (105.2 opening sentence). Group R-3 pool, R-3/U awning, 1- and 2-family playground, oil-derrick and agricultural shade-cloth lines are omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 105.1 | Permit required | Owner or authorized agent shall first obtain the required permit before constructing, enlarging, altering, repairing, moving, demolishing or changing occupancy, or before regulated electrical, gas, mechanical or plumbing work | Hotel new work, alteration or occupancy change | Work listed in 105.2 is permit-exempt but must still comply with the code | Direct | File the CCD permit before construction or occupancy change; do not start hotel fit-out on a 105.2 exemption | Verified |
| 105.2 Item 1 | Small accessory shed exemption | Permit not required for **one-story** detached accessory structures used as tool and storage sheds, playhouses and similar uses where floor area is not greater than **11 m²** | Detached tool/storage shed on the hotel site | Exemption is not a code waiver | Conditional | If a site shed exceeds **one** storey or **11 m²**, put it on the permit set | Verified |
| 105.2 Item 2 | Fence height exemption | Permit not required for fences not over **2.10 meters** high | Site fence | Exemption is not a code waiver | Conditional | Permit any hotel fence taller than **2.10 m** | Verified |
| 105.2 Item 4 | Retaining-wall exemption | Permit not required for retaining walls not over **1.20 meters** high measured from the bottom of the footing to the top of the wall | Site retaining wall | Not exempt if supporting a surcharge or impounding Class I, II or IIIA liquids | Conditional | Permit walls above **1.20 m**, surcharge walls and liquid-impounding walls | Verified |
| 105.2 Item 5 | Grade-supported tank exemption | Permit not required for water tanks supported directly on grade if capacity is not greater than **19000 L** and the height-to-diameter or width ratio is not greater than **2:1** | Grade-supported water tank | Exemption is not a code waiver | Conditional | Permit tanks above **19000 L** or slimmer than **2:1** | Verified |
| 105.2 Item 6 | Sidewalk and driveway exemption | Permit not required for sidewalks and driveways not more than **750 mm** above adjacent grade, not over any basement or story below, and not part of an accessible route | Site sidewalk or driveway | Accessible route and any walk over a basement/story remain permitted work | Conditional | Put podium walks, accessible routes and raised decks on the permit set | Verified |
| 105.2 Item 13 | Movable fixture height exemption | Permit not required for non-fixed and movable fixtures, cases, racks, counters and partitions not over **1.8 meters** in height | Hotel FF&E and movable partitions | Fixed or taller than **1.8 m** is not this exemption | Conditional | Permit fixed joinery and movable partitions taller than **1.8 m** | Verified |
| 105.2 Electrical Item 7 | Low-voltage equipment exemption | Permit not required for electrical wiring, devices, appliances, apparatus or equipment operating at less than **25 volts** and not capable of supplying more than **50 watts** | Low-voltage decorative or control devices | Higher voltage or wattage is not exempt | Conditional | Permit guestroom or amenity devices at or above **25 volts** or **50 watts** | Verified |
| 105.2 Mechanical Item 7 | Self-contained refrigeration exemption | Permit not required for a self-contained refrigeration system containing **4.50 kg** or less of refrigerant and actuated by motors of **0.75 kW** or less | Plug-in refrigeration | Larger charge or motor is not exempt | Conditional | Permit remote or larger hotel refrigeration plant | Verified |
| 105.2.1 | Emergency-repair filing | Where emergency replacements and repairs are performed, the permit application shall be submitted within the next working business day | Emergency equipment repair | Work must still comply with the code | Conditional | If a hotel system is replaced under emergency, file the permit the next CCD business day | Verified |
| 105.2.2 | Ordinary-repair limit | Ordinary repairs do not require application; they shall not include cutting away walls or partitions, removing structural supports, changing required means of egress, or relocating standpipe, water, sewer, gas, electrical or mechanical work affecting public health or safety | Maintenance vs alteration | Egress, structure and building-service changes are alterations | Direct | Do not treat guestroom corridor, stair or riser work as ordinary repair | Verified |

## 7. Construction documents and live-load posting

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 107.1 | Submittal-document sets | Submittal documents shall be submitted in **two** or more sets with each permit application and prepared by a registered design professional | Permit application | Building official may waive documents not required to be prepared by a registered design professional where review is unnecessary | Direct | Issue at least **two** stamped sets; keep a registered design professional in responsible charge | Verified |
| 107.2.1 | Drawing clarity | Construction documents shall be dimensioned, of sufficient clarity to show location, nature and extent of work, and show in detail that the work conforms to this code | All construction documents | Electronic media permitted where approved by the building official | Direct | Dimension guestroom, corridor and amenity plans; do not substitute a generic “comply with SBC 201” note | Verified |
| 107.2.2 | Fire-protection shop drawings | Fire-protection shop drawings shall be submitted to indicate conformance to this code and the construction documents and shall be approved prior to the start of system installation; shop drawings shall contain information required by the Chapter 9 installation standards | Fire-protection systems | Chapter 9 content is outbound | External verification | Hold sprinkler/alarm install until CCD-approved shop drawings exist; extract Chapter 9 separately | Verified |
| 107.2.3 | Occupant-load designation | Construction documents shall show location, construction, size and character of all portions of the means of egress, including the path of exit discharge to the public way; in other than Groups **R-2, R-3 and I-1**, the documents shall designate the number of occupants on every floor and in all rooms and spaces | Hotel floors, guestrooms, corridors and amenity rooms | Waiver is only for Groups R-2, R-3 and I-1 — **not** Group R-1 | Direct | Tabulate occupant load on every hotel floor and in every guest, F&B, ballroom and BOH room; do not copy the R-2 waiver | Verified |
| 107.2.4 | Exterior-wall envelope details | Construction documents shall describe the exterior wall envelope in sufficient detail, including flashing, dissimilar-material intersections, corners, control joints, roof/eave/parapet intersections, drainage, water-resistive membrane and details around openings | Hotel exterior wall | None stated | Direct | Put envelope details on the permit set before cladding shop drawings | Verified |
| 107.2.5 | Site plan | Permit documents shall be accompanied by a scaled site plan showing size and location of new and existing structures, distances from lot lines, established street grades and proposed finished grades, drawn to an accurate boundary survey | New construction or demolition | Building official may waive or modify the site plan for alteration/repair or where otherwise warranted | Direct | Show lot-line distances and grades on the hotel site plan | Verified |
| 107.2.6 | Structural information | Construction documents shall provide the information specified in Section 1603 | Structural design data | Section 1603 content is outbound | External verification | Place the Section 1603 schedule on the structural sheets; do not invent 1603 values here | Verified |
| 107.3.1 | Approved-document sets | Approved documents are stamped “Reviewed for Code Compliance”; **one** set is retained by the building official and the other set is returned, kept at the site, and open to inspection | Issued permit | None stated | Direct | Keep the stamped set on site for inspections | Verified |
| 107.3.4.1 | Deferred submittals | Deferred items require prior building-official approval, listing on the construction documents, review by the design professional in responsible charge, and building-official approval before installation | Cladding, trusses, stairs, fire-protection components or other deferred items | None stated | Direct | List deferred packages on the code sheet; do not install them before CCD stamp | Verified |
| 106.1–106.2 | Live-load posting | In commercial or industrial buildings, design live loads exceeding **2.50 kN/m²** shall be conspicuously posted by the owner or authorized agent in that part of each story where they apply, using durable signs; CO shall not be issued until the signs required by 106.1 are installed | Commercial hotel floors or portions designed above **2.50 kN/m²** | Floors at or below **2.50 kN/m²** are not this posting rule; Table 1607.1 values are outbound | Direct | Post durable live-load signs on banquet, kitchen, plant and other floors scheduled above **2.50 kN/m²** before CO | Verified |
| 106.3 | Loading restriction | It shall be unlawful to place on any floor or roof a load greater than is permitted by this code | Occupied hotel floors and roofs | None stated | Direct | State the permitted live load on FF&E and banquet layouts; do not stack storage beyond the posted value | Verified |

## 8. Permit clocks, temporary use, inspections and certificate of occupancy

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 105.3.2 | Permit-application clock | An application is deemed abandoned **180 days** after filing unless pursued in good faith or a permit is issued; the building official may grant extensions of not more than **90 days** each | Permit application in review | Written request and justifiable cause required for each extension | Direct | Track CCD review against the **180-day** clock; request **90-day** extensions in writing before abandonment | Verified |
| 105.5 | Permit expiration | A permit becomes invalid unless work commences within **180 days** after issuance, or if work is suspended or abandoned for **180 days** after commencement; extensions not more than **180 days** each may be granted in writing | Issued hotel permit | Written request and justifiable cause required | Direct | Programme commencement and continuous work inside each **180-day** window | Verified |
| 107.3.2 | Previous-approval clock | This code shall not require changes to documents, construction or designated occupancy of a lawfully permitted structure pursued in good faith within **180 days** after the effective date of this code and not abandoned | Permit issued under a prior edition | Abandoned work loses this protection | Conditional | Use only if a lawful permit predates this edition and work continued within **180 days** | Verified |
| 107.5 | Document retention | The building official shall retain **one** set of approved construction documents for not less than **180 days** from date of completion, except records subject to 104.7 | Completed permitted work | 104.7 engineered-building records are retained indefinitely | Direct | Do not treat CCD file destruction before **180 days** as authorized by this section | Verified |
| 108.1 | Temporary-use duration | Temporary structure and temporary-use permits shall not be permitted for more than **180 days**; the building official may grant extensions for demonstrated cause | Sales gallery, tent, or other temporary hotel use | Uses intended beyond **180 days** are treated as permanent | Conditional | If a temporary use is proposed, lock duration at or below **180 days** or design it as permanent | Verified |
| 108.2 | Temporary-use conformance | Temporary structures and uses shall conform to structural strength, fire safety, means of egress, light, ventilation and sanitary requirements of this code as necessary, and shall comply with Section 3103 | Temporary structure or use | Section 3103 values are outbound | External verification | Extract Section 3103 before erecting a temporary hotel structure; do not invent 3103 area limits here | Verified |
| 108.3 | Temporary power | Temporary supply and use of power before the final certificate of completion shall comply with temporary lighting, heat or power requirements in NFPA 70 (or its equivalent in SBC 401) | Construction or partial energization | NFPA 70 / SBC 401 values are outbound | External verification | Energize only the CCD-released portion; take temporary-power rules from SBC 401 | Verified |
| 110.3.5 | Mass-timber connection cover | In Types **IV-A, IV-B and IV-C**, where connection fire-resistance ratings are provided by wood cover calculated to Section 2304.10.1, inspect the wood cover after it is installed and before other coverings or finishes | Mass-timber hotel structure | Section 2304.10.1 values are outbound | Conditional | If Type IV-A/B/C is selected, hold finishes until the connection-cover inspection | Verified |
| 110.3.6 | Gypsum inspection timing | Lath, gypsum board and gypsum panel product inspections shall be made after the products are in place, before plastering or joint finishing | Gypsum on a fire-resistance-rated assembly or a shear assembly | Exception: gypsum that is not part of a fire-resistance-rated assembly or a shear assembly | Direct | Leave rated guestroom, corridor and shaft board untaped until CCD inspection | Verified |
| 110.3.7 | Exposed-balcony waterproofing | Where balconies or other elevated walking surfaces have weather-exposed surfaces and structural framing is protected by an impervious moisture barrier, the barrier system shall not be concealed until inspected and approved | Hotel balconies and elevated walkways with an impervious moisture barrier | Exception: special inspections per Section 1705.1.1 Item 3 | Direct | Hold balcony finishes until the moisture-barrier inspection or a documented 1705 special inspection | Verified |
| 110.3.8 | Rated-penetration inspection | Protection of joints and penetrations in fire-resistance-rated assemblies, smoke barriers and smoke partitions shall not be concealed from view until inspected and approved | Hotel fire-rated and smoke assemblies | Sections 714 and 715 values are outbound | Direct | Leave corridor, shaft and guestroom-separation penetrations open until CCD sign-off | Verified |
| 110.3.11 | Concealed-services inspection | Rough inspection of plumbing, mechanical, gas and electrical systems shall be made prior to covering or concealment, before fixtures or appliances are set, and prior to framing inspection | Hotel building services | Exception: ground-source heat-pump loops tested to SBC 1101/1102 Section 2105.1 may be backfilled before inspection | Direct | Do not close guestroom or corridor walls before rough MEP inspection; do not use the 1101/1102 loop exception on the hotel unless that system exists | Verified |
| 111.1 | Certificate of occupancy | A building shall not be used or occupied, and an existing occupancy classification shall not be changed, until the building official has issued a certificate of occupancy | Hotel opening or occupancy change | Certificates of occupancy are not required for work exempt from permits under 105.2 | Direct | Do not occupy guestrooms or amenities before the CCD certificate | Verified |
| 111.2 | Certificate contents | The certificate shall include, among other items, the code edition, use and occupancy per Chapter 3, type of construction per Chapter 6, the design occupant load, and whether an automatic sprinkler system is provided and whether it is required | Issued CO | Chapter 3, Chapter 6 and Chapter 9 values are outbound | Direct | Align CO occupant load with the 107.2.3 schedule and state sprinkler required/provided from the locked Chapter 9 basis | Verified |
| 111.3 | Temporary occupancy | The building official may issue a temporary certificate of occupancy before entire work is complete, provided the occupied portion can be occupied safely, and shall set the time period during which it is valid | Partial hotel opening | None stated | Conditional | If a partial opening is proposed, obtain a dated temporary CO; do not occupy floors that still lack required fire protection or egress | Verified |
| 109.6 Items 2–3 | Fee-refund percent | Refund of permit or plan-review fees is not more than **(80% recommended)** percent under the stated conditions; written application not later than **180 days** after fee payment | Unused permit or withdrawn application | Parenthetical “recommended” percent is not a locked figure | Conditional | Do not treat **80 percent** as a design-release value until the CCD fee schedule is confirmed | Verify source |

## 9. Project-use controls

- **Verified** rows may be used as design-coordination checks against this chapter. They are still advisory and do not replace CCD review.
- **Verify source** rows (missing 101.4.5 heading, fused Table 1-A, parenthetical 109.6 percents) are hold points. Do not put those figures on a drawing as published limits.
- **External verification** rows name a companion volume or outbound section. Extract that source before adopting a millimetre, hour or occupant factor.
- Group R-2 / R-3 / I-1 waivers in this chapter (107.2.3 occupant-load note; 105.2 Items 9 and 12) are **not** Group R-1 rules.
- Do not mix permit exemption with code compliance: a 105.2 exemption still requires the work to meet this code.

## 10. Coverage summary

- Inventory scope: numbered code, exceptions, tables and footnotes in the attached Chapter 1 extract (commentary, figures-as-examples, CS.md and outbound volumes excluded).
- Total independently checkable numeric records: **35**
- Verified: **33** · Verify source: **2** (both 109.6 recommended-percent cells)

| Top-level section | Numeric records |
|---|---|
| 101 | 3 |
| 105 | 21 |
| 106 | 1 |
| 107 | 6 |
| 108 | 1 |
| 109 | 3 |

## 11. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 101.4.5 heading / plumbing companion | Extract jumps from 101.4.4 Energy to 101.4.6 Fire; plumbing text for SBC 701/702 is present under a stray `* SBC 701` marker | Do not cite **101.4.5** as a confirmed section number until the published heading is checked; keep 701/702 as External verification |
| Table 1-A | Concatenated HTML (`CodeTitleSBC 301…313`) with no cell boundaries | Use the 101.4.1 paragraph list; do not reconstruct omitted titles from the fused string |
| 109.6 Items 2–3 | Text reads “Not more than **(80% recommended)** percent” for unused-permit and withdrawn-plan-review refunds | Treat **80 percent** as a recommendation placeholder; take the locked percent from the CCD fee schedule |
| 103.4 / 103.5 numbering | Extract fuses “per section 104.103.5 Qualifications of the Delegatee” | Administrative numbering only; no project-use value adopted |
