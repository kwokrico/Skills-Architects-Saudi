# SBC 201 Chapter 29 Plumbing Systems — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 29 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–11 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 29, source file `Reference\SBC 201 2024\source_reference\Chapter_29 — PLUMBING SYSTEMS.txt`. Twin OCR `source_reference\Source\Chapter_29 — PLUMBING SYSTEMS.txt` was compared for page-split continuations (same code text; page stamps `1834` vs `1873`).
- **Extraction audit:** Internal inventory: **36** independently checkable numeric records from numbered code paragraphs and exceptions (**36** Verified, **0** Verify source). Table 2902.1 fixture-ratio cells and table footnotes are **not** reconstructed from concatenated HTML and are **not** counted in that total. They are hold points in the unresolved-source register.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, plumbing-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from SBC 701 (including Chapter 4 / §404 / §410 / §419.2), SBC 702, SBC 801, SBC 901, Section 1210, Chapter 11 / Section 1110.2.1 / Section 1111, ICC A117.1, ISPSC §609, Chapter 10 occupant-load tables, commentary examples, sample-problem ratios, figures, or the chapter summary. Where Chapter 29 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 29 does not print the letters **R-1**. The occupancy lock is **sleeping units** (2902.2 Exception 1) and the published Table 2902.1 hotels/motels actual-use row, which must be read from the printed table.
2. Typical transient hotel path is **sleeping-unit** guest bathrooms plus **public and employee** toilets for lobby, FOH, F&B and amenities. 2902.2 Exception 1 does not waive sex-separated toilets in hotel public rooms.
3. The mixed-use podium with Group R-2 and Group B is a project statement. Fixture counts follow **actual use** of each space (2902.1), not a second occupancy classification. Apartment-house and one-/two-family dwelling-unit table rows are omitted from project-use tables.
4. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
5. Automatic sprinkler protection is not selected. Chapter 29 has no NFPA 13 versus 13R fixture-count branch.
6. **Table 2902.1** in this extract is concatenated HTML (`TABLE 29.21`, fused hotels/motels/apartments strings). **No fixture ratio, drinking-fountain ratio, service-sink count or table footnote is adopted.** Open the published table.
7. Toilet and bathing-room **finishes** are Section **1210** (2901.1). Accessible millimetres are Chapter 11 / ICC A117.1. Fixture quality and plumbing-system design are **SBC 701**. Those millimetres and rates are not imported.
8. Child day-care compartment/urinal exceptions, Group **I-3** housing-area waiver, children’s accessible water-closet **300 mm**, factory/industrial employee-travel exception, and apartment / one- and two-family table rows do not name sleeping units or hotel public use and are omitted from project-use tables.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and actual use. |
| **Conditional** | Governs only when the stated feature, occupant load, mall, parking, mixed-use tenancy or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 29 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 29 source text. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 29 application | Required project action |
|---|---|---|---|
| Published Table 2902.1 | Extract HTML is concatenated; ratios not adopted | 2902.1 charges fixture numbers from Table 2902.1 based on actual use | Open the printed Table 2902.1; do not use OCR strings in this extract as design-release ratios |
| Sleeping unit vs dwelling unit | Transient sleeping units stated; extended-stay kitchens unconfirmed | 2902.2 Ex. 1 names dwelling units **and** sleeping units. Table 2902.1 hotels/motels versus apartment-house rows are different actual-use entries | Keep guestrooms on the hotels/motels row; if keys become dwellings, reopen the apartment-house row from the printed table |
| Public vs in-room fixtures | Both expected | Guest bathrooms are sleeping-unit checks. Lobby, FOH, F&B, banquet, gym, pool and BOH are public/employee checks | Do not apply 2902.2 Ex. 1 to hotel public toilets |
| Mixed-use actual-use rows | R-2 and Group B sharing podium stated | 2902.1 uses actual use of each space; multiple occupancies sum fractions then round (2902.1.1) | Assign a Table 2902.1 description to every hotel public, office, F&B and amenity space; do not copy apartment-house ratios onto guest floors |
| F&B / banquet / gym / pool occupant load | Unconfirmed | Fixture ratios apply to occupant load determined by this code (2902.1). Outdoor seating/entertainment footnotes are unread in this extract | Freeze occupant loads per space; confirm Table 2902.1 notes on the printed sheet before dropping outdoor decks from the count |
| Family / assisted-use rooms | Unconfirmed count | 2902.1.2 lets 1110.2.1 family rooms contribute to the building total; 2902.2.1 allows two family rooms to serve as the two one-WC-per-sex rooms | Extract Chapter 11 §1110.2.1 for when family rooms are required; do not import that trigger here |
| All-gender multiple-user rooms | Not selected | 2902.1.1 Ex. 2 counts **100 percent** of occupant load and sends fixture type to ICC A117.1 | If all-gender gang toilets are proposed, recalculate on full load and put every urinal in a stall |
| Parking toilets | Shared parking stated; attendant vs automated unconfirmed | 2902.3 Ex. 1 drops **public** toilets only where there are no parking attendants; employees still need toilets within travel limits | Confirm kiosk/valet staffing before omitting garage public WCs |
| Covered / open mall | Not stated as a mall | 2902.3.4 / 2902.5 mall travel is **90 m**, not the hotel **150 m** path | Use 2902.3.3 **150 m** unless the podium is classified as a covered or open mall |
| Service-sink strategy | Unconfirmed | Table 2902.1 other-column counts are unread. 2902.7 **91 m** mall sharing does not replace a hotel-floor janitor sink | Show at least the printed-table service-sink requirement in a location accessible to hotel housekeeping |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Chapter 29 fixture counts do not replace SCD, SBC 701 or Section 1210 finishes | Align plumbing, wet-area finishes and SCD comments before freeze |

