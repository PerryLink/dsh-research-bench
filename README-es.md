<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-hero-en-light.webp" width="100%" alt="dsh-research-bench: ocho conjuntos de benchmark congelados con sus recuentos de casos y etiquetas — citations 100 en 8 categorías, stats 30 con 10 casos consistentes y 20 inconsistentes, claims 50, claims-heldout 50 fijado por hash — más los campos de SUMMARY.json y el contrato de puntuación a la derecha: existencia, campos, aviso de actualización, tasa limpia de falsos positivos y coincidencia exacta">
</picture>

# dsh-research-bench

**Benchmarks abiertos, sintéticos y congelados para la familia de plugins de investigación de DSH.**

*Datos + rúbrica + un contrato de puntuación — no es un plugin. El README de un detector solo puede citar números producidos por este repositorio.*

Última verificación: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Por qué existe

Cada plugin de la familia afirma *verificar* algo. Una afirmación sin medición es marketing, así que:

- los conjuntos de datos son **sintéticos y congelados** (sin PDFs con derechos de autor, sin datos personales, sin corpus extraídos de la web);
- las etiquetas vienen de la **rúbrica del generador**, nunca de la salida de un plugin;
- todo plugin que quiera publicar exactitud debe incluir un **adaptador** que lea estos archivos e imprima una matriz de confusión;
- los números en el README de un plugin deben indicar la versión del conjunto de datos y el comando exacto.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-flow-v5-light.svg" width="100%" alt="dsh-research-bench estructura: el generador determinista congela cases.jsonl y SUMMARY.json por conjunto, validate.mjs comprueba recuentos, categorías, espacio de etiquetas y concordancia con SUMMARY en CI, y un adaptador de plugin puntúa cada caso desde sus fixtures de proveedor congelados y produce una predicción por caso y métricas promediadas micro; las etiquetas vienen de la rúbrica del generador y una discrepancia es un hallazgo que revisar">
</picture>

*Estructura: congelar → validar → puntuar. Entran `cases.jsonl` y los fixtures de proveedor congelados; salen una predicción por caso (`exists`, `mismatch_fields`, `update_notice`) y métricas promediadas micro. Las etiquetas vienen de la rúbrica del generador, nunca de un plugin, y todo número publicado debe indicar la versión del conjunto de datos y el comando que lo produjo.*

## Conjuntos de datos

| Conjunto | Casos | Estado | Consumidor |
|---|---:|---|---|
| `data/citations` | **100** | ✅ congelado | `dsh-cite-verify` |
| `data/stats` | **30** | ✅ congelado | `dsh-statcheck` |
| `data/claims` | **50** | ✅ congelado | `dsh-claim-check` |
| `data/images` | **100 pares** | ✅ congelado | `dsh-image-integrity` |
| `data/meta` | **20** | ✅ congelado | `dsh-meta-analysis` |
| `data/claims-heldout` | **50** | ✅ congelado | `dsh-claim-check` (conjunto de retención separado) |
| `data/repro` | 10 | 🚧 con `dsh-repro-audit` (W2) | `dsh-repro-audit` |
| `data/manuscripts` | **10** | ✅ congelado | `dsh-manuscript-check` |
| `data/figures` | 100 pares | 🚧 con `dsh-image-integrity` (W4) | `dsh-image-integrity` |

### `data/repro` (v0.1.0, congelado)

Diez fixtures de proyecto basados en recetas, materializados en un directorio temporal (sin `.git` confirmado): limpio, sin seed/lockfile, sin git, árbol sucio, sin comando de ejecución/anclaje de entorno, y tres casos de deriva posteriores al manifiesto. Los niveles y los conjuntos exactos de gaps los asigna la receta; el README del plugin reporta exactitud de nivel, precision/recall de gaps, detección de deriva y el requisito previo de git.

### `data/manuscripts` (v0.1.0, congelado)

Diez manuscritos sintéticos con 140 etiquetas de ítem (14 ítems de estructura/declaración cada uno) y `missingCoreSections` a nivel de documento. Las etiquetas se asignan por construcción en el generador, no por el detector. El README del plugin reporta precision/recall de `present`/`missing` a nivel de ítem y declara que esto es una base de regresión de detección por palabras clave, no una auditoría de cumplimiento.

### `data/claims-heldout` (v0.1.0, congelado)

50 pares claim/source nuevos escritos después de congelar la base, con 7 fuentes sintéticas nuevas y sin reutilización literal. El archivo está fijado por hash en `SUMMARY.json`, y el runner se niega a ejecutar si el hash cambió. Es un **time-split del mismo autor**, no una estimación ciega ni insesgada: el autor leyó la implementación antes de escribir los casos. Los resultados se reportan por separado de la base.

### `data/meta` (v0.1.0, congelado)

