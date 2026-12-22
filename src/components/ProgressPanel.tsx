import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { COPY } from '../i18n';
import type { ToolTab, UiLang } from '../types';

interface ProgressPanelProps {
  title: string;
  tool: ToolTab;
  wordCount: number;
  lang: UiLang;
  disclaimer: string;
}

export function ProgressPanel({ title, tool, wordCount, lang, disclaimer }: ProgressPanelProps) {
  const t = COPY[lang];
  const estimatedTotalSec = Math.max(4, Math.min(18, Math.round(wordCount / 30) + 4));
  const [progress, setProgress] = useState(8);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      setElapsedSec(elapsed);
      // Fast, lively initial progression that settles smoothly up to 96%
      const target = Math.min(96, 8 + (1 - Math.exp(-elapsed / 1.45)) * 88);
      setProgress(Math.round(target));
    }, 90);

    return () => window.clearInterval(timer);
  }, [estimatedTotalSec]);

  const remainingSec = Math.max(1, Math.round(estimatedTotalSec - elapsedSec));
  const messages = t.analyzingStatus[tool];
  const stageIdx = progress < 35 ? 0 : progress < 72 ? 1 : 2;
  const statusText = messages[stageIdx];

  // For detector mode, compute which multi-pass signature checks have completed / are active
  const activeCheckIdx = progress < 28 ? 0 : progress < 52 ? 1 : progress < 76 ? 2 : 3;

  return (
    <div className="glass-panel rounded-[30px] overflow-hidden flex flex-col justify-between h-full animate-panel-in">
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#141518] dark:text-[#f4f4f5]">{title}</h2>
          <Loader2 className="w-4 h-4 text-[#18181b] dark:text-[#f4f4f5] animate-spin" />
        </div>

        <div className="mt-3.5 flex items-center gap-2.5 text-[14.5px] text-[#52525b] dark:text-[#a1a1aa]">
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#18181b] dark:bg-[#f4f4f5] shrink-0 animate-pulse"
            aria-hidden="true"
          />
          <span>{statusText}</span>
        </div>

        {/* Neutral monochrome progress bar with animated sheen */}
        <div className="mt-4 h-3.5 w-full rounded-full bg-[#e4e4e7] dark:bg-[#23262d] border border-black/5 dark:border-white/8 overflow-hidden">
          <div
            className="relative h-full rounded-full progress-emerald-amber progress-sheen overflow-hidden transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Big tabular percentage + mono estimate */}
        <div className="mt-4 flex items-baseline justify-between gap-4 flex-wrap">
          <div className="text-[48px] sm:text-[54px] font-bold leading-none tracking-tight text-[#141518] dark:text-[#f4f4f5] tabular-nums">
            {progress}%
          </div>
          <div className="font-mono text-[13px] sm:text-[13.5px] text-[#52525b] dark:text-[#a1a1aa] tabular-nums">
            {t.estimatingTime(remainingSec)}
          </div>
        </div>

        {tool === 'detector' ? (
          /* Animated multi-style signature checklist */
          <div className="mt-6 space-y-2.5">
            {t.scanStages.map((stage, idx) => {
              const done = idx < activeCheckIdx;
              const current = idx === activeCheckIdx;
              return (
                <div
                  key={stage.label}
                  className={`rounded-2xl px-3.5 py-2.5 border transition-all duration-300 flex items-center justify-between gap-3 ${
                    done
                      ? 'bg-[#f4f4f5] dark:bg-[#1e2128] border-[#d4d4d8] dark:border-white/15'
                      : current
                        ? 'bg-[#fafafa] dark:bg-[#1a1c22] border-[#18181b]/30 dark:border-white/30'
                        : 'bg-white/40 dark:bg-white/3 border-black/5 dark:border-white/6 opacity-55'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#141518] dark:text-[#f4f4f5] truncate">
                      {stage.label}
                    </div>
                    <div className="text-[12px] text-[#71717a] dark:text-[#a1a1aa] truncate">
                      {stage.sub}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {done ? (
                      <span className="w-6 h-6 rounded-full bg-[#18181b] dark:bg-[#f4f4f5] text-white dark:text-[#09090b] flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    ) : current ? (
                      <Loader2 className="w-5 h-5 text-[#18181b] dark:text-[#f4f4f5] animate-spin" />
                    ) : (
                      <span className="block w-5 h-5 rounded-full border-2 border-[#d4d4d8] dark:border-[#343842]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Rounded warm-neutral skeleton shimmer bars matching screenshot 1 */
          <div className="mt-7 space-y-3.5" aria-hidden="true">
            <div className="h-12 w-full rounded-2xl skeleton-shimmer" />
            <div className="space-y-2.5 pt-1">
              <div className="h-4 w-full rounded-full skeleton-shimmer" />
              <div className="h-4 w-[96%] rounded-full skeleton-shimmer" />
              <div className="h-4 w-[98%] rounded-full skeleton-shimmer" />
              <div className="h-4 w-[92%] rounded-full skeleton-shimmer" />
              <div className="h-4 w-[58%] rounded-full skeleton-shimmer" />
            </div>
            <div className="h-16 w-full rounded-2xl skeleton-shimmer mt-2" />
            <div className="h-4 w-[84%] rounded-full skeleton-shimmer" />
          </div>
        )}
      </div>

      <div className="px-5 py-4 border-t border-black/6 dark:border-white/8 bg-[#fafafa] dark:bg-black/20 text-center">
        <p className="text-[13.5px] italic text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
          {disclaimer}
        </p>
      </div>
    </div>
  );
}
