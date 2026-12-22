import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Trophy, Heart, RotateCcw } from 'lucide-react';
import type { UiLang } from '../types';

function Player({ opponent = false }: { opponent?: boolean }) {
  return (
    <g transform={opponent ? 'translate(718 306) scale(-1 1)' : 'translate(82 306)'}>
      <ellipse rx="61" ry="9" fill="#073e564a" />
      <path d="M-8 -50L-34 -6M6 -50L34 -6" stroke="#ac633c" strokeWidth="16" strokeLinecap="round" />
      <path d="M-46 -5h22M28 -5h21" stroke="white" strokeWidth="11" strokeLinecap="round" />
      <path d="M-24 -67h47l4 30H3l-4-13-4 13h-25Z" fill="#1a2142" />
      <path d="M-19 -118Q0 -126 21 -118L26 -65H-24Z" fill={opponent ? '#fa8874' : '#ffdf51'} />
      <path d="M-22 -78h45v6h-46z" fill="#ffffffaa" />
      <text
        transform={opponent ? 'scale(-1 1)' : undefined}
        y="-86"
        textAnchor="middle"
        fontSize="26"
        fill="#161938"
        fontWeight="900"
      >
        {opponent ? '7' : '8'}
      </text>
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
  const [best, setBest] = useState(() => Number(localStorage.getItem('anubhavBest')) || 0);
  const [fast, setFast] = useState(false);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [streak, setStreak] = useState(0);
  const shadow = useRef<SVGEllipseElement>(null);
  const [smash, setSmash] = useState(false);
  const [ready, setReady] = useState(false);
  const shuttle = useRef<SVGGElement>(null);
  const court = useRef<HTMLButtonElement>(null);
  const round = useRef({
    active: false,
    pausedAt: 0,
    previous: 0,
    nextServe: false,
    streak: 0,
    start: 0,
    out: false,
    count: 0,
    canHit: false,
    frame: 0,
    launchX: 185,
    launchY: 145,
    perfect: false,
    t: 0,
    remaining: 3,
    lastSwing: -1000,
  });
  useEffect(() => {
    const r = round.current;
    const visibility = () => {
      if (document.hidden) pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.28) pause();
      },
      { threshold: 0.28 },
    );
    observer.observe(court.current!);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(r.frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  function pause() {
    const r = round.current;
    if (!r.active || r.pausedAt) return;
    r.pausedAt = performance.now();
    cancelAnimationFrame(r.frame);
    setPaused(true);
  }
  function resume() {
    const r = round.current;
    if (!r.pausedAt) return;
    r.previous = performance.now();
    r.start += r.previous - r.pausedAt;
    r.pausedAt = 0;
    setPaused(false);
    court.current?.focus({ preventScroll: true });
    r.frame = requestAnimationFrame(fly);
  }
  function restart() {
    const r = round.current;
    cancelAnimationFrame(r.frame);
    r.pausedAt = 0;
    r.active = false;
    setPaused(false);
    court.current?.focus({ preventScroll: true });
    hit();
  }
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
    if (!r.active || r.pausedAt) return;
    // Cap long frame gaps so a slow device doesn't skip the entire hit window.
    r.start += Math.max(0, now - r.previous - 50);
    r.previous = now;
    if (r.nextServe && now >= r.start) {
      r.nextServe = false;
      swing(true);
    }
    const speed = fast ? Math.max(670, 1100 - r.count * 38) : Math.max(1050, 1660 - r.count * 35);
    const t = (r.t = Math.max(0, (now - r.start) / (r.out && r.perfect ? speed * 0.58 : speed)));
    const fromX = r.out ? r.launchX : 615,
      fromY = r.out ? r.launchY : 145;
    const dx = (r.out ? 615 : 185) - fromX;
    const height = r.out && r.perfect ? 150 : 310 + 80 * Math.cos(r.count * 2);
    // Air resistance slows the shuttle horizontally as it drops.
    const drag = r.perfect && r.out ? 0.12 : 0.23;
    const x = fromX + dx * t * (1 + drag * (1 - t));
    const y = fromY + (145 - fromY) * t - height * t * (1 - t);
    const angle =
      (Math.atan2(145 - fromY + height * (2 * t - 1), dx * (1 + drag * (1 - 2 * t))) * 180) / Math.PI;
    shadow.current?.setAttribute('cx', String(x));
    shadow.current?.setAttribute('rx', String(6 + y * 0.055));
    shuttle.current?.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + angle + ')');
    if (!r.out) {
      r.launchX = x;
      r.launchY = y;
    }
    const canHit = !r.out && t >= (fast ? 0.865 : 0.81) && t <= 1.1;
    if (canHit !== r.canHit) {
      r.canHit = canHit;
      setReady(canHit);
    }
    if (r.out && t >= 1) {
      swing(true);
      setSmash(false);
      r.out = false;
      r.start = now;
    } else if (!r.out && t > 1.18) {
      setLives(--r.remaining);
      setStreak((r.streak = 0));
      if (r.remaining > 0) {
        r.start = now + 440;
        r.lastSwing = -1000;
        r.nextServe = true;
        r.frame = requestAnimationFrame(fly);
        return;
      }
      r.active = false;
      setState('miss');
      return;
    }
    r.frame = requestAnimationFrame(fly);
  }
  function hit() {
    const r = round.current;
    if (r.pausedAt) {
      resume();
      return;
    }
    if (!r.active) {
      r.previous = performance.now();
      r.nextServe = false;
      r.perfect = false;
      r.canHit = false;
      setReady(false);
      setSmash(false);
      setStreak((r.streak = 0));
      r.active = true;
      r.start = performance.now();
      r.count = 0;
      r.remaining = 3;
      r.lastSwing = -1000;
      setLives(3);
      r.out = false;
      setScore(0);
      setState('playing');
      swing(true);
      r.frame = requestAnimationFrame(fly);
    } else {
      if (r.out || performance.now() - r.lastSwing < 225) return;
      r.lastSwing = performance.now();
      swing(false);
      if (!r.canHit) return;
      r.canHit = false;
      setReady(false);
      r.perfect = Math.abs(r.t - 1) < 0.055;
      setSmash(r.perfect);
      r.out = true;
      r.start = performance.now();
      setScore(++r.count);
      setStreak(++r.streak);
      if (r.count > best) {
        setBest(r.count);
        localStorage.setItem('anubhavBest', String(r.count));
      }
    }
  }
  return (
    <section className="badminton">
      <div className="match-title">
        <h2>{hi ? 'बैडमिंटन कोर्ट' : 'Badminton court'}</h2>
        <div className="athlete">
          <img loading="lazy" src="/anubhav.png" alt="" />
          <span>
            <strong>{hi ? 'अनुभव पांडेय' : 'Anubhav Pandey'}</strong>
            {hi ? 'कक्षा 8 · बैडमिंटन खिलाड़ी' : 'Class 8th · Badminton Player'}
          </span>
        </div>
      </div>
      <p>
        {hi
          ? 'हरा संकेत मिलते ही टैप करें या स्पेस दबाएँ।'
          : 'Tap the court or press Space when the marker turns green.'}
      </p>
      <div className="difficulty">
        <button disabled={state === 'playing'} aria-pressed={!fast} onClick={() => setFast(false)}>
          {hi ? 'अभ्यास' : 'Practice'}
        </button>
        <button disabled={state === 'playing'} aria-pressed={fast} onClick={() => setFast(true)}>
          {hi ? 'तेज़ मैच' : 'Speed match'}
        </button>
      </div>
      <div className="arena">
        <div className="match-bar">
          <div>
            <span>{hi ? 'स्कोर' : 'Score'}</span>
            <b>{score}</b>
          </div>
          <div>
            <span>{hi ? 'रैली' : 'Rally'}</span>
            <b>{streak}</b>
          </div>
          <div>
            <span>
              <Trophy size={14} />
              {hi ? 'सर्वश्रेष्ठ' : 'Best'}
            </span>
            <b>{best}</b>
          </div>
          <div className="lives" aria-label={lives + (hi ? ' मौके' : ' lives')}>
            {[1, 2, 3].map((i) => (
              <Heart key={i} size={18} fill={i <= lives ? 'currentColor' : 'none'} />
            ))}
          </div>
          <button
            aria-label={paused ? (hi ? 'जारी रखें' : 'Resume') : hi ? 'रोकें' : 'Pause'}
            disabled={state !== 'playing'}
            onClick={paused ? resume : pause}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button aria-label={hi ? 'फिर शुरू करें' : 'Restart'} onClick={restart}>
            <RotateCcw size={18} />
          </button>
        </div>
        <button
          data-paused={paused}
          data-playing={state === 'playing'}
          data-ready={ready}
          id="rally"
          ref={court}
          className="court"
          onClick={(e) => {
            if (e.detail === 0) hit();
          }}
          onPointerDown={(e) => {
            if (e.isPrimary && e.button === 0) hit();
          }}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              if (!e.repeat) hit();
            }
            if (e.key === 'Escape') pause();
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 800 390">
            <defs>
              <pattern id="mesh" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M0 8V0H8" stroke="#fff" fill="none" />
              </pattern>
            </defs>
            <image href="/court.webp" width="800" height="390" preserveAspectRatio="xMidYMid slice" />
            <path fill="#15105229" d="M0 0H800V390H0Z" />
            <path
              d="M0 253H800M0 342H800M400 250V343M76 253L15 342M724 253L785 342"
              fill="none"
              stroke="white"
              strokeWidth="4"
            />
            <path fill="#15274799" d="M377 186H423V283H377Z" />
            <path fill="url(#mesh)" stroke="#e9feff" strokeWidth="2" d="M377 186H423V283H377Z" />
            <path d="M375 260V184H425V314" fill="none" stroke="#faffff" strokeWidth="5" />
            <path d="M373 260H383M415 314H435" stroke="#102e40" strokeWidth="6" />
            <ellipse ref={shadow} cx="615" cy="305" rx="14" ry="4" fill="#092d42" opacity=".48" />
            <circle
              cx="185"
              cy="145"
              r="49"
              stroke={ready ? '#aeff89' : '#ffffff55'}
              strokeWidth="6"
              fill={ready ? '#79f98688' : 'none'}
            />
            <g className="near">
              <Player />
            </g>
            <g className="far">
              <Player opponent />
            </g>
            <g ref={shuttle} transform="translate(615 145)">
              <path
                d="M-12 0H-65"
                stroke={smash ? '#ffb64e' : 'white'}
                strokeWidth="4"
                opacity=".55"
                strokeLinecap="round"
              />
              <path d="M0 0L-26 -11V11Z" fill="white" />
              <circle r="7" fill="#e9ff58" />
            </g>
          </svg>
          <span className="serve" aria-live="polite">
            {paused
              ? hi
                ? 'जारी रखें'
                : 'Resume'
              : state === 'start'
                ? hi
                  ? 'खेलें'
                  : 'Play badminton'
                : state === 'miss'
                  ? hi
                    ? 'फिर खेलें'
                    : 'Play again'
                  : smash
                    ? hi
                      ? 'स्मैश!'
                      : 'Smash!'
                    : ready
                      ? hi
                        ? 'मारें!'
                        : 'Hit!'
                      : hi
                        ? 'तैयार रहें'
                        : 'Get ready'}
          </span>
        </button>
      </div>
      <p className="hint">
        {hi
          ? 'तीन मौके हैं। शटल को रैकेट के बीच में मारकर स्मैश करें।'
          : 'Three lives. Time your shot at the center of the ring for a smash.'}
      </p>
      <button
        className="return"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}
      >
        {hi ? 'वापस लिखें ↑' : 'Back to writing ↑'}
      </button>
    </section>
  );
}
