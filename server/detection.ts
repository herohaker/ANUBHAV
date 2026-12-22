import { scoreSentences, normalizeStyleBreakdown, styleLabel } from './prompts.ts';

// These observations guide the model's reading. None awards points by itself.
export function structureHints(text: string) {
  const lines = text
    .split(/(?:[.!?।]+(?:\s+|$)|\n+)/u)
    .map((s) => s.trim())
    .filter(Boolean);
  const lengths = lines.map((s) => s.split(/\s+/).length);
  const mean = lengths.reduce((sum, n) => sum + n, 0) / (lengths.length || 1);
  const openings = new Map<string, number>();
  let transitions = 0;
  for (const line of lines) {
    const opening = line
      .toLowerCase()
      .match(/[\p{L}\p{M}]+/gu)
      ?.slice(0, 2);
    if (opening?.length === 2) {
      const key = opening.join(' ');
      openings.set(key, (openings.get(key) ?? 0) + 1);
    }
    if (
      /^(?:furthermore|moreover|additionally|in conclusion|firstly|secondly|lastly|to sum up|इसके अलावा|इसके अतिरिक्त|अंत में|निष्कर्षतः|सबसे पहले)(?:[\s,:।]|$)/iu.test(
        line,
      )
    )
      transitions++;
  }
  const regular = lines.length >= 4 && mean >= 8 && lengths.every((n) => Math.abs(n - mean) <= mean * 0.2);
  return { regular, repeatedOpening: [...openings.values()].some((n) => n >= 3), transitions };
}

export function detectionInput(text: string) {
  return JSON.stringify({ observations: structureHints(text), passage: text });
}

export function detectionResult(parsed: Record<string, unknown>, text: string, lang: 'hi' | 'en') {
  const { sentences, score: sentenceScore } = scoreSentences(parsed.sentences);
  const normalize = (s: string) => s.normalize().replace(/\s+/gu, '');
  if (normalize(sentences.map((s) => s.text).join('')) !== normalize(text)) {
    throw new Error('Incomplete analysis of the submitted text');
  }
  const documentScore = parsed.overallScore;
  if (
    typeof documentScore !== 'number' ||
    !Number.isInteger(documentScore) ||
    documentScore < 0 ||
    documentScore > 100
  ) {
    throw new Error('Invalid passage assessment');
  }
  // Balance structure across paragraphs with local evidence. A long plain sentence
  // should not decide the entire verdict or erase the surrounding structure.
  const score = Math.round((sentenceScore + documentScore) / 2);
  const disagreement = Math.abs(documentScore - sentenceScore) >= 40;
  const hints = structureHints(text);
  const conflictingPatterns =
    score < 25 && hints.regular && (hints.repeatedOpening || hints.transitions >= 2);
  const uncertain = disagreement || conflictingPatterns || text.trim().split(/\s+/).length < 15;
  const verdict = uncertain ? 'mixed' : styleLabel(score);
  const explanation =
    lang === 'hi'
      ? 'पाठ छोटा है या संकेत अलग-अलग हैं। लेखक के बारे में भरोसेमंद निष्कर्ष नहीं निकाला जा सकता।'
      : 'The sample is short or the signals disagree. Authorship is uncertain.';
  return {
    overallScore: score,
    verdict,
    documentScore,
    sentenceScore,
    uncertain,
    summary: uncertain ? explanation : typeof parsed.summary === 'string' ? parsed.summary : '',
    styleBreakdown: uncertain ? [] : normalizeStyleBreakdown(parsed.styleBreakdown, score, lang),
    patterns: Array.isArray(parsed.patterns) ? parsed.patterns : [],
    sentences,
    sentenceCount: sentences.length,
    wordCount: text.trim().split(/\s+/).length,
  };
}
