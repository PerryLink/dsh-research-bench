<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-light.webp" width="100%" alt="dsh-research-bench: eight frozen benchmark datasets with their case counts and labels — citations 100 in 8 categories, stats 30 with 10 consistent and 20 inconsistent cases, claims 50, claims-heldout 50 hash-pinned — plus the SUMMARY.json fields and the scoring contract on the right: existence, field, update-notice, clean false-positive rate and exact match">
</picture>

# dsh-research-bench

**Open, synthetic, frozen benchmarks for the DSH research plugin family.**

*Data + rubric + a scoring contract — not a plugin. A detector's README may only quote numbers produced by this repository.*

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Why this exists

Every plugin in the family claims to *verify* something. A claim without a measurement is marketing, so:

- the datasets are **synthetic and frozen** (no copyrighted PDFs, no personal data, no scraped corpora);
- the labels come from a **generator's rubric**, never from a plugin's output;
- every plugin that wants to publish accuracy must ship an **adapter** that reads these files and prints a confusion matrix;
- numbers in a plugin README must name the dataset version and the exact command.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-light.svg" width="100%" alt="dsh-research-bench structure: the deterministic generator freezes cases.jsonl and SUMMARY.json per dataset, validate.mjs checks counts, categories, label space and SUMMARY agreement in CI, and a plugin adapter scores each case from its frozen provider fixtures into a per-case prediction and micro-averaged metrics; labels come from the generator rubric and a disagreement is a finding to review">
</picture>

*Structure: freeze → validate → score. `cases.jsonl` and frozen provider fixtures go in; a per-case prediction (`exists`, `mismatch_fields`, `update_notice`) and micro-averaged metrics come out. Labels come from the generator's rubric, never from a plugin, and every published number must name its dataset version and the command that produced it.*

## Datasets

| Dataset | Cases | Status | Consumer |
|---|---:|---|---|
| `data/citations` | **100** | ✅ frozen | `dsh-cite-verify` |
| `data/stats` | **30** | ✅ frozen | `dsh-statcheck` |
| `data/claims` | **50** | ✅ frozen | `dsh-claim-check` |
| `data/images` | **100 pairs** | ✅ frozen | `dsh-image-integrity` |
| `data/meta` | **20** | ✅ frozen | `dsh-meta-analysis` |
| `data/claims-heldout` | **50** | ✅ frozen | `dsh-claim-check` (separate held-out set) |
| `data/repro` | 10 | 🚧 with `dsh-repro-audit` (W2) | `dsh-repro-audit` |
| `data/manuscripts` | **10** | ✅ frozen | `dsh-manuscript-check` |
| `data/figures` | 100 pairs | 🚧 with `dsh-image-integrity` (W4) | `dsh-image-integrity` |

### `data/repro` (v0.1.0, frozen)

10 recipe-based project fixtures materialised in a temporary directory (no `.git` committed): clean, missing seed/lockfile, no git, dirty tree, missing run command/environment pin, and three post-manifest drift cases. Levels and exact gap sets are assigned by the recipe; the plugin README reports level accuracy, gap precision/recall, drift detection and the git prerequisite.

### `data/manuscripts` (v0.1.0, frozen)

10 synthetic manuscripts with 140 item labels (14 structure/declaration items each) and document-level `missingCoreSections`. Labels are assigned by construction in the generator, not by the detector. The plugin README reports item-level present/missing precision/recall and states that this is a keyword-detection regression baseline, not a compliance audit.

### `data/claims-heldout` (v0.1.0, frozen)

50 new claim/source pairs written after the baseline was frozen, with 7 new synthetic sources and no verbatim reuse. The file is hash-pinned in `SUMMARY.json`, and the runner refuses to run if the hash changed. It is a **same-author time-split**, not a blind or unbiased estimate: the author read the implementation before writing the cases. Results are reported separately from the baseline.

### `data/meta` (v0.1.0, frozen)

