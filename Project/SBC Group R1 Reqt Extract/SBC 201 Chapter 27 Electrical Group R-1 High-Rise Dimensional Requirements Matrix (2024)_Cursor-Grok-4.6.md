# SBC 201 Chapter 27 Electrical — Group R-1 High-Rise Dimensional Requirements Matrix (2024)

## 1. Document metadata and use limitation

- **Project basis:** Mixed-use tall building containing Group R-1 (hotel) with Group R-2 residential and Group B office/amenities sharing podium, parking and routes. An occupied floor is stated to be more than 23 m above the relevant reference level. This matrix filters Chapter 27 for the **Group R-1 hotel** portion.
- **Deliverable tier:** Project-use matrices in Sections 4–8 (design-check rows, not pasted inventory), plus a coverage summary and unresolved-source register. The full row inventory is not published.
- **Code/source basis:** SBC 201 (2024), Chapter 27, source file `Reference\SBC 201 2024\source_reference\Chapter_27 — ELECTRICAL.txt`. Twin OCR `source_reference\Source\Chapter_27 — ELECTRICAL.txt` was compared for page-split continuations (same numbered code text; page stamps `1824–1830` vs `1862–1868`).
- **Extraction audit:** Internal inventory: **18** independently checkable numeric records (**17** Verified, **1** Verify source). Unresolved OCR is listed in the register and is not a design-release value.
- **Model:** Cursor Grok 4.6.
- **Prepared:** 2026-09-10.
- **Status:** Source-only architectural advisory matrix for design coordination. It is not a stamped compliance statement, fire-engineering report, SCD NOC, SBPS approval, legal opinion, or permission to construct.
- **Outbound-source rule:** No value in this matrix has been imported from Section 403.4.8, Section 405, Section 407.11, Section 408.4.2, Section 415.11.11, Section 422.6, Section 428, Section 5004.7, Section 909, Section 918, Section 1008.3, Section 1009.4.1, Section 1009.5, Section 1010.3.3, Section 1013.6.3, Section 3003.1, Section 3007.8, Section 3008.8, SBC 401, SBC 501, SBC 801, SBC 901, SBC 1201, NFPA 70, NFPA 72, NFPA 110, NFPA 111, ASCE 24, commentary examples, or the chapter summary. Where Chapter 27 sends the user elsewhere, this matrix records the dependency without supplying the outbound value.

### Scope and assumptions

1. Group R-1 and high-rise status are project statements, not independently verified classifications. Chapter 27 does not name Group R-1, R-2 or R-3.
2. Numbered code is **2701.1** and **2702.1** through **2702.4**. Unnumbered paragraphs (General Comments, Purpose, and commentary under each subsection) are not used as requirement cells.
3. The occupancy lock in this chapter is **high-rise** (2702.1.2 fuel lines; 2702.2.11 emergency and standby as required in 403.4.8), not a named Group R-1 row. Hotel-typical loads (elevators, exit signs, egress illumination, voice/alarm, emergency-responder radio) are included because this chapter triggers them by system, not by occupancy label.
4. The mixed-use podium with Group R-2 and Group B is a project statement. Chapter 27 charges electrical and emergency/standby systems for the building, not per occupancy label.
5. The exact AHJ / Code Compliance Department, project stage, fire-strategy status and SCD NOC status are unconfirmed; therefore this matrix does not conclude compliance.
6. Automatic sprinkler protection is not selected. **2702.1.2** reduces high-rise generator fuel-line protection from **2 hours** to **1 hour** only where the building is protected throughout per **903.3.1.1**. A 13R path is not a reduction in this clause.
7. Generator location (inside vs outside the high-rise), EVACS, Section 918 radio coverage, smoke control, fire-service-access / occupant-evacuation elevators, common kitchen/dryer exhaust, and underground-building status are unconfirmed; those rows stay Conditional or External verification until locked.
8. Group I-2 flood/ASCE 24 (2702.1.8, 2702.2.8), ambulatory care (2702.2.1), Group I-3 doors (2702.2.9), hydrogen fuel gas rooms (2702.2.12), laboratory suites (2702.2.13), membrane-structure inflation (2702.2.15) and semiconductor fabrication (2702.2.16) do not name Group R-1 and are omitted from project-use tables.

