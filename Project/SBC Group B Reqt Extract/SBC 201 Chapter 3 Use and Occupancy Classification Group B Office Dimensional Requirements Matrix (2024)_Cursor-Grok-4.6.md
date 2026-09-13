# SBC 201 Chapter 3 Use and Occupancy Classification — Group B Office Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Group B office building. This matrix filters Chapter 3 for that occupancy only. It does not state a shared R-1 / R-2 podium, a high-rise height, or a sprinkler standard.
- **Deliverable tier:** Project-use matrices in Sections 4–13 (design-check rows, not a pasted inventory), plus project-use controls, a coverage summary and an unresolved-source register. The atomized inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 3, source file `reference/SBC 201 2024/source_reference/Chapter_03 — USE AND OCCUPANCY CLASSIFICATION.txt`.
- **Coverage cross-check (not a value source):** `reference/SBC 201 2024/SBC 201 Chapter 3 Use and Occupancy Classification (2024)_CS.md`.
- **Inspecting model:** Cursor-Grok-4.6.
- **Prepared:** 2026-09-13.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Chapter 2 definitions, Chapter 4 (406, 407, 411, 412, 413, 414, 415, 416, 419, 420, 422, 423, 428), Chapter 5 (503.1.4, 508, 509), Chapter 6, Chapter 7 (707, 711), Chapter 9, Chapter 10, SBC 801, SBC 1101/1102, Table 414.2.5(1), commentary examples, figures, or the chapter summary. Where this chapter names those documents, the row records the dependency only.

### Scope and assumptions

1. Group B / Office is the stated occupancy. AHJ, city, storey count, sprinkler branch and existing-versus-new status are unconfirmed.
2. Chapter 3 assigns occupancy groups. Most rows lock classification thresholds, not room geometry.
3. Mixed occupancy, if it occurs on this office building, is resolved in Section 508. This chapter does not publish accessory-percent, separation-hour or height/area values.
4. Automatic sprinkler protection is not selected here. Table 307.1(1) and 307.1(2) notes d, e, f and g branch on a building equipped throughout with an automatic sprinkler system in accordance with Section 903.3.1.1.
5. Shared parking, EV, recreation and amenities are not opened by this chapter for Group B Office. Gathering rooms that fail the assembly-to-B tests become a mixed-occupancy question, not an amenity program assumed here.
6. Residential Group R sleeping-unit rules, Group E school-assembly (303.1.3), A-1 / A-4 / A-5 inventories, I-1 / I-3 / I-4 census tables, H-5 semiconductor rooms and Group U farm / hangar lists are omitted.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated Group B Office basis once geometry and use are confirmed. |
| **Conditional** | Governs only if the stated feature, load, sprinkler branch or exception exists on this project. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | This chapter sends the user elsewhere, or OCR / AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Unambiguous mandatory source text or table cell in this chapter. |
| **Verify source** | OCR, flattened table, page-split, missing heading, or parenthetical policy language is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 3 application | Required project action |
|---|---|---|---|
| AHJ / city / building official | Unconfirmed | 302.1 classifies unlisted uses as the occupancy they most nearly resemble; the official compares submitted activities, occupant load, materials and equipment | Name the municipality before locking unusual office, clinic, lab or showroom labels |
| Design occupant load | Unconfirmed | 303.1.1 and 303.1.2 item 1 turn assembly tenants and accessory rooms to Group B when occupant load is **less than 50** | Freeze occupant loads for conference, training, dining, lecture and waiting rooms before classifying them |
| Accessory assembly room area | Unconfirmed | 303.1.2 item 2 allows Group B (or the host occupancy) where accessory assembly area is **less than 70 m²** | Measure each gathering room; rooms that fail both the **50**-person and **70 m²** tests leave Group B |
| Dining / commercial kitchen | Unconfirmed | Assembly dining tenants become Group B when occupant load is **less than 50** (303.1.1). Food-processing / commercial kitchens not associated with restaurants, cafeterias and similar dining facilities become F-1 when **more than 230 m²** (306.2) and are listed under Group B in 304.1. Associated commercial kitchens with A-2 dining stay A-2 (303.3) | State whether food service is assembly dining, a production kitchen, or A-2 dining |
| Outpatient / ambulatory care | Unconfirmed | 304.1 names clinic, outpatient and ambulatory care as Group B; 304.3 sends ambulatory care to Section 422; 308.3 moves **24-hour** medical care for more than **five** persons who are incapable of self-preservation to I-2 | Confirm stay duration and self-preservation before keeping a clinic in Group B |
| Higher-education laboratory | Unconfirmed | 304.4 and 307.1.1 item 16 keep qualifying Group B higher-education laboratories out of Group H only if Section 428 and SBC 801 Chapter 38 are met | If a college / university lab is in the building, open 428 and SBC 801 Chapter 38; do not import those values here |
| Dry-cleaning / solvent process | Unconfirmed | 304.1 lists pick-up, delivery and self-service laundry; 307.1.1 items 4–5 keep listed cleaning establishments out of H at **60 °C** / **90 °C** flash-point and **1-hour** separation | Confirm whether any cleaning process exceeds self-service / pick-up |
| Hazardous materials / control areas | Unconfirmed | 307.1 classifies Group H only above Tables 307.1(1) and 307.1(2) per control area under Section 414; both tables are flattened in this source | Inventory chemicals; confirm MAQ on an official table before calling any office room Group H |
| Sprinkler branch for MAQ notes | Unconfirmed | Table 307.1(1) / 307.1(2) notes d, e, f and g increase or unlimited MAQ only where the building is equipped throughout per 903.3.1.1 | Do not apply a **100 percent** MAQ increase until the 903.3.1.1 branch is locked |
| Mixed occupancy method | Unconfirmed | 302.1 sends structures with multiple occupancy groups to Section 508 | If any space stays A, E, F-1, H, I-2, M or S, select accessory / nonseparated / separated in Chapter 5; do not import 508 numbers here |
| Occupied roof | Unconfirmed | 302.1 classifies occupied roofs as the group they most nearly resemble and requires compliance with Section 503.1.4 | If a roof terrace is occupied, classify it here and open 503.1.4 |
| Storeys / height | Not stated | Chapter 3 does not publish a high-rise datum for Group B | Do not assume a height threshold from this extract |
| Training versus Group E | Unconfirmed | 304.1 keeps training and skill development not in a school or academic program in Group B; 305.1 assigns education through high school with **six or more** persons to Group E | State whether any training room is part of a school program |

