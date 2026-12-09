# Saudi Architect Skills

Saudi Architect Skills helps architects and delivery teams working in Saudi Arabia prepare for authority submissions, coordinate technical design, and review project decisions. The master skill answers routine questions and routes specialist questions to the relevant module.

The suite is tuned for:

- **SBC-based compliance strategy** across core code families (including life safety, accessibility, and energy-related checks)
- **Saudi Civil Defence (SCD) integration** for NOC-sensitive scopes
- **Baladiya/SBPS and authority-facing workflows** for permits, fit-out, and occupancy transitions
- **Mostadam-aware design coordination** for sustainability and envelope performance
- **Desert and high-load design contexts** (dust, cooling demand, resilience)

---

- [Quick Start](#quick-start)
- [Revision Atlas](#revision-atlas)
- [What You Get](#what-you-get)
- [How It Works](#how-it-works)
- [Router-Declared Subskills](#router-declared-subskills)
- [Calculators](#calculators)
- [Folder Structure](#folder-structure)
- [Example Prompts](#example-prompts)
- [Saudi Regulatory and Delivery Context](#saudi-regulatory-and-delivery-context)
- [Credits](#credits)

---

## Quick Start

### Claude Code

With the [Claude Code CLI](https://code.claude.com/docs/en/quickstart) installed, run this from the repository root.

```sh
claude --plugin-dir ./saudi-architect-master
```

In the Claude Code prompt, invoke the skill explicitly with this example from the [verification guide](saudi-architect-master/VERIFICATION.md#1-routine--quick-reference-only).

```text
/saudi-architect-master:saudi-architect-master What authorities typically govern a high-rise residential tower permit in Riyadh, and what are the first three documents I should lock before schematic design?
```

Expect an overview of the relevant authorities and documents, plus questions about any missing project details. The skill requires manual invocation in Claude Code. See [skill naming and invocation](https://code.claude.com/docs/en/skills#how-a-skill-gets-its-command-name).

### Claude Desktop chat

1. Copy the `saudi-architect-master` folder with its supporting files. Remove the `user-invocable` and `disable-model-invocation` frontmatter entries from the copy's `SKILL.md`. See [accepted frontmatter fields](https://code.claude.com/docs/en/skills#using-skill-frontmatter-outside-claude-code).
2. ZIP the folder itself so the archive contains `saudi-architect-master/SKILL.md`. See [Claude's packaging guide](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills).
3. With code execution and custom skills enabled, select **Plugins → Add → Upload plugin**. If your sidebar shows **Customize**, use **Customize → Skills → Create skill → Upload a skill**. After upload, check that the skill appears in your list and try the example question above. See [Claude's upload instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

The full ZIP is about 39 MB. If Claude rejects it for size, omit the bundled PDFs from the copy and ZIP it again. Keep the [statutory source register](saudi-architect-master/references/statutory/source-register.md) so readers can find the official references, and attach any PDF needed for a specific question. Desktop import for this suite is pending live verification.

### Local dispatcher check

With Python 3 installed, run this in PowerShell from the repository root. It reads an included module and prints its status and ID.

```powershell
'{"tool":"load_saudi_sub_skill","arguments":{"skill_id":"sa-building-codes"}}' |
  python -B ./saudi-architect-master/main.py |
  ConvertFrom-Json | Select-Object status, skill_id
```

Expect `success` and `sa-building-codes`. Run the dispatcher through Python for direct access to its tools.

## Revision Atlas

Use the Saudi Architecture Revision Atlas for lessons, recall cards, scored practice scenarios, and interactive maps. The [Atlas guide](HTML/README.md) links to the published site and explains how to build and preview it locally.

---

## What You Get

- **1 master router skill** in `SKILL.md` for intake and specialist routing
- **Saudi-focused routing tree** covering code, authority, design, delivery, and practice operations
- **Built-in quick-reference behavior** for practical first-pass guidance before deep dive routing
- **Calculation support** via `scripts/calculators.py`
- **Local dispatcher** with `load_saudi_sub_skill` and `run_saudi_calculator`

---

## How It Works

The system follows a progressive routing flow:

1. **Quick answer first**  
   The master skill handles straightforward queries with concise KSA-oriented guidance where possible.

2. **Route to a specialist when needed**  
   For deeper or risk-sensitive topics, follow the routing tree to the best-matching subskill. The local dispatcher can load that module with `load_saudi_sub_skill`.

3. **Run computations for numeric checks**  
   For quantitative tasks, the local dispatcher runs calculator workflows through `run_saudi_calculator`.

This keeps routine architectural support fast while preserving depth for high-risk regulatory and technical coordination work.

---

## Router-Declared Subskills

The [routing decision tree](saudi-architect-master/SKILL.md#3-routing-decision-tree) indexes all 42 routable modules, from code and design through procurement, construction, and handover. Each module lives at `saudi-architect-master/subskills/<id>/<id>.md`. The [architect foundations module](saudi-architect-master/subskills/sa-architect-foundations/sa-architect-foundations.md) is a separate reference for design principles and professional practice.

---

## Calculators

The calculator module currently supports:

- **Room diagonal** (`egress_1004_7`, also `egress_diagonal_proxy`) estimates the straight-line diagonal from length and width. Verify actual egress travel along the walking path under the adopted code.
- **GFA aggregation** (`gfa_aggregator`) totals accountable and exempt gross floor areas from the supplied classifications.
- **U-value** (`u_value_from_layers`) calculates thermal transmittance from material layers.
- **Temperature difference** (`delta_t_check`) calculates the difference between indoor and outdoor temperatures.
- **Area sorting** (`layout_sort`) orders items from largest to smallest area.
- **Occupant load** (`occupancy_load`) estimates headcount from floor area using a built-in factor for the selected use type.
- **Floor area ratio** (`far_check`) divides gross floor area by plot area and can compare the result with a supplied limit.

---

## Folder Structure

```text
saudi-architect-master/
├── SKILL.md                            # Master router entry
├── main.py                             # Local JSON input and output via stdin/stdout
├── references/
│   ├── config.json                     # Strict mode and governance flags
│   ├── compliance.md
│   ├── operational.md
│   ├── domain_terms.json
│   └── templates/                      # Memo, gap log, punch-list, catalog
├── subskills/<id>/
│   ├── <id>.md
│   └── references/                     # Deep refs (selected modules)
├── scripts/
│   ├── dispatcher.py
│   ├── calculators.py
│   └── inject_when_to_use.py
├── evals/
│   ├── evals.json
│   └── files/
└── VERIFICATION.md

saudi-architect-master-workspace/       # Sibling — eval run outputs
└── iteration-1/
```

See the [skill package guide](saudi-architect-master/README.md) for key files and [verification prompts](saudi-architect-master/VERIFICATION.md). The root [AGENTS.md](AGENTS.md) defines activation for repository-aware agents.

---

## Example Prompts

- "Review this high-rise concept for SBC and SCD life-safety coordination risks."
- "For a Riyadh office fit-out, what triggers full Change of Occupancy instead of minor renovation approval?"
- "Check likely conflicts between façade intent and ventilation intake/exhaust requirements for a desert site."
- "Draft a Saudi-ready submission checklist for Baladiya plus SCD review."
- "Assess this MEP plant zoning strategy against spatial efficiency and maintainability targets."
- "Create an action plan to close compliance gaps before authority submission."
- "Use the calculator to aggregate GFA and show accountable vs exempt areas."

---

## Saudi Regulatory and Delivery Context

This suite is intended for KSA architectural workflows and frequently references:

- **Saudi Building Code (SBC)** families relevant to building, fire/life safety, accessibility, and energy performance
- **Saudi Civil Defence (SCD)** requirements where NOC, fire systems, and life safety approvals are in scope
- **Municipality/Baladiya and SBPS submission processes** for permits and renovation routes
- **Mostadam sustainability pathways** and project performance expectations
- **Authority-specific overlays** for major development entities (for example, giga-project governance frameworks)

Always verify the latest authority circulars, municipality interpretation, and project-specific conditions, since local jurisdiction and asset-owner requirements can override baseline assumptions.

---

## Credits

This project is a Saudi localization and expansion of the original [Skills-Architects](https://github.com/Amanbh997/Skills-Architects) framework by Abhinav Bhardwaj, adapted for KSA regulations, authority workflows, and delivery practice.

The skill package is distributed under the [MIT License](saudi-architect-master/LICENSE).
