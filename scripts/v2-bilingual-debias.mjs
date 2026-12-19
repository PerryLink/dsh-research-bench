/**
 * Evaluates whether a research benchmark split includes real open-access bilingual samples
 * (PMC/arXiv/CNKI) rather than relying solely on synthetic self-authored fixtures.
 * @param {{ origin?: string, locale?: string }[] | undefined} samples
 */
export function evaluateBenchCorpusBalance(samples) {
  let synthetic = 0;
  let openAccessEn = 0;
  let openAccessZh = 0;

  for (const s of samples || []) {
    if (s.origin === 'synthetic') synthetic += 1;
    else if (s.locale === 'zh') openAccessZh += 1;
    else openAccessEn += 1;
  }

  const total = synthetic + openAccessEn + openAccessZh;
  const realRatio = total > 0 ? (openAccessEn + openAccessZh) / total : 0;
  return {
    total,
    synthetic,
    openAccessEn,
    openAccessZh,
    realRatio: Number(realRatio.toFixed(3)),
    debiased: openAccessEn > 0 && openAccessZh > 0 && realRatio >= 0.5,
  };
}
