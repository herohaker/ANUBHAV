import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  RotateCcw,
  ScanSearch,
  Sparkles,
  Wand2,
} from 'lucide-react';
import type { ToolTab, UiLang } from '../types';

interface InteractiveShowcaseCardProps {
  lang: UiLang;
  onOpenTool: (tab: ToolTab) => void;
  onQuickAnalyze: (text: string, target: 'detector' | 'humanizer') => void;
}

type ShowcaseTab = 'detector' | 'humanizer' | 'styles' | 'kvs';

interface SentenceRow {
  id: string;
  initials: string;
  avatarCls: string;
  labelEn: string;
  labelHi: string;
  signalEn: string;
  signalHi: string;
  aiDrop: number;
}

const ROWS: SentenceRow[] = [
  {
    id: 'r1',
    initials: 'SE',
    avatarCls: 'bg-rose-100 text-rose-700',
    labelEn: 'Solar Energy Intro',
    labelHi: 'सौर ऊर्जा भूमिका',
    signalEn: 'Formulaic AI opener',
    signalHi: 'औपचारिक AI शुरुआत',
    aiDrop: 29,
  },
  {
    id: 'r2',
    initials: 'CL',
    avatarCls: 'bg-sky-100 text-sky-700',
    labelEn: 'Climate Transition',
    labelHi: 'जलवायु परिवर्तन वाक्य',
    signalEn: 'Over-polished phrasing',
    signalHi: 'अत्यधिक कृत्रिम प्रवाह',
    aiDrop: 31,
  },
  {
    id: 'r3',
    initials: 'HN',
    avatarCls: 'bg-emerald-100 text-emerald-700',
    labelEn: 'Conclusion Line',
    labelHi: 'निष्कर्ष पंक्ति',
    signalEn: 'Repetitive summary',
    signalHi: 'दोहराया गया निष्कर्ष',
    aiDrop: 25,
  },
];

const DEMO_SAMPLE = {
  en: {
    ai: 'In conclusion, solar energy represents a transformative catalyst for sustainable development in modern India. Furthermore, photovoltaic infrastructure seamlessly addresses escalating energy demands.',
    human:
      'Walk past a village roof in Rajasthan or a school campus in Delhi today, and solar panels are quietly running fans and smart boards. Switching to sunlight feels like plain common sense for India.',
  },
  hi: {
    ai: 'निष्कर्षतः, सौर ऊर्जा आधुनिक भारत में सतत विकास के लिए एक परिवर्तनकारी उत्प्रेरक का प्रतिनिधित्व करती है। इसके अतिरिक्त, यह बढ़ती ऊर्जा मांगों को निर्बाध रूप से पूरा करती है।',
    human:
      'आज राजस्थान के गाँव से लेकर दिल्ली के स्कूल की छत तक, सौर पैनल चुपचाप पंखे और स्मार्ट बोर्ड चला रहे हैं। धूप से बिजली बनाना अब हमारे समय की सीधी ज़रूरत है।',
  },
};

