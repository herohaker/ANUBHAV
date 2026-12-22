import { useEffect, useState } from 'react';
import { Bot, Scale, UserCheck } from 'lucide-react';
import { COPY } from '../i18n';
import type { UiLang, Verdict } from '../types';

interface GaugeCardProps {
  score: number;
  verdict: Verdict;
  lang: UiLang;
}

export function GaugeCard({ score, verdict, lang }: GaugeCardProps) {
  const t = COPY[lang];
  const target = Math.max(0, Math.min(100, score));
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayScore(target);
      return;
    }

    let frameId = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayScore(0);
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [target]);

  // Needle rotates smoothly from -82deg (HUMAN, 0%) to +82deg (AI, 100%)
  const needleAngle = -82 + (displayScore / 100) * 164;

  const theme = {
    ai: {
      border: 'border-[#c5472b] dark:border-[#d86449]',
      text: 'text-[#b84629] dark:text-[#f08b72]',
      badgeBg: 'bg-[#f4f7fa] dark:bg-[#1d2724]',
      iconColor: 'text-[#3b82f6] dark:text-[#60a5fa]',
    },
    mixed: {
      border: 'border-[#c79316] dark:border-[#d9ab38]',
      text: 'text-[#a37205] dark:text-[#f5c85b]',
      badgeBg: 'bg-[#fbf7e8] dark:bg-[#2a2517]',
      iconColor: 'text-[#b78103] dark:text-[#f5c85b]',
    },
    human: {
      border: 'border-[#0a7a56] dark:border-[#2db486]',
      text: 'text-[#0a7a56] dark:text-[#4ad5a3]',
      badgeBg: 'bg-[#eaf7f0] dark:bg-[#152a21]',
      iconColor: 'text-[#0a7a56] dark:text-[#4ad5a3]',
    },
  }[verdict];

  return (
    <div
      className={`rounded-2xl border ${theme.border} bg-white dark:bg-[#181a1f] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 animate-panel-in overflow-hidden`}
    >
      {/* Left zone: Icon + Stacked Verdict & Score (never collides with gauge) */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full ${theme.badgeBg} flex items-center justify-center shrink-0 border border-black/5 dark:border-white/5`}
          aria-hidden="true"
        >
          {verdict === 'ai' && <Bot className={`w-5 h-5 sm:w-6 sm:h-6 ${theme.iconColor}`} />}
          {verdict === 'mixed' && <Scale className={`w-5 h-5 sm:w-6 sm:h-6 ${theme.iconColor}`} />}
          {verdict === 'human' && <UserCheck className={`w-5 h-5 sm:w-6 sm:h-6 ${theme.iconColor}`} />}
        </div>

        <div className="min-w-0">
          <div className={`text-[18px] sm:text-[22px] font-bold tracking-tight leading-tight truncate ${theme.text}`}>
            {t.verdictLabel[verdict]}
          </div>
          <div className={`mt-0.5 text-[28px] sm:text-[32px] font-bold tabular-nums leading-none ${theme.text}`}>
            {displayScore}
            <span className="text-[16px] sm:text-[18px] font-semibold ml-0.5">% AI</span>
          </div>
        </div>
      </div>

      {/* Right zone: Semi-circular SVG Arc Gauge */}
      <div className="w-[104px] sm:w-[126px] shrink-0" aria-label={`AI probability ${target} percent`}>
        <svg viewBox="0 0 120 74" className="w-full h-auto block">
          <defs>
            <linearGradient id="detectorGaugeArc" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#288959" />
              <stop offset="35%" stopColor="#b9d050" />
              <stop offset="68%" stopColor="#e5b93a" />
              <stop offset="100%" stopColor="#b73923" />
            </linearGradient>
          </defs>

          <path
            d="M 16 56 A 44 44 0 0 1 104 56"
            fill="none"
            stroke="currentColor"
            className="text-[#e4e4e7] dark:text-[#2a2d35]"
            strokeWidth="12"
            strokeLinecap="round"
          />

          <path
            d="M 16 56 A 44 44 0 0 1 104 56"
            fill="none"
            stroke="url(#detectorGaugeArc)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Smooth animated needle */}
          <g transform={`rotate(${needleAngle} 60 56)`}>
            <path d="M 58 56 L 60 18 L 62 56 Z" fill="#18181b" className="dark:fill-[#f4f4f5]" />
          </g>
          <circle cx="60" cy="56" r="5" fill="#18181b" className="dark:fill-[#f4f4f5]" />

          <text
            x="16"
            y="70"
            textAnchor="middle"
            className="fill-[#71717a] dark:fill-[#a1a1aa]"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.04em"
          >
            HUMAN
          </text>
          <text
            x="104"
            y="70"
            textAnchor="middle"
            className="fill-[#71717a] dark:fill-[#a1a1aa]"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.04em"
          >
            AI
          </text>
        </svg>
      </div>
    </div>
  );
}
