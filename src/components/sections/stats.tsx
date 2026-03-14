'use client'

import { Container } from '@/components/ui/container'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { FadeIn } from '@/components/animations/fade-in'
import type { StatItem } from '@/types'

const stats: StatItem[] = [
  { value: 1000000, suffix: '+', label: 'Images Generated' },
  { value: 500000, suffix: '+', label: 'Active Users' },
  { value: 50, suffix: '+', label: 'AI Models' },
  { value: 99.9, suffix: '%', label: 'Uptime' },
]

export function Stats() {
  return (
    <section className="bg-dark-bg text-white py-20 md:py-28">
      <Container>
        <FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono tracking-tight">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-2 text-sm md:text-base text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
