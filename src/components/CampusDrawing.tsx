import { useId } from 'react';
// A lightweight vector tour for browsers without WebGL.
export function CampusDrawing({ step, label }: { step: number; label: string }) {
  const id = useId();
  return (
    <svg
      className="campus-drawing"
      role="img"
      aria-label={label}
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id + 'day'} x2="0" y2="1">
          <stop stopColor="#78c7ee" />
          <stop offset="1" stopColor="#fff7db" />
        </linearGradient>
        <pattern id={id + 'checks'} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#fff3e6" />
          <path d="M0 6h16M5 0v16" stroke="#aa344c" strokeWidth="4" />
          <path d="M0 13h16M12 0v16" stroke="#1f304b" strokeWidth="3" />
        </pattern>
      </defs>
      <path fill={`url(#${id}day)`} d="M0 0H600V380H0Z" />
      <path fill="#79aa55" d="M0 260H600V380H0Z" />
      <g textAnchor="middle" fontWeight="bold" fill="#fff">
        {step === 0 ? (
          <g>
            <path fill="#ffe6bd" d="M22 100H578V275H22Z" />
            {[96, 182, 263].map((y) => (
              <rect key={y} y={y} x="13" width="574" height="10" fill="#ad4933" />
            ))}
            {[50, 120, 190, 360, 430, 500].map((x) => (
              <path
                key={x}
                transform={'translate(' + x + ' 0)'}
                fill="#517787"
                stroke="#234252"
                strokeWidth="5"
                d="M0 125h44v39H0ZM0 207h44v39H0Z"
              />
            ))}
            <path fill="#ffd994" d="M220 82H380V274H220Z" />
            <path fill="#213d46" d="M258 172H342V275H258Z" />
            <path fill="#97372f" d="M190 111H410V146H190Z" />
            <text x="300" y="134" fontSize="16">
              KENDRIYA VIDYALAYA
            </text>
            <path fill="#ffe8c9" d="M258 274H342L420 380H180Z" />
            {[50, 141, 459, 550].map((x) => (
              <g key={x}>
                <rect x={x - 6} y="204" width="12" height="98" fill="#734121" />
                <circle cx={x} cy="201" r="49" fill="#277e54" />
                <circle cx={x - 14} cy="174" r="32" fill="#75ac44" />
              </g>
            ))}
          </g>
        ) : step === 1 ? (
          <g>
            <rect width="600" height="380" fill="#ffe9c6" />
            <path fill="#87b9ad" d="M0 190H600V320H0Z" />
            <rect x="213" y="80" width="174" height="240" fill="#1e535f" stroke="#173848" strokeWidth="9" />
            <path d="M230 100h54v83h-54ZM316 100h54v83h-54Z" fill="#a4e4e5" />
            <path d="M300 80v240" stroke="#102c38" strokeWidth="6" />
            <rect x="232" y="25" width="136" height="41" rx="6" fill="#18364a" />
            <text x="300" y="53" fontSize="24">
              CLASS 8
            </text>
          </g>
        ) : (
          <g>
            <rect width="600" height="380" fill="#256057" />
            <path fill={`url(#${id}checks)`} d="M214 267V200Q300 141 386 200V267Z" />
            <path d="M284 178h32l-6 15 8 62h-36l8-62Z" fill="#182b47" />
            <ellipse cx="300" cy="110" rx="64" ry="73" fill="#cb8558" />
            <path d="M237 108Q212 18 298 18Q370 16 365 102L341 60Q302 91 249 77Z" fill="#201e29" />
            {[274, 326].map((x) => (
              <g key={x}>
                <circle cx={x} cy="113" r="21" fill="none" stroke="#202330" strokeWidth="4" />
                <circle cx={x} cy="113" r="6" fill="#24171c" />
              </g>
            ))}
            <path d="M295 111h10M283 148q17 14 34 0" stroke="#301e26" strokeWidth="4" fill="none" />
            <rect y="250" width="600" height="130" fill="#b8754c" />
            <rect x="192" y="268" width="216" height="82" rx="8" fill="#1c3343" />
            <text x="300" y="301" fontSize="21">
              Anubhav Pandey
            </text>
            <text x="300" y="329">
              Designer &amp; Maker
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}
