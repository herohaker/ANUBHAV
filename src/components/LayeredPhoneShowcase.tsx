import { ArrowRight, Check, ScanSearch, Sparkles, Wand2 } from 'lucide-react';
import type { ToolTab, UiLang } from '../types';
import { BrandMark } from './BrandMark';

interface LayeredPhoneShowcaseProps {
  lang: UiLang;
  onOpenTool: (tab: ToolTab) => void;
}

export function LayeredPhoneShowcase({ lang, onOpenTool }: LayeredPhoneShowcaseProps) {
  const isHi = lang === 'hi';

  return (
    <div className="relative mx-auto w-full max-w-[780px] pt-6 pb-10 sm:py-10 select-none overflow-x-clip">
      {/* Subtle radial glow behind phone stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[460px] h-[300px] sm:h-[420px] rounded-full bg-gradient-to-tr from-[#7c3aed]/28 via-[#a855f7]/18 to-[#10b981]/14 blur-3xl"
      />

      <div className="relative flex items-center justify-center min-h-[470px] sm:min-h-[540px]">
        {/* LEFT BACK LAYER PHONE (slightly angled & faded behind) */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-12 w-[210px] sm:w-[248px] -translate-x-[108%] sm:-translate-x-[112%] -rotate-6 scale-[0.86] sm:scale-[0.9] rounded-[34px] bg-[#f7f6fb]/90 dark:bg-[#171324]/90 border-[5px] border-[#d6d0e4]/70 dark:border-white/12 p-3.5 shadow-2xl opacity-55 dark:opacity-50 backdrop-blur-sm pointer-events-none"
        >
          <div className="mx-auto w-16 h-4 rounded-full bg-[#181326] mb-3" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#6e6486] dark:text-[#a89ec0]">
            {isHi ? 'शैली मिलान' : 'Style Signature'}
          </div>
          <div className="mt-1 text-[20px] font-bold text-[#14101e] dark:text-white">
            ChatGPT
          </div>
          <div className="mt-3 space-y-2">
            {[
              { name: 'ChatGPT', pct: '42%', color: 'bg-teal-500' },
              { name: 'Claude', pct: '28%', color: 'bg-amber-400' },
              { name: 'Gemini', pct: '18%', color: 'bg-blue-500' },
              { name: 'Human', pct: '12%', color: 'bg-emerald-500' },
            ].map((row) => (
              <div key={row.name} className="space-y-1">
                <div className="flex justify-between text-[10px] text-[#4e4663] dark:text-white/70">
                  <span>{row.name}</span>
                  <span>{row.pct}</span>
                </div>
                <div className="h-1.5 rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${row.color}`} style={{ width: row.pct }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-black/5 dark:bg-white/6 p-2.5 text-[10px] text-[#554b6a] dark:text-white/60 leading-snug">
            {isHi
              ? 'वाक्यों की संरचना और प्रवाह के आधार पर अनुमानित स्कोर।'
              : 'Estimated from phrasing rhythm and sentence structure.'}
          </div>
        </div>

        {/* RIGHT BACK LAYER PHONE (slightly angled & faded behind) */}
        <div
          aria-hidden="true"
          className="absolute right-1/2 top-14 w-[210px] sm:w-[248px] translate-x-[108%] sm:translate-x-[112%] rotate-6 scale-[0.86] sm:scale-[0.9] rounded-[34px] bg-[#f7f6fb]/90 dark:bg-[#171324]/90 border-[5px] border-[#d6d0e4]/70 dark:border-white/12 p-3.5 shadow-2xl opacity-55 dark:opacity-50 backdrop-blur-sm pointer-events-none"
        >
          <div className="mx-auto w-16 h-4 rounded-full bg-[#181326] mb-3" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#6e6486] dark:text-[#a89ec0]">
            {isHi ? 'वाक्य जाँच' : 'Sentence Check'}
          </div>
          <div className="mt-3 space-y-2">
            {[
              { label: 'Line 01', status: 'AI Flag', cls: 'bg-rose-500/18 text-rose-600 dark:text-rose-300' },
              { label: 'Line 02', status: 'Mixed', cls: 'bg-amber-400/22 text-amber-700 dark:text-amber-300' },
              { label: 'Line 03', status: 'Human', cls: 'bg-emerald-500/18 text-emerald-700 dark:text-emerald-300' },
              { label: 'Line 04', status: 'Human', cls: 'bg-emerald-500/18 text-emerald-700 dark:text-emerald-300' },
              { label: 'Line 05', status: 'Natural', cls: 'bg-emerald-500/18 text-emerald-700 dark:text-emerald-300' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-black/4 dark:bg-white/5"
              >
                <span className="text-[10.5px] font-medium text-[#3c344f] dark:text-white/75">
                  {item.label}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold ${item.cls}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER FOREGROUND SMARTPHONE (Crisp high-contrast UI matching reference) */}
        <div className="relative z-10 w-[274px] sm:w-[308px] rounded-[40px] bg-[#0f0c17] p-[7px] shadow-[0_32px_90px_-18px_rgba(124,58,237,0.52)] border border-white/18">
          <div className="rounded-[34px] bg-white text-[#111827] pt-3 pb-4 px-4 overflow-hidden">
            {/* Status bar & dynamic island */}
            <div className="flex items-center justify-between px-1 mb-2.5">
              <span className="text-[10px] font-bold text-[#111827]">9:41</span>
              <div className="w-20 h-4.5 rounded-full bg-[#111827]" />
              <div className="flex items-center gap-1">
                <span className="w-3 h-2 rounded-[2px] border border-[#111827]/70 relative inline-block">
                  <span className="absolute inset-[1px] right-[2px] bg-[#111827] rounded-[1px]" />
                </span>
              </div>
            </div>

            {/* Mini App Header inside phone */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <BrandMark className="w-6 h-6 rounded-lg" />
                <span className="text-[13px] font-extrabold tracking-tight text-[#111827]">
                  अनुभव<span className="text-[#7c3aed] ml-0.5">AI</span>
                </span>
              </div>
              <span className="w-7 h-7 rounded-full bg-[#f4f2f9] flex items-center justify-center text-[#7c3aed]">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Greeting */}
            <div className="text-[16px] font-extrabold tracking-tight text-[#111827] mb-2.5">
              {isHi ? 'नमस्ते, विद्यार्थी' : 'Good morning, Student'}
            </div>

            {/* Dark Hero KPI Card inside phone */}
            <div className="rounded-2xl bg-gradient-to-br from-[#1b142d] to-[#0f172a] text-white p-3.5 shadow-md">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/60">
                    {isHi ? 'मानवीय स्कोर' : 'Humanity Score'}
                  </div>
                  <div className="mt-0.5 text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                    94%
                  </div>
                  <div className="mt-1 text-[10px] text-emerald-300 font-medium">
                    {isHi ? 'स्वाभाविक प्रवाह · KVS निबंध' : 'Natural voice · School essay'}
                  </div>
                </div>
                <div className="flex items-end gap-1 h-10 pb-0.5">
                  {[30, 48, 42, 70, 96].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-2 rounded-sm ${
                        i === 4 ? 'bg-emerald-400' : 'bg-white/22'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Two compact metric tiles */}
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#f7f7fa] border border-black/5 p-2.5">
                <div className="text-[16px] font-extrabold text-rose-600 leading-tight tabular-nums">
                  6%
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 mt-0.5">
                  {isHi ? 'AI संकेत' : 'AI Signal'}
                </div>
              </div>
              <div className="rounded-xl bg-[#f7f7fa] border border-black/5 p-2.5">
                <div className="text-[16px] font-extrabold text-emerald-600 leading-tight tabular-nums">
                  3,000
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 mt-0.5">
                  {isHi ? 'शब्द क्षमता' : 'Words Limit'}
                </div>
              </div>
            </div>

            {/* Clean status rows */}
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center justify-between text-[10.5px] font-bold text-zinc-700 px-0.5">
                <span>{isHi ? 'हालिया जाँच' : 'Recent scans'}</span>
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] leading-none">
                  3
                </span>
              </div>
              {[
                { initials: 'SE', name: isHi ? 'सौर ऊर्जा निबंध' : 'Solar Energy Essay', sub: '94% Human', bg: 'bg-emerald-100 text-emerald-700' },
                { initials: 'SC', name: isHi ? 'विज्ञान प्रोजेक्ट' : 'Science Project', sub: '89% Human', bg: 'bg-violet-100 text-violet-700' },
                { initials: 'HN', name: isHi ? 'हिंदी अनुच्छेद' : 'Hindi Paragraph', sub: '96% Human', bg: 'bg-blue-100 text-blue-700' },
              ].map((item) => (
                <div
                  key={item.initials}
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-[#fafafa] border border-black/5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-[9px] font-bold flex items-center justify-center shrink-0 ${item.bg}`}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-bold text-zinc-900 truncate">
                        {item.name}
                      </div>
                      <div className="text-[9px] text-zinc-500">{item.sub}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold inline-flex items-center gap-0.5 shrink-0">
                    <Check className="w-2.5 h-2.5" />
                    OK
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom green/violet CTA button inside phone */}
            <button
              type="button"
              onClick={() => onOpenTool('humanizer')}
              className="mt-3 w-full h-9 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <span>{isHi ? 'एक टैप में Humanize करें' : 'Humanize text now'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* FLOATING GLASS OVERLAY CARD 1 — Top Right (matches "Class 5-A today 28/30") */}
        <div className="z-20 absolute top-14 sm:top-16 right-1 sm:right-8 md:right-16 rounded-[20px] bg-[#141020]/90 backdrop-blur-xl border border-white/16 px-4 py-3 text-white shadow-[0_20px_48px_-10px_rgba(0,0,0,0.65)] pointer-events-none">
          <div className="text-[10.5px] font-medium text-white/65">
            {isHi ? 'आज की जाँच' : 'Essay Score'}
          </div>
          <div className="mt-0.5 text-[24px] sm:text-[26px] font-extrabold tracking-tight leading-none tabular-nums">
            94 <span className="text-white/40 text-[18px]">/ 100</span>
          </div>
          <div className="mt-1 text-[11px] font-medium text-emerald-300">
            {isHi ? 'मौलिक प्रवाह' : 'human flow'}
          </div>
        </div>

        {/* FLOATING GLASS OVERLAY CARD 2 — Lower Left (matches "This month ₹2.4L" + mini bars) */}
        <div className="z-20 absolute bottom-20 sm:bottom-24 left-1 sm:left-8 md:left-16 rounded-[20px] bg-[#141020]/90 backdrop-blur-xl border border-white/16 px-4 py-3 text-white shadow-[0_20px_48px_-10px_rgba(0,0,0,0.65)] pointer-events-none">
          <div className="text-[10.5px] font-medium text-white/65">
            {isHi ? 'औसत गति' : 'Scan speed'}
          </div>
          <div className="mt-0.5 text-[22px] sm:text-[25px] font-extrabold tracking-tight leading-none tabular-nums">
            2.4s
          </div>
          <div className="mt-2.5 flex items-end gap-1.5 h-7">
            {[35, 50, 40, 68, 100].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`w-2.5 rounded-sm ${
                  i === 4 ? 'bg-[#d8b4fe]' : 'bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>

        {/* FLOATING BOTTOM TOAST PILL (matches "Fee reminder sent to 12 parents") */}
        <div className="z-20 absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#151122]/92 backdrop-blur-xl border border-white/16 px-4 py-2.5 text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)] flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-white text-[#151122] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </span>
          <span className="text-[12px] sm:text-[13.5px] font-semibold">
            {isHi
              ? '3 AI वाक्यों को स्वाभाविक बनाया गया'
              : '3 AI sentences rewritten naturally'}
          </span>
        </div>
      </div>

      {/* Quick shortcut pills beneath phone stack */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onOpenTool('detector')}
          className="h-9 px-4 rounded-full glass-subtle text-[12.5px] font-semibold text-[#1e182c] dark:text-white inline-flex items-center gap-1.5 hover:border-[#a855f7]/45 transition-colors cursor-pointer"
        >
          <ScanSearch className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#c084fc]" />
          <span>{isHi ? 'AI डिटेक्टर' : 'AI Detector'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenTool('humanizer')}
          className="h-9 px-4 rounded-full glass-subtle text-[12.5px] font-semibold text-[#1e182c] dark:text-white inline-flex items-center gap-1.5 hover:border-[#10b981]/45 transition-colors cursor-pointer"
        >
          <Wand2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>{isHi ? 'ह्यूमनाइज़र' : 'Humanizer'}</span>
        </button>
      </div>
    </div>
  );
}
