/**
 * Renders bespoke Wine Red / Burgundy Noir vector thumbnails for each featured project
 * so every card has crisp, unique visual artwork without external dependencies.
 */
export default function ProjectThumbnail({ theme }) {
  if (theme === 'rentmate') {
    return (
      <svg viewBox="0 0 600 320" role="img" aria-label="RentMate interface preview">
        <defs>
          <linearGradient id="rm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1C0B12" />
            <stop offset="100%" stopColor="#10070B" />
          </linearGradient>
          <radialGradient id="rm-glow" cx="78%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#C43B59" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#C43B59" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="320" fill="url(#rm-bg)" />
        <rect width="600" height="320" fill="url(#rm-glow)" />
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="0" y1="80" x2="600" y2="80" />
          <line x1="0" y1="160" x2="600" y2="160" />
          <line x1="0" y1="240" x2="600" y2="240" />
          <line x1="150" y1="0" x2="150" y2="320" />
          <line x1="300" y1="0" x2="300" y2="320" />
          <line x1="450" y1="0" x2="450" y2="320" />
        </g>
        <rect x="64" y="62" width="210" height="196" rx="14" fill="#180A10" stroke="rgba(196,59,89,0.5)" />
        <rect x="82" y="84" width="90" height="10" rx="5" fill="#C43B59" />
        <rect x="82" y="108" width="174" height="44" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <rect x="82" y="164" width="174" height="44" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <rect x="82" y="220" width="110" height="18" rx="9" fill="rgba(91,20,40,0.65)" />

        <rect x="316" y="78" width="220" height="74" rx="14" fill="#180A10" stroke="rgba(255,255,255,0.12)" />
        <circle cx="348" cy="115" r="16" fill="rgba(196,59,89,0.24)" stroke="#C43B59" />
        <rect x="378" y="102" width="124" height="9" rx="4.5" fill="#FFFFFF" opacity="0.85" />
        <rect x="378" y="120" width="84" height="7" rx="3.5" fill="#C4B8BE" opacity="0.55" />

        <rect x="316" y="172" width="220" height="74" rx="14" fill="#180A10" stroke="rgba(255,255,255,0.12)" />
        <circle cx="348" cy="209" r="16" fill="rgba(91,20,40,0.42)" stroke="rgba(255,255,255,0.22)" />
        <rect x="378" y="196" width="112" height="9" rx="4.5" fill="#FFFFFF" opacity="0.85" />
        <rect x="378" y="214" width="96" height="7" rx="3.5" fill="#C43B59" opacity="0.75" />
        <path d="M274 130 L316 115 M274 186 L316 209" stroke="#C43B59" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    )
  }

  if (theme === 'fourbyte') {
    return (
      <svg viewBox="0 0 600 320" role="img" aria-label="4ByteGames hub preview">
        <defs>
          <linearGradient id="fb-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10070B" />
            <stop offset="100%" stopColor="#260D17" />
          </linearGradient>
          <radialGradient id="fb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C43B59" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C43B59" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="320" fill="url(#fb-bg)" />
        <rect width="600" height="320" fill="url(#fb-glow)" />
        <rect x="135" y="48" width="154" height="104" rx="14" fill="#180A10" stroke="rgba(196,59,89,0.52)" />
        <rect x="311" y="48" width="154" height="104" rx="14" fill="#180A10" stroke="rgba(255,255,255,0.12)" />
        <rect x="135" y="168" width="154" height="104" rx="14" fill="#180A10" stroke="rgba(255,255,255,0.12)" />
        <rect x="311" y="168" width="154" height="104" rx="14" fill="#180A10" stroke="rgba(196,59,89,0.52)" />
        <circle cx="212" cy="100" r="24" fill="none" stroke="#C43B59" strokeWidth="3" />
        <path d="M366 78 L410 122 M410 78 L366 122" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.78" />
        <polygon points="212,194 238,242 186,242" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.78" />
        <rect x="366" y="198" width="44" height="44" rx="8" fill="none" stroke="#C43B59" strokeWidth="3" />
      </svg>
    )
  }

  if (theme === 'calculator') {
    return (
      <svg viewBox="0 0 600 320" role="img" aria-label="Advanced Calculator preview">
        <defs>
          <linearGradient id="calc-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10070B" />
            <stop offset="100%" stopColor="#200B14" />
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#calc-bg)" />
        <path
          d="M 40 210 Q 120 90, 200 210 T 360 210 T 520 210"
          fill="none"
          stroke="rgba(196,59,89,0.48)"
          strokeWidth="2.5"
        />
        <path
          d="M 60 150 Q 140 240, 220 150 T 380 150 T 540 150"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <rect x="195" y="42" width="210" height="236" rx="18" fill="#180A10" stroke="rgba(255,255,255,0.14)" />
        <rect x="215" y="60" width="170" height="46" rx="10" fill="#10070B" stroke="rgba(196,59,89,0.46)" />
        <text x="370" y="90" textAnchor="end" fill="#FFFFFF" fontFamily="monospace" fontSize="18">
          sin(x) + n!
        </text>
        <g fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.09)">
          <rect x="215" y="122" width="36" height="30" rx="7" />
          <rect x="260" y="122" width="36" height="30" rx="7" />
          <rect x="305" y="122" width="36" height="30" rx="7" />
          <rect x="350" y="122" width="35" height="30" rx="7" fill="rgba(91,20,40,0.72)" stroke="#C43B59" />
          <rect x="215" y="162" width="36" height="30" rx="7" />
          <rect x="260" y="162" width="36" height="30" rx="7" />
          <rect x="305" y="162" width="36" height="30" rx="7" />
          <rect x="350" y="162" width="35" height="30" rx="7" />
          <rect x="215" y="202" width="36" height="30" rx="7" />
          <rect x="260" y="202" width="36" height="30" rx="7" />
          <rect x="305" y="202" width="80" height="30" rx="7" fill="#C43B59" stroke="#C43B59" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 600 320" role="img" aria-label="RakshaNet concept shield preview">
      <defs>
        <radialGradient id="rn-glow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#C43B59" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#10070B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="320" fill="#10070B" />
      <rect width="600" height="320" fill="url(#rn-glow)" />
      <circle cx="300" cy="160" r="120" fill="none" stroke="rgba(196,59,89,0.2)" />
      <circle cx="300" cy="160" r="85" fill="none" stroke="rgba(196,59,89,0.3)" strokeDasharray="6 6" />
      <path
        d="M300 72 L364 98 V154 C364 198 336 230 300 248 C264 230 236 198 236 154 V98 Z"
        fill="#1C0B12"
        stroke="#C43B59"
        strokeWidth="2.5"
      />
      <path
        d="M278 160 L294 176 L326 140"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="78" y="96" width="118" height="34" rx="9" fill="#180A10" stroke="rgba(255,255,255,0.12)" />
      <text x="137" y="117" textAnchor="middle" fill="#C4B8BE" fontFamily="monospace" fontSize="11">
        KYC ALERT
      </text>
      <rect x="404" y="186" width="118" height="34" rx="9" fill="#180A10" stroke="rgba(196,59,89,0.45)" />
      <text x="463" y="207" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="11">
        OTP GUARD
      </text>
    </svg>
  )
}