## 2. Legends

### Applicability

| Status | Meaning |
|---|---|
| **Direct** | Expected to govern the stated R-1 hotel basis, subject to confirmed geometry and permit pathway. |
| **Conditional** | Governs only when the stated feature, load, sprinkler branch or exception exists. |
| **Not typical** | Unrelated occupancy-only rule; omitted from this deliverable unless the gap register already opened that use. |
| **External verification** | Chapter 27 points to another section/code/standard, or OCR/AHJ must be confirmed first. |

### Source confidence

| Status | Meaning |
|---|---|
| **Verified** | Requirement and any stated numeric value were checked against unambiguous mandatory Chapter 27 source text. |
| **Verify source** | OCR, flattened table, page-split, or footnote attachment is unresolved. Not a design-release value. |

## 3. Project decision and gap register

| Decision / gap | Current project basis | Why it controls Chapter 27 application | Required project action |
|---|---|---|---|
| Sprinkler basis | Unconfirmed: neither NFPA 13 nor 13R is assumed | 2702.1.2 reduces high-rise generator fuel-line rating from **2 hours** to **1 hour** only for a building protected throughout per **903.3.1.1** | Fire engineer to lock Chapter 9; do not take the **1-hour** fuel-line rating on a 13R hotel |
| Generator location | Unconfirmed whether the set is inside the high-rise | 2702.1.2 applies to fuel lines supplying a generator set **inside** a high-rise, for piping outside the generator room | Locate the generator on the power-plant drawing; apply 2702.1.2 only to in-building fuel piping |
| High-rise load list | Occupied floor stated **> 23 m**; 403.4.8 load list not extracted here | 2702.2.11 requires emergency **and** standby power in high-rise buildings as required in **403.4.8**; this chapter does not publish that list | Extract Section 403.4.8 (and 403.4.8.3 elevator notes) before sizing the emergency/standby plant |
| EVACS | Unconfirmed | 2702.2.4 requires standby power for emergency voice/alarm communication systems in accordance with **NFPA 72**; durations are not published here | Confirm whether 907 / 403 requires EVACS; size standby from NFPA 72, not from commentary |
| Emergency-responder radio | Unconfirmed Section **918** coverage | 2702.2.3 charges **100-percent** capacity for **not less than 12 hours** only for systems required in Section 918 and SBC 801 | Confirm the in-building 2-way coverage system; if required, schedule **12-hour** standby at full capacity |
| Smoke control / smokeproof stairs | Unconfirmed atrium, 909 system, smokeproof enclosure or hoistway pressurization | 2702.2.17 requires standby power as required in **404.7**, **909.11**, **909.20.7.2** and **909.21.5** | Fire strategy to lock which 909 systems exist; put those loads on standby |
| Elevators | Hotel elevators expected; FSAE / occupant-evacuation elevators not locked | 2702.2.2 requires standby as required in **1009.4.1**, **1009.5**, **3003.1**, **3007.8** and **3008.8** | Vertical-transportation schedule to flag AMOE, fire-service-access and occupant-evacuation cars before importing those sections |
| Common exhaust | Hotel commercial kitchen vs domestic kitchen, and common dryer risers, not locked | 2702.2.5 standby is for **domestic** kitchen common exhaust (SBC 501 **505.5**) and multistory clothes-dryer common exhaust (SBC 501 **504.11** / SBC 1201 **614.11**) | Mechanical to confirm whether a domestic-kitchen or dryer common exhaust exists; do not invent a commercial-kitchen standby from this clause |
| Underground / basement | Podium parking and basement program unconfirmed as Section **405** underground building | 2702.2.19 requires emergency and standby in underground buildings as required in Section 405 | Confirm whether any level is an underground building under 405 before adding those loads |
| Mixed use | R-1 hotel with R-2 and Group B sharing podium stated | Chapter 27 does not split emergency/standby plant by occupancy label | Size one building plant for the locked high-rise and shared-podium loads; do not invent an R-2 waiver from this chapter |
| AHJ / CCD | Unconfirmed municipality and Code Compliance Department | Electrical permit, generator listing and SBC 401 inspections are local | Confirm the issuing CCD and any giga-project electrical reviewer before the power package |
| NOC and fire strategy | SCD NOC and stamped fire-strategy status unconfirmed | Emergency/standby duration and load list cannot be concluded from Chapter 27 alone | Align SBPS, CCD and SCD comments before generator-room freeze |