## 4. Occupancy designation and mixed-use pointer

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 301.1 | Chapter classification scope | This chapter controls classification of all buildings and structures as to occupancy and use | Entire Group B office building and each classified portion | None stated | Direct | Put a Chapter 3 occupancy label on every occupied room, roof and tenant | Verified |
| 302.1 | Occupancy group assignment | Classify the structure into one or more occupancy groups in this section from the hazards and risks of the intended purpose. Group B is the Business classification (item 2, Section 304) | New or changed office use | An unlisted purpose is classified as the occupancy it most nearly resembles, based on fire safety and relative hazard | Direct | Submit activities, occupant load, materials and equipment with the Group B label | Verified |
| 302.1 | Multipurpose space classification | An area, room or space intended to be occupied at different times for different purposes shall comply with all applicable requirements associated with each potential multipurpose | Conference, training or dining rooms that change use by time of day | None stated | Conditional | Classify each scheduled use; apply the stricter Chapter 3 result to that room | Verified |
| 302.1 | Mixed-occupancy pointer | Structures containing multiple occupancy groups shall comply with Section 508 | Any office building that also contains a group that remains A, E, F-1, H, I-2, M, S or U | Accessory assembly that 303.1.2 keeps as Group B or as part of the host occupancy is not a 508 mixed-occupancy trigger by that section | External verification | Open Section 508 for height, stories and area options; do not import those values here | Verified |
| 302.1 | Occupied-roof classification | Occupied roofs shall be classified in the group that the occupancy most nearly resembles, according to fire safety and relative hazard, and shall comply with Section 503.1.4 | Occupied roof terrace, dining or gathering deck | 503.1.4 values are not stated here | External verification | Label the roof use; open 503.1.4 for the roof rules | Verified |
| 302.2 | Use designation within Group B | Occupancy groups contain subordinate uses with similar hazards. Certain uses require specific limitations and controls in Chapter 4 and elsewhere in this code | Office, clinic, laboratory or other 304.1 use that Chapter 4 names | Chapter 4 numbers are not stated here | External verification | Keep the Group B label and open the named Chapter 4 section for that use | Verified |

