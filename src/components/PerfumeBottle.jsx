import { useId } from 'react'

const BODY_PATH =
  'M82,106 C56,106 42,130 42,166 C42,212 52,258 80,276 C90,282 110,282 120,276 C148,258 158,212 158,166 C158,130 144,106 118,106 Z'

const PerfumeBottle = ({
  liquidColor = '#c98a4a',
  liquidColorDeep = '#5c3013',
  capColor = '#c9973f',
  name = 'SHAHI OUDH',
  withShadow = true,
  className = '',
}) => {
  const uid = useId()
  const gLiquid = `liquid-${uid}`
  const gGlass = `glass-${uid}`
  const gCap = `cap-${uid}`
  const gShadow = `shadow-${uid}`
  const clip = `clip-${uid}`

  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      role="img"
      aria-label={`${name} attar bottle`}
    >
      <defs>
        <linearGradient id={gLiquid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={liquidColor} />
          <stop offset="100%" stopColor={liquidColorDeep} />
        </linearGradient>
        <linearGradient id={gGlass} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="30%" stopColor="#fff" stopOpacity="0.02" />
          <stop offset="65%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={gCap} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="45%" stopColor={capColor} />
          <stop offset="100%" stopColor="#7a5a1f" />
        </linearGradient>
        <radialGradient id={gShadow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clip}>
          <path d={BODY_PATH} />
        </clipPath>
      </defs>

      {withShadow && <ellipse cx="100" cy="300" rx="62" ry="12" fill={`url(#${gShadow})`} />}

      {/* cap finial */}
      <circle cx="100" cy="16" r="7" fill={`url(#${gCap})`} />
      {/* cap */}
      <rect x="72" y="20" width="56" height="46" rx="16" fill={`url(#${gCap})`} stroke="#4a3410" strokeOpacity="0.3" />
      <rect x="72" y="38" width="56" height="5" fill="#000" opacity="0.14" />
      {/* collar */}
      <rect x="80" y="62" width="40" height="10" rx="3" fill={capColor} stroke="#4a3410" strokeOpacity="0.25" />

      {/* neck */}
      <rect x="87" y="70" width="26" height="40" fill="#f3e6cf" opacity="0.14" />
      <rect x="87" y="70" width="26" height="40" fill={`url(#${gGlass})`} />

      {/* body glass outline */}
      <path d={BODY_PATH} fill="#f3e6cf" opacity="0.12" stroke="#f6ead6" strokeOpacity="0.3" strokeWidth="1.5" />

      {/* liquid fill, clipped to body */}
      <g clipPath={`url(#${clip})`}>
        <rect x="42" y="120" width="116" height="170" fill={`url(#${gLiquid})`} />
        <path d="M42 138 Q100 128 158 138 L158 148 Q100 140 42 148 Z" fill="#fff" opacity="0.12" />
      </g>

      {/* glass sheen overlay */}
      <path d={BODY_PATH} fill={`url(#${gGlass})`} />

      {/* label emblem */}
      <g transform="translate(100 190)">
        <path d="M0 -20 L14 0 L0 20 L-14 0 Z" fill="#0f0906" opacity="0.55" stroke={capColor} strokeOpacity="0.7" strokeWidth="1" />
        <path d="M0 -12 L8 0 L0 12 L-8 0 Z" fill="none" stroke={capColor} strokeOpacity="0.8" strokeWidth="0.75" />
      </g>
      <text
        x="100"
        y="236"
        textAnchor="middle"
        fontFamily="'Cinzel', serif"
        fontSize="11"
        letterSpacing="1.5"
        fill="#f6ead6"
      >
        {name}
      </text>

      {/* highlight streak */}
      <path d="M64 130 C58 170 60 220 76 262" stroke="#fff" strokeOpacity="0.24" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M138 140 C142 175 140 215 128 250" stroke="#fff" strokeOpacity="0.1" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default PerfumeBottle