## 4. Scope and companions

Companion millimetres, fixture quality and finish heights are **not** imported. These rows name the volume Chapter 29 assigns.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2901.1 | Plumbing design companion | This chapter and **SBC 701** govern design, construction, erection and installation of plumbing components, appliances, equipment and systems | Hotel plumbing systems | Use and maintenance: SBC 801, the International Property Maintenance Code and SBC 701. Alteration, repair, relocation, replacement and addition: SBC 901 and SBC 701. Companion values are not imported | External verification | Assign fixture quality and system design to SBC 701; do not fill 701 millimetres from this matrix | Verified |
| 2901.1 | Toilet-room construction pointer | Toilet and bathing rooms shall be constructed in accordance with Section **1210** | Guest bathrooms and public/employee toilet and bathing rooms | Section 1210 finish millimetres are not imported | External verification | Take wet-area finishes from Section 1210; this chapter sizes and places the rooms | Verified |
| 2901.1 | Private sewage pointer | Private sewage disposal systems shall conform to **SBC 702** | Only if the hotel is not on public sewer | SBC 702 values are not imported | External verification | If a private plant is proposed, extract SBC 702 separately | Verified |

## 5. Fixture counts

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2902.1 | Actual-use fixture basis | Plumbing fixtures shall be provided in the minimum number as shown in Table 2902.1 based on the **actual use** of the building or space. The number of occupants shall be determined by this code | Every hotel space that requires fixtures | Uses not shown in Table 2902.1 shall be considered individually by the building official. Occupant-load factors are outbound Chapter 10 | Direct | Tag each guestroom, public room and BOH space with its actual-use description before counting fixtures | Verified |
| Table 2902.1 | Hotel/motel sleeping-unit fixture row | Provide the minimum water closets, lavatories, bathtubs/showers, drinking fountains and other fixtures from the **published** Table 2902.1 hotels/motels (transient) row. **No ratio from this extract is adopted** | Group R-1 sleeping units / hotels and motels | Apartment-house and one- and two-family dwelling-unit rows are different actual-use entries and are not this hotel path. Concatenated OCR in this extract is not a design-release value | External verification | Open the printed hotels/motels row; do not copy fixture ratios from this extract’s HTML table | Verify source |
| Table 2902.1 | Public-room actual-use fixture row | Provide the minimum fixtures from the **published** Table 2902.1 row that matches the actual use of each public or amenity space (lobby assembly, restaurant, gym, indoor pool, mercantile and similar). **No ratio from this extract is adopted** | Hotel public, F&B and amenity spaces | Description of use may differ from Chapter 3 occupancy classification. Unrelated occupancy rows (dormitories, bowling, exhibit galleries) are omitted unless Section 3 opens that use | Conditional | Assign a printed-table row to each public room from its use, not from the guestroom row | Verify source |
| Table 2902.1 | Mixed-use office fixture row | Provide the minimum fixtures from the **published** Table 2902.1 business row for Group B office/amenity actual use. **No ratio from this extract is adopted** | Podium or hotel-back-of-house spaces whose actual use is business | 2902.2 Ex. 4 (business occupant load **25** or fewer) may drop separate-sex rooms; it does not drop the table count | Conditional | Count office fixtures from the printed business row; do not apply that row to guest floors | Verify source |