export function InteractiveShowcaseCard({
  lang,
  onOpenTool,
  onQuickAnalyze,
}: InteractiveShowcaseCardProps) {
  const [tab, setTab] = useState<ShowcaseTab>('detector');
  const [fixedIds, setFixedIds] = useState<string[]>(['r2']);
  const [slider, setSlider] = useState(72);
  const isHi = lang === 'hi';

  const aiScore = Math.max(
    6,
    91 - ROWS.filter((r) => fixedIds.includes(r.id)).reduce((acc, r) => acc + r.aiDrop, 0),
  );
  const allFixed = fixedIds.length === ROWS.length;

  const toggleFix = (id: string) => {
    setFixedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetAll = () => setFixedIds([]);

  const tabs: Array<{ id: ShowcaseTab; label: string; icon: typeof ScanSearch }> = [
    { id: 'detector', label: isHi ? 'जाँच' : 'Detector', icon: ScanSearch },
    { id: 'humanizer', label: isHi ? 'सुधार' : 'Humanize', icon: Wand2 },
    { id: 'styles', label: isHi ? 'शैली' : 'Styles', icon: BarChart3 },
    { id: 'kvs', label: 'KVS', icon: Award },
  ];

  // Dynamic 7-bar graphic mirroring Screenshot 2 & 3
  const bars = [26, 38, 30, 50, 44, 64, Math.max(24, Math.min(96, aiScore + 4))];

  return (
    <div className="mx-auto w-full max-w-[460px]">
      <div className="text-center mb-5 px-2">
        <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#7c3aed] dark:text-[#c084fc]">
          {isHi ? 'टैप करके आज़माएँ' : 'Interactive Preview'}
        </div>
        <h3 className="mt-1.5 text-[24px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#14101e] dark:text-white leading-tight">
          {isHi ? 'बटन दबाएँ और स्कोर बदलता देखें' : 'Tap around the live app'}
        </h3>
        <p className="mt-1 text-[13.5px] text-[#5e5474] dark:text-[#a89ec0]">
          {isHi
            ? 'नीचे Fix दबाएँ या टैब बदलकर अलग-अलग टूल देखें।'
            : 'Click Fix on any flagged line or switch tabs below.'}
        </p>
      </div>

      {/* Blueprint-subtle framed card area */}
      <div className="relative rounded-[34px] p-3 sm:p-4 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.14),transparent_65%)] border border-black/8 dark:border-white/10">
        {/* Subtle grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[34px] opacity-30 dark:opacity-18"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(139,92,246,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* CRISP ELEVATED WHITE APP CARD (inspired by Screenshots 2 & 3) */}
        <div className="relative z-10 rounded-[28px] bg-white text-[#0f172a] p-5 sm:p-6 shadow-[0_24px_60px_-20px_rgba(20,16,32,0.38)] border border-black/5">
          {tab === 'detector' && (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-zinc-500">
                  {isHi ? 'AI संभावना स्कोर' : 'AI Probability'}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase ${
                    allFixed
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-600'
                  }`}
                >
                  {allFixed ? (isHi ? 'मानवीय' : 'CLEAN') : 'LIVE'}
                </span>
              </div>

              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <div className="text-[44px] sm:text-[50px] font-extrabold tracking-[-0.04em] leading-none tabular-nums text-[#0f172a]">
                  {aiScore}%
                </div>
                {fixedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-[12px] font-semibold text-zinc-500 hover:text-zinc-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isHi ? 'रीसेट' : 'Reset'}</span>
                  </button>
                )}
              </div>

              {/* Rising bar graphic with dynamic rightmost highlighted bar */}
              <div className="mt-5 mb-5 flex items-end gap-2 h-20">
                {bars.map((h, i) => {
                  const isLast = i === bars.length - 1;
                  return (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-[9px] transition-all duration-500 ${
                        isLast
                          ? allFixed
                            ? 'bg-gradient-to-t from-emerald-500 to-emerald-400 shadow-sm'
                            : aiScore <= 40
                              ? 'bg-gradient-to-t from-amber-500 to-amber-400 shadow-sm'
                              : 'bg-gradient-to-t from-rose-600 to-rose-400 shadow-sm'
                          : 'bg-gradient-to-t from-zinc-200 to-zinc-100'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Interactive rows matching Screenshot 2 -> Screenshot 3 toggle */}
              <div className="space-y-2.5">
                {ROWS.map((row) => {
                  const fixed = fixedIds.includes(row.id);
                  return (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#f8f9fc] border border-zinc-100"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-full text-[12px] font-extrabold flex items-center justify-center shrink-0 ${row.avatarCls}`}
                        >
                          {row.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[14px] font-bold text-[#0f172a] truncate">
                            {isHi ? row.labelHi : row.labelEn}
                          </div>
                          <div
                            className={`text-[12px] font-semibold truncate ${
                              fixed ? 'text-emerald-600' : 'text-rose-500'
                            }`}
                          >
                            {fixed
                              ? isHi
                                ? 'स्वाभाविक किया गया'
                                : 'Rewritten naturally'
                              : isHi
                                ? row.signalHi
                                : row.signalEn}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleFix(row.id)}
                        className={`h-9 px-4 rounded-full text-[13px] font-bold transition-all cursor-pointer shrink-0 inline-flex items-center gap-1 ${
                          fixed
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-[#10b981] hover:bg-[#059669] text-white shadow-sm'
                        }`}
                      >
                        {fixed ? (
                          <>
                            <span>{isHi ? 'हो गया' : 'Fixed'}</span>
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </>
                        ) : (
                          <span>{isHi ? 'सुधारें' : 'Fix'}</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'humanizer' && (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-zinc-500">
                  {isHi ? 'लाइव रूपांतरण' : 'Live Humanizer'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[11px] font-bold">
                  {slider >= 55 ? '6% AI' : '91% AI'}
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-[#f8f9fc] border border-zinc-200/70 p-4 text-[14.5px] leading-[1.68] text-zinc-800 min-h-[146px]">
                {slider >= 55 ? DEMO_SAMPLE[lang].human : DEMO_SAMPLE[lang].ai}
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-[11.5px] font-bold text-zinc-500 mb-2">
                  <span>{isHi ? 'AI ड्राफ़्ट' : 'AI Draft'}</span>
                  <span>{isHi ? 'स्वाभाविक' : 'Humanized'}</span>
                </div>
                <div className="relative flex items-center">
                  <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={slider}
                    onChange={(e) => setSlider(Number(e.target.value))}
                    aria-label={isHi ? 'AI और Human टेक्स्ट की तुलना करें' : 'Compare AI and human text'}
                    className="compare-range absolute inset-0 w-full h-6"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onQuickAnalyze(DEMO_SAMPLE[lang].ai, 'humanizer')}
                className="mt-5 w-full h-11 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#d8b4fe]" />
                <span>{isHi ? 'Studio में पूरा आज़माएँ' : 'Open in Full Humanizer'}</span>
              </button>
            </div>
          )}

          {tab === 'styles' && (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-zinc-500">
                  {isHi ? 'AI शैली विश्लेषण' : 'Style Signature'}
                </span>
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  {isHi ? 'अनुमान' : 'Estimate'}
                </span>
              </div>

              <div className="mt-4 space-y-3.5">
                {[
                  { name: 'ChatGPT style', pct: 42, color: 'bg-teal-500', note: 'Balanced essay cadence' },
                  { name: 'Claude style', pct: 24, color: 'bg-amber-400', note: 'Structured transitions' },
                  { name: 'Gemini style', pct: 18, color: 'bg-blue-500', note: 'Concise factual tone' },
                  { name: 'Human voice', pct: 16, color: 'bg-emerald-500', note: 'Personal observations' },
                ].map((s) => (
                  <div key={s.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[13.5px]">
                      <span className="font-bold text-zinc-900">{s.name}</span>
                      <span className="font-extrabold tabular-nums text-zinc-700">{s.pct}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.color}`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-zinc-500">{s.note}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenTool('detector')}
                className="mt-5 w-full h-11 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isHi ? 'अपना टेक्स्ट स्कैन करें' : 'Scan Your Text'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {tab === 'kvs' && (
            <div className="text-center py-2">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#f3effc] border border-[#ddd6fe] flex items-center justify-center text-[#7c3aed]">
                <Award className="w-7 h-7" />
              </div>
              <div className="mt-3 text-[11px] font-bold tracking-[0.16em] uppercase text-[#7c3aed]">
                Kendriya Vidyalaya Sangathan
              </div>
              <h4 className="mt-1 text-[21px] font-extrabold tracking-tight text-[#0f172a]">
                {isHi ? 'छात्र AI नवाचार प्रोजेक्ट' : 'Student AI Project'}
              </h4>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">
                {isHi
                  ? 'अनुभव पांडेय द्वारा तैयार — छात्रों को AI लेखन पैटर्न समझने और मौलिक हिंदी व अंग्रेज़ी में बेहतर लिखने में मदद करने के लिए।'
                  : 'Built by Anubhav Pandey to help students understand AI writing patterns and improve their authentic English & Hindi essays.'}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 text-left">
                {[
                  { k: '3,000', v: isHi ? 'शब्द प्रति स्कैन' : 'Words per scan' },
                  { k: 'EN · HI', v: isHi ? 'दो भाषाओं का सपोर्ट' : 'Bilingual support' },
                  { k: '0 DB', v: isHi ? 'प्राइवेट व सुरक्षित' : 'Private, no login' },
                  { k: 'Live', v: isHi ? 'रियल-टाइम विश्लेषण' : 'Real-time Gemini' },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-xl bg-[#f8f9fc] border border-zinc-100 px-3 py-2.5"
                  >
                    <div className="text-[15px] font-extrabold text-[#0f172a]">{stat.k}</div>
                    <div className="text-[11px] text-zinc-500">{stat.v}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onQuickAnalyze(DEMO_SAMPLE[lang].ai, 'detector')}
                className="mt-4 w-full h-11 rounded-full bg-[#10b981] hover:bg-[#059669] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isHi ? 'शिक्षक डेमो चलाएँ' : 'Run Live Demo'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* DARK FLOATING CAPSULE TAB DOCK (matching Screenshots 2 & 3 exactly!) */}
        <div className="relative z-20 mt-4 rounded-full bg-[#0f1219]/95 backdrop-blur-xl border border-white/14 p-1.5 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75)] grid grid-cols-4 gap-1">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`py-2.5 px-1.5 rounded-full flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-b from-white/18 to-white/6 text-white border border-white/24 shadow-inner'
                    : 'text-white/55 hover:text-white/90 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="leading-none truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