## 5. Assembly-to-B reclassification

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 303.1.1 | Small assembly tenant classification | A building or tenant space used for assembly purposes with an occupant load of **less than 50** persons shall be classified as a Group B occupancy | Small café, meeting-room tenant or similar assembly tenant in the office building | Occupant load **50** or more keeps the space in Group A if it is used for assembly | Conditional | Put occupant load on each assembly tenant; classify the tenant Group B only when load is **less than 50** | Verified |
| 303.1.2 | Accessory assembly occupant-load test | A room or space used for assembly purposes with an occupant load of **less than 50** persons and accessory to another occupancy shall be classified as a Group B occupancy or as part of that occupancy | Office conference, training or staff gathering room accessory to Group B | This item does not apply once occupant load is **50** or more unless item 2 is met | Direct | Classify accessory gathering rooms as Group B (or host B) when occupant load is **less than 50** | Verified |
| 303.1.2 | Accessory assembly area test | A room or space used for assembly purposes that is **less than 70 m²** in area and accessory to another occupancy shall be classified as a Group B occupancy or as part of that occupancy | Accessory gathering room that may exceed **50** occupants | Either the **less than 50** occupant-load test or this **less than 70 m²** test is sufficient when the use is accessory | Direct | Keep accessory assembly as Group B (or host B) when area is **less than 70 m²**; rooms that fail both tests leave Group B | Verified |

## 6. Group B named uses

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 304.1 | Group B office and service uses | Group B is the use of a building or portion for office, professional or service-type transactions, including storage of records and accounts. Listed examples include banks, civic administration, electronic data processing, professional services, post offices, print shops, radio and television stations, telephone exchanges, animal hospitals, car wash, pick-up / self-service dry cleaning and laundries, testing and research laboratories, and airport traffic control towers | Typical office floors and listed service tenants | Airport traffic control towers shall comply with Section 412.2 (304.2). Unlisted uses follow 302.1 resemblance | Direct | Label office, professional and listed service floors Group B on the occupancy plan | Verified |
| 304.1 | Food-processing kitchen listing | Food processing establishments and commercial kitchens not associated with restaurants, cafeterias and similar dining facilities are listed under Group B | Catering kitchen, take-out production or bakery without associated A-2 dining | The F-1 counterpart in 306.2 applies when that kitchen is **more than 230 m²**. Associated commercial kitchens with Group A-2 dining remain A-2 (303.3) | Conditional | Classify a production kitchen as Group B only when it is not associated with restaurant dining; check the **230 m²** split in 306.2 | Verified |
| 304.1 | Education above high school | Educational occupancies for students above the high school, including higher education laboratories, are Group B | College or university classrooms and listed labs in the office building | Lecture or cafeteria rooms that remain assembly uses are classified under 303, not as Group E | Conditional | Label post-secondary teaching space Group B; do not use Group E for education above high school | Verified |
| 304.1 | Training and skill development | Training and skill development not in a school or academic program is Group B, including tutoring centers, martial arts studios, gymnastics and similar uses regardless of the ages served, and where not classified as a Group A occupancy | Staff training, tutoring or similar skill rooms that are not a school program | If the space is classified as Group A (assembly), 303 governs. Education through high school with **six or more** persons is Group E (305.1) | Conditional | Keep non-school training as Group B unless occupant load and use force a Group A label | Verified |
| 304.1 | Motor-vehicle showroom classification | Motor vehicle showrooms are listed as Group B | Vehicle display without on-premises stock available for immediate purchase | Display and sale of merchandise with public-accessible stock is Group M (309.1) | Conditional | Label a showroom Group B when vehicles are viewed but not stocked as mercantile goods | Verified |
| 304.1 | Outpatient and ambulatory listing | Ambulatory care facilities and clinic, outpatient are listed as Group B | Day clinic or outpatient suite in the office building | Ambulatory care shall comply with Section 422 (304.3). **24-hour** medical care for more than **five** persons incapable of self-preservation is I-2 (308.3) | Conditional | Keep outpatient / ambulatory rooms on the Group B schedule until stay duration forces I-2 | Verified |

