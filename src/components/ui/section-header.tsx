import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  badge?: string
  className?: string
  light?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  align = 'center',
  badge,
  className,
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      {badge && (
        <span
          className={cn(
            'mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase',
            light
              ? 'bg-white/10 text-white/70'
              : 'bg-muted text-muted-foreground'
          )}
        >
          {badge}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl',
          light ? 'text-white' : 'text-foreground'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg md:text-xl max-w-2xl',
            align === 'center' && 'mx-auto',
            light ? 'text-white/60' : 'text-muted-foreground'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
