<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-light.webp" width="100%" alt="dsh-research-bench: oito conjuntos de benchmark congelados com suas contagens de casos e rótulos — citations 100 em 8 categorias, stats 30 com 10 casos consistentes e 20 inconsistentes, claims 50, claims-heldout 50 fixado por hash — mais os campos de SUMMARY.json e o contrato de pontuação à direita: existência, campos, aviso de atualização, taxa de falsos positivos limpa e correspondência exata">
</picture>

# dsh-research-bench

**Benchmarks abertos, sintéticos e congelados para a família de plugins de pesquisa do DSH.**

*Dados + rubrica + um contrato de pontuação — não é um plugin. O README de um detector só pode citar números produzidos por este repositório.*

Última verificação: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Por que isto existe

Cada plugin da família afirma *verificar* algo. Uma afirmação sem medição é marketing, então:

- os conjuntos de dados são **sintéticos e congelados** (sem PDFs protegidos por direitos autorais, sem dados pessoais, sem corpus raspados);
- os rótulos vêm da **rubrica do gerador**, nunca da saída de um plugin;
- todo plugin que queira publicar acurácia precisa incluir um **adaptador** que leia esses arquivos e imprima uma matriz de confusão;
- os números no README de um plugin devem indicar a versão do conjunto de dados e o comando exato.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-light.svg" width="100%" alt="dsh-research-bench estrutura: o gerador determinístico congela cases.jsonl e SUMMARY.json por conjunto, validate.mjs verifica contagens, categorias, espaço de rótulos e concordância com o SUMMARY no CI, e um adaptador de plugin pontua cada caso a partir de seus fixtures de provedor congelados, gerando uma previsão por caso e métricas de média micro; os rótulos vêm da rubrica do gerador e uma divergência é um achado a revisar">
</picture>

*Estrutura: congelar → validar → pontuar. Entram `cases.jsonl` e os fixtures de provedor congelados; saem uma previsão por caso (`exists`, `mismatch_fields`, `update_notice`) e métricas de média micro. Os rótulos vêm da rubrica do gerador, nunca de um plugin, e todo número publicado deve indicar a versão do conjunto de dados e o comando que o produziu.*

## Conjuntos de dados

| Conjunto | Casos | Estado | Consumidor |
|---|---:|---|---|
| `data/citations` | **100** | ✅ congelado | `dsh-cite-verify` |
| `data/stats` | **30** | ✅ congelado | `dsh-statcheck` |
| `data/claims` | **50** | ✅ congelado | `dsh-claim-check` |
| `data/images` | **100 pares** | ✅ congelado | `dsh-image-integrity` |
| `data/meta` | **20** | ✅ congelado | `dsh-meta-analysis` |
| `data/claims-heldout` | **50** | ✅ congelado | `dsh-claim-check` (conjunto de retenção separado) |
| `data/repro` | 10 | 🚧 com `dsh-repro-audit` (W2) | `dsh-repro-audit` |
| `data/manuscripts` | **10** | ✅ congelado | `dsh-manuscript-check` |
| `data/figures` | 100 pares | 🚧 com `dsh-image-integrity` (W4) | `dsh-image-integrity` |

### `data/repro` (v0.1.0, congelado)

Dez fixtures de projeto baseados em receitas, materializados em um diretório temporário (sem `.git` confirmado): limpo, sem seed/lockfile, sem git, árvore suja, sem comando de execução/fixação de ambiente, e três casos de deriva posteriores ao manifesto. Os níveis e os conjuntos exatos de gaps são atribuídos pela receita; o README do plugin reporta acurácia de nível, precision/recall de gaps, detecção de deriva e o pré-requisito de git.

### `data/manuscripts` (v0.1.0, congelado)

Dez manuscritos sintéticos com 140 rótulos de item (14 itens de estrutura/declaração cada) e `missingCoreSections` no nível do documento. Os rótulos são atribuídos por construção no gerador, não pelo detector. O README do plugin reporta precision/recall de `present`/`missing` no nível do item e declara que isto é uma base de regressão de detecção por palavras-chave, não uma auditoria de conformidade.

### `data/claims-heldout` (v0.1.0, congelado)

50 pares claim/source novos escritos depois de congelar a base, com 7 fontes sintéticas novas e sem reutilização literal. O arquivo é fixado por hash em `SUMMARY.json`, e o runner se recusa a executar se o hash mudou. É um **time-split do mesmo autor**, não uma estimativa cega ou não enviesada: o autor leu a implementação antes de escrever os casos. Os resultados são reportados separadamente da base.

### `data/meta` (v0.1.0, congelado)

