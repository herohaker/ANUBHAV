import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ClipboardPaste,
  Copy,
  FileText,
  PencilLine,
  ScanSearch,
  Wand2,
} from 'lucide-react';
import { COPY, MAX_WORDS, SAMPLE_TEXTS, countWords } from '../i18n';
import type { DetectedSentence, DetectionResult, SentenceLabel, UiLang } from '../types';
import { GaugeCard } from './GaugeCard';
import { ProgressPanel } from './ProgressPanel';
import { StyleBreakdown } from './StyleBreakdown';

interface DetectorWorkspaceProps {
  text: string;
  onChangeText: (value: string) => void;
  lang: UiLang;
  result: DetectionResult | null;
  onResult: (result: DetectionResult | null) => void;
  onImproveText: (text: string) => void;
  autoRun?: boolean;
  onAutoRunHandled?: () => void;
}

const SENTENCE_STYLE: Record<SentenceLabel, string> = {
  ai: 'bg-[#fbe2de] dark:bg-[#4d2320] text-[#3a1714] dark:text-[#ffe1dc]',
  mixed: 'bg-[#fcefc4] dark:bg-[#483b18] text-[#3b2c06] dark:text-[#fef3c7]',
  human: 'bg-[#daf4e5] dark:bg-[#183e2d] text-[#0f3825] dark:text-[#d1fae5]',
};

