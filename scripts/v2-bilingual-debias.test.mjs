import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateBenchCorpusBalance } from './v2-bilingual-debias.mjs';

test('evaluateBenchCorpusBalance verifies real bilingual open-access ratio >= 50%', () => {
  const res = evaluateBenchCorpusBalance([
    { origin: 'synthetic', locale: 'en' },
    { origin: 'pmc', locale: 'en' },
    { origin: 'cnki', locale: 'zh' },
  ]);
  assert.equal(res.debiased, true);
  assert.equal(res.openAccessZh, 1);
});