## 4. Scope and companion electrical volumes

Chapter 27 publishes no wiring millimetres. These rows record the charging pointer only.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2701.1 | Electrical installation charging volume | Design, construction, erection and installation of electrical components, appliances, equipment and systems are governed by this chapter and **SBC 401** | Hotel electrical systems under this code | Use and maintenance are governed by **SBC 801**, the International Property Maintenance Code and **SBC 401**; alteration, repair, relocation, replacement and addition are governed by **SBC 901** and **SBC 401** | External verification | Assign wiring, appliances and equipment to **SBC 401**; do not import 401 millimetres or conductor rules here | Verified |

## 5. Emergency and standby installation, transfer and duration

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2702.1 | Emergency and standby compliance range | Emergency and standby power systems shall comply with Sections **2702.1.1** through **2702.1.8** | Any emergency or standby system required by this code | None stated | Direct | Put 2702.1.1–2702.1.8 on the generator specification as the Chapter 27 installation set | Verified |
| 2702.1.1 | Stationary generator listing | Stationary emergency and standby power generators required by this code shall be listed in accordance with **UL 2200** | Required stationary generator | None stated | Direct | Specify **UL 2200** listing on the generator schedule | Verified |
| 2702.1.2 | High-rise generator fuel-line protection | Fuel lines supplying a generator set inside a high-rise, outside the generator room, shall be separated from other building areas by a UL **1489** fire-resistant pipe-protection system or a fire-resistance-rated assembly, each rated **not less than 2 hours** | Generator set inside a high-rise building | Where the building is protected throughout with an automatic sprinkler system per **903.3.1.1**, the required rating is reduced to **1 hour**; Item 3 also allows other approved methods | Conditional | Protect in-building generator fuel piping at **2 hours**, or **1 hour** only after **903.3.1.1** is locked; do not take the reduction on a 13R path | Verified |
| 2702.1.3 | Emergency/standby installation standards | Emergency and standby power systems required by this code or **SBC 801** shall be installed in accordance with **SBC 801**, **NFPA 70** (or its equivalent in **SBC 401**), **NFPA 110** and **NFPA 111** | Required emergency or standby system | None stated | External verification | Name those standards on the electrical specification; do not import NFPA 110 class/type or SBC 401 conductor values here | Verified |
| 2702.1.4 | Emergency and standby transfer time | Emergency power systems shall automatically provide secondary power within **10 seconds** after primary power is lost; standby power systems shall automatically provide secondary power within **60 seconds** after primary power is lost | Required emergency or standby system | Unless specified otherwise in this code | Direct | Set automatic transfer at **10 seconds** for emergency loads and **60 seconds** for standby loads on the ATS schedule | Verified |
| 2702.1.5 | Default load duration | Emergency and standby power systems shall be designed to provide the required power for a minimum duration of **2 hours** without being refueled or recharged | Required emergency or standby system | Unless specified otherwise in this code (this chapter states **90 minutes** for exit signs and means of egress illumination, and **12 hours** for in-building emergency-responder communication coverage) | Direct | Size fuel/stored energy for **2 hours** as the default; override only where this chapter or another charging section states a different duration | Verified |
| 2702.1.6 | Uninterruptible power source | An uninterrupted source of power shall be provided for equipment when required by the manufacturer's instructions, the listing, this code or applicable referenced standards | Equipment whose listing, manufacturer, this code or a referenced standard requires no transfer gap | None stated | Conditional | Flag fire-alarm, voice/alarm and other listed UPS loads on the riser; do not invent a UPS duration from this clause | Verified |
| 2702.1.7 | Emergency-for-standby substitution | Emergency power systems shall be an acceptable alternative for installations that require standby power systems | Any load this chapter charges as standby | None stated | Direct | Permit an emergency (faster) source on a standby load; do not substitute standby transfer for an emergency load | Verified |

## 6. High-rise and hotel life-safety loads