## 6. Fixture calculations and single-user rooms

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2902.1.1 | Sex-split fixture calculation | To determine the occupant load of each sex, the total occupant load shall be **divided in half**. Apply each sex’s Table 2902.1 ratio. Fractional numbers shall be **rounded up** to the next whole number. For multiple occupancies, sum the fractions **first**, then round up | Public and employee toilet calculations using sex-separated facilities | Ex. 1: approved statistical data of other than **50 percent** of each sex. Ex. 2: all-gender multiple-user facilities calculated on **100 percent** of total occupant load; each fixture type per ICC A117.1 (values not imported); each urinal in a stall. Ex. 3: sex distribution not required where single-user water closets and bathing-room fixtures follow 2902.1.2 | Direct | Split hotel public occupant load 50/50 unless AHJ accepts other data; round after summing mixed-use fractions | Verified |
| 2902.1.2 | Single-user and family-room credit | Fixtures in single-user toilet and bathing rooms, including family or assisted-use rooms required by Section **1110.2.1**, shall contribute toward the required total. Identify those rooms as available to all persons regardless of sex. The total may be based on separate facilities or on the aggregate of any combination of single-user and separate facilities | Hotel public toilets that include single-user or family rooms | Section 1110.2.1 trigger and accessible millimetres are not imported. Do not double-count a unisex fixture toward both sexes | Conditional | Credit family/single-user fixtures once toward the building total; lock the 1110.2.1 count from Chapter 11 | Verified |
| 2902.1.3 | Multi-room lavatory distribution | Where **two** or more toilet rooms are provided for each sex, distribute the required lavatories **proportionately** to the required water closets | Hotel public toilets split into more than one room per sex | None stated | Conditional | If male or female toilets are split across floors or wings, keep the lavatory-to-WC ratio in each room | Verified |

## 7. Separate facilities and public/employee toilets

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2902.2 | Separate-sex public toilets | Where plumbing fixtures are required, separate facilities shall be provided for each sex | Hotel public, FOH, F&B, amenity and employee toilets | Ex. 1: dwelling units and **sleeping units**. Ex. 2: total occupant load including employees and customers of **15** or fewer. Ex. 3: mercantile maximum occupant load **100** or fewer. Ex. 4: business maximum occupant load **25** or fewer. Ex. 3 and Ex. 4 do not apply to guestroom floors | Direct | Provide separate male and female toilets in hotel public rooms; keep the sleeping-unit bathroom unisex | Verified |
| 2902.2 Ex. 1 | Sleeping-unit unisex bathroom | Separate facilities shall not be required for dwelling units and sleeping units | Individual hotel sleeping-unit bathrooms | This exception does not apply to lobby, corridor, F&B or amenity toilets | Direct | Design each guest bathroom as a single-user room; do not require in-room male/female pairs | Verified |
| 2902.2 Ex. 2–4 | Small-tenancy separate-sex waiver | Separate facilities shall not be required where total occupant load (employees and customers) is **15** or fewer; in mercantile occupancies with maximum occupant load **100** or fewer; or in business occupancies with maximum occupant load **25** or fewer | Mixed-use podium tenancies that meet a named occupant-load cap | Not a guest-floor rule. Sleeping units already use Ex. 1 | Conditional | If a gift shop, small office or similar tenancy meets a named cap, one toilet facility may serve both sexes | Verified |
| 2902.2.1 | Two family rooms as separate facilities | Where a building or tenant space requires a separate toilet facility for each sex and each facility is required to have only **one** water closet, **two** family or assisted-use toilet facilities shall be permitted to serve as the required separate facilities. Those rooms shall not be required to be identified for exclusive use by either sex as required by Section 2902.4 | Public space whose calculated count is one WC per sex | None stated | Conditional | If a small public room needs only one WC each, two family rooms may replace the sex-labeled pair | Verified |
| 2902.3 | Public and employee toilets | Structures and tenant spaces intended for public utilization shall provide public toilet facilities for customers, patrons and visitors. Employees shall be provided with toilet facilities. Fixture numbers follow Section 2902 for all users. Employee toilets may be separate or combined with public toilets | Hotel public utilization and all hotel employees | Public toilets not required: (1) parking garages with **no** parking attendants; (2) quick-transaction takeout, pickup and drop-off with public access area **≤ 30 m²**. Employees still need toilets | Direct | Provide public toilets for hotel guests in public rooms and employee toilets for staff; combine them only where travel and access still work | Verified |
| 2902.3 Ex. 1 | Unattended parking public-toilet waiver | Public toilet facilities shall not be required for parking garages where there are no parking attendants | Shared parking with no attendant | Attendants remain employees and still require toilets within the 2902.3.3 travel envelope | Conditional | Omit garage public WCs only if the garage is unattended; still show employee toilets and check travel in Section 8 | Verified |
| 2902.3 Ex. 2 | Quick-transaction public-toilet waiver | Public toilet facilities shall not be required for structures or tenant spaces intended for quick transactions, including takeout, pickup and drop-off, having a public access area **less than or equal to 30 m²** | Lobby kiosk, takeout counter or similar with public area **≤ 30 m²** | Employees still require toilets. Seated F&B and hotel public rooms are not this exception | Conditional | Use only for a proven quick-transaction pocket; do not apply it to the hotel lobby or restaurant | Verified |

