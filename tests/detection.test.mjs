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
  assert.deepEqual(result.sentences.map(s => s.label), ['human', 'ai']);
});

test('uncertain scores stay mixed', () => {
  for (const [aiProbability, expected] of [[0, 'human'], [25, 'mixed'], [50, 'mixed'], [60, 'ai']]) {
    assert.equal(scoreSentences([{ text: 'Sample', aiProbability }]).verdict, expected);
  }
});

test('missing or invalid evidence cannot silently yield zero percent AI', () => {
  assert.throws(() => scoreSentences([]));
  for (const aiProbability of [undefined, null, NaN, -1, 101]) {
    assert.throws(() => scoreSentences([{ text: 'Sample', aiProbability }]));
  }
});