20 synthetic meta-analyses (153 study rows) spanning homogeneous, medium/high heterogeneity, zero/negative effects, k=2/5/10/12 and equal/unequal SEs. The expected fixed/random estimates, Q, I² and τ² are computed by an independent closed-form implementation in the generator, not by the plugin; the plugin README reports the measured maximum absolute error and the limits (same DL model, no missingness).

### `data/images` (v0.1.0, frozen)

100 synthetic 64×64 PNG pairs: 25 duplicated-block, 25 mirrored-block, 25 unrelated and 25 hard-negative pairs sharing only flat borders. Labels come from the generator, never from the detector. The detector's own README must quote the measured precision/recall and FPR, and must state that the fixtures are grid-aligned and uncompressed.

### `data/claims` (v0.1.0, frozen)

50 claims over five synthetic paragraphs: 15 supported (`verified`), 10
paraphrases (**`insufficient` by design** — v0.1 does not do semantics), 8
number-wrong (`disproven`), 7 negation-flips and 5 quote-mines (`contradicted`),
5 absent-content (`insufficient`). Schema:
[`schema/claim-case.schema.json`](schema/claim-case.schema.json); rules and the
validity caveat: [`rubric/CLAIMS.md`](rubric/CLAIMS.md).

> **Validity caveat.** The v0.1 claim cases were written from the same rubric as
> `dsh-claim-check`'s rules and one rule was corrected after a supported case
> failed. The 1.0 numbers on this set are a **regression baseline, not an
> unbiased estimate** of real-manuscript accuracy. A held-out set authored
> without reference to the implementation is still planned.

### `data/stats` (v0.1.0, frozen)

30 synthetic sentences around published critical values: 10 consistent (the
reported p is the probability that the reported critical statistic corresponds
to) and 20 inconsistent (wrong p, wrong threshold, CI contradicts a significant
p, `p = .000`, `p > 1`). Labels come from the critical-value tables — not from
the plugin. Format: [`schema/stat-case.schema.json`](schema/stat-case.schema.json);
rules: [`rubric/STATS.md`](rubric/STATS.md).

### `data/citations` (v0.1.0, frozen)

100 cases, eight categories, each with the **frozen provider responses** the plugin would have received:

| Category | Cases | What is wrong |
|---|---:|---|
| `correct` | 30 | nothing — must not be flagged |
| `wrong-author` | 20 | first author altered / extra author cited |
| `wrong-year` | 15 | year off by 1, 2 or 10 years |
| `wrong-doi` | 15 | 8 unresolvable DOIs, 7 DOIs pointing at a different work |
| `retracted` | 8 | the record carries a retraction notice |
| `correction` | 6 | the record carries a correction notice |
| `preprint` | 4 | arXiv + published DOI agree |
| `disagreement` | 2 | PubMed and Crossref titles disagree |

Every work, DOI (`10.5555/...`), author and venue is **fictional**. The fixture responses are constructed by the generator, so the benchmark measures a plugin's *checking logic*, not the availability of Crossref.

Format: one JSON object per line, schema in [`schema/citation-case.schema.json`](schema/citation-case.schema.json). See [`rubric/CITATIONS.md`](rubric/CITATIONS.md) for label definitions and the metric contract.

## Scoring contract

A plugin adapter is a script in the plugin repository that:

1. Reads `cases.jsonl` (path from `BENCH_DIR`, else `../dsh-research-bench`).
2. Runs the plugin's own pipeline against the case's frozen provider fixtures (no network).
3. Produces, per case, a prediction:
   ```json
   { "exists": true, "mismatch_fields": ["title"], "update_notice": false }
   ```
4. Computes the metrics below and writes a JSON report plus a Markdown table.

### Metrics (micro-averaged)

| Metric | Definition |
|---|---|
| existence precision / recall | predicted `exists=false` vs labelled `exists=false` |
| field precision / recall / F1 | over `(case, field)` pairs in `mismatch_fields` |
| update-notice precision / recall | over `update_notice` |
| clean false-positive rate | share of `correct` cases with any flagged field, `update_notice`, or a `not_found` verdict |
| case exact match | share of cases where existence **and** the field set **and** the notice flag all match |

