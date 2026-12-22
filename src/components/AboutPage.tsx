import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Code2,
  HeartHandshake,
  School,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import type { ToolTab, UiLang } from '../types';
import { BrandMark } from './BrandMark';
import { TiltCard3D } from './TiltCard3D';

interface AboutPageProps {
  lang: UiLang;
  onGoHome: () => void;
  onOpenTool: (tab: ToolTab) => void;
}

export function AboutPage({ lang, onGoHome, onOpenTool }: AboutPageProps) {
  const isHi = lang === 'hi';
  const [activeFact, setActiveFact] = useState(0);

  const stats = [
    {
      icon: School,
      value: isHi ? 'कक्षा 8' : 'Class 8',
      label: isHi ? 'केंद्रीय विद्यालय (KVS)' : 'KVS Student',
    },
    {
      icon: Trophy,
      value: isHi ? 'स्टेट लेवल' : 'State Level',
      label: isHi ? 'बैडमिंटन प्लेयर' : 'Badminton Player',
    },
    {
      icon: Code2,
      value: '100%',
      label: isHi ? 'दिल से डिज़ाइन किया' : 'Self-Designed UI',
    },
    {
      icon: Users,
      value: '+1 Friend',
      label: isHi ? 'बग-हंटर व सपोर्ट' : 'Side-Kick Helper',
    },
  ];

  const stories = [
    {
      icon: Code2,
      tag: isHi ? 'असली कहानी' : 'THE CREATOR',
      title: isHi
        ? 'नमस्ते, मैं अनुभव हूँ — कक्षा 8 का छात्र!'
        : 'Hey, I’m Anubhav — 8th Class Student!',
      body: isHi
        ? 'मैं केंद्रीय विद्यालय (KVS) में कक्षा 8 में पढ़ता हूँ। जब मैं गणित के सवालों और अचानक होने वाले सरप्राइज़ टेस्ट से बच पाता हूँ, तब मैं ऐसे ही मस्त ऐप्स डिज़ाइन करता हूँ। हाँ जी, इस पूरे स्टूडियो का डिज़ाइन और आइडिया मैंने खुद तैयार किया है — ताकि AI टूल्स भी देखने में साफ़, मॉडर्न और लिक्विड ग्लास जैसे शानदार लगें!'
        : 'I study in Class 8 at Kendriya Vidyalaya (KVS). When I’m not fighting math equations or dodging surprise class tests, I build and design apps like this one. Yep — I designed this entire AI studio myself so checking and improving writing actually feels crisp, smooth, and fun instead of boring!',
      accent: 'from-[#a855f7]/25 to-transparent',
    },
    {
      icon: Trophy,
      tag: isHi ? 'बैडमिंटन ज़िंदगी' : 'OFF-SCREEN LIFE',
      title: isHi
        ? 'ख़ाली समय? वो तो कोर्ट पर चला जाता है!'
        : 'Spare Time? Mostly on the Badminton Court!',
      body: isHi
        ? 'पढ़ाई के अलावा मेरा असली प्यार बैडमिंटन है। मेरा ज़्यादातर ख़ाली समय स्मैश और लंबी रैली खेलने में निकलता है — और हाँ, मैं एक बार **स्टेट लेवल** तक भी खेल कर आ चुका हूँ! (ऑटोग्राफ़ अभी नहीं मिलेंगे, पहले होमवर्क पूरा करना है)। अगर कभी ऐप में कोई छोटा-मोटा बग दिखे, तो समझ लेना मैं नेट के पास ‘ड्रॉप शॉट’ खेलने में बिज़ी था।'
        : 'Sports take up almost all of my spare time — especially badminton! I love fast rallies, sharp drops, and actually played up to the **State level** once (no autographs yet, exams come first!). So if you ever catch a tiny bug here, just pretend it was a clever drop shot I hit on purpose.',
      accent: 'from-[#10b981]/22 to-transparent',
    },
    {
      icon: HeartHandshake,
      tag: isHi ? 'सच्चा क्रेडिट' : 'FRIEND CREDIT',
      title: isHi
        ? 'थोड़ी बहुत हेल्प मेरे दोस्त ने भी की!'
        : 'A Little Help From My Friend!',
      body: isHi
        ? 'पूरी ईमानदारी के साथ बता दूँ — इसमें थोड़ी बहुत मदद मेरे दोस्त ने भी की है। उसे आप अनऑफ़िशियल टेस्टर, चीफ़ एडवाइज़र, और उस इंसान के रूप में मान सकते हैं जिसने कम से कम 14 बार कहा: “भाई, इस बटन पर थोड़ी और शाइन डाल दे!” उसके बिना ये सफ़र इतना मज़ेदार नहीं होता।'
        : 'Full honesty time: my friend pitched in with a little bit of help too! Think of him as the unofficial tester, hype manager, and the guy who definitely said “bro make this button shinier” at least fourteen times. Teamwork really does make the UI look good.',
      accent: 'from-[#6366f1]/24 to-transparent',
    },
    {
      icon: Award,
      tag: isHi ? 'KVS प्रोजेक्ट' : 'WHY THIS APP',
      title: isHi
        ? 'ये ऐप क्यों बनाया गया?'
        : 'Why I Built अनुभव Humanizer AI',
      body: isHi
        ? 'टीचर्स को रोबोटिक AI निबंध बिल्कुल पसंद नहीं आते, और छात्र अपनी असली बात साफ़ लिखना चाहते हैं। इसलिए मैंने यह टूल बनाया — जो बिना किसी लॉगिन या डेटाबेस के झंझट के हिंदी और अंग्रेज़ी दोनों में AI पैटर्न पहचानता है और टेक्स्ट को स्वाभाविक मानवीय आवाज़ में बदलता है। उम्मीद है KVS के सभी टीचर्स और जजों को ये पसंद आएगा!'
        : 'Teachers spot robotic AI essays instantly, and students just want clear writing that sounds genuinely human. I built this app so anyone can scan English or Hindi text, spot AI patterns, and rewrite drafts cleanly — zero login hassle, zero database clutter, pure useful tech built for our KVS school project.',
      accent: 'from-[#f59e0b]/18 to-transparent',
    },
  ];

  const funFacts = isHi
    ? [
        {
          chip: '🏸 पसंदीदा शॉट',
          text: 'जंप स्मैश और आखिरी पल का ड्रॉप — दोनों से दोस्त परेशान रहते हैं!',
        },
        {
          chip: '💻 कोडिंग समय',
          text: 'जब होमवर्क खत्म हो जाए... या जब होमवर्क करने का मन न हो।',
        },
        {
          chip: '⚡ सबसे बड़ी ताकत',
          text: 'एक हाथ में रैकेट, दूसरे हाथ में कीबोर्ड — दोनों में फ़ुल स्पीड।',
        },
        {
          chip: '🤝 दोस्त का रोल',
          text: 'टेस्टिंग करना, मज़े लेना, और बोलना “भाई बैकग्राउंड थोड़ा और मस्त कर!”',
        },
      ]
    : [
        {
          chip: '🏸 Favorite Shot',
          text: 'Jump smash into the corner — or a sneaky net drop that makes friends stare at the floor.',
        },
        {
          chip: '💻 Coding Schedule',
          text: 'Right after homework... or occasionally when avoiding a really long Hindi essay.',
        },
        {
          chip: '⚡ Superpower',
          text: 'Balancing Class 8 exams, State-level rallies, and late-night liquid glass UI tweaks.',
        },
        {
          chip: '🤝 Friend’s Job',
          text: 'Testing buttons, eating snacks, and saying “bro add one more glow effect right there.”',
        },
      ];

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-16 overflow-x-clip">
      {/* Compact back button */}
      <button
        type="button"
        onClick={onGoHome}
        className="mb-6 h-10 px-4 rounded-full glass-subtle text-[13.5px] font-semibold text-[#1c1629] dark:text-white inline-flex items-center gap-2 hover:bg-white/90 dark:hover:bg-white/14 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{isHi ? 'होम पर वापस जाएँ' : 'Back to Home'}</span>
      </button>

      {/* Hero Creator Card */}
      <TiltCard3D
        maxTilt={4}
        className="rounded-[32px] glass-panel p-6 sm:p-9 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#a855f7]/24 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#10b981]/16 blur-3xl"
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="relative shrink-0">
            <img
              src="/src/assets/images/friend_goat_avatar.png"
              alt="Anubhav Pandey portrait"
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover bg-white ring-4 ring-white/80 dark:ring-white/20 shadow-[0_18px_40px_-10px_rgba(124,58,237,0.45)]"
            />
            <span
              title="Badminton player"
              className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-[#151120] border-2 border-white/80 flex items-center justify-center shadow-lg"
            >
              <BrandMark className="w-7 h-7 rounded-full" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b5cf6]/14 dark:bg-[#a855f7]/22 border border-[#8b5cf6]/28 text-[11.5px] font-bold tracking-wide text-[#5b21b6] dark:text-[#d8b4fe]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isHi ? 'हमारे बारे में · ABOUT US' : 'ABOUT US · CREATOR STORY'}</span>
            </div>

            <h1 className="mt-3 text-[28px] sm:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#14101e] dark:text-white">
              {isHi ? 'अनुभव पांडेय' : 'Anubhav Pandey'}
            </h1>
            <p className="mt-1.5 text-[14.5px] sm:text-[16px] font-semibold text-[#6d28d9] dark:text-[#d8b4fe]">
              {isHi
                ? 'कक्षा 8 · KVS छात्र · ऐप डिज़ाइनर · स्टेट-लेवल बैडमिंटन प्लेयर'
                : 'Class 8 · KVS Student · App Designer · State-Level Badminton Player'}
            </p>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-relaxed text-[#4a4160] dark:text-[#b9b0d0] max-w-xl">
              {isHi
                ? 'आधा कोडर, आधा स्मैश स्पेशलिस्ट, और पूरा स्टूडेंट जो होमवर्क के बीच में भी शानदार AI टूल्स डिज़ाइन कर लेता है।'
                : 'Part app designer, part smash specialist, full-time 8th grader somehow balancing school tests, badminton rallies, and liquid glass UI polish.'}
            </p>
          </div>
        </div>

        {/* 4 Highlight Stat Tiles */}
        <div className="relative z-10 mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-white/55 dark:bg-white/[0.06] border border-black/6 dark:border-white/10 p-3.5 text-center"
              >
                <Icon className="w-4.5 h-4.5 mx-auto text-[#7c3aed] dark:text-[#c084fc]" />
                <div className="mt-1.5 text-[16px] sm:text-[17px] font-extrabold text-[#14101e] dark:text-white leading-tight">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[11.5px] font-medium text-[#5e5474] dark:text-[#a89ec0]">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </TiltCard3D>

      {/* Story Cards Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {stories.map((story) => {
          const Icon = story.icon;
          return (
            <TiltCard3D
              key={story.tag}
              maxTilt={5}
              className="h-full rounded-[28px] glass-panel p-5 sm:p-6 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${story.accent} blur-2xl`}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-9 h-9 rounded-xl bg-[#8b5cf6]/14 dark:bg-[#a855f7]/20 border border-[#8b5cf6]/24 flex items-center justify-center text-[#7c3aed] dark:text-[#d8b4fe]">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#7c3aed] dark:text-[#c084fc]">
                    {story.tag}
                  </span>
                </div>
                <h2 className="text-[19px] sm:text-[21px] font-bold tracking-tight text-[#14101e] dark:text-white leading-snug">
                  {story.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#4f4763] dark:text-[#b7add0]">
                  {story.body.replace(/\*\*/g, '')}
                </p>
              </div>
            </TiltCard3D>
          );
        })}
      </div>

      {/* Interactive Fun Facts Strip */}
      <div className="mt-6 rounded-[28px] glass-panel p-5 sm:p-6">
        <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#7c3aed] dark:text-[#c084fc]">
          {isHi ? 'मज़ेदार बातें (टैप करके पढ़ें)' : 'Quick Fun Facts (Tap to reveal)'}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {funFacts.map((fact, idx) => (
            <button
              key={fact.chip}
              type="button"
              onClick={() => setActiveFact(idx)}
              className={`h-9 px-4 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeFact === idx
                  ? 'violet-studio-btn text-white'
                  : 'glass-subtle text-[#2e2640] dark:text-[#dfd8f0] hover:bg-white/90 dark:hover:bg-white/14'
              }`}
            >
              {fact.chip}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/6 dark:border-white/10 px-4 py-3.5 text-[15px] font-medium leading-relaxed text-[#1a1426] dark:text-white/92">
          {funFacts[activeFact].text}
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onOpenTool('detector')}
          className="h-12 px-6 rounded-full violet-studio-btn text-white text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isHi ? 'Studio आज़माएँ' : 'Try the AI Studio'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="h-12 px-6 rounded-full glass-subtle text-[#1c1629] dark:text-white text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <span>{isHi ? 'होम पर लौटें' : 'Back to Landing'}</span>
        </button>
      </div>
    </div>
  );
}
