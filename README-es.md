# dsh-research-bench

[English](README.md) | [简体中文](README-zh.md) | Español

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-alpha.1` · Node `>=24.9.0 <25` · Synthetic frozen benchmark repository (`private: true`)
<!-- /automd:compat -->

## Descripción general

`dsh-research-bench` aloja conjuntos de datos de referencia abiertos, sintéticos y congelados, esquemas JSON, rúbricas de etiquetado y contratos de puntuación para la familia de complementos de investigación PerryLink para DeepSeek Harness. Toda cifra de exactitud o precisión/exhaustividad citada en el README de un complemento miembro debe rastrearse directamente hasta un conjunto de datos versionado y un comando de adaptador de este repositorio.

## Inicio rápido

Regenera, valida y verifica la integridad del congelado localmente:

```sh
npm run check
```

Los pasos individuales están disponibles mediante `npm run generate` y `npm run validate`.

## Capacidades principales

- **Ocho conjuntos de datos sintéticos congelados**: Cubre citas (`data/citations`, 100 casos), estadísticas (`data/stats`, 30 casos), afirmaciones (`data/claims`, 50 casos), afirmaciones reservadas con hash fijado (`data/claims-heldout`, 50 casos), imágenes (`data/images`, 100 pares), metanálisis (`data/meta`, 20 análisis / 153 filas de estudios), manuscritos (`data/manuscripts`, 10 manuscritos / 140 etiquetas de elementos) y recetas de reproducibilidad (`data/repro`, 10 fixtures de proyectos).
- **Verdad fundamental propiedad del generador**: Cada etiqueta deriva de rúbricas deterministas del generador (`rubric/*.md`) y cálculos en forma cerrada en lugar de salidas de complementos.
- **Aplicación de congelación en CI**: `npm run check` regenera todos los fixtures, ejecuta `scripts/validate.mjs` frente a esquemas y `SUMMARY.json` y comprueba `git diff --exit-code -- data/`.

## Cómo funciona

![dsh-research-bench workflow diagram](docs/assets/dsh-research-bench-flow-v5-light.svg)

Scripts deterministas generan artefactos congelados `cases.jsonl` y `SUMMARY.json` por conjunto de datos; `scripts/validate.mjs` verifica recuentos, categorías, espacios de etiquetas y pines de hash en CI; cada complemento consumidor ejecuta su propio adaptador de benchmark contra los fixtures congelados para producir matrices de confusión auditables y métricas micropromediadas.

## Comandos, herramientas e interfaz

- `npm run generate` — Ejecuta los ocho scripts generadores deterministas de conjuntos de datos en `scripts/`.
- `npm run validate` — Valida esquemas de conjuntos de datos, espacios de etiquetas, recuentos de casos y hashes de `SUMMARY.json`.
- `npm run check` — Ejecuta la generación completa, validación y verificación de congelación en git.

## Configuración

Consulta [docs/configuration.md](docs/configuration.md) para ver el inventario de conjuntos de datos, comandos de validación y ubicaciones de esquemas/rúbricas. La procedencia adicional de los conjuntos de datos está documentada en [DATASET-CARD.md](DATASET-CARD.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo fixtures sintéticos**: Contiene cero PDF con derechos de autor, cero datos personales y cero corpus raspados; todos los DOI (`10.5555/...`), autores y figuras son ficticios.
- **Advertencias de validez**: `data/claims` y `data/claims-heldout` son líneas base de regresión (división temporal del mismo autor), no estimaciones ciegas de precisión en manuscritos reales; `data/images` utiliza pares PNG de 64×64 sin comprimir alineados a cuadrícula.
- **No es un complemento de ejecución**: Marcado como `"private": true` y consumido como repositorio local de fixtures de benchmark por las suites de pruebas de los complementos.

## Compatibilidad

- **Node.js**: `>=24.9.0 <25` (solo ESM).
- **Familia de complementos DSH objetivo**: `>=0.4.0-alpha.1 <0.5.0-0` (verificado en `dsh-v0.4.0-alpha.1`).

## Extensiones y uso avanzado

- Los complementos consumidores invocan estos conjuntos de datos congelados mediante scripts dedicados como `pnpm run bench:meta` (`dsh-meta-analysis`) o `pnpm run bench:repro` (`dsh-repro-audit`).
- Al añadir una nueva suite de benchmark, registra su generador en `package.json`, añade un esquema JSON en `schema/` y documenta la rúbrica de etiquetado en `rubric/`.

## Preguntas frecuentes

- **¿Puedo instalar `dsh-research-bench` mediante `dsh plugin add`?** No. Es un repositorio de conjuntos de datos de benchmark y contratos de puntuación (`private: true`), no un complemento de ejecución de DSH.
- **¿Por qué `data/claims-heldout` fija un hash en `SUMMARY.json`?** Para garantizar que el conjunto de regresión reservado no se haya alterado silenciosamente; los ejecutores rechazan ejecutarse si el hash cambia.

## Ecosistema e interoperabilidad

Parte de la familia de complementos PerryLink para DeepSeek Harness. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
npm run check
```

Licenciado bajo [Apache-2.0](LICENSE). Política de seguridad en [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
