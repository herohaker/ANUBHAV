import { type PointerEvent as ReactPointerEvent, type ReactNode, useRef, useState } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 9,
  onClick,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Never hijack touch scrolling on mobile devices
    if (e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setIsInteracting(true);
    setTransform(
      `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handlePointerLeave = () => {
    setIsInteracting(false);
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="perspective-1100 touch-pan-y h-full">
      <div
        ref={cardRef}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform,
          transition: isInteracting
            ? 'transform 90ms ease-out'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative tilt-preserve overflow-hidden touch-pan-y ${
          onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7]' : ''
        } ${className}`}
      >
        {children}
        {/* Subtle cursor-following specular glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(216, 180, 254, 0.22), transparent 60%)`,
          }}
        />
      </div>
    </div>
  );
}