20 metaanálisis sintéticos (153 filas de estudio) que abarcan homogeneidad, heterogeneidad media/alta, efectos cero/negativos, k=2/5/10/12 y SEs iguales/desiguales. Las estimaciones esperadas fijas/aleatorias, Q, I² y τ² las calcula una implementación cerrada independiente en el generador, no el plugin; el README del plugin reporta el error absoluto máximo medido y los límites (mismo modelo DL, sin datos faltantes).

### `data/images` (v0.1.0, congelado)

100 pares de PNG sintéticos de 64×64: 25 pares de bloques duplicados, 25 de bloques reflejados, 25 no relacionados y 25 negativos difíciles que solo comparten bordes planos. Las etiquetas vienen del generador, nunca del detector. El README del propio detector debe citar la precision/recall y la FPR medidas, y debe indicar que los fixtures están alineados a la rejilla y sin comprimir.

### `data/claims` (v0.1.0, congelado)

50 afirmaciones sobre cinco párrafos sintéticos: 15 respaldadas (`verified`), 10
paráfrasis (**`insufficient` por diseño** — v0.1 no hace semántica), 8 con
números erróneos (`disproven`), 7 con negación invertida y 5 con citas sesgadas (`contradicted`),
5 con contenido ausente (`insufficient`). Esquema:
[`schema/claim-case.schema.json`](schema/claim-case.schema.json); reglas y la
advertencia de validez: [`rubric/CLAIMS.md`](rubric/CLAIMS.md).

> **Advertencia de validez.** Los casos de claim v0.1 se escribieron con la misma rúbrica que las
> reglas de `dsh-claim-check` y una regla se corrigió después de que fallara un caso supported.
> Los números 1.0 de este conjunto son una **base de regresión, no una estimación insesgada**
> de la exactitud en manuscritos reales. Un conjunto de retención escrito sin referencia a la
> implementación sigue planificado.

### `data/stats` (v0.1.0, congelado)

30 oraciones sintéticas en torno a valores críticos publicados: 10 consistentes (la p
reportada es la probabilidad a la que corresponde el estadístico crítico reportado)
y 20 inconsistentes (p incorrecta, umbral incorrecto, CI que contradice una p
significativa, `p = .000`, `p > 1`). Las etiquetas vienen de las tablas de valores críticos — no del
plugin. Formato: [`schema/stat-case.schema.json`](schema/stat-case.schema.json);
reglas: [`rubric/STATS.md`](rubric/STATS.md).

### `data/citations` (v0.1.0, congelado)

100 casos, ocho categorías, cada uno con las **respuestas de proveedor congeladas** que el plugin habría recibido:

| Categoría | Casos | Qué está mal |
|---|---:|---|
| `correct` | 30 | nada — no debe marcarse |
| `wrong-author` | 20 | primer autor alterado / se cita un autor adicional |
| `wrong-year` | 15 | año desviado 1, 2 o 10 años |
| `wrong-doi` | 15 | 8 DOIs no resolubles, 7 DOIs que apuntan a otro trabajo |
| `retracted` | 8 | el registro lleva un aviso de retracción |
| `correction` | 6 | el registro lleva un aviso de corrección |
| `preprint` | 4 | arXiv y el DOI publicado coinciden |
| `disagreement` | 2 | los títulos de PubMed y Crossref no coinciden |

Cada trabajo, DOI (`10.5555/...`), autor y venue es **ficticio**. Las respuestas fixture las construye el generador, así que el benchmark mide la *lógica de comprobación* de un plugin, no la disponibilidad de Crossref.

Formato: un objeto JSON por línea, esquema en [`schema/citation-case.schema.json`](schema/citation-case.schema.json). Consulta [`rubric/CITATIONS.md`](rubric/CITATIONS.md) para las definiciones de etiquetas y el contrato de métricas.

## Contrato de puntuación

Un adaptador de plugin es un script en el repositorio del plugin que:

1. Lee `cases.jsonl` (ruta desde `BENCH_DIR`, si no `../dsh-research-bench`).
2. Ejecuta el pipeline del propio plugin contra los fixtures de proveedor congelados del caso (sin red).
3. Produce, por caso, una predicción:
   ```json
   { "exists": true, "mismatch_fields": ["title"], "update_notice": false }
   ```
4. Calcula las métricas siguientes y escribe un informe JSON más una tabla Markdown.

### Métricas (promedio micro)

| Métrica | Definición |
|---|---|
| existence precision / recall | predicción `exists=false` frente a la etiqueta `exists=false` |
| field precision / recall / F1 | sobre pares `(case, field)` en `mismatch_fields` |
| update-notice precision / recall | sobre `update_notice` |
| clean false-positive rate | proporción de casos `correct` con algún campo marcado, `update_notice`, o un veredicto `not_found` |
| case exact match | proporción de casos en los que coinciden la existencia **y** el conjunto de campos **y** la bandera de aviso |

Un README de plugin debe reportar todo lo anterior (o indicar explícitamente qué no reporta y por qué), con la versión del conjunto de datos y el comando que los produjo.

## Reproducir