A plugin README must report all of the above (or explicitly state which it does not report and why), with the dataset version and the command that produced them.

## Reproduce

![dsh-research-bench: a real generator run — citations 100 cases in 8 categories, stats 30 with 10 consistent and 20 inconsistent verdicts, the frozen claims-heldout sha256, manuscripts 135 present / 5 missing labels, and six repro gap codes — followed by the validator's real exit-0 line](https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: real stdout. Top, the generator (`npm run generate`, run with `--silent` to drop npm's banner); bottom, the validator (`node scripts/validate.mjs`), wrapped with `fold` for the terminal. Both re-run 2026-11-21; regeneration left `git status` clean.*

```sh
npm run generate        # deterministic; rewrites data/citations, data/stats, data/claims, data/claims-heldout, data/images, data/meta, data/manuscripts and data/repro
npm run validate        # structure + counts + categories + label space + SUMMARY agreement
```

CI runs both and fails if regeneration changes a committed file — the dataset cannot silently drift.

## Licensing and provenance

- Code and data: Apache-2.0.
- No third-party corpus, no paper PDFs, no real citations, no personal data.
- Provider responses are synthetic fixtures shaped like the real APIs; they are **not** recorded from the live services and must never be presented as evidence about a real paper.

## Limitations

- Synthetic works have clean, English, well-formed metadata; real bibliographies contain transliteration, name particles, superscripts and venue abbreviations that this set does not exercise.
- Frozen fixtures cannot catch provider-side format changes; those are covered by the plugins' own tests.
- The labels encode the rubric of *this* repository. A disagreement between a plugin and a label is a finding to review, not automatically a plugin bug.
- All eight datasets are frozen at v0.1.0: citations, stats, claims, claims-heldout, images, meta, manuscripts and repro.
- The claims v0.1 set is a co-designed regression baseline (see the caveat above); it is not a held-out test set.

## Versioning

`0.x` while datasets are being added. A dataset version (`dataset`, `version`, `total`) lives in each `SUMMARY.json`; changing labels or cases for a frozen dataset requires a version bump and a note in [`CHANGELOG.md`](CHANGELOG.md).

## Capability table

| You ask | What it checks | What it does not judge |
|---|---|---|
| Can I cite these accuracy numbers as reproducible? | `npm run generate` rebuilds every dataset deterministically and `node scripts/validate.mjs` checks structure, counts, categories, label space and `SUMMARY.json` agreement; CI fails if regenerating changes a committed file | It does not call a live provider or measure service availability — the fixtures are synthetic, shaped like the real APIs, and must never be presented as evidence about a real paper |
| How is a detector scored against the family? | The scoring contract: a per-case prediction (`exists`, `mismatch_fields`, `update_notice`) and micro-averaged metrics — existence precision/recall, field precision/recall/F1, update-notice precision/recall, clean false-positive rate, case exact match | It does not judge whether a detector's algorithm is good or tune it; the labels encode this repository's rubric, so a disagreement is a finding to review, not automatically a bug |
| How stable are the cases, and can labels change silently? | Each frozen dataset carries `dataset` / `version` / `total` in `SUMMARY.json`; `claims-heldout` is sha256 hash-pinned and its runner refuses to run when the hash changed | It does not expand or refresh the sets on demand — changing labels or cases for a frozen dataset requires a version bump and a CHANGELOG note |
| Which numbers am I allowed to quote? | Only numbers produced by this repository, naming the dataset version and the exact command; the caveats are recorded (claims v0.1 is a co-designed regression baseline; the held-out set is a same-author time split) | It does not publish an npm package and is not a plugin (`private: true`), and it does not provide a blind, unbiased estimate of real-manuscript accuracy |

## Compatibility

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verified 2026-12-13)
- Node and runtime requirements: see `package.json#engines`; host contract in `docs/compatibility.md`


## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