2702.2 requires emergency and standby systems where 2702.2.1 through 2702.2.19 require them. Rows below are the loads that lock a Group R-1 high-rise hotel. Outbound section values are not imported.

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2702.2.11 | High-rise emergency and standby | Emergency and standby power shall be provided in high-rise buildings as required in Section **403.4.8** | High-rise hotel building | Extract text reads “Sections 403.4.8” (plural heading, singular number); load list is not in this chapter | External verification | Extract **403.4.8** before listing high-rise emergency vs standby loads; do not invent that list here | Verified |
| 2702.2.2 | Elevator and platform-lift standby | Standby power shall be provided for elevators and platform lifts as required in Sections **1009.4.1**, **1009.5**, **3003.1**, **3007.8** and **3008.8** | Hotel elevators, accessible means of egress elevators/lifts, fire-service-access elevators or occupant-evacuation elevators | None stated in this chapter | External verification | Put those five cites on the elevator standby note; extract car-lighting and transfer rules from Chapters 10 and 30, not from this pointer | Verified |
| 2702.2.3 | Emergency-responder radio standby | Standby power shall operate in-building 2-way emergency responder communication coverage systems required in Section **918** and **SBC 801** at **100-percent** system operation capacity for a duration of **not less than 12 hours** | In-building 2-way emergency-responder communication coverage system required by Section 918 / SBC 801 | This duration supersedes the 2702.1.5 **2-hour** default for that load | Conditional | If Section 918 requires the system, schedule standby for **12 hours** at full capacity; do not use commentary battery-split options as the code value | Verified |
| 2702.2.4 | Emergency voice/alarm standby | Standby power shall be provided for emergency voice/alarm communication systems in accordance with **NFPA 72** | Hotel EVACS where that system is required | NFPA 72 durations are not published in this chapter | External verification | Confirm EVACS on the fire-alarm drawing; take standby duration from **NFPA 72**, not from commentary **24 hours** / **15 minutes** | Verified |
| 2702.2.6 | Exit-sign emergency duration | Emergency power shall be provided for exit signs as required in Section **1013.6.3**; the system shall power the required load for **not less than 90 minutes** | Required exit signs | This duration supersedes the 2702.1.5 **2-hour** default for that load | Direct | Size exit-sign emergency power for **90 minutes**; extract sign geometry from **1013.6.3**, not from this pointer | Verified |
| 2702.2.14 | Egress-illumination emergency duration | Emergency power shall be provided for means of egress illumination as required in Section **1008.3**; the system shall power the required load for **not less than 90 minutes** | Required means of egress illumination | This duration supersedes the 2702.1.5 **2-hour** default for that load | Direct | Size egress-lighting emergency power for **90 minutes**; extract lux and coverage from **1008.3**, not from this pointer | Verified |
| 2702.2.17 | Smoke-control standby power | Standby power shall be provided for smoke control systems as required in Sections **404.7**, **909.11**, **909.20.7.2** and **909.21.5** | Atrium smoke control, a Section 909 smoke-control system, smokeproof-enclosure ventilation or elevator-hoistway pressurization | None stated in this chapter | External verification | Put locked 909 / atrium / smokeproof / hoistway-pressurization fans on the standby schedule; do not import 909 ratings or commentary default hours here | Verified |

## 7. Conditional hotel systems

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2702.2.5 | Common exhaust standby power | Standby power shall be provided for common exhaust systems for domestic kitchens in multistory structures as required in SBC 501 **505.5**, and for common clothes-dryer exhaust in multistory structures as required in SBC 501 **504.11** and SBC 1201 **614.11** | Multistory domestic-kitchen common exhaust or multistory clothes-dryer common exhaust | This clause does not name commercial kitchen exhaust | Conditional | Confirm domestic-kitchen or dryer common risers with mechanical; extract SBC 501 / 1201 standby details there, not here | Verified |
| 2702.2.7 | Gas-detection backup power | Emergency or standby power shall be provided for gas detection systems in accordance with **SBC 801** | Gas detection system required for the hotel (kitchen, laundry, plant or parking) | Which of emergency vs standby is required is not stated in this chapter | Conditional | If gas detection is provided, assign backup power from **SBC 801**; do not invent the transfer class here | Verified |
| 2702.2.10 | Hazardous-materials backup power | Emergency or standby power shall be provided in occupancies with hazardous materials where required by **SBC 801** | Hazardous materials in quantities or processes that SBC 801 charges with backup power | Fail-safe engineered alternatives are not stated in this numbered clause | Conditional | Flag pool chemicals, fuel oil and similar hotel hazmat against **SBC 801**; do not import MAQ or ventilation values here | Verified |
| 2702.2.18 | Special-purpose door standby | Standby power shall be provided for special-purpose horizontal sliding, accordion or folding doors as required in Section **1010.3.3**; the supply shall operate **not fewer than 50** closing cycles | Special-purpose horizontal sliding, accordion or folding door in a means of egress | None stated in this chapter | Conditional | If such a door is used on an egress route, specify standby for **50** closing cycles and extract door hardware from **1010.3.3** | Verified |
| 2702.2.19 | Underground-building backup power | Emergency and standby power shall be provided in underground buildings as required in Section **405** | Any hotel/podium level that is an underground building under Section 405 | Load split between 405.8.1 and 405.8.2 is not published here | Conditional | If Section 405 applies, extract that section before adding underground emergency vs standby loads | Verified |