![dsh-research-bench: una mockup ilustrativo (salida real renderizada) del generador — citations 100 casos en 8 categorías, stats 30 con 10 veredictos consistentes y 20 inconsistentes, el sha256 congelado de claims-heldout, manuscripts 135 presentes / 5 etiquetas ausentes y seis códigos de gap de repro — seguida de la línea real de salida 0 del validador](https://raw.githubusercontent.com/PerryLink/dsh-research-bench/main/docs/assets/dsh-research-bench-demo.gif)

*Animado: stdout real. Arriba, el generador (`npm run generate`, ejecutado con `--silent` para quitar el banner de npm); abajo, el validador (`node scripts/validate.mjs`), envuelto con `fold` para el terminal. Ambos reejecutados el 2026-11-21; la regeneración dejó `git status` limpio.*

```sh
npm run generate        # deterministic; rewrites data/citations, data/stats, data/claims, data/claims-heldout, data/images, data/meta, data/manuscripts and data/repro
npm run validate        # structure + counts + categories + label space + SUMMARY agreement
```

CI ejecuta ambos y falla si la regeneración cambia un archivo confirmado — el conjunto de datos no puede desviarse en silencio.

## Licencia y procedencia

- Código y datos: Apache-2.0.
- Sin corpus de terceros, sin PDFs de artículos, sin citas reales, sin datos personales.
- Las respuestas de proveedor son fixtures sintéticos con la forma de las API reales; **no** se grabaron de los servicios en vivo y nunca deben presentarse como evidencia sobre un artículo real.

## Limitaciones

- Los trabajos sintéticos tienen metadatos limpios, en inglés y bien formados; las bibliografías reales contienen transliteración, partículas de nombres, superíndices y abreviaturas de venue que este conjunto no ejercita.
- Los fixtures congelados no pueden captar cambios de formato del lado del proveedor; esos los cubren los tests propios de los plugins.
- Las etiquetas codifican la rúbrica de *este* repositorio. Una discrepancia entre un plugin y una etiqueta es un hallazgo que revisar, no automáticamente un bug del plugin.
- Los ocho conjuntos de datos están congelados en v0.1.0: citations, stats, claims, claims-heldout, images, meta, manuscripts y repro.
- El conjunto claims v0.1 es una base de regresión co-diseñada (véase la advertencia anterior); no es un conjunto de prueba retenido.

## Versionado

`0.x` mientras se añaden conjuntos de datos. La versión de un conjunto de datos (`dataset`, `version`, `total`) vive en cada `SUMMARY.json`; cambiar etiquetas o casos de un conjunto congelado requiere subir la versión y una nota en [`CHANGELOG.md`](CHANGELOG.md).

## Tabla de capacidades

| Lo que preguntas | Qué comprueba | Qué no juzga |
|---|---|---|
| ¿Puedo citar estas cifras de precisión como reproducibles? | `npm run generate` reconstruye cada conjunto de datos de forma determinista y `node scripts/validate.mjs` comprueba estructura, recuentos, categorías, espacio de etiquetas y concordancia con `SUMMARY.json`; si la regeneración cambia un archivo ya confirmado, la CI falla | No llama a ningún proveedor real ni mide la disponibilidad del servicio: los fixtures son sintéticos, imitan la forma de las API reales y nunca deben presentarse como evidencia sobre un artículo real |
| ¿Cómo se puntúa un detector contra la familia? | El contrato de puntuación: una predicción por caso (`exists`, `mismatch_fields`, `update_notice`) y métricas de micro-promedio — precisión y exhaustividad de existencia, precisión / exhaustividad / F1 de campo, precisión y exhaustividad del aviso de actualización, tasa de falsos positivos en casos limpios y coincidencia exacta del caso | No juzga si el algoritmo de un detector es bueno ni lo ajusta; las etiquetas codifican la rúbrica de este repositorio, así que una discrepancia es un hallazgo que revisar, no automáticamente un error |
| ¿Qué estables son los casos? ¿Pueden cambiar las etiquetas en silencio? | Cada conjunto congelado lleva `dataset` / `version` / `total` en `SUMMARY.json`; `claims-heldout` está fijado por sha256 y su ejecutor se niega a correr si el hash cambió | No amplía ni actualiza los conjuntos a demanda: cambiar etiquetas o casos de un conjunto congelado exige subir la versión y anotarlo en el CHANGELOG |
| ¿Qué cifras puedo citar? | Solo las producidas por este repositorio, indicando la versión del conjunto y el comando exacto; las salvedades quedan registradas (claims v0.1 es una línea base de regresión co-diseñada; el conjunto reservado es un corte temporal del mismo autor) | No publica un paquete npm y no es un plugin (`private: true`), ni ofrece una estimación ciega e insesgada de la precisión sobre manuscritos reales |

## Compatibilidad

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verificado el 2026-12-13)
- Requisitos de Node y runtime: ver `package.json#engines`; contrato del host en `docs/compatibility.md`


## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