20 metanálises sintéticas (153 linhas de estudo) cobrindo homogeneidade, heterogeneidade média/alta, efeitos zero/negativos, k=2/5/10/12 e SEs iguais/desiguais. As estimativas esperadas fixas/aleatórias, Q, I² e τ² são calculadas por uma implementação fechada independente no gerador, não pelo plugin; o README do plugin reporta o erro absoluto máximo medido e os limites (mesmo modelo DL, sem dados faltantes).

### `data/images` (v0.1.0, congelado)

100 pares de PNG sintéticos de 64×64: 25 pares de blocos duplicados, 25 de blocos espelhados, 25 não relacionados e 25 negativos difíceis que compartilham apenas bordas planas. Os rótulos vêm do gerador, nunca do detector. O README do próprio detector deve citar a precision/recall e a FPR medidas, e deve declarar que os fixtures são alinhados à grade e não comprimidos.

### `data/claims` (v0.1.0, congelado)

50 afirmações sobre cinco parágrafos sintéticos: 15 sustentadas (`verified`), 10
paráfrases (**`insufficient` por design** — v0.1 não faz semântica), 8 com
números errados (`disproven`), 7 com negação invertida e 5 com citações enviesadas (`contradicted`),
5 com conteúdo ausente (`insufficient`). Esquema:
[`schema/claim-case.schema.json`](schema/claim-case.schema.json); regras e a
ressalva de validade: [`rubric/CLAIMS.md`](rubric/CLAIMS.md).

> **Ressalva de validade.** Os casos de claim v0.1 foram escritos com a mesma rubrica das
> regras do `dsh-claim-check` e uma regra foi corrigida depois que um caso supported falhou.
> Os números 1.0 deste conjunto são uma **base de regressão, não uma estimativa não enviesada**
> da acurácia em manuscritos reais. Um conjunto de retenção escrito sem referência à
> implementação ainda está planejado.

### `data/stats` (v0.1.0, congelado)

30 frases sintéticas em torno de valores críticos publicados: 10 consistentes (o p
reportado é a probabilidade à qual o estatístico crítico reportado corresponde)
e 20 inconsistentes (p errado, limiar errado, CI que contradiz um p
significativo, `p = .000`, `p > 1`). Os rótulos vêm das tabelas de valores críticos — não do
plugin. Formato: [`schema/stat-case.schema.json`](schema/stat-case.schema.json);
regras: [`rubric/STATS.md`](rubric/STATS.md).

### `data/citations` (v0.1.0, congelado)

100 casos, oito categorias, cada um com as **respostas de provedor congeladas** que o plugin teria recebido:

| Categoria | Casos | O que está errado |
|---|---:|---|
| `correct` | 30 | nada — não deve ser sinalizado |
| `wrong-author` | 20 | primeiro autor alterado / autor extra citado |
| `wrong-year` | 15 | ano desviado em 1, 2 ou 10 anos |
| `wrong-doi` | 15 | 8 DOIs não resolvíveis, 7 DOIs apontando para outro trabalho |
| `retracted` | 8 | o registro carrega um aviso de retratação |
| `correction` | 6 | o registro carrega um aviso de correção |
| `preprint` | 4 | arXiv e o DOI publicado concordam |
| `disagreement` | 2 | os títulos do PubMed e do Crossref discordam |

Cada trabalho, DOI (`10.5555/...`), autor e venue é **fictício**. As respostas fixture são construídas pelo gerador, então o benchmark mede a *lógica de checagem* de um plugin, não a disponibilidade do Crossref.

Formato: um objeto JSON por linha, esquema em [`schema/citation-case.schema.json`](schema/citation-case.schema.json). Veja [`rubric/CITATIONS.md`](rubric/CITATIONS.md) para as definições de rótulos e o contrato de métricas.

## Contrato de pontuação

Um adaptador de plugin é um script no repositório do plugin que:

1. Lê `cases.jsonl` (caminho de `BENCH_DIR`, senão `../dsh-research-bench`).
2. Executa o pipeline do próprio plugin contra os fixtures de provedor congelados do caso (sem rede).
3. Produz, por caso, uma previsão:
   ```json
   { "exists": true, "mismatch_fields": ["title"], "update_notice": false }
   ```
4. Calcula as métricas abaixo e escreve um relatório JSON mais uma tabela Markdown.

### Métricas (média micro)

| Métrica | Definição |
|---|---|
| existence precision / recall | previsão `exists=false` contra o rótulo `exists=false` |
| field precision / recall / F1 | sobre pares `(case, field)` em `mismatch_fields` |
| update-notice precision / recall | sobre `update_notice` |
| clean false-positive rate | proporção de casos `correct` com algum campo sinalizado, `update_notice`, ou um veredito `not_found` |
| case exact match | proporção de casos em que existência **e** o conjunto de campos **e** a flag de aviso coincidem |

Um README de plugin deve reportar tudo o que está acima (ou declarar explicitamente o que não reporta e por quê), com a versão do conjunto de dados e o comando que os produziu.

