import assert from 'node:assert/strict';
import test from 'node:test';
import { scoreSentences } from '../server/prompts.ts';

test('sentence highlights and word-weighted verdict agree', () => {
  const result = scoreSentences([
    { text: 'Yes.', aiProbability: 10, label: 'ai' },
    { text: 'यह एक उदाहरण है।', aiProbability: 90, label: 'human' },
  ]);
  assert.equal(result.score, 74);
  assert.equal(result.verdict, 'ai');
  assert.deepEqual(
    result.sentences.map((s) => s.label),
    ['human', 'ai'],
  );
});

test('uncertain scores stay mixed', () => {
  for (const [aiProbability, expected] of [
    [0, 'human'],
    [25, 'mixed'],
    [50, 'mixed'],
    [60, 'ai'],
  ]) {
    assert.equal(scoreSentences([{ text: 'Sample', aiProbability }]).verdict, expected);
  }
});

test('missing or invalid evidence cannot silently yield zero percent AI', () => {
  assert.throws(() => scoreSentences([]));
  for (const aiProbability of [undefined, null, NaN, -1, 101]) {
    assert.throws(() => scoreSentences([{ text: 'Sample', aiProbability }]));
  }
});

import { detectionResult, structureHints } from '../server/detection.ts';

function analyze(text, overallScore, aiProbability) {
  return detectionResult(
    { overallScore, sentences: text.split(/(?<=[.।]) /).map((text) => ({ text, aiProbability })) },
    text,
    'en',
  );
}

const structured =
  'It helps you gain confidence through regular daily practice. It helps you build discipline through regular daily practice. It helps you find motivation through regular daily practice. It helps you improve teamwork through regular daily practice.';
const narrative =
  'कल मैं अपनी कॉपी लेने स्कूल गया। बस छूट गई तो पापा की पुरानी साइकिल निकाली। गेट पर याद आया, कॉपी तो बैग में थी।';

test('document structure contributes even when individual sentences look less AI-like', () => {
  const result = analyze(structured, 90, 55);
  assert.equal(result.overallScore, 73);
  assert.equal(result.verdict, 'ai');
  assert.equal(result.styleBreakdown.find((s) => s.source === 'human').percent, 27);
});
test('conflicting evidence and short fragments do not produce confident Human verdicts', () => {
  assert.equal(analyze(structured, 90, 8).uncertain, true);
  assert.equal(analyze(structured, 10, 10).uncertain, true);
  assert.equal(analyze('One line.', 5, 5).uncertain, true);
});
test('punctuation alone does not change a low AI-style result', () => {
  assert.equal(analyze(narrative, 12, 16).verdict, 'human');
  assert.equal(analyze(narrative.replaceAll('।', '.'), 12, 16).verdict, 'human');
  assert.equal(structureHints('इसके अलावा, शिक्षा ज़रूरी है। अंत में, सीखते रहें।').transitions, 2);
});
test('omitted sentences or missing passage assessment cannot give a stale low score', () => {
  assert.throws(() =>
    detectionResult(
      { overallScore: 10, sentences: [{ text: 'First.', aiProbability: 10 }] },
      'First. Second.',
      'en',
    ),
  );
  assert.throws(() => analyze(narrative, undefined, 10));
});
