import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Globe, Home, Info, Menu, Moon, Sun, X } from 'lucide-react';
import { COPY } from '../i18n';
import type { ToolTab, UiLang } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeTab: ToolTab;
  isLanding: boolean;
  isAbout: boolean;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onSelectTab: (tab: ToolTab) => void;
  lang: UiLang;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Header({
  activeTab,
  isLanding,
  isAbout,
  onGoHome,
  onOpenAbout,
  onSelectTab,
  lang,
  onToggleLang,
  isDark,
  onToggleDark,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const t = COPY[lang];

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  if (isLanding) {
    const hi = lang === 'hi';
    return (
      <header className="ink-nav">
        <button onClick={onGoHome} className="ink-brand">
          <BrandMark />
          अनुभव
        </button>
        <nav>
          <button onClick={onOpenAbout}>{hi ? 'परिचय' : 'About'}</button>
          <button onClick={onToggleLang}>
            <Globe size={16} />
            {hi ? 'EN' : 'हिंदी'}
          </button>
          <button onClick={onToggleDark} aria-label={hi ? 'थीम बदलें' : 'Toggle theme'}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="ink-action" onClick={() => onSelectTab('detector')}>
            {hi ? 'स्टूडियो' : 'Studio'} <ChevronRight size={16} />
          </button>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto relative mx-auto h-14 sm:h-[60px] px-3 sm:px-4 rounded-full glass-pill-nav flex items-center justify-between gap-2 max-w-6xl`}
      >
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onGoHome();
          }}
          className={`flex items-center gap-2.5 text-left shrink-0 rounded-full pr-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71717a]`}
        >
          <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl" />
          <span className="text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#141518] dark:text-white leading-tight whitespace-nowrap inline-flex items-baseline gap-1">
            <span>अनुभव</span>

            <span className="hidden sm:inline font-medium text-[#71717a] dark:text-[#8f8f99] ml-1 text-[14px]">
              · {t.brandSuffix[activeTab]}
            </span>
          </span>
        </button>

        {/* Right: Theme toggle + Compact menu popover anchor */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0" ref={popoverRef}>
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? t.menuLight : t.menuDark}
            title={isDark ? t.menuLight : t.menuDark}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/5 dark:bg-white/8 border border-black/8 dark:border-white/12 text-[#1e1a2a] dark:text-[#ece9f5] hover:bg-black/10 dark:hover:bg-white/14 transition-colors flex items-center justify-center cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/5 dark:bg-white/8 border border-black/8 dark:border-white/12 text-[#1e1a2a] dark:text-[#ece9f5] hover:bg-black/10 dark:hover:bg-white/14 transition-colors flex items-center justify-center cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* Compact Liquid Glass Floating Popover right underneath the menu button */}
          {menuOpen && (
            <div className="absolute right-0 top-[calc(100%+12px)] w-60 z-50 animate-panel-in origin-top-right">
              <div
                role="menu"
                className="w-full rounded-[24px] glass-panel p-2.5 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.45)]"
              >
                <div className="space-y-1.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onGoHome();
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[16px] glass-subtle text-[14px] font-semibold text-[#18181b] dark:text-[#f4f4f5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <Home className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'होम' : 'Home'}</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={onToggleLang}
                    className="w-full px-3.5 py-2.5 rounded-[16px] glass-subtle text-[14px] font-medium text-[#18181b] dark:text-[#f4f4f5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      <span>{lang === 'en' ? 'Language' : 'भाषा'}</span>
                    </span>
                    <span className={`font-semibold text-[13px] text-[#52525b] dark:text-[#d4d4d8]`}>
                      {lang === 'en' ? 'English' : 'हिंदी'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={onToggleDark}
                    className="w-full px-3.5 py-2.5 rounded-[16px] glass-subtle text-[14px] font-medium text-[#18181b] dark:text-[#f4f4f5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{isDark ? t.menuLight : t.menuDark}</span>
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAbout();
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-[16px] glass-subtle text-[14px] font-medium transition-colors flex items-center justify-between cursor-pointer ${
                      isAbout
                        ? 'text-[#7c3aed] dark:text-[#d8b4fe] font-semibold'
                        : 'text-[#18181b] dark:text-[#f4f4f5] hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      <span>{lang === 'hi' ? 'हमारे बारे में' : 'About Us'}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
