import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ChevronRight,
  Globe,
  Languages,
  Plus,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { SAMPLE_TEXTS } from '../i18n';
import type { ToolTab, UiLang } from '../types';
import { BrandMark } from './BrandMark';
import { HeroScene3D } from './HeroScene3D';
import { InteractiveShowcaseCard } from './InteractiveShowcaseCard';
import { LayeredPhoneShowcase } from './LayeredPhoneShowcase';
import { TiltCard3D } from './TiltCard3D';

interface LandingPageProps {
  lang: UiLang;
  isDark: boolean;
  onOpenTool: (tab: ToolTab) => void;
  onQuickAnalyze: (text: string, target: 'detector' | 'humanizer') => void;
}

const SAMPLE_ESSAY_AI = {
  en: 'In conclusion, solar energy represents a transformative catalyst for sustainable development in modern India. Furthermore, the rapid deployment of photovoltaic infrastructure seamlessly addresses escalating energy demands while significantly mitigating carbon emissions.',
  hi: 'निष्कर्षतः, सौर ऊर्जा आधुनिक भारत में सतत विकास के लिए एक परिवर्तनकारी उत्प्रेरक का प्रतिनिधित्व करती है। इसके अतिरिक्त, फोटोवोल्टिक अवसंरचना का तीव्र विस्तार बढ़ती ऊर्जा मांगों को निर्बाध रूप से पूरा करता है और कार्बन उत्सर्जन को महत्वपूर्ण रूप से कम करता है।',
};

