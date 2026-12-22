# Dataset & Scoring Contract Reference (`dsh-research-bench`)

## Frozen Datasets

| Dataset | Cases | Status | Consumer Plugin |
|---|---:|---|---|
| `data/citations` | 100 | Frozen | `dsh-cite-verify` |
| `data/stats` | 30 | Frozen | `dsh-statcheck` |
| `data/claims` | 50 | Frozen | `dsh-claim-verify` |
| `data/claims-heldout` | 50 | Frozen (hash-pinned) | `dsh-claim-verify` |
| `data/images` | 100 pairs | Frozen | `dsh-image-integrity` |
| `data/meta` | 20 (153 rows) | Frozen | `dsh-meta-analysis` |
| `data/manuscripts` | 10 (140 labels) | Frozen | `dsh-manuscript-check` |
| `data/repro` | 10 recipes | Frozen | `dsh-repro-audit` |

## Validation Scripts

| Command | Purpose |
|---|---|
| `npm run generate` | Deterministically regenerates all synthetic benchmark datasets from scripts. |
| `npm run validate` | Validates JSONL case counts, label spaces, schema conformance, and `SUMMARY.json` hashes. |
| `npm run check` | Runs full generation, validation, and `git diff --exit-code -- data/` freeze verification. |

## Schema & Rubric Files

- JSON Schemas live under `schema/` (e.g. `citation-case.schema.json`, `claim-case.schema.json`, `stat-case.schema.json`).
- Labeling rubrics and validity caveats live under `rubric/` (`CITATIONS.md`, `CLAIMS.md`, `STATS.md`, etc.) and `DATASET-CARD.md`.
