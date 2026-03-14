'use client'

import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'
import { StaggerChildren, StaggerItem } from '@/components/animations/stagger-children'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeader
          badge="Testimonials"
          title="Loved by Creators & Teams"
          subtitle="See how teams and creators around the world use Best AI Studio to power their work."
        />

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <Card className="h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-foreground">
                      <path d="M8 1L10.163 5.279L15 5.873L11.5 9.197L12.326 14L8 11.779L3.674 14L4.5 9.197L1 5.873L5.837 5.279Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-foreground text-white flex items-center justify-center text-xs font-bold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  )
}
