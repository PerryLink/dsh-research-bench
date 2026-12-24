# dsh-research-bench

[English](README.md) | 简体中文

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
已验证于 DeepSeek Harness `dsh-v0.4.0-alpha.1` · Node `>=24.9.0 <25` · 合成冻结基准数据集仓库（`private: true`）
<!-- /automd:compat -->

## 简介

`dsh-research-bench` 为 PerryLink DeepSeek Harness 科研插件家族提供开源、合成且冻结的基准数据集、JSON Schema、标注规范与评分契约。各核验插件在 README 中引用的准确率、精确率或召回率指标，均须对应本仓库带版本号的数据集与可复现评测命令。

## 快速上手

在本地重新生成、校验并验证冻结一致性：

```sh
npm run check
```

也可分别运行 `npm run generate` 与 `npm run validate` 执行单步检查。

## 核心能力

- **八套冻结合成数据集**：覆盖引文核验（`data/citations`，100 例）、统计一致性（`data/stats`，30 例）、断言支持（`data/claims`，50 例）、哈希锁定留出集（`data/claims-heldout`，50 例）、图像复用（`data/images`，100 对）、元分析（`data/meta`，20 组 / 153 行）、手稿检查（`data/manuscripts`，10 篇 / 140 项）与可复现审计（`data/repro`，10 个配方）。
- **生成器独立真值**：所有标签均由确定性生成器规范（`rubric/*.md`）与闭式公式产出，完全独立于插件实现。
- **CI 冻结门禁**：`npm run check` 自动重新生成全部样例、通过 `scripts/validate.mjs` 校验 Schema 与 `SUMMARY.json`，并执行 `git diff --exit-code -- data/` 确保数据未被静默篡改。

## 工作原理

![dsh-research-bench 工作流程图](docs/assets/dsh-research-bench-flow-v5-light.svg)

确定性脚本为每个数据集生成冻结的 `cases.jsonl` 与 `SUMMARY.json`；`scripts/validate.mjs` 在 CI 中校验数量、分类、标签空间与哈希锁定；各消费插件通过各自的基准适配器读取冻结样例并输出可核查的混淆矩阵与微平均指标。

## 命令、工具与界面

- `npm run generate` — 依次运行 `scripts/` 下的全部确定性数据集生成脚本。
- `npm run validate` — 校验所有数据集的 Schema、标签空间、样例计数与 `SUMMARY.json` 哈希。
- `npm run check` — 执行完整生成、校验与 Git 冻结差异检查。

## 配置

完整数据集清单、校验命令与 Schema/规范路径见 [docs/configuration.md](docs/configuration.md)，更多数据来源说明见 [DATASET-CARD.md](DATASET-CARD.md)。

## 安全边界、权限与已知限制

- **纯合成数据**：不含任何受版权保护的 PDF、个人隐私数据或网页抓取语料；所有 DOI（`10.5555/...`）、作者与图像均为虚构样例。
- **效度说明**：`data/claims` 与 `data/claims-heldout` 为回归基线（同作者时间切分），并非盲评真实手稿的无偏估计；`data/images` 为网格对齐的未压缩 64×64 PNG 样本对。
- **非运行时插件**：仓库标记为 `"private": true`，仅供科研插件测试套件作为本地基准数据仓库使用。

## 兼容性

- **Node.js**：`>=24.9.0 <25`（仅 ESM）。
- **对应 DSH 插件家族**：`>=0.4.0-alpha.1 <0.5.0-0`（已验证于 `dsh-v0.4.0-alpha.1`）。

## 扩展与进阶

- 各消费插件通过专用脚本对接本仓库（例如 `dsh-meta-analysis` 的 `pnpm run bench:meta`、`dsh-repro-audit` 的 `pnpm run bench:repro`）。
- 新增基准套件时，请在 `package.json` 注册生成脚本、在 `schema/` 添加 JSON Schema，并在 `rubric/` 记录标注规范。

## FAQ

- **可以通过 `dsh plugin add` 安装 `dsh-research-bench` 吗？** 不可以，它是基准数据与评分契约仓库（`private: true`），不是 DSH 运行时插件。
- **为什么 `data/claims-heldout` 在 `SUMMARY.json` 中锁定了文件哈希？** 为了保证留出回归集未被意外修改，评测运行器在哈希不一致时会拒绝执行。

## 生态与互操作

属于 PerryLink DeepSeek Harness 插件家族。完整插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
npm run check
```

基于 [Apache-2.0](LICENSE) 许可发布，安全策略见 [SECURITY.md](SECURITY.md)。

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
