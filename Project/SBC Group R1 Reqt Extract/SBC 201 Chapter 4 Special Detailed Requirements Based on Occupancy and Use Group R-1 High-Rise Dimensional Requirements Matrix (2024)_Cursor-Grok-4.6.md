# SBC 201 Chapter 4 Special Detailed Requirements Based on Occupancy and Use — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 4 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–14 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 4, source file `Reference\SBC 201 2024\source_reference\Source\Chapter_04 — SPECIAL DETAILED REQUIREMENTS BASED ON OCCUPANCY AND USE.txt`. The sibling extract `Reference\SBC 201 2024\source_reference\Chapter_04 — SPECIAL DETAILED REQUIREMENTS BASED ON OCCUPANCY AND USE.txt` was cross-read for page-split continuations.
- **Extraction audit:** Internal inventory: **719** independently checkable numeric records (**479** Verified, **240** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-09.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Chapter 5, 6, 7, 9, 10, 11 or 30, Section 508, 510, 708, 711, 909, 911, 1023 or 1025, SBC 501, SBC 801, commentary examples, or the chapter summary. Where Chapter 4 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 2’s **23 m** occupied-floor definition is not in this chapter’s charging text; Section 403 applies once the building is a high-rise.
2. The mixed-use podium with Group R-2 and Group B is a project statement. R-2-only waivers in this chapter (403.5.2 additional stair; 420.11 dormitory cooking; 406.3.3.1 R-3 carports) are **not** applied to hotel guestrooms, corridors or hotel-served stairs.
3. The exact AHJ/permit pathway, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
4. Automatic sprinkler protection is not selected as a project lock. High-rise Section **403.3** names **Section 903.3.1.1**. Group R Section **420.4** names **Section 903.2.8**. Those branches are shown; NFPA 13R / **903.3.1.2** is not treated as a 403 high-rise substitute.
5. Building height versus the **36 m** and **128 m** Chapter 4 triggers, atrium, occupied floor more than **9 m** below the lowest level of exit discharge, parking type (open vs enclosed), banquet stage, mall/anchor connection and BOH hazardous-material control areas are unconfirmed.
6. Table 403.2.4 SFRM bond values are readable. Tables 406.5.4, 412.x, 414.x, 415.x and 428.3 are concatenated OCR. **No fused table cell is adopted.**
7. Groups I-2, I-3, H, aircraft, hangars, labs, spray rooms, hyperbaric, storm shelters, play structures, I-1 smoke compartments (420.6–420.9) and **R-2 college-dormitory cooking (420.11)** are omitted from project-use tables.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and design data. |
| **Conditional** | Governs only when the stated feature, use, occupant load, sprinkler branch or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 4 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 4 source text or an unambiguous table cell. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 4 application | Required project action |
|---|---|---|---|
| High-rise datum | Occupied floor stated above 23 m; exact height, grade plane and fire-department access level unconfirmed | Locks Section 403. The **36 m** FSAE trigger and **128 m** extra-stair / dual-riser / dual-main / SFRM **48 kN/m²** / integrity package are height-dependent | Issue a signed code datum sheet with lowest fire-department vehicle access, occupied-floor elevations, building height and storey count |
| Sprinkler basis | Unconfirmed. 403.3 names **903.3.1.1** for high-rise; 420.4 names **903.2.8** for Group R | Controls high-rise sprinkler design, 403.2.1 rating-reduction eligibility (per-floor valves), 404 atrium exceptions and 420 unit-separation outbound hours | Fire engineer to lock Chapter 9; do not treat 13R as a 403 high-rise system |
| Construction type | Unconfirmed | 403.2.1.1 Type IA→IB and IB→IIA reductions, and 403.3.2 Type IV-A/IV-B **36 m** dual-main rule, key off the selected type | Freeze IA/IB (or other) on the code sheet before taking 403.2.1 reductions |
| Extra stair / 128 m | Height vs **128 m** unconfirmed | 403.5.2 extra interior exit stair applies to R-1; the waiver is **Group R-2 and ancillary spaces only** | If any occupied hotel floor is above **128 m**, provide the extra stair or 3008 occupant-evacuation elevators; do not use the R-2 waiver for hotel floors |
| Atrium | Unconfirmed | Section 404 sprinklers, 909 smoke control, **1-hour** enclosure and Class B finish apply only if an atrium exists | Flag every multi-storey lobby void against Section 712 vs 404 before SD freeze |
| Underground | Unconfirmed | Occupied floor **more than 9 m** below the finished floor of the lowest LED triggers Type I, 903.3.1.1, 909 and smokeproof stairs | Dimension basement occupied floors vs LED; sprinklered parking may sit in the 405.1 Exception 2 branch |
| Parking type | Podium parking stated; open vs enclosed vs mechanical-access unconfirmed | 406.2.2 **2100 mm** clear height and 406.2.5 no openings to sleeping rooms apply to all MV occupancies. Table 406.5.4 is flattened OCR | Classify each garage as open (406.5), enclosed (406.6) or mechanical-access; do not adopt Table 406.5.4 cells |
| Mall / anchor | Not stated | 402.1 Exception 1 exempts R-1 foyers and lobbies. 402.4.2.2.1 names R-1 sleeping-unit/mall openings. Group R blocks the 402.2 **12 m** open-space reduction | Do not design the hotel lobby as a 402 mall. If a mall connection is later claimed, reopen 402 and keep **18 m** open space |
| Banquet / stage | Unconfirmed | Section 410 **15 m** stage height and **100 m²** area lock proscenium, vents and sprinklers | Classify ballroom/platform height and area before fly-tower or house-curtain design |
| Occupied roof décor | Unconfirmed | 419.1 artificial vegetation **exceeding 1.8 m** within **1.5 m** of a building or on a roof → SBC 801 §321.1 | If roof landscaping uses artificial trees, record height and setback; values in 801 are outbound |
| BOH hazardous materials | Unconfirmed | Control-area Table 414.2.2 is concatenated OCR. Pool, laundry and kitchen chemicals can trip Group H if MAQ is exceeded | Inventory BOH chemicals against Chapter 3 MAQ; do not read Table 414.2.2 from this extract |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Smokeproof stairs, fire command center, ERCES, atrium 909 and high-rise strategy cannot be concluded from Chapter 4 alone | Align life-safety drawings, fire strategy, SBPS and SCD comments before design freeze |

## 4. Chapter 4 scope

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 401.1 | Chapter 4 applicability | Occupancies and uses described in this chapter apply **in addition to** the occupancy and construction requirements of this code | Every occupancy/use this chapter describes | None stated | Direct | Treat 403 and 420 as overlays on Chapters 5–10, not replacements, unless a Chapter 4 clause expressly modifies another section | Verified |

## 5. High-rise construction and SFRM

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 403.1 | High-rise package scope | High-rise buildings shall comply with Sections **403.2 through 403.6** | Building classified as high-rise | Airport traffic-control towers (412.2); open parking garages (406.5); Group A-5 portions (303.6); special industrial (503.1.1); listed H-1 / specified H-2 / H-3 buildings. Hotel is not on this list | Direct | Place 403 on the hotel code sheet once the occupied-floor vs fire-department access datum is signed | Verified |
| 403.2.1 | Per-floor sprinkler supervision | Fire-resistance rating reductions in 403.2.1.1–403.2.1.2 are allowed only where sprinkler control valves have supervisory initiating devices and water-flow initiating devices **for each floor** | Designer claims a 403.2.1 rating reduction | Without per-floor valves/waterflow, no 403.2.1 reduction | Conditional | Do not take IA/IB or shaft-hour reductions until the sprinkler riser diagram shows per-floor supervised valves | Verified |
| 403.2.1.1 | Type IA rating reduction | For buildings **not greater than 128 m** in building height, Type IA building-element ratings may be reduced to Type IB | Type IA high-rise taking 403.2.1 | Columns supporting floors shall **not** be reduced. Height/area limits stay those of the unreduced type (Item 3) | Conditional | Keep floor-supporting column ratings at Type IA; apply IB ratings only to the other Table 601 elements and only if height ≤ **128 m** | Verified |
| 403.2.1.1 | Type IB rating reduction | Type IB building-element ratings may be reduced to Type IIA | Type IB high-rise taking 403.2.1 | Not permitted for Groups **F-1, H-2, H-3, H-5, M and S-1**. R-1 is not a listed exclusion | Conditional | Hotel IB→IIA reduction is available if 403.2.1 supervision is provided; do not extend it to a podium M or S-1 fire area | Verified |
| 403.2.1.2 | Shaft rating reduction | For buildings **not greater than 128 m**, fire barriers enclosing vertical shafts (other than interior exit stairway and elevator hoistway enclosures) may be reduced to **1 hour** where automatic sprinklers are installed within the shafts at the top and at alternate floor levels | Service/ventilation shafts in a ≤**128 m** high-rise | Interior exit stairs and elevator hoistways are excluded | Conditional | Sprinkler the top and alternate floors of service shafts before dropping them to **1 hour**; keep exit and lift shafts at their Chapter 7 rating | Verified |
| 403.2.2 | Stair/hoistway impact integrity | Interior exit stairway and elevator hoistway enclosures shall comply with 403.2.2.1–403.2.2.4 | Risk Category **III or IV**, or building height **more than 128 m** | Concrete or masonry walls are deemed to satisfy 403.2.2.1–403.2.2.2 | Conditional | If the hotel is RC III/IV or taller than **128 m**, specify ASTM C1629 soft-body **Level 2** and hard-body **Level 2** (two layers) or **Level 3** (one layer) on enclosure boards | Verified |
| 403.2.3 / Table 403.2.4 | SFRM bond strength | SFRM bond strength throughout the building: **21 kN/m²** up to **128 m**; **48 kN/m²** greater than **128 m** | High-rise with sprayed fire-resistant materials | Note a: height is above the lowest level of fire department vehicle access | Direct | Put the Table 403.2.4 bond value on the fireproofing specification keyed to the signed height datum | Verified |

## 6. High-rise sprinklers and water

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 403.3 | High-rise sprinkler standard | Building equipped throughout with an automatic sprinkler system in accordance with **Section 903.3.1.1**, plus secondary water where 403.3.3 requires it | High-rise building | Telecommunications equipment rooms with detection and **1-hour** fire barriers or **2-hour** horizontal assemblies. 13R / 903.3.1.2 is not written here | Direct | Design the hotel tower to **903.3.1.1**; do not substitute 13R for the 403 package | External verification |
| 403.3.1 | Dual risers above 128 m | Each sprinkler zone in buildings **more than 128 m** in building height shall be supplied by **not fewer than two** risers; each riser supplies alternate floors; adjacent floors shall not share a riser if more than two risers serve a zone | Building height **more than 128 m** | None stated | Conditional | If height exceeds **128 m**, draw two remotely located stair risers per zone on alternate floors | Verified |
| 403.3.1.1 | Riser location | Sprinkler risers shall be placed in interior exit stairways and ramps remotely located in accordance with Section 1007.1 | Required sprinkler risers | Remoteness values are outbound to Chapter 10 / 403.5.1 | Direct | Route risers inside remote exit stairs; take 1007.1 millimetres from Chapter 10 | External verification |
| 403.3.2 | Dual street mains | Required fire pumps supplied from **not fewer than two** water mains in **different streets**, with separate supply piping sized for the pumps | Building height **more than 128 m**, or Type **IV-A / IV-B** more than **36 m** | Two connections to the same main if valved so an interruption isolates and supply continues through not fewer than one connection | Conditional | Confirm street-main redundancy on the civil/fire-protection drawing if either height trigger is met | Verified |
| 403.3.3 | Seismic secondary water | Automatic on-site secondary water not less than the hydraulically calculated sprinkler demand including hose stream, duration **not less than 30 minutes** (NFPA 13 occupancy hazard) | High-rise assigned Seismic Design Category **C, D, E or F** (Section 1613 outbound) | Extra fire pump only if needed for intake pressure | Conditional | If SDC is C–F, size the on-site tank to sprinkler + hose for **30 minutes**; SDC itself is outbound | External verification |
| 403.3.4 | Fire-pump room | Fire pumps located in rooms protected in accordance with Section 913.2.1 | Fire pump provided | 913.2.1 hours are outbound | Direct | Show the pump room as a 913.2.1 enclosure; do not invent the hour rating here | External verification |

## 7. High-rise emergency systems and smoke removal

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 403.4.1–403.4.2 | High-rise detection and alarm | Smoke detection per **907.2.13.1**; fire alarm per **907.2.13** | High-rise building | Detector locations and alarm features are outbound to Chapter 9 | Direct | Coordinate hotel smoke detection and high-rise alarm with the Chapter 9 extract; no device spacing is adopted here | External verification |
| 403.4.3 | High-rise standpipe | Standpipe system as required by **Section 905.3** | High-rise building | Class and location are outbound to Chapter 9 | Direct | Show standpipes in exit stairs; take hose-valve geometry from Chapter 9 | External verification |
| 403.4.4 | High-rise EVACS | Emergency voice/alarm communication system per **Section 907.5.2.2** | High-rise building | EVACS performance is outbound | Direct | Include EVACS in the fire-alarm cause-and-effect; do not size speakers from this chapter | External verification |
| 403.4.5 | Emergency responder radio | In-building two-way emergency responder communication coverage per **Section 510 of SBC 801** | High-rise building | SBC 801 §510 exceptions are outbound | Direct | Flag ERCES/radio coverage on the fire-strategy sheet; do not import 801 field-strength values | External verification |
| 403.4.6 | Fire command center | Fire command center complying with **Section 911** in a location approved by the fire code official | High-rise building | 911 room size and equipment list are outbound | Direct | Reserve an AHJ-approved FCC at the main fire-department arrival point; take 911 dimensions from that section | External verification |
| 403.4.7 Item 1 | Natural smoke-removal openings | Manually operable windows or panels around each floor perimeter at **not more than 15 m** intervals; operable area **not less than 4 m² per 15 m** of perimeter | High-rise using natural post-fire smoke removal | Exception 1 (R-1 sleeping units) and Exception 2 (fire-fighter-clearable fixed glazing) below. Mechanical Item 2 and approved equivalent Item 3 are alternatives | Conditional | If natural vents are the chosen hotel method on amenity/BOH floors, space operable panels at ≤ **15 m** and provide **4 m² per 15 m** of perimeter | Verified |
| 403.4.7 Ex. 1 | R-1 guestroom vent area | Each R-1 sleeping unit or suite with an exterior wall may provide **0.2 m²** of venting area in lieu of Item 1 | Group **R-1** natural smoke-removal option | Does not waive mechanical Item 2 if that option is selected. Commentary **0.19 m²** / **3.7 m²** are not used | Direct | Show **0.2 m²** operable (or fire-fighter-clearable) venting in each exterior guestroom/suite; do not use the commentary 0.19 figure | Verified |
| 403.4.7 Item 2 | Mechanical smoke removal | Mechanical air-handling providing **one exhaust air change every 15 minutes** for the area involved; return and exhaust to the outside without recirculation | High-rise using mechanical post-fire smoke removal | This is post-fire salvage ventilation, not Section 909 smoke control | Conditional | If HVAC smoke removal is chosen, zone floors for **1 ACH / 15 min** exhaust to exterior with no recirculation | Verified |
| 403.4.8.1 | Generator room enclosure | Indoor generator set in a separate room enclosed with **2-hour** fire barriers (707) or horizontal assemblies (711), or both; manual start and transfer at the fire command center | Standby or emergency generator inside the building | Group I-2, Condition 2 critical-branch exception does not apply to R-1 | Direct | Enclose the hotel generator in **2-hour** construction and duplicate start/transfer at the FCC | Verified |
| 403.4.8.2 | Generator fuel-line protection | Fuel lines inside the building protected by a UL 1489 system rated **not less than 2 hours** (**1 hour** if **903.3.1.1** throughout), or an assembly rated **not less than 2 hours** (**1 hour** if **903.3.1.1 or 903.3.1.2** throughout), or other approved methods | Fuel-dependent generator inside the building | High-rise 403.3 already names 903.3.1.1, which opens the **1-hour** reduction on both methods | Direct | Protect fuel lines to **1 hour** once the 903.3.1.1 system is locked; keep **2 hours** if that system is not yet confirmed | Verified |
| 403.4.8.3 | Standby power loads | Standby power for smokeproof-enclosure ventilation/detection, elevators, and 1009.4 / 3007 / 3008 elevator packages where those elevators are provided | High-rise standby system | Elevator sequencing is outbound to 3003 / 3007 / 3008 | Direct | Put smokeproof fans and all hotel elevators on the standby schedule | External verification |
| 403.4.8.4 | Emergency power loads | Emergency power for Chapter 10 exit signs and egress illumination, elevator car lighting, EVACS, automatic fire detection, fire alarm, electrically powered fire pumps, and FCC power and lighting | High-rise emergency system | Pickup time is not stated in this clause | Direct | List these seven loads on the emergency-power schedule serving the hotel | Verified |

## 8. High-rise egress and elevators

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 403.5.1 | Interior exit-stair remoteness | Required interior exit stairways separated **not less than 10 m** or **not less than one-fourth** of the maximum overall diagonal of the building or area served, **whichever is less**, measured enclosure-to-enclosure. Where **three or more** interior exit stairways are provided, **not fewer than two** shall comply. Interlocking or scissor stairs count as **one** | High-rise interior exit stairs | Commentary **9 m** is not used. Third/fourth stairs need not meet this remoteness | Direct | Dimension two hotel exit-stair enclosures to the **10 m** / ¼-diagonal rule; do not count a scissor pair as two stairs | Verified |
| 403.5.2 | Additional stair above 128 m | For buildings **other than Group R-2 and their ancillary spaces** more than **128 m** in building height, **one additional** interior exit stairway (1011 and 1023) beyond 1006.3. Remaining stairs with **one stair removed** shall still meet 1005.1 capacity. Scissor stairs shall not be the additional stair | Building height **more than 128 m** | (1) Occupant self-evacuation elevators per 3008. (2) Portions whose highest occupiable floor is **less than 128 m**. The R-2 waiver does **not** apply to R-1 hotel floors | Conditional | If hotel occupied floors exceed **128 m**, add a full extra exit stair (or 3008 elevators). Do not apply the R-2 condominium waiver to guestrooms | Verified |
| 403.5.3 | Stair re-entry unlock | Stairway doors other than exit-discharge doors may be locked from the stair side if they unlock simultaneously without unlatching on a signal from the fire command center | Stair doors locked from the stair | None stated | Conditional | If stair re-entry locks are used, show FCC simultaneous unlock that preserves latching | Verified |
| 403.5.3.1 | Locked-stair communication | Telephone or other two-way communications to an approved constantly attended station at **not less than every fifth floor** in each stairway where doors are locked | Stair doors locked from the stair | None stated | Conditional | Place a two-way handset at least every **fifth** locked-stair floor, not only at the FCC | Verified |
| 403.5.4 | Smokeproof exit stairs | Every required interior exit stairway serving floors **more than 23 m** above the lowest level of fire department vehicle access shall be a smokeproof enclosure in accordance with **909.20 and 1023.12** | Stairs serving those high-rise floors | Construction and pressurisation values are outbound | Direct | Designate each hotel tower exit stair serving floors above **23 m** as smokeproof; take vestibule/pressurisation from 909.20 / 1023.12 | External verification |
| 403.5.5 | Luminous path markings | Luminous egress path markings shall be provided in accordance with **Section 1025** | High-rise means of egress | 1025 occupancy list and millimetre geometry are outbound | Direct | Specify 1025 markings in hotel exit enclosures; do not import 1025 dimensions here | External verification |
| 403.6.1 | Fire-service access elevators | Occupied floor **more than 36 m** above the lowest level of fire department vehicle access: **not fewer than two** fire service access elevators, or all elevators, whichever is less, per **Section 3007**. Each FSAE capacity **not less than 1600 kg** and shall comply with **3002.4** | Occupied floor **more than 36 m** | 3007 lobby/stair/standpipe details are outbound | Conditional | If the **36 m** trigger is met, provide two **1600 kg** FSAE cars (or all cars if fewer) and a 3002.4 stretcher car | Verified |
| 403.6.2 | Occupant-evacuation elevators | Passenger elevators for general public use may be used for occupant self-evacuation where installed per **Section 3008** | Optional 3008 package; also a 403.5.2 extra-stair alternative | All public passenger elevators must comply if 3008 is used | Conditional | Use 3008 only as a documented alternative to the **128 m** extra stair, with every public passenger lift in the package | External verification |

## 9. Sleeping-unit separations, sprinklers, alarms and cooking

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 420.1 | Residential special-use package | Groups I-1, **R-1**, R-2, R-3 and R-4 shall comply with **420.1 through 420.5** and other applicable provisions | Group **R-1** sleeping units | 420.6–420.9 are I-1 only. 420.11 is R-2 dormitory only | Direct | Apply 420.2–420.5 to every hotel sleeping unit; do not apply I-1 smoke-compartment or dorm-kitchen rules | Verified |
| 420.2 | Sleeping-unit separation walls | Walls separating sleeping units from each other and from other occupancies in the same building shall be **fire partitions in accordance with Section 708** | R-1 sleeping units | 708 hours (including any NFPA 13 reduction) are outbound. Live/work interior splits are not required by 420 commentary and are not adopted | Direct | Draw 708 fire partitions at guestroom demising and at hotel/other-occupancy walls; take the hour rating from 708.3, not from commentary | External verification |
| 420.3 | Sleeping-unit floor separation | Floor assemblies separating sleeping units from each other and from other occupancies shall be **horizontal assemblies in accordance with Section 711** | R-1 sleeping units stacked or over/under other occupancies | 711 hours are outbound | Direct | Rate guestroom floors as 711 horizontal assemblies; do not import 1-hour / 30-minute figures from commentary | External verification |
| 420.4 | Group R sprinklers | Group R occupancies equipped throughout with an automatic sprinkler system in accordance with **Section 903.2.8**. Quick-response or residential sprinklers per **903.3.2** | Group R, including R-1 | High-rise 403.3 already requires **903.3.1.1**, which is the more specific high-rise standard. I-1 uses 903.2.6 | Direct | Sprinkler every hotel fire area per 903.2.8 / 903.3.2; for the tower, also meet 403.3 **903.3.1.1** | External verification |
| 420.5 | R-1 fire alarm | Fire alarm systems and smoke alarms in Group I-1, **R-1** and R-2 per **907.2.6, 907.2.8 and 907.2.9 respectively**. Single- or multiple-station smoke alarms in Groups I-1, R-2, R-3 and R-4 per **907.2.11** | R-1 fire alarm is **907.2.8** | The 907.2.11 sentence in 420.5 does **not** list R-1. Do not invent a 420 smoke-alarm millimetre for hotel rooms | Direct | Provide the R-1 fire alarm from **907.2.8**. Confirm guestroom smoke-alarm placement in Chapter 9, not from the 420.5 R-2/R-3 list | External verification |
| 420.10 | Hotel domestic cooking | In Group R occupancies, domestic cooking appliances shall be in accordance with **Section 917.2 of SBC 501** | Domestic cooking in R-1 units or hotel pantries | Commercial restaurants/cafeterias are not this section. 420.11 dormitory rules are R-2 only | Conditional | Send in-room / suite kitchens to SBC 501 §917.2; do not apply 420.11 cooktop bans to hotel guestrooms | External verification |

## 10. Atriums

Apply only if the hotel contains an atrium (multi-storey void not already complying with 712.1.1–712.1.3 or 712.1.9–712.1.14).

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 404.1 | Atrium occupancy limit | Sections 404.1–404.11 apply to buildings containing atriums. Atriums are **not permitted** in Group H | Atrium as defined for this section | Vertical openings that already comply with 712.1.1–712.1.3 and 712.1.9–712.1.14 | Conditional | If the lobby void is an atrium, keep Group H out of the building; otherwise document the 712 option used instead | Verified |
| 404.2 | Atrium floor use | Atrium floor limited to low fire-hazard uses; decorations per SBC 801 | Atrium floor | Any approved use where that individual space is sprinklered per **903.3.1.1** | Conditional | Keep un-sprinklered atrium floors as circulation/reception only; sprinkler F&B on the atrium floor if it is not low-hazard | External verification |
| 404.3 | Building-wide atrium sprinklers | Approved automatic sprinkler system throughout the **entire building** | Building containing an atrium | (1) Adjacent/above areas separated by **2-hour** fire barriers/horizontal assemblies. (2) Atrium ceiling sprinklers not required where the atrium ceiling is **more than 16 m** above the floor | Conditional | Sprinkler the whole hotel if an atrium is used, unless a **2-hour** shaft-level separation carves out adjacent areas; skip ceiling heads only if the void exceeds **16 m** | Verified |
| 404.5 | Atrium smoke control | Smoke control system per **Section 909** | Atrium | (1) Other than I-2 and I-1 Condition 2, not required for atrium connecting **only two** stories. (2) More than two stories if only the lowest **two** are open and stories above are separated as a shaft (713.4) | Conditional | Provide 909 smoke control for a three-storey (or taller) hotel atrium; a two-storey R-1 void may use Exception 1 | External verification |
| 404.6 | Atrium enclosure rating | Atrium separated from adjacent spaces by a **1-hour** fire barrier (707) or horizontal assembly (711), or both | Atrium | Glass wall with sprinklers **100–300 mm** from glass, **≤ 1800 mm** o.c.; **¾-hour** glass block; up to **three** floors open if in the 909 design; no enclosure where smoke control is not required; escalator / 1019.3 Item 4 stair openings | Conditional | Default to **1-hour** atrium walls, or detail the sprinklered-glass exception with **100–300 mm** / **1800 mm** head layout | Verified |
| 404.8 | Atrium interior finish | Walls and ceilings of the atrium **not less than Class B**. Sprinkler protection shall **not** reduce the class | Atrium interior finish | Table 803.13 sprinkler reductions are not applied here | Conditional | Specify Class B (or better) atrium wall/ceiling finish with no sprinkler trade-down | Verified |
| 404.10 | Exit stair in atrium | Entry is the closest riser; access from **two directions**; remoteness vs an enclosed 1023.2 stair per 1007.1.1; travel measured to the closest riser; **not more than 50 percent** of exit stairways in the same atrium | Interior exit stair located in an atrium | 1007.1.1 millimetres are outbound | Conditional | If a hotel exit stair sits in the atrium, keep at least half of the required exit stairs enclosed elsewhere | Verified |

## 11. Underground buildings

Apply only if a floor used for human occupancy is **more than 9 m** below the finished floor of the lowest level of exit discharge.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 405.1 | Underground trigger | Sections 405.2–405.9 apply to occupied floors **more than 9 m** below the finished floor of the lowest LED | Occupied basement/BOH/parking below that datum | 13D dwellings; parking garages sprinklered per 405.3; transit; grandstands; lowest story only **≤ 140 m²** and occupant load **less than 10**; limited mechanical spaces | Conditional | Measure each occupied basement floor to the lowest LED; sprinklered podium parking may use Exception 2 | Verified |
| 405.2 | Underground construction type | Underground portion shall be of **Type I** construction | 405 applies | Above-grade portions follow Chapter 5 | Conditional | Classify subterranean occupied hotel/BOH structure as Type I | Verified |
| 405.3 | Underground sprinklers | Highest LED serving the underground portions and **all levels below** sprinklered per **903.3.1.1**, with supervised water-flow switches and control valves (903.4) | 405 applies | None stated in this clause | Conditional | Extend **903.3.1.1** from the serving LED downward through all basement levels | External verification |
| 405.4.1 | Deep-level compartments | Floor **more than 18 m** below the LED finished floor: **not fewer than two** approximately equal compartments through the highest serving LED and all levels below | Occupied floor **more than 18 m** below LED | Lowest story **≤ 140 m²** and occupant load **less than 10** need not be compartmented | Conditional | If any occupied floor is more than **18 m** below LED, split it into two smoke compartments | Verified |
| 405.7.1 | Underground exits | Each floor: **not fewer than two** exits. Where 405.4 compartmentation is required: each compartment **not fewer than one** exit and **not fewer than one** exit-access doorway into the adjoining compartment | 405 applies | None stated | Conditional | Do not design a single-exit occupied basement; pair each compartment with an exit plus a door to the neighbour | Verified |
| 405.7.2 | Underground smokeproof stairs | Every required stairway serving floors **more than 9 m** below the finished floor of **its** LED shall be a smokeproof enclosure per **1023.12** | Those deep stairs | 1023.12 / 909.20 values outbound | Conditional | Make basement exit stairs smokeproof when they drop more than **9 m** below their own LED | External verification |

## 12. Motor-vehicle occupancies and parking

Podium parking is a project statement. Private-garage (406.3) and R-3 carport (406.3.3.1) rules are omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 406.2.2 | Parking clear height | Clear height of each floor in vehicle and pedestrian traffic areas **not less than 2100 mm** | Motor-vehicle occupancy | Mechanical-access open-parking tiers may be lower where approved. Fuel-canopy height is 406.7.2, not this clause | Direct | Set garage structural soffit, signs and sprinklers to preserve **2100 mm** along drive and pedestrian routes | Verified |
| 406.2.3 | Accessible parking | Accessible parking spaces, access aisles and vehicular routes per **Section 1106** | Parking provided | Geometry is outbound to Chapter 11 | Direct | Count and route accessible hotel parking from Chapter 11; do not invent stall widths here | External verification |
| 406.2.5 | Sleeping-room openings | Openings between a motor-vehicle-related occupancy and a room used for sleeping purposes shall **not be permitted** | Any MV occupancy adjoining a sleeping room | No exception stated | Direct | Keep garage/guestroom walls blank of doors, windows and ducts that open to sleeping rooms | Verified |
| 406.2.7 | EV charging | EV charging systems per NFPA 70 / SBC 401; equipment listed UL 2202; supply equipment listed UL 2594; accessible EVCS per **Section 1107** | EVCS provided | A117.1 technical criteria are outbound | Conditional | If hotel EVCS is provided, list UL 2202/2594 gear and take accessible EVCS scoping from 1107 | External verification |
| 406.2.8 | Mixed parking uses | Mixed uses with public parking and repair garages per **508.1**. Open parking mixed uses also per 402.4.2.3, 406.5.11, 508.1, 510.3, 510.4 and 510.7 | Hotel over/beside public parking | 508 / 510 hours and areas are outbound | Direct | Assign the podium garage a 508/510 option on the code sheet; do not import those hours here | External verification |
| 406.2.9.1 | Ignition-source elevation | Ignition sources in public garages **not less than 450 mm** above the floor on which the appliance rests | Fuel-fired / ignition-source equipment in the garage | Listed flammable-vapour-ignition-resistant appliances | Conditional | Mount garage water heaters and similar ignition sources ≥ **450 mm** above the slab, or use FVIR-listed units | Verified |
| 406.2.9.2 | Public-garage appliance height | Appliances in public garages **not less than 2400 mm** above the floor; if vehicles can pass under, not less than **300 mm** higher than the tallest vehicle door opening | Public parking garage | Impact-protected appliances installed per 406.2.9.1 and NFPA 30A | Conditional | Hang garage unit heaters at **2400 mm** or **300 mm** above the door headroom, unless bollard-protected at 406.2.9.1 | Verified |
| 406.4.2 | Vehicle barrier height | Vehicle barriers **not less than 850 mm** high where the drop from a drive lane or parking space to the surface below is **greater than 300 mm**; loading per 1607.10 | Public parking garage | Not required in mechanical-access vehicle storage compartments. 1607.10 kN is outbound | Direct | Provide **850 mm** vehicle barriers at every garage edge dropping more than **300 mm** | Verified |
| 406.4.3 | Combined parking-ramp slope | Vehicle ramps used for vertical circulation **and** parking shall **not exceed a slope of 1:15 (6.67 percent)**. Vehicle ramps are not required exits unless pedestrian facilities are provided | Parking ramps | Steeper ramps cannot be credited as exits | Conditional | If cars park on the ramp, hold slope to **1:15** and add a pedestrian path before counting it as an exit | Verified |
| 406.5.2 | Open-parking openings | Openings on **two or more** sides; opening area **not less than 20 percent** of each tier’s perimeter wall area; aggregate opening length **not less than 40 percent** of the tier perimeter; interior walls **not less than 20 percent** open | Claiming open parking garage (406.5) | 40-percent length waived if openings are uniformly distributed on two opposing sides; **20 percent** area still applies | Conditional | Do not call the podium garage “open” unless the **20%/40%** opening diagram is met | Verified |
| Table 406.5.4 | Open-parking height/area | Single-use open-parking area and tier limits by construction type are **not adopted** from this extract | Exclusive parking/storage of private motor vehicles, no other uses | Exception: grade-level office/waiting/toilets **not more than 100 m²**. Spiral-floor tier = each **2900 mm** of height. Table HTML is concatenated (`464510`, `46458`) | Conditional | Hold open-garage height/area until the published table is verified; the **100 m²** grade office allowance is usable | Verify source |
| 406.5.5 | Open-parking increases | **75 percent** open perimeter: **+25 percent** area and **+1** tier. Fully open perimeter: **+50 percent** area and **+1** tier. Side counted open if openings **≥ 50 percent** of interior side area, height used for that area **not more than 2.15 m**. Larger-tier openings: **750 mm** high on **80 percent** of three sides, **60 m** max to an opening, street/yard **not less than 9 m**. Type II all-sides-open unlimited area if height **does not exceed 23 m** and all parts of tiers within **6 m** of openings; courts **60 m** minimum dimension | Using Table 406.5.4 increases | Table 406.5.4 base cells remain unread | Conditional | Do not take 406.5.5 bonuses until Table 406.5.4 is verified; the **23 m** Type II unlimited-area cap is a height lock, not a table cell | Verified |
| 406.5.7 | Attendant-only garage stairs | Where persons other than parking attendants are **not** permitted: **not fewer than two** exit stairways, each **not less than 900 mm** wide | Attendant-only or mechanical-access open parking | Public hotel guest parking uses Chapter 10, not this reduced width | Conditional | Use **900 mm** stairs only for attendant-only garages; size guest-parking egress from Chapter 10 | Verified |
| 406.6.2 | Enclosed-garage ventilation | Mechanical ventilation and exhaust per SBC 501 Chapters 4 and 5 | Enclosed public parking | Accessory to one- and two-family dwellings | Direct | If the podium garage is enclosed, design exhaust to SBC 501; do not import air-change rates here | External verification |
| 406.6.3 | Enclosed-garage sprinklers | Enclosed parking garage sprinklered in accordance with **Section 903.2.10** | Enclosed public parking | 903.2.10 fire-area thresholds are outbound (do not use commentary **1100 m²**) | Direct | Sprinkler the enclosed podium garage per 903.2.10; confirm the fire-area trigger in Chapter 9 | External verification |
| 406.6.4.1 | Mechanical-access garage separation | Mechanical-access enclosed parking separated from other occupancies by **not less than 2-hour** fire barriers or horizontal assemblies | Mechanical-access enclosed garage adjoining hotel | None stated | Conditional | If stack/robot parking is used, wrap it in **2-hour** construction toward hotel uses | Verified |
| 406.6.4.3 | Mechanical-access fire-control room | Fire-control equipment room, fire-service access from a secured exterior door, area **not less than 4.65 m²** | Mechanical-access enclosed garage | Not a Section 911 fire command center | Conditional | Provide a **4.65 m²** exterior-access fire-control room with alarm, ventilation controls and emergency shutdown | Verified |

## 13. Other hotel-adjacent uses

Lead tables include only features the gap register already opened (hotel lobby vs mall; possible banquet stage; occupied-roof décor; combustible storage). Mall kiosks, hangars, Group H process buildings, I-2 wards and R-2 dormitories are omitted.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 402.1 Ex. 1 | Hotel lobby vs mall | Foyers and lobbies of Groups B, **R-1** and R-2 are **not required** to comply with Section 402 | Hotel / office foyer or lobby | Exception 2: buildings that fully comply with the rest of the code also need not use 402 | Direct | Do not apply mall width, OLF or 18 m open-space rules to the hotel lobby | Verified |
| 402.2 | Mall open-space reduction | Permanent open space **not less than 18 m**, reducible to **12 m** on **not more than 75 percent** of the perimeter with **3-hour** walls and **3-hour** opening protectives, **only if** Groups E, H, I or **R** are **not** in the mall or anchors | Covered/open mall or mall-attached hotel anchor | Group R in the hotel blocks the **12 m** reduction | Conditional | If a mall connection is later claimed, keep **18 m** open space around the R-1 anchor | Verified |
| 402.4.2.2.1 | R-1 sleeping-unit/mall openings | Except for the separation between **Group R-1 sleeping units** and the mall, openings between Type IA/IB/IIA/IIB anchors and the mall need not be protected | Hotel sleeping units opening to a mall | Unprotected openings are **not** permitted at R-1 sleeping-unit/mall separations | Conditional | If guestrooms face a mall, protect those openings; do not use the unprotected-anchor allowance on sleeping-unit walls | Verified |
| 410.2.4 | Tall-stage proscenium | Stage height **greater than 15 m**: **2-hour** proscenium wall from foundation to roof, completely separating the stage from seating | Banquet/theatre stage taller than **15 m** | Stages **15 m** or less do not require this wall | Conditional | If a fly tower exceeds **15 m**, draw a foundation-to-roof **2-hour** proscenium | Verified |
| 410.2.7 | Stage emergency ventilation | Emergency ventilation for stages **larger than 100 m²** or height **greater than 15 m**, by 410.2.7.1 roof vents or 410.2.7.2 / 909 smoke control | Those stages | Roof vents: **two or more**, aggregate clear opening **not less than 5 percent** of stage area. Smoke control: smoke layer **not less than 1.8 m** above highest seating or proscenium head | Conditional | Size ballroom-stage vents to **5 percent** with at least two vents, or design 909 to hold smoke **1.8 m** above seats | Verified |
| 410.4.1 | Stage/appurtenant separation | Dressing, docks, property, workshops and storerooms separated from the stage by fire barriers/horizontal assemblies: **not less than 2 hours** if stage height **greater than 15 m**; **not less than 1 hour** if **15 m or less** | Rooms appurtenant to a stage | Rooms vs each other: **1 hour** (410.4.2) | Conditional | Rate BOH rooms around a tall stage at **2 hours** to the stage and **1 hour** to each other | Verified |
| 410.6 | Stage sprinklers | Stages sprinklered per **903.3.1.1** under roof, gridiron, catwalks, galleries and accessory rooms | Stages | (1) Under-stage **less than 1.2 m** used only for table/chair storage behind **16 mm** Type X. (2) Stage **100 m² or less** and **15 m or less** with no vertically retractable combustibles (single main curtain, borders, legs, backdrop only). (3) Portable orchestra enclosures | Conditional | Sprinkler fly lofts and dressing rooms unless a listed small-stage exception is documented | External verification |
| 413.2 | Combustible concealed storage | Attic, under-floor and concealed spaces used for combustible storage protected on the storage side as **1-hour** construction; openings self-closing, noncombustible or solid wood core **not less than 45 mm** | Combustible storage in those voids | Sprinklered storage spaces; **Group R-3 and U** only — **not** R-1 | Conditional | If hotel attic/void storage exists, provide **1-hour** storage-side protection and **45 mm** doors; do not take the R-3 exception | Verified |
| 419.1 | Artificial decorative vegetation | Artificial decorative vegetation **exceeding 1.8 m** in height, permanently installed outdoors within **1.5 m** of a building or on the roof, shall comply with **SBC 801 Section 321.1** | Those installations | Located **more than 9 m** from the exterior wall | Conditional | If roof or court artificial trees exceed **1.8 m**, send them to SBC 801 §321.1 unless they are more than **9 m** from the wall | External verification |

## 14. Project-use controls

- **Verified** rows may be used for SD coordination. Confirm geometry (height vs 23/36/128 m, atrium, basement vs LED, parking type) before treating a Conditional row as governing.
- **Verify source** rows are hold points. Do not put fused Table 406.5.4 (or 412/414/415/428) cells on drawings.
- **External verification** rows name an outbound section. Extract that section separately; do not fill hours, air-changes or alarm-device spacing from memory.
- Status **Direct** still depends on the project basis (R-1 high-rise hotel). Mixed-use podium components that serve R-2 or Group B must be checked against those occupancies in addition to this matrix.
- Do not apply 403.5.2’s R-2 extra-stair waiver, 420.11 dormitory cooking, 406.3.3.1 R-3 carports, or 413.2 Exception 2 (R-3/U) to hotel guestrooms or hotel-served stairs.

## 15. Coverage summary

- Inventory scope: numbered code, exceptions, tables, footnotes (commentary excluded)
- Total independently checkable numeric records: **719**
- Verified: **479**
- Verify source: **240**

| Top-level section | Verified | Verify source |
|---|---|---|
| 401 | 0 | 0 |
| 402 | 47 | 2 |
| 403 + Table 403.2.4 | 36 | 0 |
| 404 | 17 | 0 |
| 405 | 13 | 0 |
| 406 text | 44 | 0 |
| Table 406.5.4 | 0 | 20 |
| 407 | 41 | 0 |
| 408 | 29 | 0 |
| 409 | 7 | 0 |
| 410 | 30 | 0 |
| 411 | 7 | 0 |
| 412 text | 30 | 0 |
| Tables 412.2.1.1 / 412.3.6 / 412.6 | 0 | 38 |
| 413 | 3 | 0 |
| 414 text | 10 | 0 |
| Tables 414.2.2 / 414.2.5(1) / 414.2.5(2) / 414.5.1 | 0 | 87 |
| 415 text | 58 | 0 |
| Tables 415.6.5 / 415.11.1.1.1 | 0 | 69 |
| 416–418 | 14 | 0 |
| 419 | 3 | 0 |
| 420 | 9 | 0 |
| 421–425 | 42 | 0 |
| 426–427 | 34 | 0 |
| 428 text | 5 | 0 |
| Table 428.3 | 0 | 24 |
| **Total** | **479** | **240** |

Coverage cross-check against `SBC 201 Chapter 4 Special Occupancy and Use (2024)_CS.md` was topics-only: 403 high-rise package; 420 unit separations; 404 atrium; 405 underground; 406 parking. No CS.md reconstructed hour, millimetre or table cell was copied into a matrix cell.

## 16. Unresolved-source register

Hold points for the 240 **Verify source** inventory records. Counts are record counts, not distinct numeric values. No value in this register is a design-release figure.

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 402.8.2.2 OLF range | Charging text prints occupant-load factor bounds as **30** and **50** without SI units; commentary paraphrases **2.8** / **4.65 m²/person** | Not used in this R-1 extract (mall OLF). Do not convert 30/50 to metres from memory |
| Table 406.5.4 | Concatenated HTML; area and tier cells fused (`464510`, `46458`, `46454`) | **20** unread cells. Do not adopt open-parking height/area; use Chapter 5 until the published table is verified |
| Table 412.2.1.1 | Header fused to values | ATC towers omitted from project-use. **5** unread height cells |
| Table 412.3.6 | Concatenated hangar group grid | Hangars omitted. Area-row tokens unreadable as a type/group matrix |
| Table 412.6 | Entire travel-distance grid fused into four strings | Aircraft manufacturing omitted |
| Table 414.2.2 | Floor-level MAQ percentages, control-area counts and barrier hours concatenated | BOH hazmat not locked. Do not reconstruct control-area percentages |
| Table 414.2.5(1) | Mercantile/storage MAQ cells concatenated | Not a hotel lead table |
| Table 414.2.5(2) | Class IA row fused (`225225112.5`); SBC 801 table cites mixed into cells | Not a hotel lead table |
| Table 414.5.1 | Explosion-control method grid concatenated | Group H omitted |
| Table 415.6.5 | Detached-building quantity grid concatenated | Group H omitted |
| Table 415.11.1.1.1 | Fabrication-area density grid concatenated (two OCR blocks) | H-5 omitted |
| Table 428.3 | Laboratory-suite floor grid concatenated (`2025111`, `675431004`) | Higher-education labs omitted |
