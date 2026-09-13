# SBC 201 Chapter 2 Definitions — Group B Office Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Group B office building. This matrix filters Chapter 2 for terms that lock how a Group B office is measured or classified. It does not state a shared Group R-1 / Group R-2 podium and does not assume a high-rise or **23 m** project datum.
- **Deliverable tier:** Project-use matrices (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 2, source file `reference\SBC 201 2024\source_reference\Chapter_02 — DEFINITIONS.txt`.
- **Inspecting model:** Cursor-Grok-4.6.
- **Prepared:** 2026-09-13.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-protection engineer report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** Chapter 2 defines terms. It is not occupancy classification (Chapter 3), height/area (Chapter 5), fire construction (Chapter 7), fire protection (Chapter 9), means of egress (Chapter 10), or accessibility scoping (Chapter 11). No value in this matrix has been imported from those chapters, from ICC A117.1, SBC 801, SBC 501, SBC 1101/1102, commentary examples, or the chapter summary (`*_CS.md`). Where a definition sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group B office use is a project statement, not an independently verified classification.
2. Storey count, finished-floor height to fire-department vehicle access, and whether any occupied floor exceeds **23 m** are unconfirmed. The high-rise definition is a classification test, not a project lock.
3. Ambulatory-care tenants, outpatient clinics, higher-education laboratories, atria, mall tenancy, parking, commercial vehicles, EV charging and lobby play structures are unconfirmed. Those terms stay **Conditional** until assigned.
4. Dwelling-unit, sleeping-unit, townhouse, Type A / Type B / Accessible-unit, live/work and other residential-only definitions are omitted. They do not name a Group B office path in this chapter.
5. Hazardous-material chemistry, flood, agricultural, explosives and similar occupancy-only numeric definitions were inventoried internally and are omitted from lead tables.
6. AHJ, SCD NOC and fire-strategy status are unconfirmed.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated Group B office once geometry is confirmed. |
| **Conditional** | Governs only when the stated feature, tenant, load or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | This chapter sends the user elsewhere, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Unambiguous mandatory source text or readable table cell. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 2 application | Required project action |
|---|---|---|---|
| Storeys vs **23 m** FD-access test | Storey count and FD vehicle-access elevation unconfirmed | **High-rise building** is an occupied floor more than **23 m** above the lowest FD vehicle access, not building height from grade plane. A yes/no here charges Section **403** | Measure finished floor of each occupied level to the lowest FD vehicle-access datum before claiming or rejecting high-rise |
| Ambulatory-care or outpatient tenants | Unconfirmed clinics / day surgery | **Ambulatory care facility** and **Clinic, outpatient** lock the less-than-**24-hour** stay test; ambulatory care adds incapable-of-self-preservation. Occupancy classification is outbound to Chapter 3; additional construction is outbound to **422** | Freeze tenant schedule; do not treat a 24-hour stay as an outpatient clinic |
| Higher-education laboratory | Unconfirmed | **Higher education laboratory** and **Laboratory suite** name Group B educational use. Construction is outbound to **428** | If teaching/research labs above high school exist, apply the Group B lab terms; do not import 428 ratings here |
| Atrium vs court | Unconfirmed multi-storey void | For occupancies other than I-2/I-3, a closed-top void connecting **three or more stories** is an **atrium**. Open-to-sky courts are not atria. Separation is outbound to **404.6** | Tag each vertical void as closed-top atrium or open court before drawing smoke or enclosure |
| Amenity / assembly in the office | Unconfirmed F&B, hall, gym, play structure | A **play structure** is defined here; regulation is outbound to **424**. Assembly reclassification is Chapter 3, not this chapter | Assign amenity occupancy before using assembly or play-structure terms |
| Parking / commercial vehicle / EV | Unconfirmed garage | **Commercial motor vehicle** locks **4550 kg** GVWR or **16** passengers. **Open parking garage** points to **406.5**. **Electric vehicle charging station** points to **406** and **1107** | Assign open vs enclosed garage and whether commercial vehicles or EV gear exist; do not invent stall geometry here |
| Mall tenancy | Unconfirmed | Covered/open mall definitions include offices and cap a mall at **three** levels | Use mall terms only if two or more tenants share a mall; otherwise omit |
| Sprinkler / mixed-use branch | Not locked by this chapter | Chapter 2 does not publish a Group B sprinkler row and does not lock NFPA 13 / 13R | Do not treat a Chapter 2 term as a sprinkler or 903.2.8 lock |
| NOC / fire strategy | Unconfirmed | Defined terms do not replace SCD or SBPS review | Engage the local fire-protection / SCD consultants before design freeze |

## 4. Term-use rules

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 201.1 | Chapter 2 term meanings | Unless expressly stated otherwise, words and terms used for this code have the meanings shown in this chapter | All SBC 201 applications on the office | A term limited to a named chapter or section uses that limited meaning | Direct | Use the Chapter 2 meaning on life-safety, height and area drawings; do not substitute a dictionary sense where a code definition exists | Verified |
| 201.2 | Tense gender number interchange | Present tense includes the future; masculine includes feminine; singular includes plural and plural the singular | Reading any defined or undefined term | None stated | Direct | Do not treat a singular office-floor term as inapplicable to multiple floors of the same kind | Verified |
| 201.3 | Terms defined in other codes | Where a term is not defined in this code and is defined in other referenced Saudi codes, that other-code meaning applies | Terms absent from Chapter 2 | None stated | External verification | If a coordination term is missing here, take the meaning from the referenced Saudi code — do not invent a Chapter 2 value | Verified |
| 201.4 | Terms not defined | Where a term is not defined by 201.1–201.3, it has the ordinarily accepted meaning the context implies | Residual undefined terms | None stated | External verification | Use ordinary construction meaning only after confirming the term is absent from this chapter and other referenced Saudi codes | Verified |

## 5. Grade plane, story, basement, building height and building area

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 GRADE PLANE | Grade-plane reference elevation | Average of finished ground adjoining the building at exterior walls. Where ground slopes away, use the lowest points between the building and the lot line, or a point **1.8 m** from the building where the lot line is more than **1.8 m** away | All height and storey counts | Source text has a stray closing parenthesis after the second **1.8 m**; the metre value is unambiguous | Direct | Compute grade plane from the surveyed perimeter; do not pick a single convenient corner. The extract adopts **1.8 m** despite the extra parenthesis | Verified |
| 202 STORY | Story vertical extent | Portion of a building between the upper surface of a floor and the upper surface of the floor or roof next above, measured top-to-top of successive beams or finished floors; topmost story is floor finish to ceiling joists or, if no ceiling, to roof rafters | Every occupied and unoccupied level | A mezzanine is part of the story that contains it (see **MEZZANINE** / **505**) | Direct | Label each office plate as a story using top-of-structure, not a reflected-ceiling datum | Verified |
| 202 STORY ABOVE GRADE PLANE | Story-above-grade test | A story with its finished floor entirely above grade plane, **or** where the finished surface of the floor next above is more than **1.8 m** above grade plane, **or** more than **3.6 m** above finished ground at any point | Counting stories for Chapter 5 height | Any level that fails the test is a **basement** | Direct | Check buried or sloped-site office plates against both the **1.8 m** grade-plane test and the **3.6 m** any-point ground test before calling them basements | Verified |
| 202 BASEMENT | Basement classification | A story that is not a story above grade plane | Levels that fail the story-above-grade test | This basement definition does **not** apply to Section **1612** flood loads | Direct | Tag non-qualifying levels as basements for height/area; if flood provisions apply, use the 1612 basement meaning separately | Verified |
| 202 HEIGHT, BUILDING | Building-height measurement | Vertical distance from grade plane to the average height of the highest roof surface | Height in metres for Chapter 5 | Building height is not the high-rise measurement | Direct | Measure to the average of the highest roof, not the eave and not an average of several lower roofs. Fire-walled volumes are measured separately | Verified |
| 202 AREA, BUILDING | Building-area footprint | Area within surrounding exterior walls or exterior walls and fire walls, exclusive of vent shafts and courts. Unwalled areas count if they lie within the horizontal projection of the roof or floor above | Allowable-area take-off | Page-split continuation after “surrounding” is readable on the next page | Direct | Take the office footprint to the inside face of exterior / fire walls; add unwalled roof projections; omit open shafts and courts | Verified |

## 6. High-rise classification test

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 HIGH-RISE BUILDING | High-rise occupied-floor test | A building with an occupied floor located more than **23 m** above the lowest level of fire department vehicle access | Any occupied office floor | Measurement is **not** building height from grade plane. High-rise buildings must comply with Section **403**. Aircraft control towers and similar 403 exemptions are outside this office basis | Conditional | If any occupied floor is more than **23 m** above the lowest FD vehicle-access level, classify the building as high-rise and take 403 from Chapter 4 — do not import 403 numbers here | Verified |

## 7. Fire area and fire separation distance

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 FIRE AREA | Fire-area enclosure sum | Aggregate floor area enclosed and bounded by fire walls, fire barriers, exterior walls or horizontal assemblies. Unwalled areas count if they lie within the horizontal projection of the roof or floor next above | Fire-area thresholds in later chapters | Ratings of the bounding walls are outbound to Chapters 6–7 | Direct | Draw fire-area boundaries on the office plans and include mezzanine / unwalled roofed area in the sum; do not use a room area as a fire area | Verified |
| 202 FIRE SEPARATION DISTANCE | Fire-separation-distance measure | Distance from the building face, measured at right angles from the wall, to: (1) the closest interior lot line; (2) the centerline of a street, alley or public way; or (3) an imaginary line between two buildings on the lot | Exterior-wall rating and opening protection | Imaginary-line location is a design choice but then applies to both buildings | Direct | Dimension FSD perpendicular to each office face on the site plan; lock any same-lot imaginary line before Table 705 work | Verified |

## 8. Atrium and open-to-sky court

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 ATRIUM | Atrium story-count test | A vertical space closed at the top, connecting **two or more stories** in Group I-2 and I-3, or **three or more stories** in all other occupancies | Multi-storey office void closed at the top | Group B uses the **three or more stories** branch. Open-to-sky courts are not atria. Separation is outbound to **404.6** | Conditional | If a closed-top office atrium connects three or more stories, treat it as an atrium and take 404 from Chapter 4 — do not import 404 numbers here | Verified |
| 202 COURT | Court open-to-sky test | An open, uncovered space, unobstructed to the sky, bounded on **three or more sides** by exterior building walls or other enclosing devices | Light / ventilation / egress courts | An **egress court** is a court or yard that provides access to a public way | Conditional | Label open-to-sky office light wells as courts, not atria; confirm three-side enclosure before using Section 1205 court rules | Verified |
| 202 YARD | Yard vs court | An open space, other than a court, unobstructed from the ground to the sky, except where this code specifically provides otherwise, on the lot on which a building is situated | Lot open space used for FSD or egress | None stated | Direct | Distinguish yards (lot open space) from three-sided courts on the site plan | Verified |

## 9. Group B–named care and laboratory terms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 24-HOUR BASIS | Care 24-hour occupancy test | Actual time a person is an occupant for the purpose of receiving care. A facility that is open **24 hours** and can treat a visitor during any segment of those **24 hours** is not, by that fact, a 24-hour-basis facility | Medical / care tenants in the office | Overnight stay of an individual care recipient is 24-hour-basis care | Conditional | Count occupant stay, not lobby hours. A 24/7 urgent-care shop that turns patients over the same day is still less-than-24-hour care | Verified |
| 202 AMBULATORY CARE FACILITY | Ambulatory-care 24-hour test | Buildings or portions used to provide medical, surgical, psychiatric, nursing or similar care on a less than **24-hour** basis to persons rendered incapable of self-preservation by the services, or where staff has accepted responsibility for care recipients already incapable | Day-surgery / procedure tenants | 24-hour stay moves the use off this definition. Occupancy classification is outbound to Chapter 3. Additional construction is outbound to **422** | Conditional | If a tenant renders patients temporarily incapable of self-preservation, tag the suite as ambulatory care and take 422 from Chapter 4 — do not import 422 numbers here | Verified |
| 202 CLINIC, OUTPATIENT | Outpatient-clinic 24-hour test | Buildings or portions used to provide medical care on less than a **24-hour** basis to persons who are **not** rendered incapable of self-preservation by the services provided | Ordinary medical / dental offices | Incapable patients are ambulatory care, not this clinic definition. Occupancy classification is outbound to Chapter 3 | Conditional | Keep capable-of-self-preservation clinics on the outpatient-clinic term; do not apply ambulatory-care extras to a consult-only suite | Verified |
| 202 INCAPABLE OF SELF-PRESERVATION | Self-preservation incapacity | Persons who, because of age, physical or mental limitations, chemical dependency or medical treatment, cannot respond as an individual to an emergency | Care-tenant classification | Used with ambulatory care, not with a typical office floor | Conditional | Confirm whether clinic services take patients out of self-evacuation before choosing ambulatory care vs outpatient clinic | Verified |
| 202 HIGHER EDUCATION LABORATORY | Higher-ed laboratory Group B | Laboratories in **Group B** occupancies used for educational purposes above the high school. Chemical storage, use and handling limited to testing, analysis, teaching, research or developmental activities on a nonproduction basis | University / college labs in the office | Production-scale chemistry is outside this term. Construction is outbound to **428** and SBC 801 Chapter 38 | Conditional | If above-high-school teaching/research labs exist, keep them on the Group B laboratory term; do not import 428 suite ratings here | Verified |
| 202 LABORATORY SUITE | Laboratory-suite enclosure | A fire-rated, enclosed laboratory area providing one or more laboratory spaces within a **Group B** educational occupancy, including ancillary offices, bathrooms and corridors contiguous with the laboratory area and constructed in accordance with Section **428** | Group B educational laboratory floors | Rating and suite geometry are outbound to **428** | External verification | If a laboratory suite is used, take enclosure and ancillary-space rules from 428 — do not invent a Chapter 2 rating | Verified |

## 10. Occupiable space, mezzanine, penthouse and work area

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 OCCUPIABLE SPACE | Occupiable-space test | A room or enclosed space designed for human occupancy in which individuals congregate for amusement, educational or similar purposes or in which occupants are engaged at labor, and which has means of egress and light and ventilation meeting this code | Office floors, meeting rooms, work rooms | Crawl spaces, attics, penthouses and equipment platforms are identified elsewhere as unoccupied | Direct | Treat office plates, meeting rooms and work rooms as occupiable; do not count a penthouse or equipment platform as occupied floor area unless it meets this test | Verified |
| 202 MEZZANINE | Mezzanine intermediate level | An intermediate level or levels between the floor and ceiling of any story and in accordance with Section **505** | Intermediate office lofts | Area-limit and openness rules are outbound to **505** | Conditional | If an intermediate office loft is proposed, take mezzanine limits from 505 — do not import the one-third-area commentary figure here | External verification |
| 202 PENTHOUSE | Penthouse rooftop shelter | An enclosed, unoccupied roof-top structure used for sheltering mechanical and electrical equipment, tanks, elevators and related machinery, and vertical shaft openings | Roof plant rooms | Height above the roof is outbound to **1511**. A penthouse is above the building-height measurement point | Conditional | Keep roof plant rooms unoccupied and equipment-only; do not treat an occupied roof office as a penthouse | Verified |
| 202 EQUIPMENT PLATFORM | Equipment-platform vs mezzanine | An unoccupied, elevated platform used exclusively for mechanical systems or industrial process equipment, including the associated elevated walkways, stairways, alternating tread devices and ladders needed to access it (see Section **505.3**) | Overhead plant decks in high-bay office / MEP | Occupied elevated floors are mezzanines or additional stories | Conditional | If a platform is only for equipment access, use the 505.3 equipment-platform path — do not count it as a mezzanine storey | External verification |
| 202 EMPLOYEE WORK AREA | Employee work-area scope | All or any portion of a space used only by employees and only for work. Corridors, toilet rooms, kitchenettes and break rooms are **not** employee work areas | Office desks, copy rooms, file rooms, back-of-house work | Common-use and public-use spaces are defined separately | Direct | Scope Chapter 11 employee-work-area rules to actual work stations; keep corridors, toilets and break rooms off that term | Verified |
| 202 COMMON USE | Common-use shared space | Interior or exterior circulation paths, rooms, spaces or elements that are not for public use and are made available for the shared use of two or more people | Shared office support rooms | Public-use areas are a different term | Direct | Tag copy rooms, shared toilets and staff circulation as common use, not public use, unless the general public is admitted | Verified |
| 202 PUBLIC-USE AREAS | Public-use rooms | Interior or exterior rooms or spaces that are made available to the general public | Lobby, public meeting rooms, publicly accessible amenities | Employee-only floors are not public-use | Conditional | If the ground-floor lobby or a meeting room is open to the public, tag it public-use before Chapter 11 scoping | Verified |

## 11. Access and egress defined terms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 ACCESSIBLE | Accessible-compliance meaning | A site, building, facility or portion thereof that complies with Chapter **11** | Accessible routes, toilets and work areas | Technical criteria are outbound to Chapter 11 and ICC A117.1 | External verification | Do not call an office element “accessible” unless it meets Chapter 11 scoping — take millimetre criteria from Chapter 11 / A117.1 | Verified |
| 202 ACCESSIBLE ROUTE | Accessible-route meaning | A continuous, unobstructed path that complies with Chapter **11** | Accessible approach, entry and interior circulation | Ingress route may differ from the accessible means of egress | External verification | Draw the office accessible route to Chapter 11; do not import A117.1 widths here | Verified |
| 202 ACCESSIBLE MEANS OF EGRESS | Accessible-egress path | A continuous and unobstructed way of egress travel from any accessible point in a building or facility to a public way | Accessible office floors | Assisted-rescue locations are outbound to **1009** | External verification | Show the accessible egress path to the public way or to a 1009 refuge/elevator waiting point — take 1009 geometry from Chapter 10 | Verified |
| 202 PUBLIC WAY | Public-way clear size | A street, alley or other parcel open to the outside air leading to a street, deeded or dedicated to public use, with a clear width and height of not less than **3 m** | Exit discharge and FSD to a public way | A narrower dedicated parcel is not a public way under this definition | Direct | Confirm the office exit discharge ends on a parcel that is both dedicated and **3 m** clear in width and height | Verified |
| 202 EXIT | Exit-component set | That portion of the means of egress between the exit access and the exit discharge or public way. Exit components include exterior exit doors at the level of exit discharge, interior exit stairways and ramps, exit passageways, exterior exit stairways and ramps, and horizontal exits | Office stairs, passageways and grade doors | Ratings and widths are outbound to Chapter 10 | External verification | Label only the listed protected components as exits; take enclosure and width from Chapter 10 | Verified |
| 202 EXIT ACCESS | Exit-access extent | That portion of the means of egress that leads from any occupied portion of a building or structure to an exit | Office floor plates to the stair door | Crawl spaces and concealed attics are not exit access | Direct | Start travel-distance measurement at the most remote occupied office point, not at the corridor door alone | Verified |
| 202 COMMON PATH OF EGRESS TRAVEL | Common-path measurement | That portion of exit-access travel distance from the most remote point of each room, area or space to the point where occupants have separate and distinct access to two exits or exit-access doorways | Single-direction office rooms and suites | Numeric limits are outbound to **1006** | External verification | Measure common path to the first true choice of two exits; take the millimetre / metre limit from Chapter 10 | Verified |
| 202 EXIT DISCHARGE | Exit-discharge extent | That portion of the means of egress between the termination of an exit and a public way | Grade-level path away from the office | Components between the building and the public way remain exit discharge regardless of distance | Direct | Continue the egress path from the exit door to a qualifying public way; do not stop the drawing at the building face | Verified |
| 202 RAMP | Ramp slope threshold | A walking surface with a running slope steeper than one unit vertical in 20 units horizontal (**5-percent** slope) | Lobby, parking and accessible routes | Ramp geometry is outbound to **1012** and **1030** | Direct | Treat any office walking surface steeper than **5-percent** as a ramp and take 1012 criteria from Chapter 10 | Verified |
| 202 AREA OF REFUGE | Area-of-refuge purpose | An area where persons unable to use stairways can remain temporarily to await instructions or assistance during emergency evacuation | Accessible egress on storeys above/below grade | Size, separation and communication are outbound to **1009** | Conditional | If an area of refuge is required, take its geometry from 1009 — do not invent a Chapter 2 refuge size | External verification |

## 12. Conditional mall, parking and amenity terms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | Group B status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 COVERED MALL BUILDING | Covered-mall building | A single building enclosing tenants such as retail, dining, entertainment, passenger terminals, **offices** and similar uses where **two or more** tenants have a main entrance into one or more malls. Anchor buildings are not part of the covered mall building. The term includes open mall buildings | Office as a mall tenant | Open-mall buildings use the open-mall companion terms | Conditional | Use mall Chapter 4 rules only if the office opens onto a shared mall with two or more tenants | Verified |
| 202 MALL | Mall level limit | A roofed or covered common pedestrian area within a covered mall building serving access for **two or more** tenants and **not to exceed three levels** that are open to each other. Includes open malls | Shared mall concourse | Open mall: unroofed pedestrian way serving tenants **not exceeding three levels** | Conditional | If a mall serves the office, keep the concourse at not more than **three** open levels | Verified |
| 202 COMMERCIAL MOTOR VEHICLE | Commercial-vehicle thresholds | A motor vehicle used to transport passengers or property that has a GVWR of **4550 kg** or more, **or** is designed to transport **16** or more passengers including the driver | Parking or service yards that take those vehicles | Commentary sprinkler area **450 m²** is not a Chapter 2 code value | Conditional | If the office garage or dock is designed for those vehicles, tag them commercial motor vehicles before applying 1607.7 / 903.2 | Verified |
| 202 OPEN PARKING GARAGE | Open-parking-garage meaning | A structure or portion with the openings described in Section **406.5.2** on **two or more** sides, used for parking or storage of private motor vehicles as described in Section **406.5.3** | Office parking structure | Opening percentages are outbound to **406.5** | External verification | If a garage is claimed as open, take opening distribution from 406.5 — do not import the commentary **40 percent** / **20 percent** figures | Verified |
| 202 PRIVATE GARAGE | Private-garage meaning | A building or portion in which motor vehicles used by the tenants of the building or buildings on the premises are stored or kept, without repairing or servicing those vehicles for profit | Tenant-only office parking | Size limits are outbound to **406.3** | Conditional | If parking is tenant-only and non-repair, use the private-garage term; take 406.3 size from Chapter 4 | External verification |
| 202 ELECTRIC VEHICLE CHARGING STATION | EV charging station | One or more vehicle spaces served by an electric vehicle charging system | Office parking with chargers | Stall geometry is outbound to **406** and **1107** | External verification | If EV charging is provided, take stall and access rules from Chapters 4 and 11 — do not invent a Chapter 2 stall size | Verified |
| 202 PLAY STRUCTURE | Play-structure meaning | A structure composed of one or more components where the user enters a play environment | Lobby or amenity play feature | Regulation is outbound to **424** | Conditional | If a play environment is placed in the office lobby, take 424 from Chapter 4 — do not import 424 numbers here | Verified |
| 202 PLATFORM | Temporary-platform duration | A raised area for presentation, lecturers, speakers or similar use without overhead hanging curtains, drops, scenery or stage effects other than lighting and sound. A temporary platform is one installed for not more than **30 days** | Auditorium / town-hall dais in the office | Stages with overhead scenery are a different term. Equipment platforms are **505.3** | Conditional | If a lecture dais is installed for more than **30 days**, treat it as a permanent platform, not a temporary one | Verified |

## 13. Project-use controls

1. Use **Verified** rows as design-coordination locks for how Chapter 2 terms are measured or classified on this Group B office.
2. Do not use a **Verify source** row as a design-release dimension. None appear in this extract’s project-use tables.
3. **Conditional** rows apply only after the gap register assigns the tenant, void, garage, mall or amenity.
4. **External verification** rows name an outbound chapter or code. Take the missing number from that source; do not fill it from commentary or from another occupancy’s matrix.
5. Commentary extras — including high-rise floors above **36 m** and **126 m**, grade-plane worked examples, and mall opening percentages — are not requirements in this matrix.
6. This document does not classify the building, lock sprinklers, or approve construction.

## 14. Coverage summary

- **Inventory scope:** Numbered code text in Sections 201 and 202, including definition bodies, numbered list items and sub-definitions (Class II / IIIA / IIIB combustible liquids, Class I standpipe classes, and similar). Commentary paragraphs, commentary figures, commentary calculations and the chapter summary (`*_CS.md`) are excluded. Chapter 2 publishes no dimensional requirement tables.
- **Total independently checkable numeric records:** 191
- **Verified:** 191
- **Verify source:** 0

| Top-level section | Numeric records | Notes |
|---|---|---|
| 201 General | 0 | Term-use rules are qualitative |
| 202 Definitions | 191 | Includes H-material, flood, masonry, roofing and residential numeric definitions inventoried internally and omitted from project-use |

**CS.md cross-check (not a value source):** Architect-critical topics 1–2 (grade plane / story / high-rise; fire area / FSD / atrium) appear in project-use. Topics 3–4 (dwelling / sleeping / townhouse; Accessible / Type A / Type B units) were read and occupancy-filtered off this Group B Office extract; they are not unread.

## 15. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| — | No project-use **Verify source** hold remains | **GRADE PLANE** source text has a stray `1.8 m)` parenthesis. The **1.8 m** value was adopted as Verified and is not a design-release hold |
