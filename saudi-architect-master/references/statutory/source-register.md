# Statutory source register

Relationship and edition review: 2026-11-30. This register lists official instruments for Saudi architectural practice and what is actually stored in this folder. It does not ingest clause text into the skill.

Volume identities follow the 2024 catalogue of the Saudi Building Code National Committee (SBCNC, اللجنة الوطنية لكود البناء السعودي): [Building Code 2024](https://sbc.gov.sa/En/BC/Pages/BuildingCode/BC.aspx?year=2024). The skill’s older labels (SBC 501 as fire, SBC 801 as mechanical, SBC 1001 as accessibility, SBC 1101 as health) are wrong for that catalogue. The corrected map is in [`../domain_terms.json`](../domain_terms.json) and in `SKILL.md` section 1.3.

The 2024 edition applies to new projects whose building permits were issued from 30 June 2025. Confirm the governing permit and authority decision for older or amended work. See the [edition notice](enabling/sbcnc-edition-notice.md).

The [four statutory diagrams and their citations](statutory-relationships.md) trace each relationship to its official publication and locator. Their [canonical graph](statutory-relationships.canonical.json) records the sources, conditions and review date used by the HTML Atlas. The Saudi Building Code Center succeeded the National Committee in 2025. [Center history](https://www.sbc.gov.sa/ar/Center/Pages/AboutCenter.aspx)

## Language of the official text

Arabic official text is a valid source when that instrument is issued in Arabic. The Ministry of Municipalities and Housing (MoMAH, وزارة البلديات والإسكان) conditions already stored in this folder are Arabic, and for those booklets the Arabic file is the text to cite. Working notes stay in English: a short gloss of the requirement, then the section label printed in the attached file (باب, فصل, or the مادة number).

SBC 201 is different. Section 101.1.2 of the English SBC 201 text names the official version as the English text in SI units published by SBCNC. Section 101.1.3 issues three editions: Code and commentary (SBC 201-CC), Code Requirements (SBC 201-CR), and the Arabic summary (SBC 201-AR). The Arabic summary does not replace the English chapter. Cite the English section numbers from the attached English file. The Group B matrices were built from that English text layer.

For an Arabic instrument, copy that label from the file. Do not renumber it into an English chapter title or an International Building Code (IBC, كود البناء الدولي) section from memory. Do not merge an Arabic file into an existing English matrix of the same chapter until the Arabic section numbers have been checked against that matrix. The Group B matrices under `Project/SBC Group B Reqt Extract` were built from an English SBC 201 text layer. An Arabic file of the same chapter is a new source.

When both an official Arabic volume and an official English volume of the same year exist, cite only the file attached for that run. A text-layer PDF is sufficient. Where a scan leaves a digit, table, or footnote unclear, mark it **Verify source** and do not enter it as a design value. Clause text stays out of the skill until a chapter is attached and an extract is requested. This register then records the file, its language, and its edition.

## Stored in this folder

### Enabling instruments

| File | Instrument |
|------|------------|
| [`enabling/law-implementation-sbc-m43.pdf`](enabling/law-implementation-sbc-m43.pdf) | Law on Implementation of the Saudi Building Code (نظام تطبيق كود البناء السعودي), Royal Decree M/43 dated 26/4/1438H, Cabinet Resolution 241. Official PDF: [MoMAH](https://momah.gov.sa/sites/default/files/2025-10/nzam%20ttbyq%20kwd%20albna%20als%60wdy1.pdf). Reading copy: [Bureau of Experts](https://laws.boe.gov.sa/BoeLaws/Laws/LawDetails/cfc97985-4a9f-4012-832b-a9a700f21ed2/1). Use the [Center’s amended text](https://www.sbc.gov.sa/En/BuildingCode/Lists/SBCRuglationsSystems/Attachments/14/law-update.pdf) for current institutional responsibilities and articles 2, 4, 5 and 15. |
| [`enabling/executive-regulation-sbc-md1213.pdf`](enabling/executive-regulation-sbc-md1213.pdf) | Executive Regulation (اللائحة التنفيذية), Ministerial Decision 1213 dated 14/10/1439H, as amended by Decisions 56 (3/3/1441H), 00004 (8/1/1443H), and 304 (8/7/1444H). Archived October 2025 copy. Decision 47150028 amended the regulation effective 8 May 2026. [Official Gazette, issue 5158, pp. 5–7](https://www.uqn.gov.sa/pdf-download/42). |
| [`enabling/violations-classification-sbc-md78.pdf`](enabling/violations-classification-sbc-md78.pdf) | Violations classification regulation (لائحة تصنيف مخالفات كود البناء السعودي), Ministerial Decision 78 dated 4/11/1445H, which replaced Decision 00080 dated 6/3/1443H. |
| [`enabling/sbcnc-edition-notice.md`](enabling/sbcnc-edition-notice.md) | What the public SBCNC pages say about the 2024 edition and where circulars are published. The decision PDF and the circulars list were not downloaded. |

### MoMAH conditions and guides

Confirm each booklet is still the edition the Amanah (الأمانة) applies. Several files below were published in 2022.

| File | Instrument |
|------|------------|
| [`conditions/momah-residential-buildings-conditions-2024.pdf`](conditions/momah-residential-buildings-conditions-2024.pdf) | Residential building conditions (اشتراطات إنشاء المباني السكنية), with the ministerial decision. Ministerial reference on the face of the PDF: 4500943139/1, 1446H / 2024. High-rise towers are outside its scope. |
| [`conditions/momah-commercial-complexes-souqs-2024.pdf`](conditions/momah-commercial-complexes-souqs-2024.pdf) | Municipal conditions for commercial complexes and souqs (الاشتراطات البلدية للمجمعات التجارية والأسواق الشعبية), MoMAH file dated 2024-12. |
| [`conditions/momah-professional-buildings-conditions.pdf`](conditions/momah-professional-buildings-conditions.pdf) | Professional-building conditions (اشتراطات المباني المهنية), MoMAH file path dated 2022-02. |
| [`conditions/momah-parking-design-guide.pdf`](conditions/momah-parking-design-guide.pdf) | Parking design guide (دليل تصميم مواقف السيارات), MoMAH file path dated 2022-02. Page: [momah.gov.sa node 14436](https://momah.gov.sa/ar/node/14436). |
| [`conditions/momah-simplified-universal-access-guide.pdf`](conditions/momah-simplified-universal-access-guide.pdf) | Simplified universal-access guide (الدليل المبسط لمعايير الوصول الشامل للمنشآت). It points to the King Salman Center guides approved by Royal Order 35362 dated 22/9/1434H. Page: [momah.gov.sa node 13032](https://momah.gov.sa/ar/node/13032). |
| [`conditions/momah-tourism-hospitality-facilities-conditions-2025.pdf`](conditions/momah-tourism-hospitality-facilities-conditions-2025.pdf) | Arabic. Tourism hospitality facilities (اشتراطات مرافق الضيافة السياحي), including hotels, 1446H / 2025. |
| [`conditions/momah-private-educational-buildings-conditions-2025.pdf`](conditions/momah-private-educational-buildings-conditions-2025.pdf) | Arabic. Private educational buildings (اشتراطات المباني التعليمية الخاصة), 1447H / 2025. |
| [`conditions/momah-private-health-social-buildings-conditions-2019.pdf`](conditions/momah-private-health-social-buildings-conditions-2019.pdf) | Arabic. Private health and social-service buildings (اشتراطات مباني الصحة والخدمات الاجتماعية الأهلية), 1441H / 2019. Government hospitals are outside its scope. Where it conflicts with SBC, the booklet says SBC prevails. |
| [`conditions/scd-design-submission-guide.md`](conditions/scd-design-submission-guide.md) | Consultation material. The operative municipal licensing regulation, article 2(7), makes Civil Defence approval depend on the nature and type of construction licence. [Official Gazette](https://www.uqn.gov.sa/details?p=24611). |

No MoMAH PDF was found for mosque buildings. Mosque rating scope sits inside the Mostadam commercial manual, which is not a municipal conditions booklet.

### Mostadam rating manuals

Mostadam (مستدام) is a rating. SBC 1001 is the green-building code. Both are listed because they are different documents.

| File | Instrument |
|------|------------|
| [`mostadam/mostadam-commercial-buildings-dc.pdf`](mostadam/mostadam-commercial-buildings-dc.pdf) | English. Mostadam for Commercial Buildings, Design + Construction (D+C). Official file host linked from [mostadam.sa/en/guides](https://mostadam.sa/en/guides). Covers offices, retail, education, health, mosques, hospitality, and warehouses for rating purposes. |
| [`mostadam/mostadam-residential-buildings-dc.pdf`](mostadam/mostadam-residential-buildings-dc.pdf) | English. Mostadam for Residential Buildings, D+C. |
| [`mostadam/mostadam-communities-dc-ar.pdf`](mostadam/mostadam-communities-dc-ar.pdf) | Arabic. Mostadam communities, Design + Construction (دليل معايير الاستدامة للمجتمعات، التصميم + الإنشاء). The earlier English filename in the 2024-05 folder returned 404. This Arabic file is the one that downloaded. |
| [`mostadam/mostadam-communities-dc.pdf`](mostadam/mostadam-communities-dc.pdf) | English. Mostadam for Communities, D+C, from the 2024-08 folder on the same host. |

Operations + Existing (O+E) manuals are still listed on [mostadam.sa/ar/guides](https://mostadam.sa/ar/guides). The Arabic communities O+E filename built from the D+C path returned 404. Those O+E files were not saved.

### Civil Defence law (not stored as a PDF)

Civil Defence Law (نظام الدفاع المدني), Royal Decree M/10 dated 10/5/1406H, Cabinet Resolution 25 dated 23/1/1406H. Checked 2026-11-19: the Bureau of Experts publishes the Arabic text as HTML, not as a PDF. Reading copy: [Bureau of Experts](https://laws.boe.gov.sa/BoeLaws/Laws/LawDetails/f09eda85-7150-4803-b87a-a9a700f189f3/1).

For older occupancy documents on the [Civil Defence portal](https://998.gov.sa), check the instrument, current status, use and authority before applying it. SBC 201 section 102.2 preserves other applicable government law. Sections 102.4–102.4.2 address conflicts with referenced codes and standards. See the [official SBC 201 summary](https://sbc.gov.sa/ar/BC/Documents/tableofcontent2024/SBC%20201/SBC201_AR2024.pdf).

## Not stored: SBC 2024 volumes

The [official SBC 201-AR summary](https://sbc.gov.sa/ar/BC/Documents/tableofcontent2024/SBC%20201/SBC201_AR2024.pdf) and the [SBC 201-CR contents](https://www.sbc.gov.sa/ar/BC/Documents/tableofcontent2024/SBC%20201/SBC201_CR_241224-FA.pdf) are publicly linked. The English technical requirements govern design. The official contents include appendices N and O. Check specific adoption under section 101.2.1 before relying on an appendix.

Download each volume while logged in, then drop the official PDF into [`sbc-2024/`](sbc-2024/) using the filename in [`sbc-2024/catalogue.md`](sbc-2024/catalogue.md). Do not ingest clauses until that PDF is the file you intend to cite.

Architect-critical order:

1. SBC 201 general building code. Project matrices already exist for Group R-1 and Group R-2. Group B is missing Chapter 10 (Means of Egress) and Chapters 12 onward except Chapter 11. Those matrices are extracts, not the statute.
2. SBC 801 fire protection.
3. SBC 601 and SBC 602 energy.
4. SBC 1001 green building.
5. SBC 901 existing buildings and SBC 902 historical buildings.
6. SBC 1101–1102 residential (qualifying dwellings and townhouses within the SBC 201 section 101.2 exception).
7. SBC 501 mechanical, SBC 401 electrical, SBC 701 plumbing, SBC 301 loads.
8. SBC 1201 fuel gas, SBC 702 private sewage, and SBC 1401 swimming pools only when the project type needs them.

Structural design volumes SBC 302–312: take the single volume the structural engineer is designing to. SBC 313-TG is the technical guide for innovative residential systems named in SBC 201 Section 101.4.1. It is not a substitute for SBC 304 or SBC 312.

SBC 701 chapter 11 covers building storm drainage. Confirm the operator of the public receiving network for the site. The diagrams cite Riyadh Municipality as a documented example.

## Adopted standards, not substitutes

Article 2(3) of the amended Code Law prohibits substituting another building code for the SBC. For a referenced technical standard, establish its edition and the scope of incorporation.

- ICC (International Code Council, المجلس الدولي للكودات) A117.1: use the edition named in SBC 201 Chapter 11 and Chapter 35. The crosswalk in the accessibility skill is the 2017 edition until that chapter list is checked. A licensed PDF, if purchased, belongs in `reference/private/` and is gitignored.
- NFPA (National Fire Protection Association, الجمعية الوطنية للحماية من الحرائق) and ASHRAE (American Society of Heating, Refrigerating and Air-Conditioning Engineers, الجمعية الأمريكية لمهندسي التدفئة والتبريد وتكييف الهواء) documents: buy only the edition SBC 201 actually cites, and only to the extent of that citation. SBC 201 and the Section 101.4 companions take precedence on the same subject. Trace any further reference through the applicable adopted text before assigning it regulatory force.
- SASO technical regulations for the products being specified (cladding, glass, cables, sanitary ware, fire doors). Listing is a product gate, not a design code.

## Do not collect as if it were Saudi statute

- International Building Code, International Fire Code, or International Energy Conservation Code as the permit basis.
- Gulf Building Code (GBC, كود البناء الخليجي) volumes unless the contract names them.
- Any note that still calls SBC 501 the fire code, SBC 1001 the accessibility code, or SBC 1101 a health code.