## Reproduzir

![dsh-research-bench: uma mockup ilustrativo (saída real renderizada) do gerador — citations 100 casos em 8 categorias, stats 30 com 10 vereditos consistentes e 20 inconsistentes, o sha256 congelado de claims-heldout, manuscripts 135 presentes / 5 rótulos ausentes e seis códigos de gap de repro — seguida da linha real de saída 0 do validador](https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-demo.gif)

*Animado: stdout real. Acima, o gerador (`npm run generate`, executado com `--silent` para remover o banner do npm); abaixo, o validador (`node scripts/validate.mjs`), quebrado com `fold` para o terminal. Ambos reexecutados em 2026-11-21; a regeneração deixou `git status` limpo.*

```sh
npm run generate        # deterministic; rewrites data/citations, data/stats, data/claims, data/claims-heldout, data/images, data/meta, data/manuscripts and data/repro
npm run validate        # structure + counts + categories + label space + SUMMARY agreement
```

O CI executa ambos e falha se a regeneração alterar um arquivo confirmado — o conjunto de dados não pode derivar em silêncio.

## Licença e procedência

- Código e dados: Apache-2.0.
- Sem corpus de terceiros, sem PDFs de artigos, sem citações reais, sem dados pessoais.
- As respostas de provedor são fixtures sintéticos com a forma das APIs reais; **não** foram gravadas dos serviços ao vivo e nunca devem ser apresentadas como evidência sobre um artigo real.

## Limitações

- Os trabalhos sintéticos têm metadados limpos, em inglês e bem formados; bibliografias reais contêm transliteração, partículas de nomes, sobrescritos e abreviações de venue que este conjunto não exercita.
- Fixtures congelados não conseguem captar mudanças de formato do lado do provedor; essas são cobertas pelos testes dos próprios plugins.
- Os rótulos codificam a rubrica de *este* repositório. Uma discordância entre um plugin e um rótulo é um achado a revisar, não automaticamente um bug do plugin.
- Os oito conjuntos de dados estão congelados em v0.1.0: citations, stats, claims, claims-heldout, images, meta, manuscripts e repro.
- O conjunto claims v0.1 é uma base de regressão co-desenhada (veja a ressalva acima); não é um conjunto de teste retido.

## Versionamento

`0.x` enquanto conjuntos de dados são adicionados. A versão de um conjunto de dados (`dataset`, `version`, `total`) fica em cada `SUMMARY.json`; alterar rótulos ou casos de um conjunto congelado exige um aumento de versão e uma nota no [`CHANGELOG.md`](CHANGELOG.md).

## Tabela de capacidades

| O que você pergunta | O que ele verifica | O que ele não julga |
|---|---|---|
| Posso citar estes números de precisão como reproduzíveis? | `npm run generate` reconstrói cada conjunto de dados de forma determinística e `node scripts/validate.mjs` verifica estrutura, contagens, categorias, espaço de rótulos e concordância com `SUMMARY.json`; se a regeneração alterar um arquivo já confirmado, a CI falha | Não chama nenhum provedor real nem mede a disponibilidade do serviço: os fixtures são sintéticos, apenas imitam a forma das APIs reais e nunca devem ser apresentados como evidência sobre um artigo real |
| Como um detector é pontuado contra a família? | O contrato de pontuação: uma predição por caso (`exists`, `mismatch_fields`, `update_notice`) e métricas de micro-média — precisão e revocação de existência, precisão / revocação / F1 de campo, precisão e revocação do aviso de atualização, taxa de falsos positivos em casos limpos e correspondência exata do caso | Não julga se o algoritmo de um detector é bom nem o ajusta; os rótulos codificam a rubrica deste repositório, então uma divergência é um achado a revisar, não automaticamente um bug |
| Quão estáveis são os casos? Os rótulos podem mudar em silêncio? | Cada conjunto congelado leva `dataset` / `version` / `total` em `SUMMARY.json`; `claims-heldout` é fixado por sha256 e o executor se recusa a rodar se o hash mudou | Não expande nem atualiza os conjuntos sob demanda: mudar rótulos ou casos de um conjunto congelado exige subir a versão e registrar no CHANGELOG |
| Que números posso citar? | Apenas os produzidos por este repositório, indicando a versão do conjunto e o comando exato; as ressalvas ficam registradas (claims v0.1 é uma linha de base de regressão co-desenhada; o conjunto reservado é um corte temporal do mesmo autor) | Não publica pacote npm e não é um plugin (`private: true`), nem oferece uma estimativa cega e não enviesada da precisão sobre manuscritos reais |

## Compatibilidade

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verificado em 2026-12-13)
- Requisitos de Node e runtime: ver `package.json#engines`; contrato do host em `docs/compatibility.md`


## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
