'use client'

import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'
import { ArrowUpRight } from '@/components/icons/arrow-icons'
import { serviceIconMap } from '@/components/icons/service-icons'
import { StaggerChildren, StaggerItem } from '@/components/animations/stagger-children'
import { services } from '@/data/services'

export function ServicesGrid() {
  return (
    <section id="services" className="section-padding">
      <Container>
        <SectionHeader
          badge="Services"
          title="AI Tools for Every Creative Need"
          subtitle="From image generation to data analytics, our platform covers the full spectrum of AI-powered creativity and productivity."
        />

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = serviceIconMap[service.iconName]
            return (
              <StaggerItem key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  <Card hover className="h-full group">
                    <div className="mb-4 text-foreground">
                      {IconComponent && <IconComponent size={40} />}
                    </div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      {service.title}
                      <ArrowUpRight
                        size={16}
                        className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300"
                      />
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.tagline}
                    </p>
                  </Card>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerChildren>
      </Container>
    </section>
  )
}
