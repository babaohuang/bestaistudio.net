interface DecorativeProps {
  className?: string
}

export function GridPattern({ className }: DecorativeProps) {
  return (
    <svg className={className} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-dot" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.15" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-dot)" />
    </svg>
  )
}

export function CircuitLines({ className }: DecorativeProps) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Horizontal lines */}
      <line x1="0" y1="80" x2="120" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="160" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="0" y1="200" x2="200" y2="200" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="240" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="0" y1="320" x2="80" y2="320" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="120" y1="320" x2="400" y2="320" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      {/* Vertical lines */}
      <line x1="120" y1="0" x2="120" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <line x1="280" y1="120" x2="280" y2="400" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      {/* Nodes */}
      <circle cx="120" cy="80" r="4" fill="currentColor" opacity="0.2" />
      <circle cx="200" cy="200" r="4" fill="currentColor" opacity="0.2" />
      <circle cx="280" cy="200" r="4" fill="currentColor" opacity="0.15" />
      <circle cx="120" cy="320" r="4" fill="currentColor" opacity="0.2" />
      <circle cx="280" cy="320" r="4" fill="currentColor" opacity="0.15" />
      {/* Diagonal connections */}
      <line x1="120" y1="80" x2="200" y2="200" stroke="currentColor" strokeWidth="1" opacity="0.08" />
      <line x1="200" y1="200" x2="280" y2="320" stroke="currentColor" strokeWidth="1" opacity="0.08" />
      <line x1="280" y1="200" x2="120" y2="320" stroke="currentColor" strokeWidth="1" opacity="0.06" />
    </svg>
  )
}

export function GradientOrb({ className }: DecorativeProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="orb-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.08" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.04" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="100" fill="url(#orb-gradient)" />
    </svg>
  )
}

export function AbstractShape({ className }: DecorativeProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M100 20C140 20 180 60 180 100C180 140 140 180 100 180C60 180 20 140 20 100C20 60 60 20 100 20Z"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.15"
      />
      <path
        d="M100 40C130 40 160 70 160 100C160 130 130 160 100 160C70 160 40 130 40 100C40 70 70 40 100 40Z"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.1"
      />
      <path
        d="M100 60C120 60 140 80 140 100C140 120 120 140 100 140C80 140 60 120 60 100C60 80 80 60 100 60Z"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.08"
      />
    </svg>
  )
}

export function WaveDivider({ className }: DecorativeProps) {
  return (
    <svg className={className} viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z"
        fill="currentColor"
        opacity="0.03"
      />
    </svg>
  )
}

export function HexagonPattern({ className }: DecorativeProps) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,5 90,25 90,65 50,85 10,65 10,25" stroke="currentColor" strokeWidth="0.5" opacity="0.1" />
      <polygon points="50,15 80,30 80,60 50,75 20,60 20,30" stroke="currentColor" strokeWidth="0.5" opacity="0.07" />
      <polygon points="50,25 70,35 70,55 50,65 30,55 30,35" stroke="currentColor" strokeWidth="0.5" opacity="0.05" />
    </svg>
  )
}
