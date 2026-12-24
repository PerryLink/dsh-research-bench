# dsh-research-bench

[English](README.md) | [简体中文](README-zh.md) | Português

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-alpha.1` · Node `>=24.9.0 <25` · Synthetic frozen benchmark repository (`private: true`)
<!-- /automd:compat -->

## Visão geral

`dsh-research-bench` hospeda conjuntos de dados de benchmark abertos, sintéticos e congelados, esquemas JSON, rubricas de rotulagem e contratos de pontuação para a família de plugins de pesquisa PerryLink para DeepSeek Harness. Todo número de acurácia ou precisão/revocação citado no README de um plugin membro deve rastrear diretamente para um conjunto de dados versionado e um comando de adaptador deste repositório.

## Início rápido

Regenere, valide e verifique a integridade do congelamento localmente:

```sh
npm run check
```

Etapas individuais estão disponíveis via `npm run generate` e `npm run validate`.

## Recursos principais

- **Oito conjuntos de dados sintéticos congelados**: Cobre citações (`data/citations`, 100 casos), estatísticas (`data/stats`, 30 casos), afirmações (`data/claims`, 50 casos), afirmações reservadas com hash fixado (`data/claims-heldout`, 50 casos), imagens (`data/images`, 100 pares), meta-análise (`data/meta`, 20 análises / 153 linhas de estudos), manuscritos (`data/manuscripts`, 10 manuscritos / 140 rótulos de itens) e receitas de reprodutibilidade (`data/repro`, 10 fixtures de projeto).
- **Verdade-base de propriedade do gerador**: Cada rótulo deriva de rubricas determinísticas do gerador (`rubric/*.md`) e cálculos em forma fechada em vez de saídas de plugins.
- **Imposição de congelamento em CI**: `npm run check` regenera todos os fixtures, executa `scripts/validate.mjs` contra esquemas e `SUMMARY.json` e verifica `git diff --exit-code -- data/`.

## Como funciona

![dsh-research-bench workflow diagram](docs/assets/dsh-research-bench-flow-v5-light.svg)

Scripts determinísticos geram artefatos congelados `cases.jsonl` e `SUMMARY.json` por conjunto de dados; `scripts/validate.mjs` verifica contagens, categorias, espaços de rótulos e pinos de hash em CI; cada plugin consumidor executa seu próprio adaptador de benchmark contra os fixtures congelados para produzir matrizes de confusão auditáveis e métricas com média micro.

## Comandos, ferramentas e interface

- `npm run generate` — Executa todos os oito scripts geradores determinísticos de conjuntos de dados em `scripts/`.
- `npm run validate` — Valida esquemas de conjuntos de dados, espaços de rótulos, contagens de casos e hashes de `SUMMARY.json`.
- `npm run check` — Executa geração completa, validação e verificação de congelamento no git.

## Configuração

Consulte [docs/configuration.md](docs/configuration.md) para o inventário de conjuntos de dados, comandos de validação e locais de esquemas/rubricas. A proveniência adicional dos conjuntos de dados está documentada em [DATASET-CARD.md](DATASET-CARD.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente fixtures sintéticos**: Contém zero PDFs protegidos por direitos autorais, zero dados pessoais e zero corpora coletados; todos os DOIs (`10.5555/...`), autores e figuras são fictícios.
- **Ressalvas de validade**: `data/claims` e `data/claims-heldout` são linhas de base de regressão (divisão temporal do mesmo autor), não estimativas cegas de acurácia em manuscritos reais; `data/images` usa pares PNG 64×64 sem compressão alinhados em grade.
- **Não é um plugin de execução**: Marcado como `"private": true` e consumido como repositório local de fixtures de benchmark pelas suítes de teste dos plugins.

## Compatibilidade

- **Node.js**: `>=24.9.0 <25` (somente ESM).
- **Família de plugins DSH de destino**: `>=0.4.0-alpha.1 <0.5.0-0` (verificado em `dsh-v0.4.0-alpha.1`).

## Extensões e uso avançado

- Plugins consumidores invocam esses conjuntos de dados congelados por meio de scripts dedicados como `pnpm run bench:meta` (`dsh-meta-analysis`) ou `pnpm run bench:repro` (`dsh-repro-audit`).
- Ao adicionar uma nova suíte de benchmark, registre seu gerador em `package.json`, adicione um esquema JSON em `schema/` e documente a rubrica de rotulagem em `rubric/`.

## Perguntas frequentes

- **Posso instalar `dsh-research-bench` via `dsh plugin add`?** Não. É um repositório de conjuntos de dados de benchmark e contratos de pontuação (`private: true`), não um plugin de execução do DSH.
- **Por que `data/claims-heldout` fixa um hash em `SUMMARY.json`?** Para garantir que o conjunto de regressão reservado não foi alterado silenciosamente; os executores recusam executar se o hash mudar.

## Ecossistema e interoperabilidade

Parte da família de plugins PerryLink para DeepSeek Harness. Navegue pelo catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
npm run check
```

Licenciado sob [Apache-2.0](LICENSE). Política de segurança em [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
