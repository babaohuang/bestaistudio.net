interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Geometric mark: interconnected nodes forming abstract "B" */}
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="6"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="10" cy="10" r="2.5" fill="currentColor" />
        <circle cx="22" cy="10" r="2.5" fill="currentColor" />
        <circle cx="10" cy="22" r="2.5" fill="currentColor" />
        <circle cx="22" cy="22" r="2.5" fill="currentColor" />
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        {/* Connection lines */}
        <line x1="10" y1="10" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <line x1="22" y1="10" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="22" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <line x1="22" y1="22" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="22" x2="22" y2="22" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {showText && (
        <span className="text-lg font-bold tracking-tight">
          Best AI Studio
        </span>
      )}
    </div>
  )
}