## 8. Critical circuits and maintenance

| Cite | Component / check | Exact source requirement / value | Trigger / condition | Exceptions / branch | R-1 hotel status | Design action | Source confidence |
|---|---|---|---|---|---|---|---|
| 2702.3 | Critical-circuit fire protection | Required critical circuits shall be protected by UL **2196** cables with a fire-resistance rating of **not less than 1 hour**, an electrical circuit protective system rated **not less than 1 hour**, or construction rated **not less than 1 hour** | Required critical circuits (survivability of emergency/standby control or power wiring) | None stated | Direct | Protect required critical circuits at **1 hour** using UL 2196 cable, a listed electrical circuit protective system, or rated construction | Verified |
| 2702.4 | Emergency/standby system maintenance | Emergency and standby power systems shall be maintained and tested in accordance with **SBC 801** | Installed emergency or standby system | None stated | External verification | Put **SBC 801** testing on the operations specification; do not import test intervals from this pointer | Verified |

## 9. Project-use controls

- **Verified** rows may be used as design-coordination checks against this chapter. They are still advisory and do not replace CCD, electrical-engineer or fire-engineer review.
- This extract has **no Verify source** value cells in project-use tables. The only numeric OCR hold is **2702.2.13** (laboratory suites), which is omitted because it does not name Group R-1.
- **External verification** rows name an outbound section or standard. Extract that source before adopting a millimetre, lux, load list, NFPA 72 duration or SBC 401 wiring rule.
- **Conditional** rows apply only if the stated feature exists (in-building generator fuel piping, Section 918 radio system, domestic-kitchen/dryer common exhaust, gas detection, hazmat, special-purpose sliding doors, Section 405 underground building, or listed UPS equipment).
- Group R-1 is not named in Chapter 27. Do not invent an occupancy waiver, and do not apply Group I-2, I-3, ambulatory-care, laboratory-suite, membrane-structure or semiconductor rows to the hotel.
- Commentary transfer times under 2702.1.3, commentary **12-hour** / battery-split notes under 2702.1.5 and 2702.2.3, commentary NFPA 72 **24 hours** / **15 minutes**, and commentary **600 mm** ASCE 24 elevation are not requirement cells.

## 10. Coverage summary

- Inventory scope: numbered code, exceptions, tables and footnotes in the attached Chapter 27 extract (commentary, figures-as-examples, CS.md and outbound volumes excluded).
- Total independently checkable numeric records: **18**
- Verified: **17** · Verify source: **1**

| Top-level section | Numeric records |
|---|---|
| 2701 | 0 |
| 2702 | 18 |

## 11. Unresolved-source register

| Affected table / clause | Why unverified | Control note |
|---|---|---|
| 2702.2.13 | Numbered sentence includes OCR “located in a story below **grand plant**” before a second “story below grade plane”; laboratory-suite standby is omitted from project-use (does not name Group R-1) | Do not repair “grand plant” from memory. The **sixth** story trigger is readable and was inventoried as Verified, but the whole clause stays out of hotel project-use tables. |
| 2702.2.11 | Extract reads “as required in **Sections** 403.4.8” (plural word, singular section number) | Pointer target is treated as **403.4.8**. Confirm the published heading before citing a 403.4.8.x subsection from this chapter. Not a missing numeric value. |
