import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Trophy, Heart, RotateCcw, Zap, Target, ArrowUp } from 'lucide-react';
import type { UiLang } from '../types';

const serveMs = 1100;
const hitRadius = (fast: boolean) => (fast ? 52 : 68);
function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function Player({ opponent = false, arm }: { opponent?: boolean; arm?: React.Ref<SVGGElement> }) {
  const kit = opponent ? '#62d6ff' : '#ffe039';
  return (
    <g transform={opponent ? 'translate(718 306) scale(-1 1)' : 'translate(82 306)'}>
      <ellipse rx="61" ry="9" fill="#073e564a" />
      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M-12 -55L-25 -28L-42 -10M11 -56L34 -35L30 -10"
          stroke="#b66b46"
          strokeWidth="17"
          fill="none"
        />
        <path d="M-34 -19L-42 -10M32 -22L30 -10" stroke="white" strokeWidth="16" />
        {[-44, 29].map((x) => (
          <g key={x} transform={'translate(' + x + ' -12)'}>
            <path d="M-9 0H6L22 7V12H-10Z" fill="#152039" stroke="#fff" strokeWidth="2" />
            <path d="M-6 5L5 7L12 4" stroke={kit} strokeWidth="3" fill="none" />
          </g>
        ))}
        <path
          d="M-22 -73H24L38 -46L15 -36L0 -51L-10 -36L-35 -46Z"
          fill="#14233e"
          stroke="#283e57"
          strokeWidth="3"
        />
        <path d="M-19 -106L-44 -90L-53 -68" stroke="#bc7049" strokeWidth="14" fill="none" />
        <path
          d="M-20 -118L-35 -107L-25 -92L-21 -95L-26 -65L25 -63L28 -102L19 -117Q3 -124 -20 -118"
          fill={kit}
          stroke="#162145"
          strokeWidth="3"
        />
        <path d="M-14 -119Q1 -92 16 -119M-20 -95L-16 -74L-24 -68M21 -95L18 -69L26 -66" fill="#172539" />
        <text
          transform={opponent ? 'scale(-1 1)' : undefined}
          y="-74"
          textAnchor="middle"
          fontSize="31"
          fill="#161938"
          fontWeight="900"
        >
          {opponent ? '7' : '8'}
        </text>
        <path d="M-8 -134V-118Q1 -109 10 -119V-134" fill="#995033" />
        <path
          d="M-20 -156Q0 -184 27 -158L28 -144L32 -136L27 -135Q25 -112 1 -121Q-18 -127 -20 -156"
          fill="#d78b59"
          stroke="#703931"
          strokeWidth="2"
        />
        <path
          d="M-13 -132Q-31 -143 -25 -161L-30 -166L-19 -167Q-8 -187 19 -176L32 -178Q37 -158 9 -156L-6 -145L-6 -132Z"
          fill="#171a32"
        />
        <path d="M-20 -162Q-6 -171 11 -169" stroke="#41425a" strokeWidth="4" />
        <path d="M-22 -150Q1 -159 28 -158" stroke={kit} strokeWidth="6" fill="none" />
        <circle cx="-7" cy="-139" r="6" fill="#cf8357" />
        <path d="M11 -148L23 -146M13 -130Q18 -126 23 -131" fill="none" stroke="#44232a" strokeWidth="2.5" />
        <ellipse cx="19" cy="-141" rx="3" ry="4" fill="#13243b" />
        <circle cx="20" cy="-142" r="1" fill="white" />
      </g>
      <g ref={arm} className={opponent ? 'rival' : 'player'}>
        <path
          d="M20 -108L42 -83L66 -106"
          stroke="#bc734c"
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M17 -111L29 -97" stroke={kit} strokeWidth="20" strokeLinecap="round" />
        <path d="M63 -102l30 -48" stroke="#19233c" strokeWidth="6" />
        <circle cx="66" cy="-106" r="8" fill="#da8855" />
        <ellipse
          cx="102"
          cy="-161"
          rx="20"
          ry="30"
          transform="rotate(32 102 -161)"
          fill="url(#mesh)"
          stroke={kit}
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
  const [selectedFast, setSelectedFast] = useState(false);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [streak, setStreak] = useState(0);
  const shadow = useRef<SVGEllipseElement>(null);
  const [feedback, setFeedback] = useState<'early' | 'miss' | 'return' | 'smash' | null>(null);
  const smash = feedback === 'smash';
  const [ready, setReady] = useState(false);
  const shuttle = useRef<SVGGElement>(null);
  const court = useRef<HTMLButtonElement>(null);
  const rivalArm = useRef<SVGGElement>(null);
  const rivalBody = useRef<SVGGElement>(null);
  const [serving, setServing] = useState(false);
  const round = useRef({
    reduced: false,
    requestedFast: false,
    fast: false,
    active: false,
    pausedAt: 0,
    previous: 0,
    nextServe: false,
    preparing: false,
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
  function selectMode(next: boolean) {
    const r = round.current;
    r.requestedFast = next;
    setSelectedFast(next);
    if (!r.active || r.nextServe) applyMode();
    if (r.active && !r.pausedAt) court.current?.focus({ preventScroll: true });
  }
  // Lock the speed and hit zone for the full inbound flight.
  function applyMode() {
    const r = round.current;
    r.fast = r.requestedFast;
    setFast(r.fast);
  }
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
  // Use the shuttle clock for preparation and recovery so pause freezes the pose.
  function prepareCPU(progress: number) {
    const windup = ease(progress / 0.65) * (1 - ease((progress - 0.76) / 0.24));
    const amount = round.current.reduced ? 0 : windup;
    rivalArm.current!.style.transform = `rotate(${-28 * amount}deg)`;
    rivalBody.current!.setAttribute(
      'transform',
      `translate(${6 * amount} ${306 * 0.055 * amount}) scale(1 ${1 - 0.055 * amount})`,
    );
  }
  function recoverCPU(elapsed: number) {
    const follow = round.current.reduced ? 0 : ease(elapsed / 115) * (1 - ease((elapsed - 115) / 300));
    rivalArm.current!.style.transform = `rotate(${32 * follow}deg)`;
    rivalBody.current!.setAttribute('transform', `translate(${-9 * follow} 0)`);
  }
  function swing() {
    if (round.current.reduced) return;
    court.current
      ?.querySelector('.player')
      ?.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(34deg)', offset: 0.32 },
          { transform: 'rotate(0deg)' },
        ],
        { duration: 360, easing: 'ease-out' },
      );
  }
  function fly(now: number) {
    const r = round.current;
    if (!r.active || r.pausedAt) return;
    // Cap long frame gaps so a slow device doesn't skip the entire hit window.
    r.start += Math.max(0, now - r.previous - 50);
    r.previous = now;
    if (r.nextServe) {
      const remaining = r.start - now;
      if (remaining > 0) {
        if (remaining <= serveMs) {
          const progress = 1 - remaining / serveMs;
          if (!r.preparing) {
            r.preparing = true;
            setServing(true);
            setFeedback(null);
            shadow.current?.setAttribute('cx', '615');
          }
          prepareCPU(progress);
          const lift = r.reduced ? 0 : Math.sin(Math.PI * progress) * 18;
          shuttle.current?.setAttribute('transform', `translate(615 ${145 - lift}) rotate(-145)`);
        }
        r.frame = requestAnimationFrame(fly);
        return;
      }
      prepareCPU(1);
      r.nextServe = false;
      r.preparing = false;
      setServing(false);
      r.start = now;
    }
    const speed = r.fast ? Math.max(750, 1100 - r.count * 38) : Math.max(1050, 1660 - r.count * 35);
    const duration = r.out && r.perfect ? Math.max(580, speed * 0.62) : speed;
    const elapsed = now - r.start;
    const t = (r.t = Math.max(0, Math.min(r.out ? 1 : Infinity, elapsed / duration)));
    if (r.out) prepareCPU(Math.max(0, 1 - (duration - elapsed) / Math.min(duration, 800)));
    else if (elapsed < 480) recoverCPU(elapsed);
    const fromX = r.out ? r.launchX : 615,
      fromY = r.out ? r.launchY : 145;
    const dx = (r.out ? 615 : 185) - fromX;
    const height = r.out && r.perfect ? 150 : 310 + 80 * Math.cos(r.count * 2);
    // Air resistance slows the shuttle horizontally as it drops.
    const drag = r.perfect && r.out ? 0.12 : 0.23;
    const x =
      !r.out && t > 1 ? 185 - 95 * (1 - Math.exp(-3.5 * (t - 1))) : fromX + dx * t * (1 + drag * (1 - t));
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
    const canHit = !r.out && Math.hypot(x - 185, y - 145) <= hitRadius(r.fast);
    if (canHit !== r.canHit) {
      r.canHit = canHit;
      setReady(canHit);
    }
    if (r.out && t >= 1) {
      applyMode();
      setFeedback(null);
      r.out = false;
      r.start = now;
    } else if (!r.out && y >= 300) {
      applyMode();
      setFeedback('miss');
      setLives(--r.remaining);
      setStreak((r.streak = 0));
      if (r.remaining > 0) {
        r.start = now + 650 + serveMs;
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
      applyMode();
      r.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      prepareCPU(0);
      r.nextServe = true;
      r.preparing = false;
      r.perfect = false;
      r.canHit = false;
      setReady(false);
      setFeedback(null);
      setStreak((r.streak = 0));
      r.active = true;
      r.start = r.previous + serveMs;
      r.count = 0;
      r.remaining = 3;
      r.lastSwing = -1000;
      setLives(3);
      r.out = false;
      setScore(0);
      setState('playing');

      r.frame = requestAnimationFrame(fly);
    } else {
      if (r.out || r.nextServe || (!r.canHit && performance.now() - r.lastSwing < 225)) return;
      r.lastSwing = performance.now();
      swing();
      if (!r.canHit) {
        setFeedback(r.t < 1 ? 'early' : 'miss');
        return;
      }
      r.canHit = false;
      setReady(false);
      r.perfect = Math.abs(r.t - 1) < 0.055;
      setFeedback(r.perfect ? 'smash' : 'return');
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
  const copy = (en: string, hindi: string) => (hi ? hindi : en);
  const actionLabel = paused
    ? copy('Resume', 'जारी रखें')
    : state === 'start'
      ? copy('Play', 'खेलें')
      : state === 'miss'
        ? copy('Replay', 'फिर खेलें')
        : copy('Hit', 'मारें');
  const status = paused
    ? copy('Paused', 'खेल रुका है')
    : state === 'start'
      ? copy('Ready to play?', 'तैयार हैं?')
      : state === 'miss'
        ? copy('Game over', 'खेल खत्म')
        : serving
          ? copy('CPU serving', 'कंप्यूटर की सर्व')
          : ready
            ? copy('Hit!', 'मारें!')
            : feedback
              ? {
                  smash: copy('Smash! +1', 'स्मैश! +1'),
                  return: copy('Nice shot! +1', 'बढ़िया! +1'),
                  miss: copy('Missed!', 'चूक गए'),
                  early: copy('Too early', 'थोड़ा रुकें'),
                }[feedback]
              : copy('Get ready', 'तैयार रहें');
  return (
    <section className="badminton">
      <div className="match-title">
        <h2>{hi ? 'बैडमिंटन कोर्ट' : 'Badminton court'}</h2>
        <div className="difficulty" role="group" aria-label={hi ? 'गेम मोड' : 'Game mode'}>
          <button aria-pressed={!selectedFast} onClick={() => selectMode(false)}>
            <Target size={17} />
            {hi ? 'अभ्यास' : 'Practice'}
          </button>
          <button aria-pressed={selectedFast} onClick={() => selectMode(true)}>
            <Zap size={17} />
            {hi ? 'तेज़ मैच' : 'Speed match'}
          </button>
        </div>
      </div>
      <div className="arena" data-speed={fast ? 'fast' : 'practice'}>
        <div className="match-bar">
          <div className="match-pair">
            <strong>{hi ? 'आप' : 'You'} · 8</strong>
            <em>vs</em>
            <strong>CPU · 7</strong>
          </div>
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
        </div>
        <button
          aria-label={
            hi
              ? 'आप बाईं तरफ़ हैं। खेलने या शॉट मारने के लिए टैप करें।'
              : 'You are on the left. Tap or press Space to play or hit.'
          }
          data-paused={paused}
          data-playing={state === 'playing'}
          data-ready={ready}
          id="rally"
          ref={court}
          className="court"
          onClick={(e) => {
            if (e.detail === 0 || state !== 'playing' || paused) hit();
          }}
          onPointerDown={(e) => {
            if (state === 'playing' && !paused && e.isPrimary && e.button === 0) hit();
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
              r={hitRadius(fast)}
              opacity={ready ? 1 : 0}
              stroke="#aeff89"
              strokeWidth="6"
              fill="#40ff9866"
            />
            <g className="near">
              <Player />
            </g>
            <g className="far" ref={rivalBody}>
              <Player opponent arm={rivalArm} />
            </g>
            <g ref={shuttle} transform="translate(615 145)">
              <path
                d="M-12 0H-65"
                stroke={smash ? '#ffb64e' : 'white'}
                strokeWidth="4"
                opacity={state === 'playing' && !serving && feedback !== 'miss' ? '.55' : '0'}
                strokeLinecap="round"
              />
              <path
                d="M0 0L-31 -14Q-37 -8 -32 0Q-37 8 -31 14Z"
                fill="white"
                stroke="#203452"
                strokeWidth="2"
              />
              <path d="M-32 0H0M-18 -8V8" stroke="#90a8bb" strokeWidth="2" />
              <circle r="8" fill="#e9ff58" stroke="#152236" strokeWidth="2" />
            </g>
          </svg>
          <span className="side-tag you">{hi ? 'आप' : 'YOU'}</span>
          <span className="side-tag cpu">CPU</span>
        </button>
        <div className="match-controls">
          <div className="match-message" role="status">
            <strong className="serve">{status}</strong>
            <small>
              {fast !== selectedFast
                ? hi
                  ? 'अगले शॉट से मोड बदलेगा'
                  : 'Mode changes on the next CPU shot'
                : hi
                  ? 'हरी रिंग पर शॉट मारें'
                  : 'Hit when the ring turns green'}
            </small>
          </div>
          <div className="match-actions">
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
            <button
              className="strike"
              data-ready={ready && !paused}
              onClick={() => {
                court.current?.focus({ preventScroll: true });
                hit();
              }}
            >
              {state !== 'playing' || paused ? <Play fill="currentColor" size={16} /> : <Zap size={17} />}
              {actionLabel}
            </button>
          </div>
        </div>
      </div>
      <div className="match-notes">
        <div className="athlete">
          <img loading="lazy" src="/anubhav-lake.webp" alt="" />
          <span>
            <strong>{hi ? 'अनुभव पांडेय' : 'Anubhav Pandey'}</strong>
            {hi ? 'कक्षा 8 · बैडमिंटन खिलाड़ी' : 'Class 8th · Badminton Player'}
          </span>
        </div>
        <p className="hint">
          {hi
            ? 'बाईं ओर पीली जर्सी में आप हैं। कोर्ट पर टैप करें या Space दबाएँ। बीच में मारने पर स्मैश!'
            : 'You’re in yellow on the left. Tap the court or press Space. Aim for the center of the ring to smash.'}
        </p>
      </div>
      <button
        className="return"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}
      >
        {hi ? 'वापस लिखें' : 'Back to writing'} <ArrowUp size={16} />
      </button>
    </section>
  );
}
