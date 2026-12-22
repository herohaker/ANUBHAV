interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-10 h-10' }: BrandMarkProps) {
  return (
    <div
      className={`${className} rounded-xl bg-[#121318] dark:bg-[#191b22] flex items-center justify-center shrink-0 overflow-hidden shadow-sm border border-black/15 dark:border-white/15`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="shuttleFeatherGrad" x1="12" y1="7" x2="29" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="shuttleCorkGrad" x1="14" y1="25" x2="24" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <radialGradient id="shuttleBgGlow" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#272a36" />
            <stop offset="100%" stopColor="#111217" />
          </radialGradient>
        </defs>

        <rect width="40" height="40" fill="url(#shuttleBgGlow)" />

        {/* Tilted badminton shuttlecock silhouette */}
        <g transform="rotate(-38 20 20)">
          {/* Feather skirt outer cone */}
          <path
            d="M10.5 10.5 C12.5 8.6 16.2 7.8 20 7.8 C23.8 7.8 27.5 8.6 29.5 10.5 L24.2 25.2 H15.8 L10.5 10.5 Z"
            fill="url(#shuttleFeatherGrad)"
          />

          {/* Feather fan ribs & subtle shadow cutouts */}
          <path
            d="M15.2 8.7 L17.4 25.2 M20 7.8 V25.2 M24.8 8.7 L22.6 25.2"
            stroke="#1e212b"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Cross stitching bands on skirt */}
          <path
            d="M12.5 15.2 Q20 13.8 27.5 15.2"
            stroke="#1e212b"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M14.1 20.1 Q20 19.0 25.9 20.1"
            stroke="#1e212b"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Collar ring separating skirt and cork */}
          <rect
            x="15.1"
            y="24.2"
            width="9.8"
            height="2.4"
            rx="1.2"
            fill="#111318"
            stroke="#ffffff"
            strokeWidth="0.9"
          />

          {/* Rounded cork dome */}
          <path
            d="M15.8 26.6 H24.2 V28.4 C24.2 31.1 22.3 33.1 20 33.1 C17.7 33.1 15.8 31.1 15.8 28.4 V26.6 Z"
            fill="url(#shuttleCorkGrad)"
          />
        </g>
      </svg>
    </div>
  );
}