## 8. Location, travel, locking and signage

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2902.3.1 | Public-toilet access route | The route to required public toilet facilities shall not pass through kitchens, storage rooms or closets. Access shall be from within the building or from the exterior. The public shall have access at all times that the building is occupied | Hotel public toilets | None stated | Direct | Keep guest toilet routes off BOH kitchens and stores; keep public toilets unlocked while the hotel is occupied | Verified |
| 2902.3.2 | Toilet door at food prep | Toilet rooms shall not open directly into a room used for the preparation of food for service to the public | Toilets adjoining hotel kitchens or F&B prep | None stated | Direct | Separate WC doors from kitchen/prep rooms with an intervening space | Verified |
| 2902.3.3 | Non-mall toilet travel | Required public and employee toilet facilities shall be located **not more than one story** above or below the served space, and the path of travel shall **not exceed 150 m** | Occupancies other than covered and open mall buildings — the hotel guest-floor and typical podium path | Factory and industrial employee-travel exception does not name R-1 and is omitted. Mall path is 2902.3.4 | Direct | Place public and staff toilets within **150 m** and one story of every served hotel space | Verified |
| 2902.3.4 | Mall toilet travel | In covered and open mall buildings, required public and employee toilets shall be **not more than one story** above or below the served space, and travel shall **not exceed 90 m**. Facilities shall be based on total square metre within the mall or open-mall perimeter line, in each store or in a central toilet area. Measure central-toilet travel from the store main entrance, or from the employee work area if the store has no employee toilets | Only if the podium is a covered or open mall | Not the guest-floor basis | Conditional | If a mall classification is locked, shorten toilet travel to **90 m** and count fixtures on mall area | Verified |
| 2902.3.5 | Pay-toilet excess | Where pay facilities are installed, they shall be in excess of the required minimum. Required facilities shall be free of charge | Any pay WC or bathing room | None stated | Conditional | If a spa or amenity uses paid toilets, keep the code-minimum set free | Verified |
| 2902.3.6 | Multi-occupant toilet lock | Where a toilet room is provided for multiple occupants, the egress door shall not be lockable from the inside. This section does not apply to family or assisted-use toilet rooms | Hotel public gang toilets | Family or assisted-use rooms may lock from inside | Direct | Specify non-lockable inside egress hardware on gang toilets; allow locks only on family rooms | Verified |
| 2902.4 | Sex designation signs | Required public facilities shall have signs that designate the sex as required by Section 2902.2. Signs shall be readily visible and located near the entrance to each toilet facility | Sex-separated public toilets | Family rooms serving as 2902.2.1 separate facilities need not be identified for exclusive use by either sex. Accessible signage is Section 1111 (not imported) | Direct | Place sex identification at each public toilet door | Verified |
| 2902.4.1 | Public-toilet directional signs | Directional signage indicating the route to required public toilet facilities shall be posted in a lobby, corridor, aisle or similar space so that the sign can be readily seen from the main entrance to the building or tenant space | Hotel public toilets not obvious from the main entrance | Chapter 11 family-room directional signs are outbound | Direct | Put a toilet-direction sign visible from the hotel main entrance and from major tenant entries | Verified |

