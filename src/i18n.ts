import type { ToolTab, UiLang } from './types';

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export const MAX_WORDS = 3000;

export const SAMPLE_TEXTS: Record<UiLang, { detector: string; humanizer: string }> = {
  en: {
    detector: `I'd make sure the mistakes remain, the failure remains the evidence that each one was making me learn how to stand up a little straighter.

I'd hold close all those who deserved my gratitude but never got it, and thank them and stay just a little bit longer where the laughter was good.

I would leave my past as it is, the scars, the sunshine, the rain, but would whisper just to the boy: go ahead. The pain's worth it.`,
    humanizer: `In today's rapidly evolving digital landscape, leveraging artificial intelligence plays a crucial role in transforming content creation workflows. Furthermore, it is important to note that organizations can achieve seamless productivity gains by adopting innovative automation solutions. In conclusion, embracing these comprehensive strategies enables businesses to unlock unprecedented efficiency and drive sustainable growth.`,
  },
  hi: {
    detector: `आज के तेजी से बदलते डिजिटल युग में, कृत्रिम बुद्धिमत्ता सामग्री निर्माण की प्रक्रिया में एक महत्वपूर्ण भूमिका निभा रही है। इसके अतिरिक्त, यह ध्यान रखना आवश्यक है कि संगठन स्वचालन समाधानों को अपनाकर उत्पादकता में उल्लेखनीय वृद्धि प्राप्त कर सकते हैं।

मैंने पिछले महीने अपनी डायरी में कुछ पुराने पन्ने पढ़े, जहाँ अधूरे सपनों की लिखावट थोड़ी टेढ़ी थी। फिर भी उन शब्दों में एक अजीब सी सच्चाई थी जो किसी मशीन के बस की बात नहीं लगती।`,
    humanizer: `आज के तेजी से बदलते डिजिटल परिदृश्य में, आर्टिफिशियल इंटेलिजेंस कंटेंट क्रिएशन को बदलने में महत्वपूर्ण भूमिका निभाता है। इसके अलावा, यह नोट करना महत्वपूर्ण है कि व्यवसाय इनोवेटिव टूल्स का उपयोग करके अपनी उत्पादकता को नई ऊंचाइयों तक ले जा सकते हैं। निष्कर्षतः, इन रणनीतियों को अपनाने से दीर्घकालिक सफलता और दक्षता सुनिश्चित होती है।`,
  },
};

export interface CopyBundle {
  brandSuffix: Record<ToolTab, string>;
  brandFull: string;
  kicker: Record<ToolTab, string>;
  headline: Record<ToolTab, { before: string; marker: string; after: string }>;
  tabs: Record<ToolTab, string>;
  newBadge: string;
  yourText: string;
  resultText: string;
  detectionResult: string;
  removeText: string;
  editText: string;
  pasteText: string;
  trySample: string;
  placeholder: Record<ToolTab, string>;
  wordsLabel: string;
  charsLabel: string;
  detectBtn: string;
  humanizeBtn: string;
  paraphraseBtn: string;
  analyzingStatus: Record<ToolTab, string[]>;
  estimatingTime: (sec: number) => string;
  verdictLabel: { ai: string; mixed: string; human: string };
  patternsHeading: string;
  showAll: (count: number) => string;
  hidePatterns: string;
  improveCtaTitle: { ai: string; mixed: string; human: string };
  improveCtaSub: { ai: string; mixed: string; human: string };
  freeTag: string;
  improveBtn: string;
  checkAgainBtn: string;
  sentencesAnalyzed: string;
  copyReport: string;
  copyText: string;
  copied: string;
  regenerate: string;
  detectorDisclaimer: string;
  humanizerDisclaimer: string;
  emptyResultTitle: Record<ToolTab, string>;
  emptyResultDesc: Record<ToolTab, string>;
  highlightsLegend: { ai: string; mixed: string; human: string };
  clickSentenceHint: string;
  selectedSentenceScore: string;
  originalLabel: string;
  resultLabel: string;
  trustItems: string[];
  toneLabel: string;
  lengthLabel: string;
  modeLabel: string;
  tones: Record<string, string>;
  lengths: Record<string, string>;
  modes: Record<string, string>;
  menuTitle: string;
  menuDesc: string;
  menuLight: string;
  menuDark: string;
  feedbackThanks: string;
  footerNote: string;
  styleBreakdownTitle: string;
  styleBreakdownSub: string;
  styleNames: Record<'chatgpt' | 'claude' | 'gemini' | 'human', string>;
  scanStages: Array<{ label: string; sub: string }>;
}

