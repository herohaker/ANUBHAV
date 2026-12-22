import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { AboutPage } from './components/AboutPage';
import { DetectorWorkspace } from './components/DetectorWorkspace';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { RewriteWorkspace } from './components/RewriteWorkspace';
import { COPY } from './i18n';
import type { DetectionResult, ToolTab, UiLang } from './types';

const THEME_STORAGE_KEY = 'anubhav_theme';
const LANG_STORAGE_KEY = 'anubhav_lang';

type AppView = 'landing' | 'tool' | 'about';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [activeTab, setActiveTab] = useState<ToolTab>('detector');
  const [lang, setLang] = useState<UiLang>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'hi' ? 'hi' : 'en';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark';
  });

  // Shared texts & results so switching tabs preserves work smoothly
  const [draft,setDraft]=useState('');
  const [detectorText, setDetectorText] = useState('');
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [autoRunDetector, setAutoRunDetector] = useState(false);

  const [humanizerText, setHumanizerText] = useState('');
  const [humanizerOutput, setHumanizerOutput] = useState('');
  const [autoRunHumanizer, setAutoRunHumanizer] = useState(false);

  const [autoRunParaphraser, setAutoRunParaphraser] = useState(false);
  const [paraphraserText, setParaphraserText] = useState('');
  const [paraphraserOutput, setParaphraserOutput] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    // Keep neutral Light/Dark strictly in tool view; cosmic violet glass on landing & about
    document.documentElement.dataset.view = view === 'tool' ? 'tool' : 'landing';
  }, [view]);

  const handleToggleDark = () => {
    const nextDark = !isDark;
    const root = document.documentElement;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!docWithVT.startViewTransition || prefersReduced) {
      setIsDark(nextDark);
      return;
    }

    // Light -> Dark wipes top to bottom; Dark -> Light wipes bottom to top
    root.dataset.themeDir = nextDark ? 'down' : 'up';
    root.classList.add('theme-transitioning');

    const transition = docWithVT.startViewTransition(() => {
      root.classList.toggle('dark', nextDark);
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
      flushSync(() => {
        setIsDark(nextDark);
      });
    });

    transition.finished.finally(() => {
      delete root.dataset.themeDir;
      root.classList.remove('theme-transitioning');
    });
  };

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  const openTool = (tab: ToolTab) => {
    setActiveTab(tab);
    setView('tool');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAbout = () => {
    setView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = COPY[lang];

  const handleImproveFromDetector = (text: string) => {
    setHumanizerText(text);
    setHumanizerOutput('');
    setAutoRunHumanizer(true);
    openTool('humanizer');
  };

  const handleSendToDetector = (text: string) => {
    setDetectorText(text);
    setDetectionResult(null);
    setAutoRunDetector(true);
    openTool('detector');
  };

  const handleQuickAnalyze = (text: string, target: ToolTab) => {
    if (target === 'detector') {
      setDetectorText(text);
      setDetectionResult(null);
      setAutoRunDetector(true);
      openTool('detector');
    } else if (target === 'paraphraser') {
      setParaphraserText(text);
      setParaphraserOutput('');
      setAutoRunParaphraser(true);
      openTool(target);
    } else {
      setHumanizerText(text);
      setHumanizerOutput('');
      setAutoRunHumanizer(true);
      openTool('humanizer');
    }
  };

  const toggleLang=()=>setLang(prev=>prev==='en'?'hi':'en');
  function visit(section:'home'|'tour'|'badminton'|'editor'){
    const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    if (view !== 'landing') {
      // Mount the landing sections before focusing or scrolling to one.
      flushSync(() => setView('landing'));
    }
    if(section==='home'){window.scrollTo({top:0,behavior});return}
    if(section==='editor'){
      document.querySelector<HTMLTextAreaElement>('.ink-editor textarea')?.focus({preventScroll:true});
      window.scrollTo({top:0,behavior});
      return;
    }
    document.querySelector('.'+section)?.scrollIntoView({behavior,block:section==='tour'?'start':'center'});
  }

  return (
    <div data-sidebar={view !== 'about'} data-home={view === 'landing'} className="min-h-screen flex flex-col text-[#141518] dark:text-[#f4f4f5]">
      {view !== 'about' && (
        <Sidebar
          activeTool={view === 'tool' ? activeTab : undefined}
          lang={lang}
          dark={isDark}
          toggleLang={toggleLang}
          toggleDark={handleToggleDark}
          openTool={openTool}
          about={openAbout}
          visit={visit}
        />
      )}
      <Header
        activeTab={activeTab}
        isLanding={view === 'landing'}
        isAbout={view === 'about'}
        onGoHome={goHome}
        onOpenAbout={openAbout}
        onSelectTab={openTool}
        lang={lang}
        onToggleLang={toggleLang}
        isDark={isDark}
        onToggleDark={handleToggleDark}
      />

      <main className="flex-1 w-full">
        {view === 'landing' ? (
          <LandingPage text={draft} setText={setDraft}
            lang={lang}
            onOpenTool={openTool}
            onQuickAnalyze={handleQuickAnalyze}
          />
        ) : view === 'about' ? (
          <AboutPage lang={lang} onGoHome={goHome} onOpenTool={openTool} />
        ) : (
          /* Clean, distraction-free neutral Light/Dark Main Tool Workspace */
          <div className="max-w-6xl w-full mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-12">
            {/* Neutral Tool Switcher Strip — fits cleanly on both mobile & desktop with zero clipping */}
            <nav
              aria-label="Writing tools"
              className="mb-5 glass-panel rounded-full p-1.5"
            >
              <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                {(['humanizer', 'detector', 'paraphraser'] as ToolTab[]).map((tab) => {
                  const active = activeTab === tab;
                  const shortLabel =
                    lang === 'hi'
                      ? tab === 'humanizer'
                        ? 'ह्यूमनाइज़र'
                        : tab === 'detector'
                          ? 'डिटेक्टर'
                          : 'पैराफ़्रेज़'
                      : tab === 'humanizer'
                        ? 'Humanizer'
                        : tab === 'detector'
                          ? 'Detector'
                          : 'Paraphrase';
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`h-10 sm:h-11 px-2 sm:px-5 rounded-full text-[12.5px] sm:text-[14.5px] font-semibold transition-all duration-150 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#18181b] text-white dark:bg-[#f4f4f5] dark:text-[#09090b] shadow-sm'
                          : 'text-[#3f3f46] dark:text-[#d4d4d8] hover:bg-black/5 dark:hover:bg-white/8'
                      }`}
                    >
                      <span className="sm:hidden">{shortLabel}</span>
                      <span className="hidden sm:inline">{t.tabs[tab]}</span>
                      {tab === 'detector' && (
                        <span
                          className={`hidden sm:inline text-[10.5px] font-bold tracking-wide px-1.5 py-0.5 rounded-full ${
                            active
                              ? 'bg-white/15 text-white dark:bg-black/10 dark:text-[#18181b]'
                              : 'bg-black/6 dark:bg-white/10 text-[#52525b] dark:text-[#d4d4d8]'
                          }`}
                        >
                          {t.newBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>

            {activeTab === 'detector' && (
              <DetectorWorkspace
                text={detectorText}
                onChangeText={setDetectorText}
                lang={lang}
                result={detectionResult}
                onResult={setDetectionResult}
                onImproveText={handleImproveFromDetector}
                autoRun={autoRunDetector}
                onAutoRunHandled={() => setAutoRunDetector(false)}
              />
            )}

            {activeTab === 'humanizer' && (
              <RewriteWorkspace
                tool="humanizer"
                text={humanizerText}
                onChangeText={setHumanizerText}
                output={humanizerOutput}
                onChangeOutput={setHumanizerOutput}
                lang={lang}
                onSendToDetector={handleSendToDetector}
                autoRun={autoRunHumanizer}
                onAutoRunHandled={() => setAutoRunHumanizer(false)}
              />
            )}

            {activeTab === 'paraphraser' && (
              <RewriteWorkspace
                tool="paraphraser"
                autoRun={autoRunParaphraser}
                onAutoRunHandled={() => setAutoRunParaphraser(false)}
                text={paraphraserText}
                onChangeText={setParaphraserText}
                output={paraphraserOutput}
                onChangeOutput={setParaphraserOutput}
                lang={lang}
                onSendToDetector={handleSendToDetector}
              />
            )}
          </div>
        )}
      </main>

      <footer
        className={
          view !== 'tool'
            ? 'border-t border-black/6 dark:border-white/8 bg-white/30 dark:bg-black/25 backdrop-blur-md'
            : 'border-t border-black/8 dark:border-white/8 bg-white/60 dark:bg-[#101216]/80'
        }
      >
        <div
          className={`mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] ${
            view !== 'tool'
              ? 'max-w-5xl text-[#5e5672] dark:text-[#9c92b4]'
              : 'max-w-6xl text-[#52525b] dark:text-[#a1a1aa]'
          }`}
        >
          <div
            className={`font-semibold ${
              view !== 'tool'
                ? 'text-[#161320] dark:text-white'
                : 'text-[#141518] dark:text-[#f4f4f5]'
            }`}
          >
            अनुभव Humanizer AI
          </div>
          <div>{t.footerNote}</div>
        </div>
      </footer>
    </div>
  );
}
