import { useEffect, useRef, useState } from 'react';
import type { UiLang } from '../types';

function Player({ opponent = false }: { opponent?: boolean }) {
  return (
    <g transform={opponent ? 'translate(718 306) scale(-1 1)' : 'translate(82 306)'}>
      <ellipse rx="61" ry="9" fill="#073e564a" />
      <path d="M-8 -50L-34 -6M6 -50L34 -6" stroke="#ac633c" strokeWidth="16" strokeLinecap="round" />
      <path d="M-46 -5h22M28 -5h21" stroke="white" strokeWidth="11" strokeLinecap="round" />
      <path d="M-24 -67h47l4 30H3l-4-13-4 13h-25Z" fill="#1a2142" />
      <path d="M-19 -118Q0 -126 21 -118L26 -65H-24Z" fill={opponent ? '#fa8874' : '#ffdf51'} />
      <path d="M-18 -108l-20 34" stroke="#ac633c" strokeWidth="13" strokeLinecap="round" />
      <circle cy="-143" r="27" fill="#bc734c" />
      <path d="M-25 -133Q-43 -177 0 -175Q23 -177 30 -155L-9 -151Z" fill="#201932" />
      <circle cx="16" cy="-143" r="3" fill="#1a1431" />
      <path d="M10 -130q7 4 12 -2" fill="none" stroke="#53261f" strokeWidth="2" />
      <g className={opponent ? 'rival' : 'player'}>
        <path
          d="M20 -108L42 -83L66 -106"
          stroke="#bc734c"
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M63 -102l30 -48" stroke="#19233c" strokeWidth="6" />
        <ellipse
          cx="102"
          cy="-161"
          rx="20"
          ry="30"
          transform="rotate(32 102 -161)"
          fill="url(#mesh)"
          stroke="#eaff9d"
          strokeWidth="5"
        />
      </g>
    </g>
  );
}

export function Badminton({ lang }: { lang: UiLang }) {
  const hi = lang === 'hi';
  const [state, setState] = useState<'start' | 'playing' | 'miss'>('start');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [ready, setReady] = useState(false);
  const shuttle = useRef<SVGGElement>(null);
  const court = useRef<HTMLButtonElement>(null);
  const round = useRef({ active: false, start: 0, out: false, count: 0, canHit: false, frame: 0 });
  useEffect(() => {
    const r = round.current;
    return () => cancelAnimationFrame(r.frame);
  }, []);
  function swing(rival: boolean) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    court.current
      ?.querySelector(rival ? '.rival' : '.player')
      ?.animate(
        [{ transform: 'rotate(-40deg)' }, { transform: 'rotate(30deg)' }, { transform: 'rotate(0deg)' }],
        { duration: 340 },
      );
  }
  function fly(now: number) {
    const r = round.current;
    const t = Math.max(0, (now - r.start) / Math.max(850, 1540 - 55 * r.count));
    const x = r.out ? 185 + 430 * t : 615 - 430 * t;
    const y = 145 - 410 * t * (1 - t);
    const angle = (Math.atan2(410 * (2 * t - 1), r.out ? 430 : -430) * 180) / Math.PI;
    shuttle.current?.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + angle + ')');
    const canHit = !r.out && t >= 0.81 && t <= 1.12;
    if (canHit !== r.canHit) {
      r.canHit = canHit;
      setReady(canHit);
    }
    if (r.out && t >= 1) {
      swing(true);
      r.out = false;
      r.start = now;
    } else if (!r.out && t > 1.14) {
      r.active = false;
      setState('miss');
      return;
    }
    r.frame = requestAnimationFrame(fly);
  }
  function hit() {
    const r = round.current;
    if (!r.active) {
      r.active = true;
      r.start = performance.now();
      r.count = 0;
      r.out = false;
      setScore(0);
      setState('playing');
      swing(true);
      r.frame = requestAnimationFrame(fly);
    } else {
      swing(false);
      if (!r.canHit) return;
      r.canHit = false;
      setReady(false);
      r.out = true;
      r.start = performance.now();
      setScore(++r.count);
      setBest(Math.max(best, r.count));
    }
  }
  return (
    <section className="badminton">
      <h2>{hi ? 'एक रैली हो जाए?' : 'Up for a rally?'}</h2>
      <p>
        {hi
          ? 'हरा संकेत मिलते ही टैप करें या स्पेस दबाएँ।'
          : 'Tap the court or press Space when the marker turns green.'}
      </p>
      <button id="rally" ref={court} className="court" onClick={hit}>
        <svg aria-hidden="true" viewBox="0 0 800 390">
          <defs>
            <linearGradient id="sky" x2="0" y2="1">
              <stop stopColor="#382a81" />
              <stop offset="1" stopColor="#a18af8" />
            </linearGradient>
            <pattern id="mesh" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M0 8V0H8" stroke="#fff" fill="none" />
            </pattern>
          </defs>
          <path fill="url(#sky)" d="M0 0H800V390H0Z" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={12 + i * 101} y="72" width="82" height="140" rx="40" fill="#ffffff10" />
          ))}
          <path fill="#238e8c" d="M0 230H800V390H0Z" />
          <path
            d="M0 253H800M0 342H800M400 250V343M76 253L15 342M724 253L785 342"
            fill="none"
            stroke="white"
            strokeWidth="4"
          />
          <path fill="url(#mesh)" stroke="white" strokeWidth="4" d="M374 182H426V288H374Z" />
          <circle
            cx="185"
            cy="145"
            r="49"
            stroke={ready ? '#aeff89' : '#ffffff55'}
            strokeWidth="6"
            fill={ready ? '#79f98688' : 'none'}
          />
          <Player />
          <Player opponent />
          <g ref={shuttle} transform="translate(615 145)">
            <path d="M0 0L-26 -11V11Z" fill="white" />
            <circle r="7" fill="#e9ff58" />
          </g>
        </svg>
        <span className="scores">
          {hi ? 'रैली' : 'Rally'} {score}　·　{hi ? 'सर्वश्रेष्ठ' : 'Best'} {best}
        </span>
        <span className="serve" aria-live="polite">
          {state === 'start'
            ? hi
              ? 'खेलें'
              : 'Play badminton'
            : state === 'miss'
              ? hi
                ? 'फिर खेलें'
                : 'Play again'
              : ready
                ? hi
                  ? 'मारें!'
                  : 'Hit!'
                : hi
                  ? 'तैयार रहें'
                  : 'Get ready'}
        </span>
      </button>
    </section>
  );
}
