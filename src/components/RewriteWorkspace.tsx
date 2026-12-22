import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ClipboardPaste,
  Copy,
  FileText,
  RefreshCw,
  Wand2,
} from 'lucide-react';
import { COPY, MAX_WORDS, SAMPLE_TEXTS, countWords } from '../i18n';
import type { HumanizeLength, HumanizeTone, ParaphraseMode, UiLang } from '../types';
import { ProgressPanel } from './ProgressPanel';

interface RewriteWorkspaceProps {
  tool: 'humanizer' | 'paraphraser';
  text: string;
  onChangeText: (value: string) => void;
  output: string;
  onChangeOutput: (value: string) => void;
  lang: UiLang;
  onSendToDetector: (text: string) => void;
  autoRun?: boolean;
  onAutoRunHandled?: () => void;
}

const HUMANIZE_TONES: HumanizeTone[] = ['standard', 'casual', 'formal', 'academic', 'simple'];
const HUMANIZE_LENGTHS: HumanizeLength[] = ['same', 'shorter', 'longer'];
const PARAPHRASE_MODES: ParaphraseMode[] = ['fluent', 'creative', 'concise', 'professional', 'hindi'];

export function RewriteWorkspace({
  tool,
  text,
  onChangeText,
  output,
  onChangeOutput,
  lang,
  onSendToDetector,
  autoRun,
  onAutoRunHandled,
}: RewriteWorkspaceProps) {
  const t = COPY[lang];
  const [tone, setTone] = useState<HumanizeTone>('standard');
  const [length, setLength] = useState<HumanizeLength>('same');
  const [mode, setMode] = useState<ParaphraseMode>('fluent');
  const [loading, setLoading] = useState(false);
  const [streamingStarted, setStreamingStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const wordCount = useMemo(() => countWords(text), [text]);
  const outputWords = useMemo(() => countWords(output), [output]);
  const overLimit = wordCount > MAX_WORDS;

  const runRewrite = async (inputText: string) => {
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

    setError(null);
    setLoading(true);
    setStreamingStarted(false);
    onChangeOutput('');

    const endpoint = tool === 'humanizer' ? '/api/humanize' : '/api/paraphrase';
    const payload =
      tool === 'humanizer'
        ? { text: trimmed, tone, length }
        : { text: trimmed, mode };

    const controller = new AbortController();
    const abort = () => controller.abort();
    let timer = window.setTimeout(abort, 30000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.status === 400 || response.status === 413) {
        setError(lang === 'hi' ? 'टेक्स्ट जाँचें या छोटा करें।' : 'Check your input or try a shorter text.');
        return;
      }
      if (!response.ok || !response.body) throw new Error('Service unavailable');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let complete = false;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        window.clearTimeout(timer);
        timer = window.setTimeout(abort, 30000);
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split('\n\n');
        buffer = parts.pop() || '';

        for (const chunk of parts) {
          const line = chunk.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;
          const evt = JSON.parse(jsonStr);
          if (evt.type === 'delta' && typeof evt.text === 'string') {
            if (!accumulated) setStreamingStarted(true);
            accumulated += evt.text;
            onChangeOutput(accumulated);
          } else if (evt.type === 'done') {
            complete = true;
          } else if (evt.type === 'error') {
            throw new Error(evt.error || 'AI service returned an error.');
          }
        }
      }

      if (!complete || !accumulated.trim()) {
        throw new Error('No output text was received. Please try again.');
      }
    } catch {
      controller.abort();
      onChangeOutput('');
      setStreamingStarted(false);
      setError(lang === 'hi'
        ? 'अभी बहुत ज़्यादा अनुरोध हैं या सेवा उपलब्ध नहीं है। थोड़ी देर बाद फिर कोशिश करें।'
        : 'Too many requests or the service is unavailable. Please try again in a few minutes.');
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  };

  const autoRanRef = useRef(false);
  useEffect(() => {
    if (autoRun && !autoRanRef.current && !loading && text.trim()) {
      autoRanRef.current = true;
      onAutoRunHandled?.();
      void runRewrite(text);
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
        setError(null);
      }
    } catch {
      setError(
        lang === 'hi'
          ? 'क्लिपबोर्ड एक्सेस नहीं मिला। कृपया सीधे पेस्ट करें।'
          : 'Clipboard access blocked. Please paste directly into the box.',
      );
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(lang === 'hi' ? 'टेक्स्ट कॉपी नहीं हो सका।' : 'Could not copy text.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Options bar — clean responsive pills on both mobile & desktop */}
      <div className="glass-panel rounded-[22px] sm:rounded-[26px] px-3.5 sm:px-5 py-3">
        {tool === 'humanizer' ? (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
              <span className="text-[11.5px] sm:text-[12.5px] font-bold uppercase tracking-wider text-[#64748b] dark:text-[#a1a1aa] shrink-0">
                {t.toneLabel}
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 sm:flex-wrap">
                {HUMANIZE_TONES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTone(item)}
                    className={`h-8 sm:h-9 px-3.5 rounded-full text-[12.5px] sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      tone === item
                        ? 'bg-[#18181b] text-white dark:bg-[#f4f4f5] dark:text-[#09090b] shadow-sm'
                        : 'bg-black/[0.045] dark:bg-white/[0.06] text-[#3f3f46] dark:text-[#d4d4d8] hover:bg-black/[0.09] dark:hover:bg-white/[0.12]'
                    }`}
                  >
                    {t.tones[item]}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden lg:block w-px h-6 bg-black/10 dark:bg-white/12 shrink-0" />

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
              <span className="text-[11.5px] sm:text-[12.5px] font-bold uppercase tracking-wider text-[#64748b] dark:text-[#a1a1aa] shrink-0">
                {t.lengthLabel}
              </span>
              <div className="grid grid-cols-3 sm:flex items-center gap-1.5 bg-black/[0.04] dark:bg-white/[0.05] p-1 rounded-full">
                {HUMANIZE_LENGTHS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLength(item)}
                    className={`h-7 sm:h-8 px-3 sm:px-3.5 rounded-full text-[12.5px] sm:text-[13px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      length === item
                        ? 'bg-white text-[#141518] dark:bg-[#f4f4f5] dark:text-[#09090b] shadow-sm'
                        : 'text-[#52525b] dark:text-[#a1a1aa] hover:text-[#141518] dark:hover:text-white'
                    }`}
                  >
                    {t.lengths[item]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-[11.5px] sm:text-[12.5px] font-bold uppercase tracking-wider text-[#64748b] dark:text-[#a1a1aa] shrink-0 sm:mr-1">
              {t.modeLabel}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 sm:flex-wrap">
              {PARAPHRASE_MODES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`h-8 sm:h-9 px-3.5 sm:px-4 rounded-full text-[12.5px] sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === item
                      ? 'bg-[#18181b] text-white dark:bg-[#f4f4f5] dark:text-[#09090b] shadow-sm'
                      : 'bg-black/[0.045] dark:bg-white/[0.06] text-[#3f3f46] dark:text-[#d4d4d8] hover:bg-black/[0.09] dark:hover:bg-white/[0.12]'
                  }`}
                >
                  {t.modes[item]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
        {/* Input Card */}
        <section className="relative overflow-hidden glass-panel rounded-[30px] p-5 sm:p-6 flex flex-col min-h-[410px]">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#e4e4e7] dark:border-white/10">
            <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5]">{t.yourText}</h2>
            {text.length > 0 && !loading && (
              <button
                type="button"
                onClick={() => {
                  onChangeText('');
                  onChangeOutput('');
                  setError(null);
                }}
                className="px-4 py-1.5 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13px] font-semibold text-[#27272a] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.removeText}
              </button>
            )}
          </div>

          {loading ? (
            <div className="relative flex-1 min-h-[260px] mt-3 rounded-2xl bg-[#f4f4f5]/70 dark:bg-[#101216]/70 border border-black/6 dark:border-white/8 p-4 overflow-hidden select-none">
              <div className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#27272a]/50 dark:text-[#e4e4e7]/45 whitespace-pre-wrap blur-[0.4px]">
                {text}
              </div>
              <div
                className="pointer-events-none absolute inset-x-0 h-[84px] scan-beam-overlay"
                aria-hidden="true"
              >
                <div className="h-full w-full bg-gradient-to-b from-transparent via-black/6 to-black/14 dark:via-white/8 dark:to-white/20" />
                <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#18181b] to-transparent dark:via-white shadow-[0_0_16px_rgba(0,0,0,0.3)] dark:shadow-[0_0_18px_rgba(255,255,255,0.7)]" />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white/92 dark:bg-[#181a1f]/92 border border-black/10 dark:border-white/14 shadow-sm flex items-center gap-2 text-[12px] font-semibold text-[#18181b] dark:text-[#f4f4f5] whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#18181b] dark:bg-white animate-pulse" />
                <span>
                  {tool === 'humanizer'
                    ? lang === 'hi'
                      ? 'ह्यूमनाइज़ हो रहा है...'
                      : 'Humanizing text...'
                    : lang === 'hi'
                      ? 'पैराफ़्रेज़ हो रहा है...'
                      : 'Rewriting text...'}
                </span>
              </div>
            </div>
          ) : (
            <textarea
              value={text}
              onChange={(e) => {
                onChangeText(e.target.value);
                if (error) setError(null);
              }}
              placeholder={t.placeholder[tool]}
              className="flex-1 w-full min-h-[245px] pt-3 resize-none bg-transparent text-[16px] leading-[1.7] text-[#141518] dark:text-[#f4f4f5] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] focus:outline-none"
            />
          )}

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
                onClick={() => {
                  onChangeText(SAMPLE_TEXTS[lang].humanizer);
                  setError(null);
                }}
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
            </div>

            <button
              type="button"
              disabled={loading || !text.trim() || overLimit}
              onClick={() => void runRewrite(text)}
              className="px-6 py-2.5 rounded-full glass-btn-primary disabled:opacity-45 disabled:cursor-not-allowed text-[14.5px] font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Wand2 className="w-4 h-4" />
              {tool === 'humanizer' ? t.humanizeBtn : t.paraphraseBtn}
            </button>
          </div>
        </section>

        {/* Output / Progress Card matching Screenshot 1 */}
        <section className="flex flex-col">
          {loading && !streamingStarted ? (
            <ProgressPanel
              title={t.resultText}
              tool={tool}
              wordCount={wordCount}
              lang={lang}
              disclaimer={t.humanizerDisclaimer}
            />
          ) : (
            <div className="glass-panel rounded-[30px] overflow-hidden flex flex-col justify-between min-h-[410px] h-full">
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#e4e4e7] dark:border-white/10">
                  <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5]">
                    {t.resultText}
                  </h2>
                  {output && (
                    <span className="text-[12.5px] text-[#71717a] dark:text-[#a1a1aa] tabular-nums">
                      {t.originalLabel}: {wordCount} · {t.resultLabel}: {outputWords}
                    </span>
                  )}
                </div>

                {output ? (
                  <div className="flex-1 pt-4 text-[16px] leading-[1.78] text-[#141518] dark:text-[#f4f4f5] whitespace-pre-wrap">
                    {output}
                    {loading && (
                      <span className="inline-block w-1.5 h-4 ml-1 bg-[#18181b] dark:bg-[#f4f4f5] align-middle animate-pulse" />
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto py-10">
                    <div className="w-16 h-16 rounded-2xl bg-[#f4f4f5] dark:bg-[#1e2026] border border-[#e4e4e7] dark:border-white/12 flex items-center justify-center text-[#18181b] dark:text-[#f4f4f5]">
                      <Wand2 className="w-7 h-7" />
                    </div>
                    <h3 className="mt-5 text-[18px] font-bold text-[#141518] dark:text-[#f4f4f5]">
                      {t.emptyResultTitle[tool]}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#52525b] dark:text-[#a1a1aa]">
                      {t.emptyResultDesc[tool]}
                    </p>
                  </div>
                )}

                {output && !loading && (
                  <div className="pt-5 mt-4 border-t border-[#e4e4e7] dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopy()}
                        className="px-4 py-2 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {copied ? <Check className="w-4 h-4 text-[#0a7a56] dark:text-[#4ade80]" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? t.copied : t.copyText}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void runRewrite(text)}
                        className="px-4 py-2 rounded-full border border-[#d4d4d8] dark:border-white/14 text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] hover:bg-[#f4f4f5] dark:hover:bg-white/8 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{t.regenerate}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSendToDetector(output)}
                      className="px-4 py-2 rounded-full glass-btn-primary text-[13.5px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.checkAgainBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-black/6 dark:border-white/8 bg-[#fafafa] dark:bg-black/20 text-center">
                <p className="text-[13px] italic text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
                  {t.humanizerDisclaimer}
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
