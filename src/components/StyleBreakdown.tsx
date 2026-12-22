import { useEffect, useState } from 'react';
import { Bot, Feather, Sparkles, UserCheck } from 'lucide-react';
import { COPY } from '../i18n';
import type { StyleSignal, StyleSource, UiLang } from '../types';

interface StyleBreakdownProps {
  items: StyleSignal[];
  lang: UiLang;
}

const SOURCE_META: Record<
  StyleSource,
  {
    barColor: string;
    iconBg: string;
    iconColor: string;
    Icon: typeof Bot;
  }
> = {
  chatgpt: {
    barColor: 'bg-[#0f8b75] dark:bg-[#2dd4bf]',
    iconBg: 'bg-[#e7f6f3] dark:bg-[#14302b]',
    iconColor: 'text-[#0c7a66] dark:text-[#5eead4]',
    Icon: Bot,
  },
  claude: {
    barColor: 'bg-[#c96f3a] dark:bg-[#f09b63]',
    iconBg: 'bg-[#fbf0e8] dark:bg-[#352319]',
    iconColor: 'text-[#b55e2b] dark:text-[#f5b082]',
    Icon: Feather,
  },
  gemini: {
    barColor: 'bg-[#3b6fd4] dark:bg-[#70a1ff]',
    iconBg: 'bg-[#ebf2fc] dark:bg-[#192842]',
    iconColor: 'text-[#2f5fc0] dark:text-[#8eb5ff]',
    Icon: Sparkles,
  },
  human: {
    barColor: 'bg-[#0a7a56] dark:bg-[#34d399]',
    iconBg: 'bg-[#e6f6ec] dark:bg-[#153124]',
    iconColor: 'text-[#0a7a56] dark:text-[#4ade80]',
    Icon: UserCheck,
  },
};

export function StyleBreakdown({ items, lang }: StyleBreakdownProps) {
  const t = COPY[lang];
  const [revealed, setRevealed] = useState(false);
  const [selectedSource, setSelectedSource] = useState<StyleSource | null>(null);

  useEffect(() => {
    setRevealed(false);
    const id = window.setTimeout(() => setRevealed(true), 90);
    return () => window.clearTimeout(id);
  }, [items]);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-5 pt-5 border-t border-[#e4e4e7] dark:border-white/10">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="text-[14.5px] font-bold text-[#141518] dark:text-[#f4f4f5]">
          {t.styleBreakdownTitle}
        </h3>
        <span
          className="text-[11px] font-medium text-[#71717a] dark:text-[#a1a1aa] shrink-0"
          title={t.styleBreakdownSub}
        >
          {lang === 'hi' ? 'अनुमान' : 'Estimate'}
        </span>
      </div>

      {/* Stacked multi-segment overview bar */}
      <div className="h-2.5 w-full rounded-full bg-[#e4e4e7] dark:bg-[#23262d] overflow-hidden flex mb-4">
        {items.map((item, idx) => {
          const meta = SOURCE_META[item.source];
          return (
            <div
              key={item.source}
              className={`h-full ${meta.barColor} transition-all duration-700 ease-out`}
              style={{
                width: revealed ? `${item.percent}%` : '0%',
                transitionDelay: `${idx * 70}ms`,
              }}
              title={`${t.styleNames[item.source]}: ${item.percent}%`}
            />
          );
        })}
      </div>

      {/* Individual interactive rows */}
      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const meta = SOURCE_META[item.source];
          const Icon = meta.Icon;
          const isSelected = selectedSource === item.source;
          return (
            <button
              key={item.source}
              type="button"
              onClick={() => setSelectedSource(isSelected ? null : item.source)}
              className={`w-full text-left rounded-2xl px-3 py-2.5 border transition-colors ${
                isSelected
                  ? 'bg-[#f4f4f5] dark:bg-[#1e2026] border-[#d4d4d8] dark:border-white/16'
                  : 'bg-[#fafafa] dark:bg-white/3 border-black/5 dark:border-white/7 hover:bg-[#f4f4f5] dark:hover:bg-white/7'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg ${meta.iconBg} ${meta.iconColor} flex items-center justify-center shrink-0`}
                    aria-hidden="true"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#18181b] dark:text-[#e4e4e7] truncate">
                    {t.styleNames[item.source]}
                  </span>
                </div>

                <span className="text-[14px] font-bold tabular-nums text-[#141518] dark:text-[#f4f4f5] shrink-0">
                  {item.percent}%
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full rounded-full bg-[#e4e4e7] dark:bg-[#262930] overflow-hidden">
                <div
                  className={`h-full rounded-full ${meta.barColor} transition-all duration-700 ease-out`}
                  style={{
                    width: revealed ? `${item.percent}%` : '0%',
                    transitionDelay: `${120 + idx * 90}ms`,
                  }}
                />
              </div>

              {isSelected && (
                <p className="mt-2 text-[12.5px] text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
                  {item.note}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
