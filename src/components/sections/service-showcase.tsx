'use client'

import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FadeIn } from '@/components/animations/fade-in'
import { ParallaxFloat } from '@/components/animations/parallax-float'
import { ArrowRight, Check } from '@/components/icons/arrow-icons'
import { serviceIconMap } from '@/components/icons/service-icons'
import type { Service } from '@/types'

interface ServiceShowcaseProps {
  service: Service
  reverse?: boolean
}

export function ServiceShowcase({ service, reverse = false }: ServiceShowcaseProps) {
  const IconComponent = serviceIconMap[service.iconName]

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}>
          {/* Visual side */}
          <FadeIn direction={reverse ? 'right' : 'left'} className="flex-1 w-full">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background shape */}
              <div className="absolute inset-0 rounded-3xl bg-muted" />
              {/* Decorative elements */}
              <ParallaxFloat speed={0.2} className="absolute -top-4 -right-4">
                <div className="w-24 h-24 rounded-2xl border border-border bg-white shadow-sm flex items-center justify-center">
                  {IconComponent && <IconComponent size={36} />}
                </div>
              </ParallaxFloat>
              {/* Grid lines inside */}
              <svg className="absolute inset-0 w-full h-full text-foreground" viewBox="0 0 400 400" fill="none">
                <line x1="100" y1="0" x2="100" y2="400" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <line x1="300" y1="0" x2="300" y2="400" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                {/* Central icon area */}
                <circle cx="200" cy="200" r="60" stroke="currentColor" strokeWidth="1" opacity="0.1" />
                <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />
                <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.5" opacity="0.04" />
              </svg>
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                {IconComponent && <IconComponent size={80} className="text-foreground/20" />}
              </div>
            </div>
          </FadeIn>

          {/* Text side */}
          <FadeIn direction={reverse ? 'left' : 'right'} className="flex-1">
            <Badge className="mb-4">{service.title}</Badge>
            <h3 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
              {service.tagline}
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {service.description}
            </p>
            <ul className="space-y-3 mb-8">
              {service.features.slice(0, 4).map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 flex-shrink-0 text-foreground" />
                  <div>
                    <span className="font-medium text-sm">{feature.title}</span>
                    <span className="text-sm text-muted-foreground"> — {feature.description}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Button href={`/services/${service.slug}`} variant="outline" size="md">
              Learn More
              <ArrowRight size={16} />
            </Button>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
