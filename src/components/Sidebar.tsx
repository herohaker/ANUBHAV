import { useEffect, useState } from 'react';
import {
  BookOpen,
  Feather,
  Gamepad2,
  Globe,
  Home,
  Moon,
  PanelLeft,
  PencilLine,
  RefreshCw,
  ScanText,
  School,
  Sun,
} from 'lucide-react';
import type { ToolTab, UiLang } from '../types';

interface Props {
  lang: UiLang;
  view: 'landing' | 'about' | 'tool';
  tab: ToolTab;
  dark: boolean;
  toggleDark: () => void;
  toggleLang: () => void;
  openTool: (tab: ToolTab) => void;
  about: () => void;
  visit: (section: 'home' | 'editor' | 'tour' | 'badminton') => void;
}

export function Sidebar({ lang, view, tab, dark, toggleDark, toggleLang, openTool, about, visit }: Props) {
  const hi = lang === 'hi';
  const [mini, setMini] = useState(false);
  const [area, setArea] = useState('home');
  useEffect(() => {
    if (view !== 'landing') return;
    const tour = document.querySelector('.tour')!;
    const game = document.querySelector('.badminton')!;
    const sync = () => {
      const line = innerHeight * 0.45;
      setArea(
        game.getBoundingClientRect().top < line
          ? 'badminton'
          : tour.getBoundingClientRect().top < line
            ? 'tour'
            : 'home',
      );
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, [view]);
  const links = [
    ['home', Home, hi ? 'होम' : 'Home', () => visit('home'), '#0eb4a2'],
    ['detector', ScanText, hi ? 'AI डिटेक्टर' : 'AI Detector', () => openTool('detector'), '#7860f1'],
    ['humanizer', Feather, hi ? 'ह्यूमनाइज़र' : 'Humanizer', () => openTool('humanizer'), '#11a88a'],
    ['paraphraser', RefreshCw, hi ? 'पैराफ्रेज़र' : 'Paraphraser', () => openTool('paraphraser'), '#df547f'],
    ['tour', School, hi ? 'स्कूल की सैर' : 'School tour', () => visit('tour'), '#e89a25'],
    ['badminton', Gamepad2, hi ? 'बैडमिंटन' : 'Badminton', () => visit('badminton'), '#397ef7'],
    ['about', BookOpen, hi ? 'परिचय' : 'About', about, '#9760e7'],
  ] as const;
  const current = view === 'landing' ? area : view === 'tool' ? tab : 'about';
  return (
    <aside className="rail" data-mini={mini}>
      <div className="rail-top">
        <button onClick={() => visit('home')} className="rail-brand">
          अनुभव
        </button>
        <button
          aria-label={hi ? 'साइडबार बदलें' : 'Toggle sidebar'}
          aria-expanded={!mini}
          onClick={() => setMini(!mini)}
        >
          <PanelLeft size={20} />
        </button>
      </div>
      <button className="rail-write" title={hi ? 'लिखें' : 'Write'} onClick={() => visit('editor')}>
        <PencilLine size={18} />
        <span>{hi ? 'लिखना शुरू करें' : 'Start writing'}</span>
      </button>
      <nav>
        {links.map(([key, Icon, label, action, color], i) => (
          <div key={key}>
            {(i === 0 || i === 4) && (
              <small>{i === 0 ? (hi ? 'वर्कस्पेस' : 'Workspace') : hi ? 'और देखें' : 'Explore'}</small>
            )}
            <button title={label} aria-current={current === key ? 'page' : undefined} onClick={action}>
              <i style={{ backgroundColor: color }}>
                <Icon size={17} />
              </i>
              <span>{label}</span>
            </button>
          </div>
        ))}
      </nav>
      <div className="preferences">
        <button onClick={toggleLang} title={hi ? 'English' : 'हिंदी'}>
          <Globe size={18} />
          <span>{hi ? 'English' : 'हिंदी'}</span>
        </button>
        <button onClick={toggleDark} title={hi ? 'थीम बदलें' : 'Toggle theme'}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{dark ? (hi ? 'लाइट मोड' : 'Light mode') : hi ? 'डार्क मोड' : 'Dark mode'}</span>
        </button>
      </div>
    </aside>
  );
}