## 7. Outpatient and ambulatory versus I-2

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 304.3 | Ambulatory-care Chapter 4 pointer | Ambulatory care facilities shall comply with Section 422 | Any 304.1 ambulatory care suite | Section 422 values are not stated here | External verification | Keep the Group B label and open Section 422 for ambulatory-care construction | Verified |
| 308.3 | I-2 24-hour medical-care trigger | Medical care on a **24-hour** basis for more than **five** persons who are incapable of self-preservation is Group I-2 (hospitals, nursing homes, psychiatric hospitals, detoxification and foster care as listed), not the 304.1 outpatient / ambulatory Group B listing | Clinic or care suite that keeps patients overnight and incapable of self-preservation | A facility with **five or fewer** persons receiving medical care is Group R-3 or SBC 1101/1102 with a 903.3.1.3 or SBC 1101/1102 Section 2904 sprinkler (308.3.2) — not the Group B office path | Conditional | If care is **24-hour** for more than **five** incapable persons, remove that suite from Group B and classify I-2 | Verified |

## 8. Higher-education laboratories

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 304.4 | Higher-education laboratory pointer | Higher education laboratories shall comply with Section 428 | College or university laboratory listed as Group B in 304.1 | Section 428 values are not stated here | External verification | Open Section 428 for laboratory construction; do not import those values here | Verified |
| 307.1.1 | Group B laboratory H exemption | Group B higher education laboratory occupancies complying with Section 428 and Chapter 38 of SBC 801 shall not be classified as Group H, but shall be classified as the occupancy they most nearly resemble | Higher-education lab that would otherwise be tested against Tables 307.1(1) and 307.1(2) | Item 16 does not waive Section 414 or SBC 801 operational controls. Table MAQ cells are not adopted from this source | Conditional | Keep a qualifying higher-education lab as Group B; confirm 428 and SBC 801 Chapter 38 separately | Verified |

## 9. Group B versus Group E

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 305.1 | Through-high-school education trigger | Educational use through the high school by **six or more** persons at any one time is Group E, not the 304.1 Group B path for education above the high school | K–12 classroom or similar academic program in the office building | Education above the high school remains Group B (304.1). Training not in a school or academic program remains Group B (304.1) | Conditional | If **six or more** persons receive through-high-school education, classify that room Group E and resolve mixed occupancy in Section 508 | Verified |
| 305.2 | Group E day-care trigger | Group E includes buildings or portions occupied by more than **five** children older than **2.5** years of age who receive educational, supervision or personal care services for fewer than **24** hours per day | Day-care room serving that census | **Five or fewer** children receiving such day care are classified as part of the primary occupancy (305.2.2) | Conditional | Do not keep a day-care room as Group B once more than **five** children older than **2.5** years receive care for fewer than **24** hours | Verified |
| 305.2.2 | Small day-care in host occupancy | A facility having **five or fewer** children receiving such day care shall be classified as part of the primary occupancy | Employee day care of **five or fewer** children in the office | Day care within a dwelling unit with **five or fewer** children is Group R-3 (305.2.3), not this office path | Conditional | If day care is **five or fewer** children, keep it on the Group B host label | Verified |

## 10. Group B versus Group F-1 food processing

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 306.2 | Large production-kitchen F-1 trigger | Food processing establishments and commercial kitchens not associated with restaurants, cafeterias and similar dining facilities **more than 230 m²** in area are Group F-1, not the 304.1 Group B listing | Production kitchen, catering commissary or bakery without associated A-2 dining | The Group B listing in 304.1 applies when that kitchen is not over the **230 m²** trigger. Kitchens associated with A-2 dining follow 303.3 | Conditional | Measure the production kitchen; classify F-1 when area is **more than 230 m²** and the kitchen is not associated with restaurant dining | Verified |

## 11. Group B versus Group M

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 309.1 | Mercantile merchandise-sale trigger | Group M is the display and sale of merchandise, involving stocks of goods, wares or merchandise incidental to such purposes and where the public has access (department stores, markets, medical stores, sales rooms, retail or wholesale stores, plant-sale greenhouses, motor fuel-dispensing facilities) | Ground-floor shop or sales room with public-accessible stock | Motor vehicle showrooms are Group B (304.1). Accessory storage may stay with the host occupancy (311.1.1). Motor fuel-dispensing facilities shall comply with Section 406.7 (309.3) | Conditional | Label a sales floor Group M when the public can take displayed stock; do not call that floor Group B | Verified |
| 309.2 | Group M hazardous-display pointer | The aggregate quantity of nonflammable solid and nonflammable or noncombustible liquid hazardous materials stored or displayed in a single control area of a Group M occupancy shall not exceed the quantities in Table 414.2.5(1) | Mercantile control area with those materials | Table 414.2.5(1) values are not stated here | External verification | If a Group M shop exists, open Table 414.2.5(1); do not import those quantities here | Verified |

