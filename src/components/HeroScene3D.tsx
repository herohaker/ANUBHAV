import { useEffect, useRef } from 'react';
import type { UiLang } from '../types';

export function HeroScene3D({ lang }: { lang: UiLang }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    if (canvas.getContext('webgl2', { alpha: true, antialias: true })) {
      import('./sculpture')
        .then(({ mount }) => {
          if (!disposed) cleanup = mount(canvas);
        })
        .catch(() => canvas.classList.remove('ready'));
    }
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <div className="ink-art">
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label={
          lang === 'hi'
            ? 'घुमाने के लिए खींचें या तीर कुंजियाँ दबाएँ'
            : 'Drag or use arrow keys to rotate the glass sculpture'
        }
      />
    </div>
  );
}
