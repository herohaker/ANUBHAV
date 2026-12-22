import { SchoolTour } from './SchoolTour';
import { Badminton } from './Badminton';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, X } from 'lucide-react';
import { SAMPLE_TEXTS } from '../i18n';
import type { ToolTab, UiLang } from '../types';
import { HeroScene3D } from './HeroScene3D';
import './landing.css';

interface LandingPageProps {
  lang: UiLang;
  onOpenTool: (tab: ToolTab) => void;
  onQuickAnalyze: (text: string, target: ToolTab) => void;
}

export function LandingPage({ lang, onOpenTool, onQuickAnalyze }: LandingPageProps) {
  const [text, setText] = useState('');
  const hi = lang === 'hi';
  const tools = [
    ['detector', hi ? 'AI डिटेक्टर' : 'AI Detector', hi ? 'लेखन के पैटर्न जाँचें' : 'Check for AI patterns'],
    ['humanizer', hi ? 'ह्यूमनाइज़र' : 'Humanizer', hi ? 'भाषा सहज बनाएँ' : 'Make text sound natural'],
    ['paraphraser', hi ? 'पैराफ्रेज़र' : 'Paraphraser', hi ? 'वही बात नए शब्दों में' : 'Rephrase your ideas'],
  ] as const;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const open = (tool: ToolTab) => (words ? onQuickAnalyze(text.trim(), tool) : onOpenTool(tool));
  const placeholder = hi ? 'अपना टेक्स्ट यहाँ पेस्ट करें…' : 'Paste your text here…';

  return (
    <div className="ink" lang={lang}>
      <section className="ink-hero">
        <h1>
          {hi ? 'आपके शब्द।' : 'Your words.'}
          <br />
          <em>{hi ? 'आपकी आवाज़।' : 'Your voice.'}</em>
        </h1>
        <p>
          {hi
            ? 'AI के संकेत जाँचें और अपनी शैली में लिखें। हिंदी और अंग्रेज़ी में।'
            : 'Detect AI, humanize drafts, and rephrase your writing in English and Hindi.'}
        </p>
        <HeroScene3D lang={lang} />
        <div className="ink-editor">
          <textarea
            aria-label={placeholder}
            placeholder={placeholder}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) open('detector');
            }}
          />
          <div>
            {words ? (
              <button onClick={() => setText('')}>
                <X size={15} />
                {words.toLocaleString()} / 3,000
              </button>
            ) : (
              <button onClick={() => setText(SAMPLE_TEXTS[lang].detector)}>
                <FileText size={16} />
                {hi ? 'उदाहरण देखें' : 'Try sample'}
              </button>
            )}
            <button className="ink-action" onClick={() => open('detector')}>
              {hi ? 'AI जाँचें' : 'Analyze text'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
      <div className="ink-tools">
        {tools.map(([key, title, description], i) => (
          <button key={key} onClick={() => open(key)}>
            <span className="ink-icon" style={{ backgroundPosition: 50 * i + '% center' }} />
            <span>
              <strong>{title}</strong>
              {description}
            </span>
            <ArrowUpRight size={19} />
          </button>
        ))}
      </div>
      <SchoolTour lang={lang} />
      <Badminton lang={lang} />
    </div>
  );
}