## 9. Drinking fountains and service sinks

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2902.5 | Drinking-fountain travel | Drinking fountains need not be in individual tenant spaces where public drinking fountains are within **150 m** of the most remote location in the tenant space and **not more than one story** above or below. In a covered or open mall, that distance shall **not exceed 90 m**. Drinking fountains shall be located on an accessible route | Spaces that Table 2902.1 requires drinking fountains | Mall **90 m** only if a mall exists. Accessible-route millimetres are not imported. Fountain **count** is Table 2902.1 and is not adopted from OCR | Direct | Place hotel drinking fountains on an accessible route within **150 m** and one story of served spaces | Verified |
| 2902.6 | Small-occupancy fountain waiver | Drinking fountains shall not be required for an occupant load of **15** or fewer | A space or tenancy with occupant load **15** or fewer | Hotel public rooms and guest-floor occupant loads typically exceed **15** | Conditional | Omit fountains only in rooms whose locked occupant load is **15** or fewer | Verified |
| 2902.7 | Mall service-sink travel | Service sinks need not be in individual tenant spaces in a covered mall where service sinks are within **91 m** of the most remote location in the tenant space and **not more than one story** above or below. Service sinks shall be located on an accessible route | Covered-mall tenant spaces only | Hotel floors that are not a covered mall do not use this sharing path. Table 2902.1 service-sink counts are unread | Conditional | If a mall tenancy is used, keep the shared mop sink within **91 m** as published; otherwise provide the printed-table service sink on the hotel floors | Verified |

## 10. Fixture setting and clearances

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2903.1 | Fixture level and alignment | Fixtures shall be set level and in proper alignment with reference to adjacent walls | All hotel fixtures | None stated | Direct | Specify level-set WC, lavatory, bidet and urinal installation on guest and public wet rooms | Verified |
| 2903.1.1 | Fixture side and front clearance | A water closet, urinal, lavatory or bidet shall not be set closer than **375 mm** from its center to any side wall, partition, vanity or other obstruction. Where partitions or other obstructions do not separate adjacent fixtures, fixtures shall not be set closer than **750 mm** center to center. There shall be not less than **525 mm** clearance in front of a water closet, urinal, lavatory or bidet to any wall, fixture or door | Guest bathrooms and public/employee toilets | Accessible children’s water closet **300 mm** to partition or wall on one side does not name hotel use and is omitted. Accessible clearances in Chapter 11 / ICC A117.1 / SBC 701 §404 override where those fixtures are required; those millimetres are not imported | Direct | Dimension guest and public WC/lav/urinal layouts to **375 mm** side, **750 mm** centres and **525 mm** front as published | Verified |
| 2903.1.1 | Water-closet stall size | Water closet compartments shall be not less than **750 mm** in width and not less than **1500 mm** in depth for floor-mounted water closets, and not less than **750 mm** in width and **1400 mm** in depth for wall-hung water closets | Public and employee water-closet compartments | Single-occupant lockable rooms do not require an inner stall (2903.1.4 Ex. 1). Accessible stall size is outbound | Direct | Draw floor-mounted public stalls at **750 × 1500 mm** minimum and wall-hung stalls at **750 × 1400 mm** minimum | Verified |
| 2903.1.2 | Lavatory in the toilet room | In employee and public toilet rooms, the required lavatory shall be located in the same room as the required water closet | Hotel public and employee toilets | Not a sleeping-unit bathroom rule | Direct | Keep the required lavatory inside each public/employee toilet room; do not put handwash on the far side of a door | Verified |
| 2903.1.3 | Fixture clearance at egress | Piping, fixtures or equipment shall not be located so as to interfere with the normal operation of windows, doors or other means of egress openings | Fixtures and pipework at doors and windows | None stated | Direct | Keep WC, lavatory and pipe runs clear of door swings and required egress openings | Verified |