export const COPY: Record<UiLang, CopyBundle> = {
  en: {
    brandSuffix: {
      humanizer: 'Humanizer AI',
      detector: 'AI Detector',
      paraphraser: 'AI Paraphraser',
    },
    brandFull: 'अनुभव Humanizer AI',
    kicker: {
      humanizer: 'अनुभव HUMANIZER AI',
      detector: 'अनुभव AI DETECTOR',
      paraphraser: 'अनुभव AI PARAPHRASER',
    },
    headline: {
      humanizer: {
        before: 'अनुभव Humanizer AI. ',
        marker: 'Turn stiff text',
        after: ' into natural human writing',
      },
      detector: {
        before: 'अनुभव AI Detector. ',
        marker: 'Free AI checker',
        after: ' with Sentence-Level Analysis',
      },
      paraphraser: {
        before: 'अनुभव Paraphraser. ',
        marker: 'Clear rewrites',
        after: ' that keep your original meaning',
      },
    },
    tabs: {
      humanizer: 'AI Humanizer',
      detector: 'AI Detector',
      paraphraser: 'AI Paraphraser',
    },
    newBadge: 'NEW',
    yourText: 'Your text',
    resultText: 'Result text',
    detectionResult: 'Detection result',
    removeText: 'Remove text',
    editText: 'Edit text',
    pasteText: 'Paste',
    trySample: 'Try sample',
    placeholder: {
      humanizer: 'Paste AI-generated or robotic text here to rewrite it in a natural human voice...',
      detector: 'Paste your article, essay, email, or Hindi/English draft to scan every sentence...',
      paraphraser: 'Paste text here to rephrase it cleanly in your preferred style...',
    },
    wordsLabel: 'words',
    charsLabel: 'chars',
    detectBtn: 'Detect AI',
    humanizeBtn: 'Humanize Text',
    paraphraseBtn: 'Paraphrase Text',
    analyzingStatus: {
      humanizer: [
        'Reading context and sentence rhythm...',
        'Analyzing and restructuring the text...',
        'Refining natural human phrasing...',
      ],
      detector: [
        'Splitting paragraphs into sentences...',
        'Checking rhythm and predictability signals...',
        'Calculating sentence-level probabilities...',
      ],
      paraphraser: [
        'Understanding key meaning and tone...',
        'Rewriting sentences for smoother flow...',
        'Polishing final phrasing...',
      ],
    },
    estimatingTime: (sec: number) => `Estimating time: about ${sec} s`,
    verdictLabel: {
      ai: 'AI',
      mixed: 'Mixed',
      human: 'Human',
    },
    patternsHeading: 'This text contains one or more of the following AI writing patterns:',
    showAll: (count: number) => `Show all · ${count} signals`,
    hidePatterns: 'Hide signals',
    improveCtaTitle: {
      ai: 'Reads like AI',
      mixed: 'Partly AI-like',
      human: 'Reads naturally',
    },
    improveCtaSub: {
      ai: 'Want it to read more naturally?',
      mixed: 'Want to smooth out robotic sentences?',
      human: 'Want an even cleaner flow?',
    },
    freeTag: '100% free to use',
    improveBtn: 'Improve this text',
    checkAgainBtn: 'Check with AI Detector',
    sentencesAnalyzed: 'Sentences analyzed:',
    copyReport: 'Copy Report',
    copyText: 'Copy text',
    copied: 'Copied',
    regenerate: 'Regenerate',
    detectorDisclaimer: 'अनुभव AI Detector shows probability, not proof — no AI checker is 100% accurate.',
    humanizerDisclaimer: 'अनुभव Humanizer AI may make mistakes, because humans do too.',
    emptyResultTitle: {
      humanizer: 'Ready to humanize',
      detector: 'Ready to analyze',
      paraphraser: 'Ready to paraphrase',
    },
    emptyResultDesc: {
      humanizer: 'Paste text on the left, pick a tone, and click Humanize Text to get natural human prose.',
      detector: 'Paste text and run Detect AI to see an overall gauge, writing patterns, and sentence-level highlights.',
      paraphraser: 'Paste text, choose a rewriting style, and get a clean, faithful paraphrase.',
    },
    highlightsLegend: {
      ai: 'High AI likelihood',
      mixed: 'Possibly human',
      human: 'Human-like',
    },
    clickSentenceHint: 'Tap any highlighted sentence to view its probability score.',
    selectedSentenceScore: 'AI probability',
    originalLabel: 'Original',
    resultLabel: 'Result',
    trustItems: [
      'No fixed monthly word allowance',
      'Up to 3,000 words per run',
      'No login or signup required',
      'Supports English & Hindi text',
    ],
    toneLabel: 'Tone',
    lengthLabel: 'Length',
    modeLabel: 'Style',
    tones: {
      standard: 'Standard',
      casual: 'Casual',
      formal: 'Formal',
      academic: 'Academic',
      simple: 'Simple',
    },
    lengths: {
      same: 'Same',
      shorter: 'Shorter',
      longer: 'Longer',
    },
    modes: {
      fluent: 'Fluent',
      creative: 'Creative',
      concise: 'Concise',
      professional: 'Professional',
      hindi: 'Hindi (हिंदी)',
    },
    menuTitle: 'अनुभव Humanizer AI',
    menuDesc: 'Simple, clean AI Detector, Humanizer, and Paraphraser with no login required. Ready for Vercel hosting using your server-side Gemini API key.',
    menuLight: 'Light mode',
    menuDark: 'Dark mode',
    feedbackThanks: 'Thanks for your feedback.',
    footerNote: 'Made and designed by Anubhav Pandey',
    styleBreakdownTitle: 'Style signature breakdown',
    styleBreakdownSub: 'Linguistic pattern estimate — not directly queried from OpenAI, Anthropic, or Google.',
    styleNames: {
      chatgpt: 'ChatGPT style',
      claude: 'Claude style',
      gemini: 'Gemini style',
      human: 'Human style',
    },
    scanStages: [
      { label: 'ChatGPT phrasing patterns', sub: 'Transitions & predictable structure' },
      { label: 'Claude tone & symmetry', sub: 'Balanced nuance & measured hedging' },
      { label: 'Gemini factual cadence', sub: 'Neutral informational phrasing' },
      { label: 'Human rhythm & voice', sub: 'Burstiness & personal warmth' },
    ],
  },
  hi: {
    brandSuffix: {
      humanizer: 'Humanizer AI',
      detector: 'AI Detector',
      paraphraser: 'AI Paraphraser',
    },
    brandFull: 'अनुभव Humanizer AI',
    kicker: {
      humanizer: 'अनुभव HUMANIZER AI',
      detector: 'अनुभव AI DETECTOR',
      paraphraser: 'अनुभव AI PARAPHRASER',
    },
    headline: {
      humanizer: {
        before: 'अनुभव Humanizer AI. ',
        marker: 'मशीनी टेक्स्ट को',
        after: ' स्वाभाविक मानवीय भाषा में बदलें',
      },
      detector: {
        before: 'अनुभव AI Detector. ',
        marker: 'मुफ़्त AI चेकर',
        after: ' वाक्य-स्तरीय विश्लेषण के साथ',
      },
      paraphraser: {
        before: 'अनुभव Paraphraser. ',
        marker: 'साफ़ रीराइट',
        after: ' मूल अर्थ को सुरक्षित रखते हुए',
      },
    },
    tabs: {
      humanizer: 'AI Humanizer',
      detector: 'AI Detector',
      paraphraser: 'AI Paraphraser',
    },
    newBadge: 'NEW',
    yourText: 'आपका टेक्स्ट',
    resultText: 'परिणाम टेक्स्ट',
    detectionResult: 'डिटेक्शन परिणाम',
    removeText: 'टेक्स्ट हटाएँ',
    editText: 'संपादित करें',
    pasteText: 'पेस्ट करें',
    trySample: 'उदाहरण देखें',
    placeholder: {
      humanizer: 'यहाँ AI या औपचारिक टेक्स्ट पेस्ट करें ताकि इसे स्वाभाविक मानवीय शैली में लिखा जा सके...',
      detector: 'यहाँ अपना लेख, निबंध, ईमेल या हिंदी/अंग्रेज़ी टेक्स्ट पेस्ट करें...',
      paraphraser: 'नए शब्दों और साफ़ प्रवाह में लिखने के लिए टेक्स्ट यहाँ पेस्ट करें...',
    },
    wordsLabel: 'शब्द',
    charsLabel: 'अक्षर',
    detectBtn: 'AI जाँचें',
    humanizeBtn: 'ह्यूमनाइज़ करें',
    paraphraseBtn: 'पैराफ्रेज़ करें',
    analyzingStatus: {
      humanizer: [
        'टेक्स्ट का संदर्भ और लय समझ रहे हैं...',
        'टेक्स्ट का विश्लेषण और पुनर्गठन जारी है...',
        'स्वाभाविक मानवीय शैली में निखार आ रहा है...',
      ],
      detector: [
        'पैराग्राफ को वाक्यों में बाँट रहे हैं...',
        'लेखन पैटर्न और दोहराव की जाँच हो रही है...',
        'प्रत्येक वाक्य का प्रतिशत निकाला जा रहा है...',
      ],
      paraphraser: [
        'मूल अर्थ और टोन को समझ रहे हैं...',
        'सरल और साफ़ वाक्यों में बदल रहे हैं...',
        'अंतिम रूप दिया जा रहा है...',
      ],
    },
    estimatingTime: (sec: number) => `अनुमानित समय: लगभग ${sec} सेकंड`,
    verdictLabel: {
      ai: 'AI',
      mixed: 'मिश्रित',
      human: 'मानवीय',
    },
    patternsHeading: 'इस टेक्स्ट में निम्न में से एक या अधिक AI लेखन पैटर्न पाए गए हैं:',
    showAll: (count: number) => `सभी देखें · ${count} संकेत`,
    hidePatterns: 'संकेत छुपाएँ',
    improveCtaTitle: {
      ai: 'AI जैसा लगता है',
      mixed: 'आंशिक AI जैसा',
      human: 'स्वाभाविक लगता है',
    },
    improveCtaSub: {
      ai: 'क्या आप इसे और स्वाभाविक बनाना चाहते हैं?',
      mixed: 'मशीनी वाक्यों को बेहतर बनाना चाहते हैं?',
      human: 'क्या आप इसे और निखारना चाहते हैं?',
    },
    freeTag: '100% मुफ़्त उपयोग',
    improveBtn: 'इस टेक्स्ट को सुधारें',
    checkAgainBtn: 'AI Detector से जाँचें',
    sentencesAnalyzed: 'विश्लेषित वाक्य:',
    copyReport: 'रिपोर्ट कॉपी करें',
    copyText: 'टेक्स्ट कॉपी करें',
    copied: 'कॉपी हो गया',
    regenerate: 'फिर से बनाएँ',
    detectorDisclaimer: 'अनुभव AI Detector संभावना दिखाता है, प्रमाण नहीं — कोई भी AI चेकर 100% सटीक नहीं होता।',
    humanizerDisclaimer: 'अनुभव Humanizer AI से भी गलतियाँ हो सकती हैं, क्योंकि इंसानों से भी होती हैं।',
    emptyResultTitle: {
      humanizer: 'ह्यूमनाइज़ के लिए तैयार',
      detector: 'जाँच के लिए तैयार',
      paraphraser: 'पैराफ्रेज़ के लिए तैयार',
    },
    emptyResultDesc: {
      humanizer: 'टेक्स्ट पेस्ट करें, टोन चुनें और स्वाभाविक लेखन के लिए ह्यूमनाइज़ करें दबाएँ।',
      detector: 'कुल स्कोर, लेखन पैटर्न और वाक्य-स्तरीय हाइलाइट्स देखने के लिए AI जाँचें दबाएँ।',
      paraphraser: 'अपनी पसंद की शैली चुनें और साफ़ रीराइट तुरंत प्राप्त करें।',
    },
    highlightsLegend: {
      ai: 'उच्च AI संभावना',
      mixed: 'संभवतः मानवीय',
      human: 'मानवीय शैली',
    },
    clickSentenceHint: 'किसी भी हाइलाइट वाक्य पर टैप करके उसका स्कोर देखें।',
    selectedSentenceScore: 'AI संभावना',
    originalLabel: 'मूल',
    resultLabel: 'परिणाम',
    trustItems: [
      'मासिक शब्द सीमा नहीं',
      'एक बार में 3,000 शब्द तक',
      'कोई लॉगिन या साइनअप नहीं',
      'हिंदी और अंग्रेज़ी दोनों के लिए',
    ],
    toneLabel: 'टोन',
    lengthLabel: 'लंबाई',
    modeLabel: 'शैली',
    tones: {
      standard: 'सामान्य',
      casual: 'बोलचाल',
      formal: 'औपचारिक',
      academic: 'शैक्षणिक',
      simple: 'सरल',
    },
    lengths: {
      same: 'बराबर',
      shorter: 'छोटा',
      longer: 'विस्तृत',
    },
    modes: {
      fluent: 'सहज',
      creative: 'रचनात्मक',
      concise: 'संक्षिप्त',
      professional: 'पेशेवर',
      hindi: 'हिंदी में',
    },
    menuTitle: 'अनुभव Humanizer AI',
    menuDesc: 'बिना लॉगिन के साफ़ और तेज़ AI Detector, Humanizer और Paraphraser। सर्वर-साइड Gemini API की के साथ Vercel पर आसानी से डिप्लॉय करने के लिए तैयार।',
    menuLight: 'लाइट मोड',
    menuDark: 'डार्क मोड',
    feedbackThanks: 'आपकी प्रतिक्रिया के लिए धन्यवाद।',
    footerNote: 'Made and designed by Anubhav Pandey',
    styleBreakdownTitle: 'शैली मिलान विश्लेषण (Style Match)',
    styleBreakdownSub: 'भाषाई पैटर्न पर आधारित अनुमान — OpenAI, Anthropic या Google से सीधे सत्यापित नहीं।',
    styleNames: {
      chatgpt: 'ChatGPT शैली',
      claude: 'Claude शैली',
      gemini: 'Gemini शैली',
      human: 'मानवीय शैली',
    },
    scanStages: [
      { label: 'ChatGPT वाक्य पैटर्न', sub: 'कनेक्टर्स और संरचनात्मक प्रवाह' },
      { label: 'Claude टोन और संतुलन', sub: 'संतुलित और विनम्र अभिव्यक्ति' },
      { label: 'Gemini तथ्यात्मक लय', sub: 'सीधी और स्पष्ट सूचनात्मक भाषा' },
      { label: 'मानवीय लय और भावना', sub: 'स्वाभाविक उतार-चढ़ाव व व्यक्तिगत स्पर्श' },
    ],
  },
};
