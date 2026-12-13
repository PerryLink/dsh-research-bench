<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-zh-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-zh-light.webp" width="100%" alt="dsh-research-bench 配图：八套冻结基准数据集及其用例数与标签——citations 100 条 / 8 类、stats 30 条（10 条一致 / 20 条不一致）、claims 50 条、claims-heldout 50 条且哈希锁定；右侧是 SUMMARY.json 字段与打分契约：存在性、字段、更新通知、干净样本误报率与整案完全一致">
</picture>

# dsh-research-bench

**面向 DSH 科研插件家族的开源、合成、冻结基准。**

*数据 + 评分规则 + 打分契约 —— 不是插件。检测器的 README 只能引用由本仓库产生的数字。*

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.1`（2026-12-12）。

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## 为什么要有这个仓库

家族里的每个插件都声称能*核验*某样东西。没有测量支撑的声明就是营销，所以：

- 数据集是**合成且冻结**的（不含受版权保护的 PDF、不含个人数据、不含抓取的语料）；
- 标签来自**生成器的评分规则**，绝不来自插件的输出；
- 每个想发布准确率的插件都必须附带一个**适配器**，读取这些文件并打印混淆矩阵；
- 插件 README 中的数字必须写明数据集版本与确切命令。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-light.svg" width="100%" alt="dsh-research-bench 结构图：确定性生成器按数据集冻结 cases.jsonl 与 SUMMARY.json，validate.mjs 在 CI 中校验计数、类别、标签空间与 SUMMARY 一致性，插件适配器用用例自带的冻结数据源 fixture 打出逐用例预测与 micro 平均指标；标签来自生成器的评分规则，不一致是需要复核的发现">
</picture>

*结构：冻结 → 校验 → 打分。输入是 `cases.jsonl` 与冻结的数据源 fixture；输出是逐用例预测（`exists`、`mismatch_fields`、`update_notice`）与 micro 平均指标。标签来自生成器的评分规则，绝不来自插件；每个公开的数字都必须写明数据集版本与产生它的命令。*

## 数据集

| 数据集 | 用例数 | 状态 | 使用方 |
|---|---:|---|---|
| `data/citations` | **100** | ✅ 已冻结 | `dsh-cite-verify` |
| `data/stats` | **30** | ✅ 已冻结 | `dsh-statcheck` |
| `data/claims` | **50** | ✅ 已冻结 | `dsh-claim-check` |
| `data/images` | **100 对** | ✅ 已冻结 | `dsh-image-integrity` |
| `data/meta` | **20** | ✅ 已冻结 | `dsh-meta-analysis` |
| `data/claims-heldout` | **50** | ✅ 已冻结 | `dsh-claim-check`（独立 held-out） |
| `data/repro` | 10 | 🚧 随 `dsh-repro-audit`（W2） | `dsh-repro-audit` |
| `data/manuscripts` | **10** | ✅ 已冻结 | `dsh-manuscript-check` |
| `data/figures` | 100 对 | 🚧 随 `dsh-image-integrity`（W4） | `dsh-image-integrity` |

### `data/repro`（v0.1.0，已冻结）

10 个 recipe 夹具项目，运行时在临时目录生成（不提交 `.git`）：干净、缺 seed/lockfile、无 git、脏树、缺运行命令/env 钉，以及 3 个记录后漂移用例。级别与精确 gap 集合由 recipe 指定；插件 README 报告 level 准确率、gap P/R、漂移检出与 git 前置条件。

### `data/manuscripts`（v0.1.0，已冻结）

10 篇合成稿件、140 个条目标签（每篇 14 项结构/声明）与文档级 `missingCoreSections`。标签由生成器按构造给出，不由检测器反推；插件 README 报告条目级 present/missing P/R，并声明这是关键词检测的回归基线，不是合规审查。

### `data/claims-heldout`（v0.1.0，已冻结）

基线冻结后新写的 50 条 claim/source 对，7 段全新 source，与基线无逐字复用；哈希写入 `SUMMARY.json`，运行器发现哈希变化即拒绝运行。它是**同作者时间留出集**，不是盲测/无偏估计（作者写题前已读实现）；结果与基线分开报告。

### `data/meta`（v0.1.0，已冻结）

20 组合成元分析（153 条研究行），覆盖同质、中/高异质、零/负效应、k=2/5/10/12 与等/不等 SE。固定/随机合并值、Q、I²、τ² 由生成器中的独立闭式实现计算，不由插件反推；插件 README 报告实测最大绝对误差与限制（同 DL 模型、无缺失）。

### `data/images`（v0.1.0，已冻结）

100 对合成 64×64 PNG：25 对重复块、25 对镜像块、25 对无关、25 对仅共享平坦边框的难负例。标签由生成器给出，不由检测器反推。检测器 README 必须引用实测 precision/recall/FPR，并说明 fixture 是网格对齐且未压缩的。

### `data/claims`（v0.1.0，已冻结）

50 条 claim，分布在五个合成段落上：15 条有支撑（`verified`）、10 条转述（**按设计为 `insufficient`** —— v0.1 不做语义判断）、8 条数字错误（`disproven`）、7 条否定翻转与 5 条断章取义（`contradicted`）、5 条内容缺失（`insufficient`）。schema 见 [`schema/claim-case.schema.json`](schema/claim-case.schema.json)；规则与有效性说明见 [`rubric/CLAIMS.md`](rubric/CLAIMS.md)。

> **有效性说明。** v0.1 的 claim 用例与 `dsh-claim-check` 的规则依据同一份评分规则写成，且其中一条规则在某个 supported 用例失败后被修正。该数据集上的 1.0 数字是一个**回归基线，而不是**对真实稿件准确率的无偏估计。一个不参照实现编写的 held-out 集仍在计划中。

### `data/stats`（v0.1.0，已冻结）

30 条围绕已发表临界值构造的合成句子：10 条一致（报告的 p 正是该临界统计量所对应的概率），20 条不一致（p 错误、阈值错误、CI 与显著的 p 矛盾、`p = .000`、`p > 1`）。标签来自临界值表 —— 不是来自插件。格式见 [`schema/stat-case.schema.json`](schema/stat-case.schema.json)；规则见 [`rubric/STATS.md`](rubric/STATS.md)。

### `data/citations`（v0.1.0，已冻结）

100 条用例，分为八类，每条都带有插件本应收到的**冻结数据源响应**：

| 类别 | 用例数 | 错在哪里 |
|---|---:|---|
| `correct` | 30 | 没有错误 —— 不得被标记 |
| `wrong-author` | 20 | 第一作者被改动 / 多引了一位作者 |
| `wrong-year` | 15 | 年份相差 1 年、2 年或 10 年 |
| `wrong-doi` | 15 | 8 个无法解析的 DOI，7 个指向其他工作的 DOI |
| `retracted` | 8 | 记录带有撤稿通知 |
| `correction` | 6 | 记录带有更正通知 |
| `preprint` | 4 | arXiv 与正式发表的 DOI 一致 |
| `disagreement` | 2 | PubMed 与 Crossref 的标题不一致 |

每一个工作、DOI（`10.5555/...`）、作者与期刊都是**虚构的**。fixture 响应由生成器构造，因此这个基准测量的是插件的*检查逻辑*，而不是 Crossref 的可用性。

格式：每行一个 JSON 对象，schema 见 [`schema/citation-case.schema.json`](schema/citation-case.schema.json)。标签定义与指标契约见 [`rubric/CITATIONS.md`](rubric/CITATIONS.md)。

## 打分契约

插件适配器是插件仓库中的一个脚本，它需要完成以下步骤：

1. 读取 `cases.jsonl`（路径取自 `BENCH_DIR`，否则取 `../dsh-research-bench`）。
2. 针对用例自带的冻结数据源 fixture，运行插件自己的管线（不联网）。
3. 对每个用例产出一条预测：
   ```json
   { "exists": true, "mismatch_fields": ["title"], "update_notice": false }
   ```
4. 计算下面的指标，并写出 JSON 报告与 Markdown 表格。

### 指标（micro 平均）

| 指标 | 定义 |
|---|---|
| existence precision / recall | 预测的 `exists=false` 与标注的 `exists=false` 相对照 |
| field precision / recall / F1 | 在 `mismatch_fields` 中的 `(case, field)` 对上计算 |
| update-notice precision / recall | 在 `update_notice` 上计算 |
| clean false-positive rate | `correct` 用例中，任一字段被标记、`update_notice` 被标记，或被判为 `not_found` 的比例 |
| case exact match | 存在性**与**字段集合**与**通知标记全部一致的用例比例 |

插件 README 必须报告上述全部指标（或明确说明哪一项未报告及其原因），并写明数据集版本与产生这些数字的命令。

## 复现

![dsh-research-bench 真实运行：生成器输出 citations 100 条 / 8 类、stats 30 条（10 条一致 / 20 条不一致）、claims-heldout 冻结的 sha256、manuscripts 135 项存在 / 5 项缺失，以及 repro 的 6 个 gap 代码；随后是校验器真实的一行 validate: ok](https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是真实 stdout。上段是生成器（`npm run generate`，用 `--silent` 去掉 npm 横幅）；下段是校验器（`node scripts/validate.mjs`，用 `fold` 折行以适配终端）。两段均于 2026-11-21 复跑；重生成后 `git status` 干净。*

```sh
npm run generate        # 确定性；重写 data/citations、data/stats、data/claims 与 data/images
npm run validate        # structure + counts + categories + label space + SUMMARY agreement
```

CI 会运行这两个命令，并在重新生成会改动已提交文件时判为失败 —— 数据集无法悄悄漂移。

## 许可与来源

- 代码与数据：Apache-2.0。
- 不含第三方语料、论文 PDF、真实引用或个人信息。
- 数据源响应是按真实 API 形状构造的合成 fixture；它们**不是**从线上服务录制的，绝不能被当作关于某篇真实论文的证据。

## 限制

- 合成工作具有干净、英文、格式规整的元数据；真实文献中的转写、姓名助词、上标与期刊缩写，这个数据集都没有覆盖。
- 冻结 fixture 无法捕捉数据源一侧的格式变更；这类问题由插件自身的测试覆盖。
- 标签编码的是*本仓库*的评分规则。插件与标签不一致，是一个需要复核的发现，而不是自动等同于插件有 bug。
- 八套数据集全部冻结在 v0.1.0：citations、stats、claims、claims-heldout、images、meta、manuscripts 与 repro。
- claims v0.1 数据集是共同设计的回归基线（见上文有效性说明）；它不是 held-out 测试集。

## 版本管理

在数据集陆续加入期间保持 `0.x`。数据集版本（`dataset`、`version`、`total`）写在每个 `SUMMARY.json` 中；修改已冻结数据集的标签或用例，需要提升版本号，并在 [`CHANGELOG.md`](CHANGELOG.md) 中记录一笔。

## 能力表

| 你会问 | 它检查什么 | 它不判断什么 |
|---|---|---|
| 我想引用的准确率数字可复现吗？ | `npm run generate` 确定性地重建每个数据集，`node scripts/validate.mjs` 校验结构、用例数、类别、标签空间与 `SUMMARY.json` 是否一致；重新生成若改动已提交文件，CI 直接失败 | 不调用真实 provider、不衡量服务的可用性——夹具是合成的、只是形似真实 API，绝不能当作关于某篇真实论文的证据 |
| 检测器怎么按本基准打分？ | 打分契约：逐案预测（`exists`、`mismatch_fields`、`update_notice`）与微平均指标——存在性精确率与召回率、字段精确率／召回率／F1、更新通知精确率与召回率、干净样本误报率、整案完全一致 | 不判断检测器算法好不好、也不替它调参；标签编码的是本仓库的评分规则，检测器与标签不一致是需要复核的发现，不自动等于 bug |
| 用例稳定吗？标签会不会被悄悄改掉？ | 每个冻结数据集在 `SUMMARY.json` 里带 `dataset` / `version` / `total`；`claims-heldout` 用 sha256 锁定，哈希变了运行器拒绝执行 | 不会按需扩充或刷新数据集——改动冻结数据集的标签或用例必须升版本并写进 CHANGELOG |
| 哪些数字可以引用？ | 只能引用由本仓库产生的数字，并写明数据集版本与产生它的确切命令；验证时的保留意见也记录在案（claims v0.1 是共同设计的回归基线；held-out 集是同一作者的时间切分） | 本仓不发 npm 包、也不是插件（`private: true`），也不提供对真实稿件准确率的盲测无偏估计 |

## 兼容性

- DeepSeek Harness：`dsh-v0.3.0-rc.1`（2026-12-13 验证）
- Node 与运行时要求：见 `package.json#engines`；宿主契约见 `docs/compatibility.md`


## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