## 12. Accessory storage

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 311.1.1 | Accessory storage classification | A room or space used for storage purposes that is accessory to another occupancy shall be classified as part of that occupancy | Office records, furniture or supply rooms accessory to Group B | Storage that is not accessory is Group S-1 or S-2 and is a Section 508 mixed occupancy. High-piled or concealed combustible storage shall comply with Section 413 (311.1.2) | Direct | Keep accessory storage on the Group B occupancy label; do not create a Group S room unless storage is a separate occupancy | Verified |
| 311.1.2 | Combustible-storage pointer | High-piled stock or rack storage, or attic, under-floor and concealed spaces used for storage of combustible materials, shall be in accordance with Section 413 | High-piled or concealed combustible storage in the office | Section 413 values are not stated here | External verification | If high-piled or concealed combustible storage exists, open Section 413 | Verified |

## 13. Hazardous materials and non-H uses

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 307.1 | Group H MAQ trigger | Group H applies where manufacturing, processing, generation or storage of physical- or health-hazard materials exceeds the maximum allowable quantity limits per control area in Table 307.1(1) and Table 307.1(2), with control areas complying with Section 414. Hazardous occupancies then follow this section, Section 415 and SBC 801 | Office, clinic, lab or shop with hazardous materials | Hazardous materials stored or used on top of roofs or canopies are outdoor storage or use and shall comply with SBC 801. Below-MAQ quantities stay the occupancy they most nearly resemble (Group B for this building) | Conditional | Test each control area against the official MAQ tables before adding a Group H label | Verify source |
| Table 307.1(1) | Physical-hazard MAQ table | No concatenated table cell adopted as a material, class or quantity | Physical-hazard MAQ per control area | Flattened OCR string; notes d–g and k remain readable separately | External verification | Confirm Table 307.1(1) on an unflattened official page before using any kg, litre or m³ cell | Verify source |
| Table 307.1(2) | Health-hazard MAQ table | No concatenated table cell adopted as a material or quantity | Health-hazard MAQ per control area | Flattened OCR string; notes d and e remain readable separately | External verification | Confirm Table 307.1(2) on an unflattened official page before using any kg, litre or m³ cell | Verify source |
| Table 307.1(1)–307.1(2) notes d–e | MAQ sprinkler and cabinet increase | Maximum allowable quantities shall be increased **100 percent** in buildings equipped throughout with an automatic sprinkler system in accordance with Section 903.3.1.1, and increased **100 percent** when stored in the approved cabinets, day boxes, gas cabinets, gas rooms, exhausted enclosures or listed safety cans named in each table’s note e. Where both notes apply, the increases are applied cumulatively | Hazardous materials whose table row cites note d or e | Notes apply only to rows that list them. Base MAQ cells are not adopted from this source. Note f (unlimited quantity) and note g (sprinklered building only) also name 903.3.1.1 | Conditional | Lock the 903.3.1.1 sprinkler branch before applying a **100 percent** MAQ increase; confirm the base cell on an official table | Verified |
| Table 307.1(1) note k | Maintenance Class 3 oxidizer allowance | A maximum quantity of **90 kg** of solid or **75 liters** of liquid Class 3 oxidizers is allowed when such materials are necessary for maintenance, operation or sanitation of equipment and the storage containers and manner of storage are approved | Housekeeping or equipment-sanitation oxidizers in the office | This note does not replace an official Table 307.1(1) Class 3 oxidizer row for process storage | Conditional | If maintenance oxidizers are stored, cap them at **90 kg** solid or **75 liters** liquid pending official-table confirmation of the base row | Verified |
| 307.1.1 | Special-industrial-explosive B path | Storage of special industrial explosive devices in Groups B, F, M and S shall not be classified as Group H, provided such storage conforms to the quantity limits and requirements prescribed in SBC 801 | Power-driver or similar devices stored in the office occupancy | SBC 801 quantity limits are not stated here. Black powder, smokeless propellant and small-arms primers in this item are Groups M and R-3, not Group B | External verification | If those devices are stored, open SBC 801 for the quantity limit; keep the host Group B label only after that confirmation | Verified |
| 307.1.1 | Closed-system cleaning 60 °C | Cleaning establishments that utilize combustible liquid solvents having a flash point of **60 °C** or higher in closed systems employing equipment listed by an approved testing agency shall not be classified as Group H, provided the occupancy is separated from all other areas by **1-hour** fire barriers constructed in accordance with Section 707 or **1-hour** horizontal assemblies constructed in accordance with Section 711, or both | Dry-cleaning or similar closed-system solvent shop | Section 707 / 711 construction values beyond the **1-hour** period are not stated here | Conditional | If a closed-system cleaner exists, record solvent flash point **60 °C** or higher and provide the **1-hour** separation; open 707 / 711 for assembly construction | Verified |
| 307.1.1 | High flash-point cleaning 90 °C | Cleaning establishments that utilize a liquid solvent having a flash point at or above **90 °C** shall not be classified as Group H | Solvent-cleaning shop at that flash point | No **1-hour** separation is stated in this item | Conditional | If solvent flash point is **at or above 90 °C**, keep the host occupancy and do not add Group H from this item | Verified |
| 307.2 | Hazardous materials in any quantity | Hazardous materials in any quantity shall conform to the requirements of this code, including Section 414, and SBC 801 | Any hazardous material in a Group B room, including below-MAQ quantities | Below-MAQ use is not Group H (307.1) but is still regulated | External verification | Apply Section 414 and SBC 801 to every hazardous material; do not import those values here | Verified |

