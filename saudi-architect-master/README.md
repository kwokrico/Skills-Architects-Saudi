# Saudi Architect Master Suite

Tier 2 professional skill package for KSA architectural practice (GUIDELINE canonical layout).

## Contents

| Path | Purpose |
|------|---------|
| `SKILL.md` | Master router, workflow, routing table |
| `references/config.json` | Strict mode and governance flags |
| `references/compliance.md` | Compliance halts and advisory boundaries |
| `references/operational.md` | SOP, platform mapping, artifact naming |
| `references/domain_terms.json` | KSA acronyms |
| `references/templates/` | Deliverables catalog (T-01–T-24), stage gate, tender route, OP matrix, look-ahead |
| `subskills/` | 43 domain modules (`<id>/<id>.md`) |
| `scripts/dispatcher.py` | `load_saudi_sub_skill`, `run_saudi_calculator` logic |
| `scripts/calculators.py` | Proxy calculators (not AHJ sign-off) |
| `main.py` | Local dispatcher that reads and writes JSON via stdin/stdout |
| `evals/evals.json` | Eval test cases |
| `VERIFICATION.md` | Golden test prompts |

## Quick start

See the [repository quick start](../README.md#quick-start) for Claude Code invocation, Claude Desktop packaging, and a local dispatcher check. Keep `SKILL.md`, `subskills/`, `references/`, `scripts/`, and `main.py` together.

## Routing

- **42 modules** are routable via `load_saudi_sub_skill`.
- **`sa-architect-foundations`** is auto-activate persona/discovery only (not in dispatcher).

Use the [routing decision tree](SKILL.md#3-routing-decision-tree) to find the right module and the [example prompts](../README.md#example-prompts) to try it.

## Eval workspace

Eval run outputs live in sibling [`saudi-architect-master-workspace/`](../saudi-architect-master-workspace/) (not inside this skill folder).