export function DetectorWorkspace({
  text,
  onChangeText,
  lang,
  result,
  onResult,
  onImproveText,
  autoRun,
  onAutoRunHandled,
}: DetectorWorkspaceProps) {
  const t = COPY[lang];
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSentenceIdx, setSelectedSentenceIdx] = useState<number | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);
  const [isEditing, setIsEditing] = useState(true);

  const wordCount = useMemo(() => countWords(text), [text]);
  const charCount = text.length;
  const overLimit = wordCount > MAX_WORDS;

  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  const runDetection = async (inputText: string) => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setError(lang === 'hi' ? 'कृपया पहले कोई टेक्स्ट पेस्ट करें।' : 'Please enter or paste some text first.');
      return;
    }
    if (countWords(trimmed) > MAX_WORDS) {
      setError(
        lang === 'hi'
          ? `टेक्स्ट ${MAX_WORDS.toLocaleString()} शब्दों की सीमा से अधिक है।`
          : `Text exceeds the ${MAX_WORDS.toLocaleString()} word limit.`,
      );
      return;
    }

    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    onResult(null);
    setFallbackText(null);
    setError(null);
    setLoading(true);
    setSelectedSentenceIdx(null);

    const startedAt = Date.now();
    try {
      const response = await fetch('/api/detect', {
        method: 'POST',
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(25000)]),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, lang }),
      });

      if (response.status === 400 || response.status === 413) {
        setError(lang === 'hi' ? 'टेक्स्ट जाँचें या छोटा करें।' : 'Check your input or try a shorter text.');
        return;
      }
      if (!response.ok) throw new Error('Detection unavailable');
      const data = await response.json();
      if (!Number.isFinite(data?.overallScore) || !Array.isArray(data.sentences) || !data.sentences.length) {
        throw new Error('Incomplete detection');
      }

      // Brief minimum pacing so the multi-stage scan animation plays smoothly
      const elapsed = Date.now() - startedAt;
      const minAnimationMs = 1900;
      if (elapsed < minAnimationMs) {
        await new Promise((resolve) => window.setTimeout(resolve, minAnimationMs - elapsed));
      }

      if (request.signal.aborted) return;
      onResult(data as DetectionResult);
      setIsEditing(false);
    } catch {
      if (request.signal.aborted) return;
      onResult(null);
      setIsEditing(true);
      setFallbackText(trimmed);
    } finally {
      if (!request.signal.aborted) setLoading(false);
    }
  };

  const autoRanRef = useRef(false);
  useEffect(() => {
    if (autoRun && !autoRanRef.current && !loading && text.trim()) {
      autoRanRef.current = true;
      onAutoRunHandled?.();
      void runDetection(text);
    }
    if (!autoRun) {
      autoRanRef.current = false;
    }
  });

  const handlePaste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip) {
        onChangeText(clip);
        onResult(null);
        setIsEditing(true);
        setError(null);
      }
    } catch {
      setError(
        lang === 'hi'
          ? 'क्लिपबोर्ड एक्सेस नहीं मिला। कृपया Ctrl+V / पेस्ट से टेक्स्ट डालें।'
          : 'Clipboard access blocked. Please paste directly into the box.',
      );
    }
  };

  const handleClear = () => {
    onChangeText('');
    onResult(null);
    setError(null);
    setSelectedSentenceIdx(null);
    setIsEditing(true);
  };

  const handleSample = () => {
    onChangeText(SAMPLE_TEXTS[lang].detector);
    onResult(null);
    setError(null);
    setIsEditing(true);
  };

  const handleCopyReport = async () => {
    if (!result) return;
    const lines = [
      `अनुभव AI Detector Report`,
      result.uncertain ? 'Inconclusive' : `AI style score: ${result.overallScore}% (${t.verdictLabel[result.verdict]})`,
      `Sentences Analyzed: ${result.sentenceCount}`,
      `Summary: ${result.summary}`,
      '',
      'Style Signature Breakdown:',
      ...(result.styleBreakdown || []).map(
        (s) => `- ${t.styleNames[s.source]}: ${s.percent}% (${s.note})`,
      ),
      '',
      'Detected Patterns:',
      ...result.patterns.map((p) => `- ${p.name}: ${p.explanation}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 1800);
    } catch {
      setError(lang === 'hi' ? 'रिपोर्ट कॉपी नहीं हो सकी।' : 'Could not copy report to clipboard.');
    }
  };

  const summaryColor =
    result?.verdict === 'ai'
      ? 'text-[#b14327] dark:text-[#f2957d]'
      : result?.verdict === 'mixed'
        ? 'text-[#9e6e04] dark:text-[#f5c85b]'
        : 'text-[#0a7a56] dark:text-[#4ade80]';

  const selectedSentence: DetectedSentence | null =
    result && selectedSentenceIdx !== null ? result.sentences[selectedSentenceIdx] ?? null : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
      {/* LEFT CARD: Your text (Scanning laser overlay OR Editable input OR Sentence-Level Highlights) */}
      <section className="relative overflow-hidden glass-panel rounded-[30px] p-5 sm:p-6 flex flex-col min-h-[410px]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#e4e4e7] dark:border-white/10">
          <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5]">{t.yourText}</h2>

          <div className="flex items-center gap-2 shrink-0">
            {result && !isEditing && !loading && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-3.5 py-1.5 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13px] font-semibold text-[#27272a] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <PencilLine className="w-3.5 h-3.5" />
                <span>{t.editText}</span>
              </button>
            )}
            {text.length > 0 && !loading && (
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-1.5 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13px] font-semibold text-[#27272a] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.removeText}
              </button>
            )}
          </div>
        </div>

        {/* Clean full-height laser scanning state over the user's text */}
        {loading ? (
          <div className="relative flex-1 min-h-[260px] mt-3 rounded-2xl bg-[#f4f4f5]/70 dark:bg-[#101216]/70 border border-black/6 dark:border-white/8 p-4 overflow-hidden select-none">
            <div className="text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#27272a]/50 dark:text-[#e4e4e7]/45 whitespace-pre-wrap blur-[0.4px]">
              {text}
            </div>
            {/* Moving full-height scanning beam */}
            <div
              className="pointer-events-none absolute inset-x-0 h-[84px] scan-beam-overlay"
              aria-hidden="true"
            >
              <div className="h-full w-full bg-gradient-to-b from-transparent via-black/6 to-black/14 dark:via-white/8 dark:to-white/20" />
              <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#18181b] to-transparent dark:via-white shadow-[0_0_16px_rgba(0,0,0,0.3)] dark:shadow-[0_0_18px_rgba(255,255,255,0.7)]" />
            </div>

            {/* Subtle floating scan pill */}
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white/92 dark:bg-[#181a1f]/92 border border-black/10 dark:border-white/14 shadow-sm flex items-center gap-2 text-[12px] font-semibold text-[#18181b] dark:text-[#f4f4f5] whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#18181b] dark:bg-white animate-pulse" />
              <span>{lang === 'hi' ? 'टेक्स्ट स्कैन हो रहा है...' : 'Scanning text...'}</span>
            </div>
          </div>
        ) : result && !isEditing ? (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex-1 text-[16px] sm:text-[17px] leading-[1.95] text-[#141518] dark:text-[#f4f4f5] whitespace-pre-wrap">
              {result.sentences.map((sentence, idx) => {
                const isSelected = selectedSentenceIdx === idx;
                return (
                  <span key={`${idx}-${sentence.text.slice(0, 12)}`}>
                    <button
                      type="button"
                      onClick={() => setSelectedSentenceIdx(isSelected ? null : idx)}
                      style={{ animationDelay: `${Math.min(idx * 45, 500)}ms` }}
                      className={`text-left inline sentence-mark animate-sentence-in cursor-pointer ${SENTENCE_STYLE[sentence.label]} ${
                        isSelected ? 'ring-2 ring-[#18181b] dark:ring-white/85' : ''
                      }`}
                      title={`${sentence.aiProbability}% AI · ${sentence.reason}`}
                    >
                      {sentence.text}
                    </button>
                    {sentence.paragraphBreakAfter ? '\n\n' : ' '}
                  </span>
                );
              })}
            </div>

            {/* Selected sentence detail drawer */}
            <div className="mt-5 pt-4 border-t border-[#e4e4e7] dark:border-white/10">
              {selectedSentence ? (
                <div className="rounded-xl bg-[#f4f4f5] dark:bg-[#1c1e24] border border-[#e4e4e7] dark:border-white/10 px-4 py-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-[#141518] dark:text-[#f4f4f5]">
                      {t.selectedSentenceScore}:{' '}
                      <span className="tabular-nums font-bold">{selectedSentence.aiProbability}%</span>
                    </span>
                    <span className="text-xs font-semibold text-[#52525b] dark:text-[#a1a1aa]">
                      {t.verdictLabel[selectedSentence.label]}
                    </span>
                  </div>
                  <p className="mt-1 text-[#3f3f46] dark:text-[#d4d4d8]">{selectedSentence.reason}</p>
                </div>
              ) : (
                <p className="text-[12.5px] text-[#71717a] dark:text-[#a1a1aa]">
                  {t.clickSentenceHint}
                </p>
              )}

              {/* Unboxed color legend */}
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#52525b] dark:text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#fbe2de] dark:bg-[#6e312c] border border-black/10 dark:border-white/10" />
                  {t.highlightsLegend.ai}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#fcefc4] dark:bg-[#6b5620] border border-black/10 dark:border-white/10" />
                  {t.highlightsLegend.mixed}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#daf4e5] dark:bg-[#225a41] border border-black/10 dark:border-white/10" />
                  {t.highlightsLegend.human}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Editable textarea view */
          <div className="flex-1 flex flex-col pt-3">
            <textarea
              value={text}
              onChange={(e) => {
                if (result) onResult(null);
                onChangeText(e.target.value);
                if (error) setError(null);
              }}
              placeholder={t.placeholder.detector}
              className="flex-1 w-full min-h-[245px] resize-none bg-transparent text-[16px] leading-[1.7] text-[#141518] dark:text-[#f4f4f5] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] focus:outline-none"
            />

            {!text.trim() && (
              <div className="flex flex-wrap items-center gap-2.5 pb-4">
                <button
                  type="button"
                  onClick={handlePaste}
                  className="px-4 py-2 rounded-xl border border-[#d4d4d8] dark:border-white/14 text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ClipboardPaste className="w-4 h-4" />
                  {t.pasteText}
                </button>
                <button
                  type="button"
                  onClick={handleSample}
                  className="px-4 py-2 rounded-xl border border-[#d4d4d8] dark:border-white/14 text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  {t.trySample}
                </button>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-3 rounded-xl bg-[#fdf0ed] dark:bg-[#3f1d1a] border border-[#f2c4ba] dark:border-[#6e312b] px-3.5 py-2.5 text-[13.5px] text-[#9b2f1b] dark:text-[#f8b3a5]"
              >
                {error}
              </div>
            )}

            <div className="pt-4 border-t border-[#e4e4e7] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div
                className={`text-[13px] tabular-nums ${
                  overLimit
                    ? 'text-[#b8321b] dark:text-[#f87171] font-semibold'
                    : 'text-[#71717a] dark:text-[#a1a1aa]'
                }`}
              >
                {wordCount.toLocaleString()} / {MAX_WORDS.toLocaleString()} {t.wordsLabel}
                <span className="mx-2 opacity-40">·</span>
                {charCount.toLocaleString()} {t.charsLabel}
              </div>

              <button
                type="button"
                disabled={loading || !text.trim() || overLimit}
                onClick={() => void runDetection(text)}
                className="px-6 py-2.5 rounded-full glass-btn-primary disabled:opacity-45 disabled:cursor-not-allowed text-[14.5px] font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ScanSearch className="w-4 h-4" />
                {t.detectBtn}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* RIGHT CARD: Detection Result matching Screenshot 3 */}
      <section className="flex flex-col">
        {loading ? (
          <ProgressPanel
            title={t.detectionResult}
            tool="detector"
            wordCount={wordCount}
            lang={lang}
            disclaimer={t.detectorDisclaimer}
          />
        ) : fallbackText && fallbackText === text.trim() ? (
          <LocalScore text={fallbackText} lang={lang} retry={() => void runDetection(text)} />
        ) : result ? (
          <div className="glass-panel rounded-[30px] overflow-hidden flex flex-col justify-between h-full animate-panel-in">
            <div className="p-5 sm:p-6">
              <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5] mb-4">
                {t.detectionResult}
              </h2>

              {result.uncertain ? (
                <strong className={summaryColor}>{lang === 'hi' ? 'नतीजा अनिश्चित है' : 'Inconclusive'}</strong>
              ) : (
                <GaugeCard score={result.overallScore} verdict={result.verdict} lang={lang} />
              )}
              {result.documentScore != null && result.sentenceScore != null && (
                <p className="mt-3 text-sm text-[#52525b] dark:text-[#b6b6c0]">
                  {lang === 'hi' ? 'AI शैली · लेख की बनावट' : 'AI style · Structure'} {result.documentScore}% ·{' '}
                  {lang === 'hi' ? 'वाक्य' : 'Sentences'} {result.sentenceScore}%
                </p>
              )}

              <p className={`mt-4 text-[15px] sm:text-[15.5px] leading-relaxed font-semibold ${summaryColor}`}>
                {result.summary}
              </p>

              {/* ChatGPT / Claude / Gemini / Human style breakdown */}
              <StyleBreakdown items={result.styleBreakdown} lang={lang} />

              {/* Single clean Make Humanize CTA */}
              <button
                type="button"
                onClick={() => onImproveText(text)}
                className="mt-5 w-full h-12 px-5 rounded-full glass-btn-primary text-[15px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wand2 className="w-4 h-4" />
                <span>{lang === 'hi' ? 'ह्यूमनाइज़ करें (Make Humanize)' : 'Make Humanize'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Minimal bottom utility bar */}
            <div className="px-5 py-3.5 sm:px-6 border-t border-[#e4e4e7] dark:border-white/10 flex items-center justify-between gap-3">
              <span className="font-mono text-[12.5px] text-[#71717a] dark:text-[#a1a1aa] tabular-nums">
                {t.sentencesAnalyzed} <strong className="text-[#141518] dark:text-[#f4f4f5]">{result.sentenceCount}</strong>
              </span>

              <button
                type="button"
                onClick={() => void handleCopyReport()}
                className="py-1.5 px-3.5 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                {copiedReport ? <Check className="w-3.5 h-3.5 text-[#0a7a56] dark:text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedReport ? t.copied : t.copyReport}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Clean Neutral Empty State */
          <div className="glass-panel rounded-[30px] p-6 flex flex-col justify-between min-h-[410px] h-full">
            <div>
              <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5]">
                {t.detectionResult}
              </h2>

              <div className="mt-12 text-center max-w-sm mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-[#f4f4f5] dark:bg-[#1e2026] border border-[#e4e4e7] dark:border-white/12 flex items-center justify-center mx-auto text-[#18181b] dark:text-[#f4f4f5]">
                  <ScanSearch className="w-7 h-7" />
                </div>
                <h3 className="mt-5 text-[18px] font-bold text-[#141518] dark:text-[#f4f4f5]">
                  {t.emptyResultTitle.detector}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#52525b] dark:text-[#a1a1aa]">
                  {t.emptyResultDesc.detector}
                </p>
                <button
                  type="button"
                  onClick={handleSample}
                  className="mt-5 px-5 py-2 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors cursor-pointer"
                >
                  {t.trySample}
                </button>
              </div>
            </div>

            <p className="pt-5 border-t border-[#e4e4e7] dark:border-white/10 text-center text-[13px] italic text-[#71717a] dark:text-[#a1a1aa]">
              {t.detectorDisclaimer}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}


function LocalScore({ text, lang, retry }: { text: string; lang: UiLang; retry: () => void }) {
  const words = text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? [];
  const repeated = words.length - new Set(words).size;
  const score = words.length ? Math.round(100 * repeated / words.length) : null;
  const hi = lang === 'hi';
  return (
    <div role="status" className="glass-panel rounded-[30px] p-8 text-center">
      <h2 className="font-bold">{hi ? 'लोकल जाँच · शब्दों का दोहराव' : 'Local check · Word repetition'}</h2>
      <div className="my-6 text-6xl font-bold text-violet-600 dark:text-violet-300">
        {score === null ? '—' : score + '%'}
      </div>
      <p>{hi ? `${words.length} में से ${repeated} शब्द पहले भी आए हैं।` : `${repeated} of ${words.length} words appeared earlier in the text.`}</p>
      <p className="my-5 text-sm opacity-80">{hi ? 'AI जाँच अभी उपलब्ध नहीं है। यह स्कोर सिर्फ़ दोहराव दिखाता है, AI द्वारा लिखे जाने की संभावना नहीं।' : 'AI analysis is unavailable. This score measures repetition only. It cannot tell who wrote the text.'}</p>
      <button type="button" onClick={retry} className="rounded-full bg-violet-600 px-5 py-3 text-white cursor-pointer">
        {hi ? 'AI जाँच फिर करें' : 'Retry AI analysis'}
      </button>
    </div>
  );
}
