interface IconProps {
  className?: string
  size?: number
}

const defaultProps = { size: 48 }

export function ImageGenIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
      <rect x="12" y="12" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M12 32L20 24L26 30L32 22L44 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="20" r="3" stroke="currentColor" strokeWidth="2" />
      {/* Sparkle */}
      <path d="M40 8L41 11L44 12L41 13L40 16L39 13L36 12L39 11Z" fill="currentColor" />
    </svg>
  )
}

export function VideoCreateIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="8" width="40" height="6" stroke="currentColor" strokeWidth="2" />
      {/* Film holes */}
      <circle cx="10" cy="11" r="1.5" fill="currentColor" />
      <circle cx="16" cy="11" r="1.5" fill="currentColor" />
      <circle cx="38" cy="11" r="1.5" fill="currentColor" />
      {/* Play button */}
      <path d="M20 20V36L34 28Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

export function MusicProdIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Musical note */}
      <circle cx="14" cy="36" r="5" stroke="currentColor" strokeWidth="2" />
      <line x1="19" y1="36" x2="19" y2="10" stroke="currentColor" strokeWidth="2" />
      <path d="M19 10C19 10 28 8 28 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Waveform */}
      <path d="M30 18V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M34 14V34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 20V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M42 16V32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BrowserAgentIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Browser window */}
      <rect x="4" y="6" width="40" height="36" rx="4" stroke="currentColor" strokeWidth="2" />
      <line x1="4" y1="14" x2="44" y2="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="10" cy="10" r="1.5" fill="currentColor" />
      <circle cx="16" cy="10" r="1.5" fill="currentColor" />
      <circle cx="22" cy="10" r="1.5" fill="currentColor" />
      {/* Cursor with sparkle */}
      <path d="M22 22L22 34L26 30L30 36L33 34L29 28L34 28Z" fill="currentColor" />
      {/* Sparkle */}
      <path d="M14 20L15 22L17 23L15 24L14 26L13 24L11 23L13 22Z" fill="currentColor" />
    </svg>
  )
}

export function WritingIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Document */}
      <path d="M10 6H32L38 12V42H10V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 6V12H38" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      {/* Text lines */}
      <line x1="16" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="26" x2="32" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="32" x2="26" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Pen */}
      <path d="M36 28L42 22L44 24L38 30Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

export function CodeAssistIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Code brackets */}
      <path d="M16 14L8 24L16 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 14L40 24L32 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="22" y1="12" x2="26" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Gear */}
      <circle cx="38" cy="10" r="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="38" cy="10" r="2" fill="currentColor" />
      <line x1="38" y1="4" x2="38" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="38" y1="15" x2="38" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="32" y1="10" x2="33" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="43" y1="10" x2="44" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function VoiceSpeechIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Microphone */}
      <rect x="18" y="6" width="12" height="20" rx="6" stroke="currentColor" strokeWidth="2" />
      <path d="M12 22C12 28.627 17.373 34 24 34C30.627 34 36 28.627 36 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="34" x2="24" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="42" x2="30" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Sound waves */}
      <path d="M38 16C40 18 40 26 38 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 12C46 16 46 28 42 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function DataAnalyticsIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Chart bars */}
      <rect x="6" y="28" width="6" height="14" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="15" y="20" width="6" height="22" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="24" y="24" width="6" height="18" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="33" y="14" width="6" height="28" rx="1" stroke="currentColor" strokeWidth="2" />
      {/* Trend line */}
      <path d="M8 24L18 14L27 18L36 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="8" r="2.5" fill="currentColor" />
      {/* Arrow */}
      <path d="M33 6H38V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MoreToolsIcon({ className, size = defaultProps.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Grid of dots */}
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <circle cx="24" cy="12" r="3" fill="currentColor" />
      <circle cx="36" cy="12" r="3" fill="currentColor" />
      <circle cx="12" cy="24" r="3" fill="currentColor" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
      <circle cx="36" cy="24" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="36" r="3" fill="currentColor" />
      <circle cx="24" cy="36" r="3" stroke="currentColor" strokeWidth="2" />
      {/* Plus */}
      <line x1="36" y1="32" x2="36" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="31" y1="37" x2="41" y2="37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

// Map icon names to components
export const serviceIconMap: Record<string, React.ComponentType<IconProps>> = {
  ImageGen: ImageGenIcon,
  VideoCreate: VideoCreateIcon,
  MusicProd: MusicProdIcon,
  BrowserAgent: BrowserAgentIcon,
  Writing: WritingIcon,
  CodeAssist: CodeAssistIcon,
  VoiceSpeech: VoiceSpeechIcon,
  DataAnalytics: DataAnalyticsIcon,
  MoreTools: MoreToolsIcon,
}