## 14. Project-use controls

1. Use **Verified** rows as coordination checks on occupancy plans, tenant matrices and room data sheets. They are not a stamped determination.
2. Do not use a **Verify source** row as a design-release value. Confirm Tables 307.1(1) and 307.1(2) on an official unflattened page before relying on any MAQ cell.
3. **External verification** rows name a companion section or volume (508, 503.1.4, 414, 415, 422, 428, 413, 406, 707, 711, SBC 801). Open that source; do not fill its numbers from this matrix.
4. **Conditional** rows apply only if the stated dining, kitchen, clinic, laboratory, day-care, shop, cleaning or hazardous-material feature exists.
5. Commentary numbers (40-person conference example, 67.5 m² lounge example, Table 1004.5 0.45 m²/person, Section 508.2 10-percent, commentary MAQ illustrations) are not used.
6. Group R sleeping-unit counts, Group E school-assembly (303.1.3), A-1 / A-4 / A-5 seating lists, I-1 / I-3 / I-4 census tables, H-5 HPM rooms and Group U farm / hangar lists are omitted. Do not apply them to this Office building.

## 15. Coverage summary

- Inventory scope: numbered code paragraphs, exceptions, 303.1.2 / 307.1.1 / 307.3.1 / 308.5.2.1 list items, Table 307.1(1), Table 307.1(2), and table footnotes. Commentary, bibliography and figure-as-example text (including Figure 308.1) excluded.
- Total independently checkable numeric records: **66**
- **Verified:** 66
- **Verify source:** 0 adopted numeric cells (Table 307.1(1) and Table 307.1(2) bodies flattened; no kg / litre / m³ cell adopted)

| Top-level section | Numeric records |
|---|---|
| 301–302 | 0 |
| 303 | 3 |
| 304 | 1 |
| 305 | 6 |
| 306 | 1 |
| 307 (prose) | 8 |
| 308 | 20 |
| 309 | 0 |
| 310 | 14 |
| 311 | 0 |
| 312 | 2 |
| Table 307.1(1) body | 0 (flattened; no adopted numeric cell) |
| Table 307.1(1) notes | 7 |
| Table 307.1(2) body | 0 (flattened; no adopted numeric cell) |
| Table 307.1(2) notes | 4 |

## 16. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 307.1(1) | Entire body is concatenated OCR (`MATERIALCLASSGROUP WHEN…` through flammable-solid / oxidizer rows). Column headers and SI cells cannot be separated | No table-body value adopted. Used in Section 13 as **Verify source**. Confirm the official page before any physical-hazard MAQ. Readable notes d, e, f, g, k and l were inventoried from the note text, not from reconstructed cells. |
| Table 307.1(2) | Entire body is concatenated OCR (`MATERIALSTORAGEbUSE-CLOSED…` corrosive / highly toxic / toxic row) | No table-body value adopted. Used in Section 13 as **Verify source**. Confirm the official page before any health-hazard MAQ. Readable notes c, d and e were inventoried from the note text. |
| Table 307.1(1) note b (in-table dump) | Note b in the flattened dump reads “aggregate quantity is an issue or storage” | Not used as a value. The later Table 307.1(2) note b text (“aggregate quantity in use and storage shall not exceed the quantity listed for storage”) is readable; it is a qualitative aggregate rule, not a numeric record. |
