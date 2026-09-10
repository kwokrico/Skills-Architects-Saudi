# SBC 201 Chapter 2 Definitions — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 2 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–11 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 2, source file `Reference\SBC 201 2024\source_reference\Source\Chapter_02 — DEFINITIONS.txt`. Twin OCR `Reference\SBC 201 2024\source_reference\Chapter_02 — DEFINITIONS.txt` was compared for page-split continuations. Code text matches; page markers differ.
- **Extraction audit:** Internal inventory: **128** independently checkable numeric records (**123** Verified, **5** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, occupancy classification sign-off, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Chapter 3, Chapter 5, Section 403, Chapter 9, Chapter 10, Chapter 11, ICC A117.1, SBC 801, commentary examples, or the chapter summary. Where Chapter 2 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 2 defines terms; occupancy classification is Chapter 3.
2. The mixed-use podium with Group R-2 and Group B is a project statement. Shared defined terms (public way, fire area, accessible route) apply to the building; R-2-only or R-3-only occupancy examples in commentary are **not** applied to hotel guestrooms.
3. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Automatic sprinkler protection is not selected. Chapter 2 definitions do not choose NFPA 13 versus 13R.
5. Guestroom count, unit type (sleeping unit versus dwelling unit), transient versus intended-as-residence operation, grade plane, fire-department vehicle access elevation, atrium voids, marquee/canopy geometry and amenity pool depth are unconfirmed.
6. Chapter 2 has **no code tables**. Numeric inventory is from definition text, numbered list items in definitions, and page-split continuations of those definitions.
7. Commentary numbers are excluded from requirement/value cells, including high-rise floors higher than **36 m** and **126 m**, congregate-living occupant splits of **10** / **16**, Accessible-unit Table 1108.6.1.1 counts, and the worked grade-plane example **154.5 m**.
8. Group I care, Group H material chemistry, flood-hazard definitions, dormitories, lodging-house R-3 path, townhouse/SBC 1101 path, and EERO millimetre geometry are **not** typical hotel-floor checks and are omitted from the lead tables.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and design data. |
| **Conditional** | Governs only when the stated feature, use, occupant load, unit type or mixed-use/podium condition exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 2 points to another section/code/standard, or the project/AHJ basis must be confirmed before use. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 2 source text. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 2 application | Required project action |
|---|---|---|---|
| Transient versus extended stay | Transient hotel sleeping units stated; units intended as a residence unconfirmed | **TRANSIENT** is occupancy of a dwelling or sleeping unit for not more than **30 days**. **INTENDED TO BE OCCUPIED AS A RESIDENCE** is a different test used for Type B scoping elsewhere | Freeze the hotel operating model (nightly versus corporate/extended stay) before classifying units |
| Sleeping unit versus dwelling unit | Guest rooms stated; kitchenette/full-kitchen mix unconfirmed | A **SLEEPING UNIT** may have sanitation **or** kitchen facilities but not both. A **DWELLING UNIT** has living, sleeping, eating, cooking **and** sanitation | Classify every typical (standard, suite, kitchenette, serviced apartment) before applying unit-level rules in other chapters |
| High-rise datum versus building height | Occupied floor stated above 23 m; exact elevations unconfirmed | **HIGH-RISE BUILDING** is measured to an occupied floor above the lowest level of fire department vehicle access, **not** from grade plane. **HEIGHT, BUILDING** is grade plane to average highest roof surface | Issue a signed datum sheet with FD vehicle access, grade plane, occupied-floor elevations, roof and penthouse |
| Grade plane and stories above grade | Unconfirmed sloping podium/site | **GRADE PLANE** uses a **1.8 m** offset where grade slopes away. **STORY ABOVE GRADE PLANE** uses **1.8 m** / **3.6 m** tests. A basement is any story that fails those tests | Lock grade plane on the civil/architectural sections before counting stories for Chapter 5 |
| Mixed-use Type B on the same structure | R-2 Type B units stated on the same building | Type A/B technical criteria are outbound to ICC A117.1. Type A is not a Chapter 2 hotel quota | Do not treat Type A as a hotel Direct requirement; map Accessible units for R-1 and Type B only where units are intended as a residence |
| Atrium / lobby void | Unconfirmed | For occupancies other than I-2 and I-3, an **ATRIUM** is a vertical space closed at the top connecting **three or more** stories. Separation is outbound to §404.6 | Count stories at every hotel/atrium void before calling it an atrium |
| Public way / discharge | Unconfirmed | A **PUBLIC WAY** must have clear width and height of not less than **3 m**. Exit discharge ends at a public way | Trace every hotel exit to a qualifying public way in plan and section |
| Banquet / F&B / pool | Configuration unconfirmed | **SWIMMING POOL** is any structure containing water over **600 mm** deep. **PLATFORM** is temporary if installed not more than **30 days**. Assembly seating terms are Conditional | Classify each amenity by the Chapter 2 term before importing Chapter 10/11 quantities |
| Lodging house / townhouse / dormitory | Not the stated hotel basis | Those terms point to R-3, R-2 or SBC 1101/1102 paths | Do not classify the hotel as a lodging house, townhouse or dormitory |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | High-rise §403, smokeproof enclosure, EVACS and fire command center cannot be concluded from Chapter 2 definitions alone | Engage the qualified local/fire consultant before design freeze |

## 4. How Chapter 2 is used

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 201.1 | Defined-term scope | Words and terms have the meanings shown in this chapter unless otherwise expressly stated | All SBC 201 applications on the hotel | None stated | Direct | Use Chapter 2 meanings on drawings, schedules and code cover sheets | Verified |
| 201.2 | Tense, gender and number | Present tense includes the future; masculine includes feminine; singular includes plural and plural the singular | All defined and undefined terms | None stated | Direct | Do not treat a plural drawing note as a waiver of a singular defined term | Verified |
| 201.3 | Terms defined in other Saudi codes | Where a term is not defined in this code and is defined in other referenced Saudi codes, those meanings apply | Term absent from Chapter 2 | This chapter does not import the outbound numeric values | External verification | Name the other Saudi code; do not fill millimetres from that code here | Verified |
| 201.4 | Terms not defined | Where not defined by 201.1–201.3, terms have ordinarily accepted meanings as the context implies | Term absent from this code and other referenced Saudi codes | Dictionary or referenced-standard meanings only | External verification | Record the adopted ordinary meaning on the code sheet; do not invent a Chapter 2 number | Verified |

## 5. Occupancy and unit-type terms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 TRANSIENT | Transient occupancy duration | Occupancy of a dwelling unit or sleeping unit for **not more than 30 days** | Hotel guest rooms and suites | Non-transient use is a different occupancy path (Chapter 3, not quantified here) | Direct | Tag every typical as transient or not; do not use the 30-day test as a Type B substitute | Verified |
| 202 SLEEPING UNIT | Sleeping-unit contents | Rooms or spaces for one or more persons with permanent sleeping; may include living, eating and **either** sanitation **or** kitchen facilities **but not both**. Spaces that are also part of a dwelling unit are not sleeping units | Hotel guestrooms, including kitchenettes without a full permanent kitchen | Spaces inside a dwelling unit are not sleeping units | Direct | Treat a standard guestroom or kitchenette (no permanent range) as a sleeping unit | Verified |
| 202 DWELLING UNIT | Dwelling-unit contents | Single unit with complete independent living facilities: permanent living, sleeping, eating, cooking **and** sanitation | Any hotel unit with a full permanent kitchen and sanitation | Efficiency dwelling unit: all those provisions in a **single room** | Conditional | Reclassify serviced apartments with full kitchens as dwelling units before applying other chapters | Verified |
| 202 GUEST ROOM | Guest-room use | A room used or intended to be used by one or more guests for living or sleeping | Hotel guest accommodation | None stated | Direct | Use “guest room” only for living/sleeping guest spaces, not BOH or F&B | Verified |
| 202 CONGREGATE LIVING FACILITIES | Congregate living | Building or part with sleeping units where residents share bathroom or kitchen facilities, or both | Shared-bath hostel-style rooms, if any | Occupant-count splits in commentary are not adopted | Conditional | If any floor is shared-bath congregate, classify it in Chapter 3; do not use commentary 10/16 counts | Verified |
| 202 LIVE/WORK UNIT | Live/work mix | Dwelling unit or sleeping unit in which a significant portion of the space includes a nonresidential use operated by the tenant | Guest unit with tenant-operated nonresidential use | None stated in this definition | Conditional | Do not treat a hotel business centre or BOH office as a live/work unit | Verified |
| 202 MULTISTORY UNIT | Multistory unit | Dwelling unit or sleeping unit with habitable space on **more than one story** | Duplex/maisonette suites | None stated | Conditional | Flag every two-level suite as a multistory unit before accessibility scoping | Verified |

## 6. Height, grade plane, story and high-rise

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 GRADE PLANE | Grade-plane datum | Average of finished ground adjoining the building at exterior walls. Where grade slopes away, use the lowest points between the building and the lot line, or a point **1.8 m** from the building if the lot line is farther | Entire building / podium | OCR prints an extra parenthesis after the second **1.8 m**; the metre value is unambiguous | Direct | Compute grade plane from surveyed perimeter grades, not from a single corner | Verified |
| 202 HEIGHT, BUILDING | Building height | Vertical distance from grade plane to the **average height of the highest roof surface** | Building height for Chapter 5 | Penthouse contribution is outbound to Section 1511; not quantified here. Fire walls allow separate buildings | Direct | Measure to the highest roof; on a slope use mid-height of that roof, not the eave | Verified |
| 202 STORY | Story | Portion between the upper surface of a floor and the upper surface of the floor or roof next above; measured top-to-top of successive finished floors (top story: floor finish to ceiling joists or roof rafters) | Every hotel level, including basements | A mezzanine is part of the story in which it is located (see 202 MEZZANINE → Section 505) | Direct | Count each qualifying level as a story on the code data sheet | Verified |
| 202 STORY ABOVE GRADE PLANE | Story above grade plane | Any story with finished floor entirely above grade plane, **or** the finished surface of the floor next above is more than **1.8 m** above grade plane, **or** more than **3.6 m** above finished ground at any point | Story count and Chapter 5 height in stories | Any level that does not qualify is a basement (flood §1612 uses a different basement definition) | Direct | Test podium and buried levels against both the **1.8 m** and **3.6 m** criteria | Verified |
| 202 BASEMENT | Basement (general) | A story that is not a story above grade plane | Levels that fail the story-above-grade-plane tests | This basement definition does **not** apply to Section 1612 flood loads | Direct | Label failing levels as basements for height-in-stories; keep the flood definition separate | Verified |
| 202 HIGH-RISE BUILDING | High-rise building | Occupied floor located more than **23 m** above the lowest level of fire department vehicle access | Stated hotel tower | Not a measurement of building height from grade plane. Additional height tiers in commentary are **not** adopted. Comply with Section 403 (values not imported) | Direct | Measure occupied-floor elevation from the lowest FD vehicle-access level, not from grade plane | Verified |
| 202 MEZZANINE | Mezzanine | Intermediate level or levels between the floor and ceiling of any story and in accordance with Section 505 | Lobby, F&B or BOH intermediate levels | Area limits are in Section 505, not this chapter | External verification | Confirm each loft against Section 505 before counting it as a story | Verified |
| 202 PENTHOUSE | Penthouse | Enclosed, unoccupied roof-top structure sheltering mechanical and electrical equipment, tanks, elevators and related machinery, and vertical shaft openings | Roof plant / lift overruns | Occupied roof rooms are not this definition. Height exception is outbound to Section 1511.2 | Conditional | Keep hotel plant rooms unoccupied if they are to be penthouses rather than an extra story | Verified |
| 202 HABITABLE SPACE | Habitable space | Space for living, sleeping, eating or cooking. Bathrooms, toilet rooms, closets, halls, storage or utility spaces and similar areas are not habitable spaces | Guest rooms, suites, F&B dining | Halls and bathrooms are occupiable but not habitable | Direct | Do not count guest bathrooms or corridors as habitable space on the unit typical | Verified |

## 7. Fire area, atrium, fire separation distance and public way

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 AREA, BUILDING | Building area | Area within surrounding exterior walls (or exterior walls and fire walls), exclusive of vent shafts and courts. Unwalled areas count if they sit under the horizontal projection of the roof or floor above | Allowable-area calculations (Chapter 5) | Definition is page-split; reassembled from the continuation. Quantities are outbound to Table 506.2 | External verification | Measure the hotel footprint to the inside of exterior/fire walls; exclude open courts | Verified |
| 202 FIRE AREA | Fire area | Aggregate floor area enclosed and bounded by fire walls, fire barriers, exterior walls or horizontal assemblies. Unwalled areas count if within the horizontal projection of the roof or floor next above | Sprinkler and occupancy thresholds in other chapters | Mezzanine area is included in commentary only; do not import a percentage here | Direct | Draw fire-area boundaries on the life-safety plan before applying Chapter 9 quantities | Verified |
| 202 FIRE SEPARATION DISTANCE | Fire separation distance | Distance from the building face, measured at right angles from the wall, to: (1) the closest interior lot line; (2) the centerline of a street, alley or public way; or (3) an imaginary line between two buildings on the lot | Exterior walls, openings and ratings | The imaginary line, once chosen, applies to both buildings | Direct | Dimension FSD perpendicular to each hotel face; lock any on-lot imaginary line | Verified |
| 202 ATRIUM | Atrium | Vertical space closed at the top, connecting **two or more** stories in Group I-2 and I-3, or **three or more** stories in all other occupancies | Hotel atrium, lobby void or stacked openings | I-2/I-3 two-story test does not apply to R-1. Open-to-sky courts are not atria. Separation: Section 404.6 (not quantified here) | Direct | Count stories at each closed-top void; treat a three-story hotel lobby void as an atrium | Verified |
| 202 PUBLIC WAY | Public way | Street, alley or other parcel open to the outside air leading to a street, permanently appropriated to the public, with clear width and height of **not less than 3 m** | Exit discharge termination, FSD to public-way centreline, unlimited-area open space | None stated | Direct | Confirm a **3 m** clear width and height on every discharge landing in the public way | Verified |
| 202 FIRE WALL | Fire wall | Fire-resistance-rated wall with protected openings, continuous from foundation to or through the roof, stable enough that collapse on either side does not collapse the wall | Separate buildings on the mixed-use site | Construction details are in Section 706, not this chapter | Conditional | Use a fire wall only where the hotel must be a separate building from R-2 or B | Verified |
| 202 FIRE BARRIER | Fire barrier | Fire-resistance-rated wall assembly designed to restrict fire spread, with continuity maintained | Fire-area and occupancy separations | Ratings are in Chapter 7, not this chapter | External verification | Tag hotel fire barriers; do not import hour ratings from Chapter 7 here | Verified |
| 202 HORIZONTAL ASSEMBLY | Horizontal assembly | Fire-resistance-rated floor or roof assembly designed to restrict fire spread, with continuity maintained | Story and fire-area compartmentation | Ratings outbound to Chapter 7 | External verification | Identify every rated floor/roof that bounds a hotel fire area | Verified |

## 8. Accessibility unit types

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 ACCESSIBLE | Accessible | Site, building, facility or portion thereof that complies with Chapter 11 | Required accessible hotel and site elements | Technical millimetres are in ICC A117.1, not this chapter | External verification | Treat “accessible” as Chapter 11 plus A117.1; do not import geometry here | Verified |
| 202 ACCESSIBLE ROUTE | Accessible route | Continuous, unobstructed path that complies with Chapter 11 | Ingress and accessible circulation | None stated in this definition | External verification | Show an accessible route from arrival to Accessible guestrooms and hotel amenities | Verified |
| 202 ACCESSIBLE MEANS OF EGRESS | Accessible means of egress | Continuous and unobstructed way of egress travel from any accessible point to a public way | Accessible hotel floors | Components and counts are in Section 1009, not this chapter | External verification | Trace accessible egress to a public way; do not import 1009 millimetres here | Verified |
| 202 ACCESSIBLE UNIT | Accessible unit | Dwelling unit or sleeping unit that complies with this code and the provisions for Accessible units in ICC A117.1 | Required Accessible hotel sleeping units | Unit counts are outbound to Chapter 11. Technical criteria are ICC A117.1 | External verification | Produce Accessible-guestroom typicals from Chapter 11 scoping plus A117.1, not from this definition | Verified |
| 202 TYPE A UNIT | Type A unit | Dwelling unit or sleeping unit designed and constructed for accessibility in accordance with this code and Type A units in ICC A117.1 | Only if Chapter 11 scoping requires Type A on this structure | This definition does not name Group R-1 or set a hotel quota | Conditional | Do not put Type A on ordinary transient hotel keys unless Chapter 11 scoping for the mixed-use building requires it | Verified |
| 202 TYPE B UNIT | Type B unit | Dwelling unit or sleeping unit designed and constructed for accessibility in accordance with this code and Type B units in ICC A117.1 | Only where units are intended to be occupied as a residence | Transient hotel keys are not automatically Type B | Conditional | Apply Type B only after the residence test is proven; otherwise keep the Accessible-unit path | Verified |
| 202 INTENDED TO BE OCCUPIED AS A RESIDENCE | Intended as residence | Dwelling unit or sleeping unit that can or will be used all or part of the time as the occupant’s place of abode | Extended-stay or staff residence units | Definition is page-split and reassembled. It is **not** the 30-day transient test | Conditional | Freeze which keys are a place of abode before charging Type B | Verified |
| 202 EMPLOYEE WORK AREA | Employee work area | Space used only by employees and only for work. Corridors, toilet rooms, kitchenettes and break rooms are **not** employee work areas | Hotel BOH, kitchens, housekeeping, security | Common-use and public-use rooms remain outside this term | Direct | Keep BOH desks as work areas; do not treat staff toilets or corridors as work areas | Verified |
| 202 COMMON USE | Common use | Interior or exterior circulation paths, rooms, spaces or elements that are not for public use and are available for the shared use of **two or more** people | Staff-only shared rooms serving the hotel | Public-use areas are a different term | Direct | Tag staff pantries and shared BOH toilets as common use, not public | Verified |
| 202 PUBLIC-USE AREAS | Public-use areas | Interior or exterior rooms or spaces made available to the general public | Lobby, restaurants, banquet, gym serving guests | Employee-only rooms are not public-use | Direct | Put lobby, F&B and guest amenities on the public-use accessible-route map | Verified |

## 9. Means-of-egress vocabulary

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 MEANS OF EGRESS | Means of egress | Continuous, unobstructed path of vertical and horizontal egress travel from any occupied portion to a public way, in three parts: exit access, exit and exit discharge | Entire hotel egress system | Widths and capacities are Chapter 10, not this chapter | Direct | Label every hotel route as access, exit or discharge; do not import Chapter 10 millimetres | Verified |
| 202 EXIT ACCESS | Exit access | Portion of the means of egress that leads from any occupied portion to an exit | Guestroom doors, corridors, exit-access stairs | None stated | Direct | Measure travel in the exit access until an exit enclosure or exterior exit door | Verified |
| 202 EXIT | Exit | Portion between the exit access and the exit discharge or public way. Components include exterior exit doors at the level of exit discharge, interior exit stairways and ramps, exit passageways, exterior exit stairways and ramps, and horizontal exits | Protected vertical and horizontal exits | Component ratings are Chapter 10/7, not this chapter | Direct | Tag each qualifying component as an exit on the life-safety plan | Verified |
| 202 EXIT DISCHARGE | Exit discharge | Portion between the termination of an exit and a public way | Lobby, vestibule, exterior path to public way | None stated | Direct | Continue the hotel exit to a qualifying public way | Verified |
| 202 EXIT DISCHARGE, LEVEL OF | Level of exit discharge | The story at which an exit terminates and an exit discharge begins | Stair termination and accessible-egress elevator datum | Multiple discharge levels possible | Direct | Mark each hotel discharge story in section | Verified |
| 202 COMMON PATH OF EGRESS TRAVEL | Common path | Exit-access travel from the most remote point of each room, area or space to the point where occupants have separate and distinct access to **two** exits or exit access doorways | Guestroom and amenity spaces | Length limits are Table 1006.2.1, not this chapter | Direct | Show the point where two distinct exits become available; do not import common-path metres here | Verified |
| 202 EXIT ACCESS DOORWAY | Exit access doorway | Door or access point where the path enters an intervening room, corridor, exit access stairway or ramp | Guestroom door into the corridor | None stated | Direct | Count the guestroom-to-corridor door as an exit access doorway | Verified |
| 202 HORIZONTAL EXIT | Horizontal exit | Exit component of fire-resistance-rated construction and opening protectives that compartmentalizes the building into refuge areas | Optional hotel compartmentation | Size and rating are Section 1026, not this chapter | Conditional | Use only if a fire-rated compartment is proposed as an exit | Verified |
| 202 AREA OF REFUGE | Area of refuge | Area where persons unable to use stairways can remain temporarily to await instructions or assistance | Accessible means of egress | Where required is Section 1009, not this chapter | External verification | Provide areas of refuge only where 1009 requires them; do not import 1009 sizes here | Verified |
| 202 OPEN-ENDED CORRIDOR | Open-ended corridor | Interior corridor open on each end and connecting to an exterior stairway or ramp at each end with no intervening doors or separation from the corridor | Breezeway / open guest corridors, if used | Exterior-stair rules are outbound to Section 1027.6 | Conditional | Do not call a dead-end or door-separated corridor an open-ended corridor | Verified |
| 202 RAMP | Ramp | Walking surface with running slope steeper than **one unit vertical in 20 units horizontal (5-percent slope)** | Any hotel walking surface steeper than that slope | Ramp construction is Sections 1012 and 1030, not this chapter | Direct | Treat any circulation steeper than **5-percent** as a ramp | Verified |

## 10. High-rise-related defined systems

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 EMERGENCY VOICE/ALARM COMMUNICATIONS | EVACS | Dedicated manual or automatic facilities for originating and distributing voice instructions, as well as alert and evacuation signals pertaining to a fire emergency, to the occupants of a building | Buildings provided with fire-emergency occupant voice instructions | Installation criteria are not in this chapter | External verification | Show EVACS coverage on the fire-alarm drawings; do not import 907 quantities here | Verified |
| 202 FIRE COMMAND CENTER | Fire command center | Principal attended or unattended location where detection, alarm communications and control systems are displayed and from which the systems can be manually controlled | Building fire-command location | Size and contents are not in this chapter | External verification | Locate the FCC with the fire engineer; do not import Section 911 room sizes here | Verified |
| 202 SMOKEPROOF ENCLOSURE | Smokeproof enclosure | Exit stairway or ramp designed so that movement of combustion products from a fire in any part of the building into the enclosure is limited | High-rise exit stairs | Mechanical/pressurisation details are Section 909.20, not this chapter | External verification | Designate high-rise stairs as smokeproof only with the Chapter 9/403 design | Verified |
| 202 PHOTOLUMINESCENT | Photoluminescent | Emits light that continues for a length of time after excitation by visible or invisible light has been removed | Luminous egress-path markings | Product standards and extents are Sections 403.5.5 and 1025, not this chapter | External verification | Specify charging illumination for photoluminescent markings; do not import 1025 millimetres | Verified |
| 202 SELF-LUMINOUS | Self-luminous | Illuminated by a self-contained power source other than batteries, operated independently of external power | Luminous markings or exit signs | Same outbound sections as photoluminescent | External verification | Allow self-luminous or photoluminescent only as Chapter 10/403 permits | Verified |
| 202 STANDPIPE SYSTEM, CLASSES OF | Standpipe class sizes | Class I: **65 mm** hose connections for fire department / trained heavy streams. Class II: **40 mm** hose stations for occupants or initial FD response. Class III combines **40 mm** stations and **65 mm** connections | Standpipe hose connections | Which class is required is Chapter 9, not this chapter | External verification | Show hose-connection size on the standpipe schematic after Chapter 9 selects the class | Verified |

## 11. Site, roof, canopy and amenity terms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 202 CANOPY | Canopy | Permanent structure or architectural projection of rigid construction, with a covering, providing weather protection, identity or decoration; may be independent or supported by the building on one or more sides | Hotel porte-cochère / entrance canopy | Distinct from an awning (lightweight frame). Loads and encroachments are Sections 1607.14.3, 3105 and 3202 | Conditional | Draw the entrance covering as a canopy if it is rigid, not as an awning | Verified |
| 202 AWNING | Awning | Architectural projection with a lightweight frame and covering, partially or wholly supported by the building | Lightweight fabric/frame entrance projections | See canopy if the structure is rigid | Conditional | Do not call a rigid porte-cochère an awning | Verified |
| 202 MARQUEE | Marquee | Canopy whose top surface is sloped **less than 25 degrees** from horizontal and is located **less than 3 m** from operable openings above or adjacent to the marquee | Hotel entrance marquee, if used | If either slope or opening-clearance test fails, it is not this term | Conditional | Check marquee slope and the **3 m** opening clearance before applying marquee load rules | Verified |
| 202 SWIMMING POOL | Swimming pool | Structure intended for swimming, recreational bathing or wading that contains water **over 600 mm** deep, including in-ground, above-ground and on-ground pools, hot tubs, spas and fixed-in-place wading pools | Hotel pool, spa or plunge | Shallower ornamental water is not this term | Conditional | If the pool basin exceeds **600 mm**, treat it as a swimming pool for other-chapter scoping | Verified |
| 202 PLATFORM | Temporary platform | Raised performance/lectern/head-table area without overhead hanging curtains or scenery (other than lighting and sound). Temporary if installed **not more than 30 days** | Banquet / ballroom raised floor | Permanent stages follow stage definitions elsewhere | Conditional | If a ballroom riser stays beyond **30 days**, do not call it a temporary platform | Verified |
| 202 POSITIVE ROOF DRAINAGE | Positive roof drainage | Design that accounts for deflections from all design loads and has enough additional slope that drainage occurs within **48 hours** of precipitation | Hotel roofs | None stated | Direct | Coordinate structure and roof falls so ponding clears within **48 hours** | Verified |
| 202 STEEP SLOPE | Steep slope | Roof slope **2 units vertical in 12 units horizontal (17-percent slope)** or greater | Roof covering selection (Chapter 15) | Material-specific slopes are Chapter 15, not imported | Conditional | Tag any roof **≥ 17-percent** as steep slope on the roof plan | Verified |
| 202 SUSCEPTIBLE BAY | Susceptible bay | Roof or portion with slope **less than 20 mm per metre**, or on which water is impounded while the primary drain is blocked but secondary drainage still works. A roof with slope **20 mm per metre or greater** toward free drainage is not a susceptible bay | Low-slope hotel roofs | Secondary-drainage design is Chapter 16, not this chapter | Conditional | Dimension roof slope; treat bays flatter than **20 mm/m** as susceptible | Verified |
| 202 FENESTRATION, VERTICAL | Vertical fenestration | Windows, opaque doors, glazed doors, glazed block and combinations installed in a wall at **less than 15 degrees** from the vertical | Hotel façade windows and doors | Skylights/sloped glazing is a different term | Direct | Treat near-vertical guestroom windows as vertical fenestration | Verified |
| 202 SKYLIGHTS AND SLOPED GLAZING | Skylights and sloped glazing | Glass or other transparent/translucent glazing installed at a slope of **15 degrees or more** from vertical | Atrium roofs, canopies, sloped walls | Chapter 24 rules are not imported | Conditional | If glazing leans **≥ 15 degrees** from vertical, schedule it as sloped glazing | Verified |
| 202 WEATHER-EXPOSED SURFACES | Weather-exposed surfaces | Walls, ceilings, floors, roofs, soffits and similar surfaces exposed to the weather, except: soffits enclosed by walls/fascia/beams extending **not less than 300 mm** below; walls beneath an unenclosed roof a horizontal distance not less than **twice** the opening height; soffits **not less than 3 m** from the outer edges | Exterior soffits and open podium ceilings | All three exceptions are listed | Conditional | Detail hotel entrance soffits against the **300 mm** and **3 m** exceptions before calling them protected | Verified |
| 202 DECORATIVE MATERIALS | Decorative materials | Materials applied over interior finish for decorative, acoustical or other effect (curtains, fabrics, artwork, foam-containing items, and similar). Does **not** include wall/ceiling/floor coverings, ordinary window shades, interior finish, or materials **0.65 mm or less** thick applied directly and adhering tightly to a substrate | Guestroom and lobby décor | Flame-resistance tests are Chapter 8 / SBC 801, not this chapter | Direct | Treat hangings and artwork as décor; keep ≤ **0.65 mm** tightly adhered films off the décor list | Verified |

## 12. Project-use controls

1. Use **Verified** rows as design-coordination checks. They are not a stamped compliance statement.
2. Do not use **Verify source** rows as design-release values. Confirm the published code before adopting the number.
3. Chapter 2 defines terms. Occupancy classification (Chapter 3), height/area (Chapter 5), high-rise construction (Section 403), sprinklers (Chapter 9), egress millimetres (Chapter 10) and accessibility scoping (Chapter 11 / ICC A117.1) remain outbound.
4. Do not import commentary **36 m** / **126 m** high-rise tiers, congregate **10** / **16** occupant splits, or Table 1108.6.1.1 Accessible-unit counts.
5. Do not apply lodging-house, townhouse, dormitory, Group I care, or EERO millimetre geometry to ordinary hotel guestrooms.
6. Keep the **30-day** transient test separate from **INTENDED TO BE OCCUPIED AS A RESIDENCE**.

## 13. Coverage summary

- Inventory scope: numbered code paragraphs (201.1–201.4), Section 202 definition text, numbered list items inside definitions, and page-split continuations of those definitions. Commentary, figures-as-examples, bibliography and commentary calculations are excluded.
- Total independently checkable numeric records: **128**
- Verified: **123**
- Verify source: **5**

| Top-level section | Records | Verify source |
|---|---:|---:|
| 201 | 0 | 0 |
| 202 | 128 | 5 |
| **Total** | **128** | **5** |

Coverage cross-check against `SBC 201 Chapter 2 Definitions (2024)_CS.md` was topics-only: grade plane **1.8 m**; story above grade plane **1.8 m** / **3.6 m**; high-rise **23 m**; atrium two/three stories; dwelling unit versus sleeping unit; Accessible / Type A / Type B unit labels. No CS.md commentary number (**36 m**, **126 m**, **154.5 m**, Table 1108.6.1.1 counts) was copied into a matrix cell.

## 14. Unresolved-source register

Hold points for the **5** **Verify source** inventory records. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 202 GRADE FLOOR EMERGENCY ESCAPE AND RESCUE OPENING | Definition breaks across a page with OCR heading `## opening.` after “adjacent to the” | **1100 mm** is printed on the first fragment. Do not use it as a hotel-floor EERO check unless Section 1031 is proven to apply. Confirm the published sentence |
| 202 BALED COTTON, DENSELY PACKED | Definition breaks after “packing”; continuation carries **360 kg** per m³, **1400 mm**, **550 mm** and **700 to 900 mm** | Four numeric records. Unrelated to the hotel. Do not adopt for design. Confirm the published definition if the term is ever used |
