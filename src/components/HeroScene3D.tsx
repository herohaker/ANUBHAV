import { useState } from 'react';
import type { UiLang } from '../types';

export function HeroScene3D({ lang }: { lang: UiLang }) {
  const [boost, setBoost] = useState(0);
  const hi = lang === 'hi';
  return (
    <button
      type="button"
      aria-label={hi ? 'सुपरकार की लाइट जलाएँ' : 'Flash supercar headlights'}
      className="studio"
      onClick={() => setBoost(n => n + 1)}
      onPointerMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--pan', String((e.clientX - rect.left) / rect.width - .5));
      }}
      onPointerLeave={e => e.currentTarget.style.removeProperty('--pan')}
    >
      <span className="studio-title">ANUBHAV</span>
      <span className="studio-road" />
      <span className="studio-car">
        <img src="/src/assets/images/supercar_light_studio_1797881192673.jpg" alt="" draggable={false} fetchPriority="high" />
        {boost > 0 && <span key={boost} className="studio-flash" />}
      </span>
      <span className="studio-caption">/// &nbsp; {hi ? 'लाइट के लिए टैप करें' : 'Tap to flash'}</span>
    </button>
  );
}
