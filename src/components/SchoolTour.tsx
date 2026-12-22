import { CampusDrawing } from './CampusDrawing';
import { useEffect, useRef, useState } from 'react';
import type { UiLang } from '../types';

export function SchoolTour({ lang }: { lang: UiLang }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [fallback, setFallback] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const sceneRef = useRef<ReturnType<typeof import('./school').buildSchool> | undefined>(undefined);
  const hi = lang === 'hi';
  const stops = [0, 0.52, 1];
  const labels = hi
    ? ['केंद्रीय विद्यालय', 'कक्षा 8', 'अनुभव की डेस्क']
    : ['Kendriya Vidyalaya', 'Class 8', 'Anubhav’s desk'];
  useEffect(() => {
    const root = section.current!,
      el = canvas.current!;
    let scene: ReturnType<typeof import('./school').buildSchool> | undefined;
    let disposed = false,
      frame = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = Math.max(
        0,
        Math.min(1, (innerHeight * 0.08 - rect.top) / (rect.height - root.firstElementChild!.clientHeight)),
      );
      const active = progress < 0.34 ? 0 : progress < 0.81 ? 1 : 2;
      root.style.setProperty('--tour-progress', String(progress));
      setStep(active);
      scene?.draw(reduced.matches ? stops[active] : Math.min(1, progress / 0.96));
    };
    const refresh = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!el.getContext('webgl2', { alpha: true, antialias: true })) return setFallback(true);
        import('./school')
          .then(({ buildSchool }) => {
            if (disposed) return;
            scene = sceneRef.current = buildSchool(el);
            refresh();
          })
          .catch(() => setFallback(true));
      },
      { rootMargin: '300px' },
    );
    observer.observe(root);
    window.addEventListener('scroll', refresh);
    window.addEventListener('resize', refresh);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', refresh);
      window.removeEventListener('resize', refresh);
      scene?.dispose();
      sceneRef.current = undefined;
    };
  }, []);
  function jump(index: number) {
    const root = section.current!;
    window.scrollTo({
      top:
        scrollY +
        root.getBoundingClientRect().top -
        innerHeight * 0.08 +
        stops[index] * (root.clientHeight - root.firstElementChild!.clientHeight),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  function action(name?: string) {
    if (name === 'wave') sceneRef.current?.wave();
    if (name === 'book') dialog.current?.showModal();
    if (name === 'play') {
      const court = document.getElementById('rally');
      court?.scrollIntoView({ block: 'center' });
      court?.focus({ preventScroll: true });
    }
  }
  return (
    <section ref={section} className="tour" aria-label={hi ? 'स्कूल की सैर' : 'School tour'}>
      <div>
        <h2>{hi ? 'मेरे स्कूल की सैर' : 'A walk through my school'}</h2>
        <div className="campus-stage">
          {fallback ? (
            <CampusDrawing step={step} label={labels[step]} />
          ) : (
            <canvas
              ref={canvas}
              onClick={(e) => {
                if (step !== 2) {
                  jump(step + 1);
                  return;
                }
                const r = e.currentTarget.getBoundingClientRect();
                action(
                  sceneRef.current?.pick(
                    ((e.clientX - r.left) * 2) / r.width - 1,
                    1 - ((e.clientY - r.top) * 2) / r.height,
                  ),
                );
              }}
              aria-label={labels[step]}
              role="img"
            />
          )}
        </div>
        <nav>
          {labels.map((label, i) => (
            <button key={label} aria-pressed={step === i} onClick={() => jump(i)}>
              {label}
            </button>
          ))}
        </nav>
        {step === 2 && (
          <nav className="desk-actions">
            <button onClick={() => action('book')}>{hi ? 'नोटबुक' : 'Notebook'}</button>
            {!fallback && <button onClick={() => action('wave')}>{hi ? 'हाय' : 'Wave 👋'}</button>}
            <button onClick={() => action('play')}>{hi ? 'बैडमिंटन' : 'Badminton'}</button>
          </nav>
        )}
        <dialog ref={dialog}>
          <CampusDrawing step={2} label="Anubhav Pandey" />
          <h3>Anubhav Pandey</h3>
          <b>{hi ? 'कक्षा 8 · बैडमिंटन खिलाड़ी' : 'Class 8th · Badminton Player'}</b>
          <strong>Designer &amp; Maker</strong>
          <p>
            {hi
              ? 'मैं केंद्रीय विद्यालय में कक्षा 8 में पढ़ता हूँ। मैंने यह ऐप बनाया है। मुझे बैडमिंटन खेलना भी पसंद है।'
              : 'I study in Class 8 at Kendriya Vidyalaya. I designed this writing studio. After school, you’ll find me on the badminton court.'}
          </p>
          <button className="ink-action" onClick={() => dialog.current?.close()}>
            {hi ? 'बंद करें' : 'Close notebook'}
          </button>
        </dialog>
        <strong>
          {step === 2
            ? fallback
              ? hi
                ? 'नोटबुक खोलें या बैडमिंटन खेलें।'
                : 'Open the notebook or play badminton.'
              : hi
                ? 'अनुभव, नोटबुक या शटल पर टैप करें।'
                : 'Tap Anubhav, the notebook or the shuttle.'
            : hi
              ? 'स्क्रॉल करें या ऊपर कोई जगह चुनें ↓'
              : 'Scroll to explore or choose a stop above'}
        </strong>
      </div>
    </section>
  );
}
