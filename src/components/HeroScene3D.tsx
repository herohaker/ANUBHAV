import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';

interface HeroScene3DProps {
  isDark: boolean;
}

export function HeroScene3D({ isDark }: HeroScene3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [boosted, setBoosted] = useState(false);

  useEffect(() => {
    if (!boosted) return;
    const timer = window.setTimeout(() => setBoosted(false), 1100);
    return () => window.clearTimeout(timer);
  }, [boosted]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 7).toFixed(2)),
      ry: Number((px * 10).toFixed(2)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const aeroStreaks = [
    { top: '24%', width: '36%', delay: '0s', dur: '2.4s' },
    { top: '38%', width: '48%', delay: '0.7s', dur: '2.1s' },
    { top: '54%', width: '40%', delay: '1.35s', dur: '2.6s' },
    { top: '68%', width: '52%', delay: '0.35s', dur: '1.95s' },
  ];

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => setBoosted(true)}
      className="perspective-1100 relative w-full h-[250px] sm:h-[330px] lg:h-[375px] flex items-center justify-center select-none touch-pan-y cursor-pointer overflow-hidden"
      title="Click to flash headlights"
    >
      {/* Layer 1: Atmospheric Studio Floor & Rim Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 bottom-5 h-20 rounded-full blur-2xl transition-all duration-500 ${
          isDark
            ? boosted
              ? 'bg-gradient-to-r from-[#f43f5e]/45 via-[#a855f7]/55 to-[#38bdf8]/40 scale-110'
              : 'bg-gradient-to-r from-[#e11d48]/28 via-[#8b5cf6]/38 to-[#6366f1]/24'
            : boosted
              ? 'bg-gradient-to-r from-[#e11d48]/22 via-[#a855f7]/24 to-[#f43f5e]/18 scale-110'
              : 'bg-gradient-to-r from-[#94a3b8]/22 via-[#c084fc]/18 to-[#94a3b8]/20'
        }`}
      />

      {/* Layer 2: Back Aerodynamic Wind-Tunnel Light Streaks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {aeroStreaks.map((line, i) => (
          <div
            key={i}
            style={{
              top: line.top,
              width: line.width,
              animationDelay: line.delay,
              animationDuration: boosted ? '0.95s' : line.dur,
            }}
            className={`absolute left-0 h-[1.5px] rounded-full animate-aero-streak ${
              isDark
                ? i % 2 === 0
                  ? 'bg-gradient-to-r from-transparent via-[#c084fc]/70 to-transparent'
                  : 'bg-gradient-to-r from-transparent via-[#fb7185]/60 to-transparent'
                : i % 2 === 0
                  ? 'bg-gradient-to-r from-transparent via-[#8b5cf6]/38 to-transparent'
                  : 'bg-gradient-to-r from-transparent via-[#e11d48]/32 to-transparent'
            }`}
          />
        ))}
      </div>

      {/* Layer 3: 3D Parallax Photorealistic Studio Hypercar */}
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${boosted ? 1.03 : 1})`,
          transition: tilt.active
            ? 'transform 100ms ease-out'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative w-full h-full flex items-center justify-center tilt-preserve"
      >
        <div className="relative w-[108%] sm:w-[98%] max-w-[680px] animate-car-glide">
          {/* Dark Mode Render: seamless obsidian-violet studio blend */}
          {isDark ? (
            <img
              src="/src/assets/images/supercar_dark_studio_1797881190963.jpg"
              alt="Glossy crimson-red hypercar in dark studio lighting"
              draggable={false}
              className="w-full h-auto object-contain mix-blend-lighten select-none"
              style={{
                maskImage:
                  'radial-gradient(ellipse 84% 78% at 50% 52%, #000 58%, transparent 96%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 84% 78% at 50% 52%, #000 58%, transparent 96%)',
              }}
            />
          ) : (
            /* Light Mode Render: seamless pure-white cyclorama blend (multiply removes white background cleanly) */
            <img
              src="/src/assets/images/supercar_light_studio_1797881192673.jpg"
              alt="Glossy crimson-red hypercar in crisp white studio lighting"
              draggable={false}
              className="w-full h-auto object-contain mix-blend-multiply select-none"
              style={{
                maskImage:
                  'radial-gradient(ellipse 86% 80% at 50% 52%, #000 62%, transparent 97%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 86% 80% at 50% 52%, #000 62%, transparent 97%)',
              }}
            />
          )}

          {/* Layer 4: Diagonal Optical Gloss Sweep across the car silhouette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
            style={{
              maskImage:
                'radial-gradient(ellipse 68% 58% at 50% 52%, #000 50%, transparent 92%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 58% at 50% 52%, #000 50%, transparent 92%)',
            }}
          >
            <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent blur-md animate-car-gloss" />
          </div>

          {/* Layer 5: Interactive LED Headlight Optical Flare */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute transition-all duration-300 ${
              isDark
                ? 'left-[35%] top-[53%] w-16 h-10 sm:w-20 sm:h-12'
                : 'left-[34%] top-[52%] w-14 h-9 sm:w-18 sm:h-10'
            }`}
          >
            <div
              className={`w-full h-full rounded-full blur-md animate-headlight ${
                boosted
                  ? 'bg-white/95 scale-150 shadow-[0_0_32px_rgba(255,255,255,0.9)]'
                  : isDark
                    ? 'bg-sky-100/70'
                    : 'bg-white/55'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