export function LandingPage({
  lang,
  isDark,
  onOpenTool,
  onQuickAnalyze,
}: LandingPageProps) {
  const [quickText, setQuickText] = useState('');
  const [inputFocused, setInputFocused] = useState(false);
  const isHi = lang === 'hi';

  const handleQuickPlus = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip && clip.trim()) {
        setQuickText(clip.trim());
        return;
      }
    } catch {
      // ignore clipboard permission denial and drop sample text
    }
    setQuickText(SAMPLE_TEXTS[lang].detector);
  };

  const handleQuickSubmit = () => {
    if (quickText.trim()) {
      onQuickAnalyze(quickText.trim(), 'detector');
    } else {
      onOpenTool('detector');
    }
  };

  const showcaseCards = [
    {
      image: '/src/assets/images/kvs_neural_prism_1797878290477.jpg',
      alt: '3D obsidian violet prism representing neural AI detection',
      eyebrow: isHi ? '01 · विश्लेषण' : '01 · DETECTION',
      title: isHi ? 'न्यूरल AI डिटेक्टर' : 'Neural AI Detector',
      desc: isHi
        ? 'वाक्य-दर-वाक्य जाँच कर ChatGPT, Claude और Gemini शैली का प्रतिशत दिखाता है।'
        : 'Scans sentence rhythm and reveals ChatGPT, Claude & Gemini style signals.',
      action: isHi ? 'डिटेक्टर खोलें' : 'Open Detector',
      tab: 'detector' as ToolTab,
      accent: 'from-[#a855f7]/28 via-transparent to-[#38bdf8]/18',
      badge: '91% → 6%',
    },
    {
      image: '/src/assets/images/kvs_humanizer_quill_1797878291597.jpg',
      alt: '3D glass feather quill transforming digital blocks into smooth light ribbons',
      eyebrow: isHi ? '02 · पुनर्लेखन' : '02 · HUMANIZER',
      title: isHi ? 'स्वाभाविक ह्यूमनाइज़र' : 'Natural Humanizer',
      desc: isHi
        ? 'रोबोटिक ड्राफ़्ट को अर्थ बदले बिना साफ़, सरल और स्वाभाविक भाषा में ढालता है।'
        : 'Reshapes stiff AI drafts into clear human phrasing while keeping your meaning.',
      action: isHi ? 'ह्यूमनाइज़र आज़माएँ' : 'Try Humanizer',
      tab: 'humanizer' as ToolTab,
      accent: 'from-[#10b981]/24 via-transparent to-[#a855f7]/20',
      badge: 'EN · हिंदी',
    },
    {
      image: '/src/assets/images/kvs_academic_shield_1797878293751.jpg',
      alt: '3D crystal globe above frosted open books representing academic excellence',
      eyebrow: isHi ? '03 · शैक्षिक सीख' : '03 · LEARNING',
      title: isHi ? 'मौलिक लेखन सहायता' : 'Academic Integrity',
      desc: isHi
        ? 'छात्रों को AI पैटर्न समझने और अपने निबंधों को मौलिक आवाज़ में निखारने के लिए।'
        : 'Helps students spot AI habits and refine school essays in their own voice.',
      action: isHi ? 'पैराफ़्रेज़र खोलें' : 'Open Paraphraser',
      tab: 'paraphraser' as ToolTab,
      accent: 'from-[#6366f1]/28 via-transparent to-[#c084fc]/22',
      badge: 'KVS Project',
    },
  ];

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-2 pb-16 overflow-x-clip">
      {/* 1. CENTERED 3D COSMIC ORB + OVERLAPPING PROMPT BAR */}
      <section className="relative flex flex-col items-center pt-1 sm:pt-3">
        <div
          className="pointer-events-none absolute top-4 w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] rounded-full bg-gradient-to-tr from-[#7c3aed]/35 via-[#a855f7]/24 to-[#6366f1]/22 dark:from-[#7c3aed]/42 dark:via-[#c084fc]/22 dark:to-[#4f46e5]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="w-full max-w-[700px] relative z-10">
          <HeroScene3D isDark={isDark} />
        </div>

        {/* Signature floating prompt input neatly tucked beneath the studio hypercar */}
        <div className="relative z-20 -mt-5 sm:-mt-8 w-full max-w-[560px] hero-prompt-box rounded-[26px] p-4 sm:p-5 animate-panel-in">
          <div className="relative min-h-[54px] flex items-center justify-center px-2">
            {!quickText && !inputFocused && (
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-[18px] sm:text-[21px] font-medium tracking-tight text-[#1e182c]/85 dark:text-white/92 select-none"
                aria-hidden="true"
              >
                {isHi ? 'अपना टेक्स्ट यहाँ पेस्ट करें' : 'Paste your text here'}
                <span className="ml-0.5 inline-block w-[2px] h-6 bg-[#8b5cf6] dark:bg-[#d8b4fe] animate-caret rounded-full" />
              </span>
            )}
            <input
              type="text"
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleQuickSubmit();
              }}
              aria-label={isHi ? 'टेक्स्ट पेस्ट करें' : 'Paste your text here'}
              className={`w-full bg-transparent text-center text-[17px] sm:text-[19px] font-medium text-[#161320] dark:text-white focus:outline-none ${
                !quickText && !inputFocused ? 'caret-transparent' : ''
              }`}
              placeholder={
                inputFocused ? (isHi ? 'टेक्स्ट लिखें या पेस्ट करें...' : 'Type or paste text...') : ''
              }
            />
          </div>

          <div className="mt-3 pt-3.5 border-t border-[#8b5cf6]/18 dark:border-white/12 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => void handleQuickPlus()}
                title={isHi ? 'क्लिपबोर्ड से पेस्ट / उदाहरण' : 'Paste text or load sample'}
                aria-label={isHi ? 'पेस्ट करें' : 'Paste text'}
                className="w-9 h-9 rounded-full bg-black/6 dark:bg-white/10 border border-black/8 dark:border-white/14 text-[#231d32] dark:text-white/90 hover:bg-black/12 dark:hover:bg-white/18 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="text-[12.5px] sm:text-[13.5px] text-[#5e5474] dark:text-[#b0a6c6] truncate">
                {isHi ? 'EN, हिंदी · 3,000 शब्द' : 'EN, Hindi · 3,000 words'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleQuickSubmit}
              className="h-10 px-4 sm:px-5 rounded-full bg-[#1a1426]/90 dark:bg-[#231b35]/95 border border-[#8b5cf6]/45 dark:border-[#c084fc]/35 text-white text-[13.5px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#7c3aed] hover:border-[#c084fc] transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-[0_6px_18px_-6px_rgba(139,92,246,0.5)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d8b4fe]" />
              <span>{isHi ? 'AI जाँचें' : 'Detect AI'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL INTRO + KVS BADGE */}
      <section className="mt-14 sm:mt-16 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle mb-5 text-[12px] font-semibold text-[#5b21b6] dark:text-[#d8b4fe] tracking-wide">
          <Award className="w-3.5 h-3.5" />
          <span>
            {isHi
              ? 'केंद्रीय विद्यालय संगठन · छात्र नवाचार प्रोजेक्ट'
              : 'KVS School Student Innovation Project'}
          </span>
        </div>

        <h2 className="text-[30px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.1]">
          <span className="block text-[#14101e] dark:text-white">
            {isHi ? 'उन्नत AI विश्लेषण' : 'Advanced Detection'}
          </span>
          <span className="block text-[#6e6486] dark:text-[#9c92b4] font-medium mt-0.5">
            {isHi ? 'स्वाभाविक लेखन के लिए' : 'For Natural Writing'}
          </span>
        </h2>

        <p className="mt-4 text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4f4763] dark:text-[#b5abc9] max-w-xl mx-auto">
          {isHi
            ? 'अनुभव AI वाक्यों के AI पैटर्न पहचानता है, ChatGPT, Claude और Gemini शैली दिखाता है, और ड्राफ़्ट को स्वाभाविक मानवीय भाषा में बदलता है।'
            : 'अनुभव AI scans every sentence, compares ChatGPT, Claude & Gemini style signals, and rewrites stiff drafts into natural human writing.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenTool('detector')}
            className="h-12 px-6 rounded-full violet-studio-btn text-white text-[15px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>{isHi ? 'Studio खोलें' : 'Open Studio'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenTool('humanizer')}
            className="h-12 px-6 rounded-full glass-subtle text-[#1c1629] dark:text-white text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-white/90 dark:hover:bg-white/14 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Wand2 className="w-4 h-4 text-[#8b5cf6] dark:text-[#c084fc]" />
            <span>{isHi ? 'Humanize करें' : 'Humanize Text'}</span>
          </button>
        </div>
      </section>

      {/* 3. LAYERED 3-PHONE SHOWCASE (matches Screenshot 1 composition) */}
      <section className="mt-10 sm:mt-14">
        <LayeredPhoneShowcase lang={lang} onOpenTool={onOpenTool} />
      </section>

      {/* 4. INTERACTIVE LIVE APP CARD + DARK FLOATING CAPSULE DOCK (matches Screenshots 2 & 3) */}
      <section className="mt-16 sm:mt-20">
        <InteractiveShowcaseCard
          lang={lang}
          onOpenTool={onOpenTool}
          onQuickAnalyze={onQuickAnalyze}
        />
      </section>

      {/* 5. 3D VISUAL FEATURE GALLERY */}
      <section className="mt-20 sm:mt-24">
        <div className="text-center mb-8">
          <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#7c3aed] dark:text-[#c084fc]">
            {isHi ? '3D स्टूडियो झलक' : 'Inside अनुभव AI'}
          </div>
          <h3 className="mt-1.5 text-[25px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#14101e] dark:text-white leading-tight">
            {isHi ? 'एक प्लेटफ़ॉर्म, तीन स्मार्ट टूल्स' : 'Three focused tools, one studio'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {showcaseCards.map((card) => (
            <TiltCard3D
              key={card.tab}
              maxTilt={8}
              onClick={() => onOpenTool(card.tab)}
              className="group h-full rounded-[28px] glass-panel p-3 flex flex-col justify-between transition-colors hover:border-[#a855f7]/50"
            >
              <div>
                <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#0b0714]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${card.accent} opacity-65`}
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white tabular-nums">
                    {card.badge}
                  </span>
                </div>

                <div className="px-2.5 pt-4 pb-2">
                  <div className="text-[11px] font-bold tracking-[0.14em] text-[#7c3aed] dark:text-[#c084fc]">
                    {card.eyebrow}
                  </div>
                  <h4 className="mt-1 text-[19px] font-bold tracking-tight text-[#14101e] dark:text-white">
                    {card.title}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4f4763] dark:text-[#b2a8c8]">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="px-2.5 pt-3 pb-1.5 flex items-center justify-between text-[13.5px] font-semibold text-[#6d28d9] dark:text-[#d8b4fe]">
                <span>{card.action}</span>
                <span className="w-8 h-8 rounded-full bg-[#8b5cf6]/12 dark:bg-[#a855f7]/18 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* 6. KVS SCHOOL STUDENT PROJECT BANNER */}
      <section className="mt-20 sm:mt-24">
        <TiltCard3D
          maxTilt={5}
          className="rounded-[32px] p-6 sm:p-10 bg-gradient-to-br from-[#1d1333] via-[#130d21] to-[#0a0712] border border-[#a855f7]/35 shadow-[0_28px_72px_-20px_rgba(109,40,217,0.45)] text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-72 h-72 rounded-full bg-[#8b5cf6]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 w-72 h-72 rounded-full bg-[#6366f1]/22 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <BrandMark className="w-11 h-11 rounded-2xl shadow-lg" />
                <div>
                  <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d8b4fe]">
                    Kendriya Vidyalaya Sangathan
                  </div>
                  <div className="text-[14px] font-semibold text-white/85">
                    {isHi ? 'छात्र AI नवाचार प्रदर्शनी प्रोजेक्ट' : 'Student AI Innovation Showcase'}
                  </div>
                </div>
              </div>

              <h3 className="text-[26px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.15]">
                {isHi
                  ? 'ईमानदार और बेहतर लेखन के लिए तैयार किया गया'
                  : 'Designed for Smarter, Honest Writing'}
              </h3>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed text-white/75">
                {isHi
                  ? 'यह प्रोजेक्ट अनुभव पांडेय द्वारा KVS विद्यालय के लिए बनाया गया है — ताकि छात्र और शिक्षक वास्तविक समय में AI टेक्स्ट को समझ सकें और अपनी मौलिक लेखन शैली सुधार सकें।'
                  : 'Created by Anubhav Pandey as a KVS school project to demonstrate how modern AI can help students analyze writing patterns and strengthen their authentic voice.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { icon: Languages, label: isHi ? 'हिंदी + अंग्रेज़ी' : 'Hindi & English' },
                  { icon: ShieldCheck, label: isHi ? 'सुरक्षित, डेटाबेस रहित' : 'No Database / Private' },
                  { icon: Globe, label: isHi ? 'रियल-टाइम AI' : 'Real-Time Gemini AI' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="px-3.5 py-1.5 rounded-full bg-white/8 border border-white/14 text-[12.5px] font-medium text-white/90 inline-flex items-center gap-1.5"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#c084fc]" />
                      <span>{item.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:min-w-[220px]">
              <button
                type="button"
                onClick={() => onQuickAnalyze(SAMPLE_ESSAY_AI[lang], 'detector')}
                className="h-12 px-6 rounded-full violet-studio-btn text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isHi ? 'लाइव डेमो चलाएँ' : 'Run Live Demo'}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenTool('detector')}
                className="h-12 px-6 rounded-full bg-white/10 hover:bg-white/16 border border-white/18 text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isHi ? 'पूरा Studio खोलें' : 'Launch Full Studio'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </TiltCard3D>

        {/* Funny Badminton Parody Conversation Thread */}
        <div className="mt-16 sm:mt-20 max-w-2xl mx-auto">
          <div className="space-y-4 relative">
            {/* Subtle vertical thread connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-9 sm:left-11 top-16 bottom-12 w-px bg-gradient-to-b from-[#a855f7]/45 via-black/15 dark:via-white/20 to-transparent"
            />

            {/* Card 1: Self-proclaimed GOAT badminton player */}
            <TiltCard3D
              maxTilt={3}
              className="rounded-[26px] glass-panel p-5 sm:p-6 flex items-start gap-4"
            >
              <img
                src="/src/assets/images/friend_goat_avatar.png"
                alt="Anubhav smiling portrait"
                loading="lazy"
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-full object-cover shrink-0 bg-white ring-2 ring-white/80 dark:ring-white/20 shadow-md"
              />
              <div className="min-w-0">
                <div className="text-[11px] sm:text-[12px] font-bold tracking-[0.08em] uppercase text-[#5e5474] dark:text-[#b7add0]">
                  {isHi
                    ? 'वर्ल्ड का GOAT 🐐 बैडमिंटन प्लेयर'
                    : 'WORLD’S GOAT 🐐 BADMINTON PLAYER'}
                </div>
                <p className="mt-1.5 text-[16.5px] sm:text-[19px] font-bold tracking-[-0.015em] leading-[1.38] text-[#14101e] dark:text-white">
                  {isHi
                    ? 'मैंने ये AI ऐप बना दिया। बिना रैकेट के अब तक की सबसे बेस्ट चीज़ लॉन्च की है।'
                    : 'I built this AI app. Best thing I’ve launched without a racket.'}
                </p>
              </div>
            </TiltCard3D>

            {/* Card 2: Anders Antonsen parody reply */}
            <div className="pl-7 sm:pl-12">
              <TiltCard3D
                maxTilt={3}
                className="rounded-[26px] glass-panel p-5 sm:p-6 flex items-start gap-4"
              >
                <div
                  aria-hidden="true"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#e8effc] dark:bg-white/10 border border-black/8 dark:border-white/14 text-[#1e3a8a] dark:text-[#d8b4fe] text-[13px] font-extrabold flex items-center justify-center shrink-0"
                >
                  AA
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13.5px] sm:text-[14px] font-bold text-[#1f1930] dark:text-white/92">
                      Anders Antonsen
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#e8effc] dark:bg-white/10 border border-black/6 dark:border-white/12 text-[10px] font-bold tracking-[0.08em] uppercase text-[#435378] dark:text-[#c7d2fe]">
                      {isHi ? 'पैरोडी' : 'PARODY'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[16px] sm:text-[18px] font-bold tracking-[-0.015em] leading-[1.4] text-[#14101e] dark:text-white">
                    {isHi
                      ? 'ठीक है, मैं बैडमिंटन छोड़ कर ऐप बना रहा हूँ। अगर मेरा ऐप क्रैश हुआ तो उसे ‘ड्रॉप शॉट’ बोलूँगा।'
                      : 'Fine, I’m quitting badminton and making apps too. If mine crashes, I’m calling it a drop shot.'}
                  </p>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 text-[13px] text-[#4e4663] dark:text-[#b2a8c8]">
          {[
            isHi ? '3,000 शब्द प्रति रन' : '3,000 words per run',
            isHi ? 'मोबाइल और डेस्कटॉप तैयार' : 'Mobile & desktop ready',
            isHi ? 'हिंदी और अंग्रेज़ी सपोर्ट' : 'Hindi & English ready',
            isHi ? 'बिना लॉगिन के उपयोग' : 'Instant open access',
          ].map((item) => (
            <span
              key={item}
              className="px-3.5 py-1.5 rounded-full glass-subtle inline-flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5 text-[#8b5cf6] dark:text-[#c084fc] shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
