# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.12] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.11] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.10] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

- Compatibility: accept DeepSeek Harness 0.3.x in `engines.dsh` (`<0.3.0` widened to `<0.4.0-0`); 0.2.x support unchanged.

### Fixed

- Docs: all five READMEs now carry the "current version" line under the title (`0.1.9`, matching `package.json`). No code/API change.

## [0.1.9] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).

## [0.1.8] - 2026-12-13

### Changed

- README: add a capability table (`## 能力表` / `## Capability table` / `## Tabla de capacidades` / `## Tabela de capacidades` / `## क्षमता तालिका`) in all five languages — reproducible datasets and the validation gate, the scoring contract and metrics, frozen versioned cases, and the numbers this repository allows to be quoted together with their caveats. No data/code change.

## [0.1.7] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.6] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.5] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.2] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

- Packaging: version 0.1.1 metadata refresh (author, version); data unchanged.

### Fixed

- CI now regenerates citations, stats and claims before the drift check (it
  previously regenerated only citations, so stats/claims drift was invisible).
- `scripts/validate.mjs` now requires all three frozen datasets, validates
  counts, categories, fields, SUMMARY totals/count maps and the claim
  category→verdict rule; a missing dataset fails instead of passing as zero.
- DATASET-CARD/README no longer claim stats is planned or that only citations
  are frozen; they record that claims v0.1 is a co-designed regression
  baseline, not an unbiased held-out set.

## [0.1.0] - 2026-11-08

### Added

- `data/citations` v0.1.0: 100 synthetic cases across 8 categories, each with
  frozen Crossref/PubMed/arXiv provider responses; generator, JSON Schema,
  rubric, deterministic regeneration and a validator.
- Scoring contract (existence, field, update-notice, clean FPR, exact match)
  that plugin adapters implement.
- CI check that regeneration does not change committed data.

- `data/stats` v0.1.0: 30 synthetic sentences around published critical values
  (10 consistent, 20 inconsistent) with labels from the critical-value tables;
  generator, schema, rubric and validator coverage.
- `data/claims` v0.1.0: 50 labelled claim/source pairs across six construction
  categories; generator, schema, rubric and validator coverage. The set is a
  co-designed regression baseline (see the rubric's validity caveat).

### Notes

- All works/DOIs/venues are fictional; provider responses are constructed
  fixtures, not recordings.
- Remaining datasets (repro, manuscripts, figures) ship with their consumer
  plugins.
