import { SchoolTour } from './SchoolTour';
import { Badminton } from './Badminton';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, X, Plus, Check, Clipboard, Sparkles } from 'lucide-react';
import { SAMPLE_TEXTS } from '../i18n';
import type { ToolTab, UiLang } from '../types';

import './landing.css';

interface LandingPageProps {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  lang: UiLang;
  onOpenTool: (tab: ToolTab) => void;
  onQuickAnalyze: (text: string, target: ToolTab) => void;
}

export function LandingPage({ text, setText, lang, onOpenTool, onQuickAnalyze }: LandingPageProps) {
  const hi = lang === 'hi';
  const tools = [
    ['detector', hi ? 'AI डिटेक्टर' : 'AI Detector', hi ? 'लेखन के पैटर्न जाँचें' : 'Check for AI patterns'],
    ['humanizer', hi ? 'ह्यूमनाइज़र' : 'Humanizer', hi ? 'भाषा सहज बनाएँ' : 'Make text sound natural'],
    ['paraphraser', hi ? 'पैराफ्रेज़र' : 'Paraphraser', hi ? 'वही बात नए शब्दों में' : 'Rephrase your ideas'],
  ] as const;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const open = (tool: ToolTab) => (words ? onQuickAnalyze(text.trim(), tool) : onOpenTool(tool));
  const [sending, setSending] = useState(false);
  const [menu, setMenu] = useState(false);
  const [error, setError] = useState('');
  const editor = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function submit() {
    if (sending) return;
    setMenu(false);
    if (!words) {
      editor.current?.focus();
      return;
    }
    if (words > 3000) {
      setError(hi ? 'अधिकतम 3,000 शब्द।' : 'Please shorten your text to 3,000 words.');
      return;
    }
    setSending(true);
    timer.current = window.setTimeout(
      () => open('detector'),
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 760,
    );
  }
  async function insert(source?: File) {
    setMenu(false);
    if (source && (!/\.txt$/i.test(source.name) || source.size > 500000)) {
      setError(hi ? '500 KB तक की .txt फ़ाइल चुनें।' : 'Choose a .txt file up to 500 KB.');
      return;
    }
    try {
      const value = source ? await source.text() : await navigator.clipboard.readText();
      setText((prev) => [prev, value.trim()].filter(Boolean).join('\n'));
      setError('');
    } catch {
      setError(hi ? 'टेक्स्ट सीधे पेस्ट करें।' : 'Paste directly into the editor.');
    }
    editor.current?.focus();
  }
  const placeholder = hi ? 'अपना टेक्स्ट यहाँ पेस्ट करें…' : 'Paste your text here…';

  return (
    <div className="ink" lang={lang}>
      <section className="ink-hero">
        <h1>
          {hi ? 'अपने अंदाज़ में' : 'Write like '}
          <em>{hi ? ' लिखें।' : 'yourself.'}</em>
        </h1>
        <p>
          {hi
            ? 'हिंदी या अंग्रेज़ी में AI के संकेत जाँचें और अपने शब्दों में दोबारा लिखें।'
            : 'Check for AI patterns or rewrite your draft in English or Hindi.'}
        </p>
        <div
          className="ink-editor"
          data-sending={sending}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setMenu(false);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
          }}
        >
          <textarea
            ref={editor}
            readOnly={sending}
            onFocus={() => setMenu(false)}
            aria-label={placeholder}
            placeholder={placeholder}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                submit();
              }
            }}
          />
          {sending && (
            <span className="paper-flight" aria-hidden="true">
              <FileText />
              <FileText />
              <FileText />
              <Check />
            </span>
          )}
          <input
            type="file"
            hidden
            ref={file}
            accept=".txt,text/plain"
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) void insert(selected);
              e.target.value = '';
            }}
          />
          {menu && (
            <aside className="insert">
              <button onClick={() => void insert()}>
                <Clipboard size={17} />
                {hi ? 'पेस्ट करें' : 'Paste'}
              </button>
              <button
                onClick={() => {
                  file.current?.click();
                  setMenu(false);
                }}
              >
                <FileText size={17} />
                {hi ? 'फ़ाइल खोलें (.txt)' : 'Open .txt file'}
              </button>
              <button
                onClick={() => {
                  setText((prev) => [prev, SAMPLE_TEXTS[lang].detector].filter(Boolean).join('\n'));
                  setError('');
                  setMenu(false);
                }}
              >
                <Sparkles size={17} />
                {hi ? 'उदाहरण जोड़ें' : 'Try sample'}
              </button>
            </aside>
          )}
          <div>
            <button
              className="add-text"
              aria-label={hi ? 'टेक्स्ट जोड़ें' : 'Add text'}
              aria-expanded={menu}
              disabled={sending}
              onClick={() => setMenu(!menu)}
            >
              <Plus size={19} />
            </button>
            <span>
              {words ? words.toLocaleString() + ' / 3,000' : hi ? 'हिंदी · English' : 'EN · हिंदी'}
              {!words && <small> · 3,000 {hi ? 'शब्द' : 'words'}</small>}
            </span>
            {words > 0 && (
              <button
                aria-label={hi ? 'हटाएँ' : 'Clear'}
                disabled={sending}
                onClick={() => {
                  setText('');
                  setError('');
                }}
              >
                <X size={16} />
              </button>
            )}
            <button className="ink-action" disabled={sending} onClick={submit}>
              {sending ? (hi ? 'खुल रहा है…' : 'Opening…') : hi ? 'AI जाँचें' : 'Detect AI'}{' '}
              {sending ? <Check size={17} /> : <ArrowRight size={17} />}
            </button>
          </div>
        </div>
        {error && <span role="alert">{error}</span>}
      </section>
      <div className="tool-heading">
        <h2>{hi ? 'लेखन के टूल' : 'Writing tools'}</h2>
        <button
          onClick={() =>
            document
              .querySelector('.badminton')
              ?.scrollIntoView({
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                block: 'center',
              })
          }
        >
          {hi ? 'बैडमिंटन खेलें' : 'Play badminton'}
          <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="ink-tools">
        {tools.map(([key, title, description], i) => (
          <button disabled={sending} key={key} onClick={() => open(key)}>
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
