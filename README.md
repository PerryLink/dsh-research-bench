# dsh-research-bench

English | [简体中文](README-zh.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-alpha.1` · Node `>=24.9.0 <25` · Synthetic frozen benchmark repository (`private: true`)
<!-- /automd:compat -->

## Overview

`dsh-research-bench` hosts open, synthetic, frozen benchmark datasets, JSON schemas, labeling rubrics, and scoring contracts for the PerryLink DeepSeek Harness research plugin family. Every accuracy or precision/recall figure quoted in a member plugin README must trace directly to a versioned dataset and adapter command from this repository.

## Quick Start

Regenerate, validate, and verify freeze integrity locally:

```sh
npm run check
```

Individual steps are available via `npm run generate` and `npm run validate`.

## Core Capabilities

- **Eight frozen synthetic datasets**: Covers citations (`data/citations`, 100 cases), statistics (`data/stats`, 30 cases), claims (`data/claims`, 50 cases), hash-pinned held-out claims (`data/claims-heldout`, 50 cases), images (`data/images`, 100 pairs), meta-analysis (`data/meta`, 20 analyses / 153 study rows), manuscripts (`data/manuscripts`, 10 manuscripts / 140 item labels), and reproducibility recipes (`data/repro`, 10 project fixtures).
- **Generator-owned ground truth**: Every label derives from deterministic generator rubrics (`rubric/*.md`) and closed-form calculations rather than plugin outputs.
- **CI freeze enforcement**: `npm run check` regenerates all fixtures, runs `scripts/validate.mjs` against schemas and `SUMMARY.json`, and checks `git diff --exit-code -- data/`.

## How It Works

![dsh-research-bench workflow diagram](docs/assets/dsh-research-bench-flow-v5-light.svg)

Deterministic scripts generate frozen `cases.jsonl` and `SUMMARY.json` artifacts per dataset; `scripts/validate.mjs` checks counts, categories, label spaces, and hash pins in CI; each consumer plugin runs its own benchmark adapter against the frozen fixtures to produce auditable confusion matrices and micro-averaged metrics.

## Commands, Tools & UI

- `npm run generate` — Runs all eight deterministic dataset generator scripts under `scripts/`.
- `npm run validate` — Validates dataset schemas, label spaces, case counts, and `SUMMARY.json` hashes.
- `npm run check` — Executes full generation, validation, and git freeze verification.

## Configuration

See [docs/configuration.md](docs/configuration.md) for the dataset inventory, validation commands, and schema/rubric locations. Additional dataset provenance is documented in [DATASET-CARD.md](DATASET-CARD.md).

## Security Boundaries, Permissions & Known Limitations

- **Synthetic fixtures only**: Contains zero copyrighted PDFs, zero personal data, and zero scraped corpora; all DOIs (`10.5555/...`), authors, and figures are fictional.
- **Validity caveats**: `data/claims` and `data/claims-heldout` are regression baselines (same-author time-split), not blind real-manuscript accuracy estimates; `data/images` uses grid-aligned uncompressed 64×64 PNG pairs.
- **Not a runtime plugin**: Marked `"private": true` and consumed as a local benchmark fixture repository by plugin test suites.

## Compatibility

- **Node.js**: `>=24.9.0 <25` (ESM only).
- **Target DSH plugin family**: `>=0.4.0-alpha.1 <0.5.0-0` (verified on `dsh-v0.4.0-alpha.1`).

## Extensions & Advanced Usage

- Consumer plugins invoke these frozen datasets via dedicated scripts such as `pnpm run bench:meta` (`dsh-meta-analysis`) or `pnpm run bench:repro` (`dsh-repro-audit`).
- When adding a new benchmark suite, register its generator in `package.json`, add a JSON schema under `schema/`, and document the labeling rubric under `rubric/`.

## FAQ

- **Can I install `dsh-research-bench` via `dsh plugin add`?** No. It is a benchmark dataset and scoring contract repository (`private: true`), not a DSH runtime plugin.
- **Why does `data/claims-heldout` pin a hash in `SUMMARY.json`?** To guarantee the held-out regression set has not been altered silently; runners refuse to execute if the hash changes.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
npm run check
```

Licensed under [Apache-2.0](LICENSE). Security policy in [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