## 11. Compartments and urinal partitions

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2903.1.4 | Public water-closet compartments | Each water closet utilized by the public or employees shall occupy a separate compartment with walls or partitions and a door enclosing the fixtures to ensure privacy | Hotel public and employee water closets | Ex. 1: single-occupant toilet room with a lockable door. Child day-care and Group I-3 exceptions do not name R-1 and are omitted | Direct | Enclose every public and employee WC; lockable single-occupant rooms do not need an inner stall | Verified |
| 2903.1.5 | Urinal partition geometry | Each urinal utilized by the public or employees shall occupy a separate area with walls or partitions. Horizontal dimension between walls or partitions at each urinal shall be **not less than 750 mm**. Partitions shall begin at a height **not greater than 300 mm** from and extend **not less than 1500 mm** above the finished floor, and shall extend from the wall at each side **not less than 450 mm** or **not less than 150 mm** beyond the outermost front lip of the urinal measured from the finished back wall, whichever is greater | Hotel public and employee urinals | Ex. 1: single-occupant or family/assisted-use toilet room with a lockable door. Child day-care exception does not name R-1 and is omitted | Direct | Draw urinal screens to the **750 / 300 / 1500 / 450 / 150 mm** envelope | Verified |

## 12. Project-use controls

1. **Verified** rows may be used for schematic and detailed coordination. Confirm actual use, occupant load and public versus sleeping-unit status on the drawings before treating a Conditional row as governing.
2. **Verify source** rows (Table 2902.1) are hold points. Do not specify a water-closet, lavatory, bathtub/shower, drinking-fountain or service-sink **ratio** from this extract.
3. **External verification** rows name another code or chapter, or they send the user to the printed Table 2902.1. Open that source; do not fill millimetres or ratios from memory.
4. Numeric rules inventoried in this chapter but omitted from Sections 4–11: 2903.1.1 children’s accessible water closet **300 mm**; 2903.1.4 Ex. 2 child day-care **two** or more water closets; 2903.1.4 Ex. 3 Group I-3; 2903.1.5 Ex. 2 child day-care **two** or more urinals; 2902.3.3 factory/industrial employee-travel exception. Reopen them only if Section 3 confirms that use.
5. Apartment-house and one- and two-family Table 2902.1 rows remain omitted. If extended-stay dwelling units are added, reopen those printed-table rows; do not apply them to transient guestrooms.
6. This matrix is advisory. It is not a substitute for SCD NOC, SBPS approval, or a stamped plumbing or accessibility submission.

## 13. Coverage summary

- Inventory scope: numbered code paragraphs and exceptions. Commentary, sample problems, figures-as-examples, CS.md text and outbound companion-code values are excluded. Table 2902.1 cells and table footnotes were **not** reconstructed and are **not** included in the counts below.
- Total independently checkable numeric records: **36**
- Verified: **36**
- Verify source: **0** (no reconstructed table cell)

| Top-level section | Records | Verify source |
|---|---:|---:|
| 2901 | 0 | 0 |
| 2902 (running text and exceptions) | 21 | 0 |
| Table 2902.1 | 0 counted | not reconstructed |
| 2903 | 15 | 0 |
| **Total** | **36** | **0** |

Coverage cross-check against `SBC 201 Chapter 29 Plumbing Systems (2024)_CS.md` was topics-only: actual-use Table 2902.1 (open the printed table), 50/50 and round-up calculations, sleeping-unit separate-facility exception, **150 m** / **90 m** travel, **30 m²** quick-transaction, **15** occupant fountain waiver, and 2903 millimetres. No CS.md reconstructed ratio or commentary sample-problem number was copied into a matrix cell.

## 14. Unresolved-source register

No Verify source record is inside the **36**-count inventory. The hold points below appear in project-use as **Verify source** / **External verification** and are not design-release values.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| Table 2902.1 fixture-ratio cells | Concatenated HTML (`TABLE 29.21` / fused hotels, motels, apartments and repeated dwelling strings). Cell boundaries and male/female columns cannot be attached | Do not adopt any WC, lavatory, bathtub/shower, drinking-fountain or service-sink ratio from this extract. Open the published table for the hotels/motels row and for each public actual-use row |
| Table 2902.1 footnotes | Footnote letters are not readable as charging text in this extract (commentary discusses outdoor seating and outdoor-pool pointers; commentary is not adopted) | Confirm printed notes before excluding outdoor decks, pools or small B/M service-sink waivers from the fixture count |
| 2903.1 heading duplicate | Charging line reads `2903.1 2903.1 Setting` | Body text is unambiguous (level and alignment). Project-use row remains Verified. Confirm the published heading is a single 2903.1 |
