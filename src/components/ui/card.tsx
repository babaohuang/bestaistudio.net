import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-white p-6',
        hover && 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-foreground/20',
        className
      )}
    >
      {children}
    </div>
  )
}
